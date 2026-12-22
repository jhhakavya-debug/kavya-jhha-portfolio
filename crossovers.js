(()=>{
const films=(window.brandFilms||[]).slice(0,7).filter(f=>f?.cover&&f.video);
const fan=document.querySelector('.fan');
const gallery=document.querySelector('#gallery');
if(fan){
 films.forEach((f,i)=>{const img=new Image();img.src=f.cover;img.alt='';img.style.setProperty('--i',i-(films.length-1)/2);fan.append(img)});
 return
}
const dialog=document.querySelector('dialog'),video=dialog.querySelector('video'),error=dialog.querySelector('p');
if(films.length)gallery.replaceChildren();
for(const f of films){
 const b=document.createElement('button'),img=new Image(),title=document.createElement('strong');
 img.src=f.cover;img.alt='';title.textContent=f.title;b.append(img,title);gallery.append(b);
 b.onclick=()=>{error.hidden=true;dialog.setAttribute('aria-label',f.title);dialog.showModal();video.src=f.video;video.play().catch(()=>{if(video.error)error.hidden=false})}
}
video.onerror=()=>{if(dialog.open)error.hidden=false};
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{video.pause();video.removeAttribute('src');video.load()};
})();