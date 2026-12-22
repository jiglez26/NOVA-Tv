const channels = [
 {name:"Canal del Congreso",country:"México",category:"Noticias y gobierno",url:"https://www.youtube.com/@CanalDelCongresoMexico/live",type:"external"},
 {name:"Canal 22",country:"México",category:"Cultura",url:"https://www.canal22.org.mx/",type:"external"},
 {name:"TV UNAM",country:"México",category:"Cultura y educación",url:"https://tv.unam.mx/",type:"external"},
 {name:"NASA TV",country:"Internacional",category:"Ciencia y espacio",url:"https://ntvstreaming-lh.akamaihd.net/i/ntv_1@ಲ್ಲ",type:"hls"}
];
const $=s=>document.querySelector(s);
const favorites=new Set(JSON.parse(localStorage.getItem("nova-favorites")||"[]"));
function render(list,target){
 target.innerHTML="";
 if(!list.length){target.innerHTML='<div class="empty-state"><div>⌕</div><h3>Sin resultados</h3><p>Prueba con otra búsqueda o agrega canales a tus favoritos.</p></div>';return}
 list.forEach(ch=>{
 const card=document.createElement("article");card.className="channel-card";
 const logo=document.createElement("div");logo.className="channel-logo";logo.textContent=ch.name.slice(0,2).toUpperCase();
 const info=document.createElement("div");info.className="channel-info";
 const title=document.createElement("strong");title.textContent=ch.name;
 const meta=document.createElement("small");meta.textContent=ch.country+" · "+ch.category;
 info.append(title,meta);
 const play=document.createElement("button");play.className="play";play.textContent="▶";play.setAttribute("aria-label","Abrir "+ch.name);play.onclick=()=>openChannel(ch);
 const fav=document.createElement("button");fav.className="favorite"+(favorites.has(ch.name)?" on":"");fav.textContent=favorites.has(ch.name)?"♥":"♡";fav.setAttribute("aria-label","Favorito");fav.onclick=()=>toggleFavorite(ch.name);
 card.append(logo,info,play,fav);target.append(card);
 });
}
function toggleFavorite(name){favorites.has(name)?favorites.delete(name):favorites.add(name);localStorage.setItem("nova-favorites",JSON.stringify([...favorites]));applyFilters();render(channels.filter(c=>favorites.has(c.name)),$("#favoriteList"))}
function applyFilters(){const term=$("#search").value.toLowerCase();const country=$("#countryFilter").value;const filtered=channels.filter(c=>(country==="all"||c.country===country)&&(c.name+" "+c.country+" "+c.category).toLowerCase().includes(term));render(filtered,$("#channels"));$("#channelCount").textContent=filtered.length+" canales";render(channels.filter(c=>favorites.has(c.name)),$("#favoriteList"))}
function openChannel(ch){
 if(ch.type==="external"){window.open(ch.url,"_blank","noopener");return}
 $("#playerTitle").textContent=ch.name;$("#playerModal").classList.remove("hidden");const video=$("#video");video.pause();video.removeAttribute("src");
 if(window.novaHls){window.novaHls.destroy();window.novaHls=null}
 if(video.canPlayType("application/vnd.apple.mpegurl")){video.src=ch.url;video.play().catch(()=>{})}
 else if(window.Hls&&Hls.isSupported()){window.novaHls=new Hls();window.novaHls.loadSource(ch.url);window.novaHls.attachMedia(video);window.novaHls.on(Hls.Events.MANIFEST_PARSED,()=>video.play().catch(()=>{}))}
 else{$("#playerMessage").textContent="Este dispositivo no admite este formato de transmisión."}
}
$("#closePlayer").onclick=()=>{const v=$("#video");v.pause();v.removeAttribute("src");if(window.novaHls){window.novaHls.destroy();window.novaHls=null}$("#playerModal").classList.add("hidden")};
$("#playerModal").addEventListener("click",e=>{if(e.target.id==="playerModal")$("#closePlayer").click()});
$("#search").addEventListener("input",applyFilters);$("#countryFilter").addEventListener("change",applyFilters);
document.querySelectorAll(".tab").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".content-section").forEach(s=>s.classList.toggle("hidden",s.id!==btn.dataset.section));});
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").classList.remove("hidden")});$("#installBtn").onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null}};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
applyFilters();