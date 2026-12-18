'use strict';
const $=s=>document.querySelector(s);
const tabs=$('nav'), strip=$('#strip'), preview=$('#photo'), viewer=$('dialog'), full=$('#full');
const from=new URLSearchParams(location.search).get('from');
if(from&&/^[a-z0-9_-]+(\/[a-z0-9_-]+){0,2}$/i.test(from)) $('#back').href='../#'+from;
$('#count').textContent='共 '+albums.reduce((n,a)=>n+a.photos.length,0)+' 张';
const counter=n=>String(n).padStart(2,'0');
let group,index;
function pressed(list,i) {
 Array.from(list.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
}
function setImage(img,photo){
 img.alt=photo.title+' · '+photo.caption;
 img.src='preview/'+photo.id+'.webp';
}
function big(photo){
 setImage(full,photo);
 $('#name').textContent=photo.title;
}
function show(g,i,write=true){
 const album=albums[g],photo=album.photos[i];
 if(g!==group){
  strip.replaceChildren();
  album.photos.forEach((p,n)=>{
   const button=document.createElement('button'), img=new Image();
   img.loading='lazy';img.alt='';img.src='thumb/'+p.id+'.webp';
   button.append(img,p.title);
   button.onclick=()=>{
    show(g,n);
    if($('.frame').getBoundingClientRect().top<0) $('.frame').scrollIntoView({block:'start'});
   };
   strip.append(button);
  });
 }
 group=g;index=i;
 pressed(tabs,g);pressed(strip,i);
 const hash='#'+album.id+'/'+photo.id;
 if(write&&location.hash!==hash)history.replaceState(null,'',hash);
 document.title=photo.title+' · 英雄合影';
 preview.width=photo.w;preview.height=photo.h;
 setImage(preview,photo);
 $('.frame').style.setProperty('--image','url(thumb/'+photo.id+'.webp)');
 $('#group').textContent=album.name;
 $('h2').textContent=photo.title;
 $('#caption').textContent=photo.caption;
 $('#meta').textContent=photo.w+' × '+photo.h+' · PNG · '+(photo.bytes/1e6).toFixed(1)+' MB';
 for(const c of document.querySelectorAll('.counter')) c.textContent=counter(i+1)+' / '+counter(album.photos.length);
 for(const a of document.querySelectorAll('.save')){
  a.href='full/'+photo.id+'.png';a.download='英雄合影-'+photo.title+'.png';
 }
 if(viewer.open)big(photo);
}
albums.forEach((album,g)=>{
 const b=document.createElement('button'),count=document.createElement('small');
 count.textContent=album.photos.length;b.append(album.tab,count);
 b.setAttribute('aria-label',album.name+'，'+album.photos.length+' 张');
 b.onclick=()=>show(g,0);tabs.append(b);
});
function route(){
 const [id,slug]=location.hash.slice(1).split('/');
 const g=Math.max(0,albums.findIndex(a=>a.id===id));
 show(g,Math.max(0,albums[g].photos.findIndex(p=>p.id===slug)),false);
}
window.addEventListener('hashchange',route);
route();
function move(delta){
 const len=albums[group].photos.length;
 show(group,(index+delta+len)%len);
}
for(const btn of document.querySelectorAll('.prev,.next')){
 btn.onclick=()=>move(btn.classList.contains('next')?1:-1);
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
 }
});
$('#enlarge').onclick=()=>{
 big(albums[group].photos[index]);
 viewer.showModal();
};
$('#close').onclick=()=>viewer.close();
for(const surface of [$('#enlarge'),$('#canvas')]){
 let start=null,swiped=false;
 surface.addEventListener('touchstart',e=>{
  swiped=false;start=e.touches.length===1?e.touches[0]:null;
 },{passive:true});
 surface.addEventListener('touchend',e=>{
  if(!start||e.touches.length||window.visualViewport?.scale>1.05)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>Math.max(38,1.35*Math.abs(dy))){
   swiped=true;
   if(e.cancelable)e.preventDefault();
   move(dx<0?1:-1);
  }
 },{passive:false});
 surface.addEventListener('click',e=>{
  if(swiped&&e.detail){e.stopImmediatePropagation();swiped=false;}
 },true);
}
