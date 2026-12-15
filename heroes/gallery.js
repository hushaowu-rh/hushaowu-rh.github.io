'use strict';
const heroes=window.HEROES, $=s=>document.querySelector(s), el=t=>document.createElement(t);
let hero,folder,version,reader,readyFile;
const player=$('video'),viewer=$('#view'),download=$('#download');
const path=file=>folder+file;
const choose=(collection,i)=>Array.from(collection.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
function display(){
 const id=location.hash.slice(1);
 hero=heroes.find(h=>h.id===id)||heroes[0];
 folder='./'+hero.id+'/';
 document.title=hero.name+' · 英雄图鉴';
 $('#art').src=path(hero.art);
 $('#art').alt=hero.name+' · 英雄展示';
 $('#face').src=path(hero.face);
 document.documentElement.style.setProperty('--focus',hero.focus);
 $('h1').textContent=hero.name;
 $('#time').textContent=hero.duration;
 $('#line').textContent=hero.line;
 $('#roman').textContent=hero.roman;
 const skills=$('#skills');
 skills.replaceChildren();
 hero.skills.forEach((s,i)=>{
  const b=el('button');
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 54 54">'+s.icon+'</svg>';
  b.append(s.name);
  b.onclick=()=>{
   choose(skills,i);
   $('#skill').textContent=s.name;
   $('#desc').textContent=s.desc;
   $('#drawing').src=path(s.art);
   $('#drawing').alt=hero.name+' · '+s.name;
  };
  skills.append(b);
 });
 skills.firstChild.click();
}
window.addEventListener('hashchange',()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());display()});
display();
$('#roster').onclick=()=>{
 $('#cards').replaceChildren();
 heroes.forEach(h=>{
  const b=el('button'),img=el('img'),tag=el('span');
  img.src='./'+h.id+'/'+h.face; img.alt='';
  tag.textContent=h===hero?'当前英雄':h.roman;
  b.append(img,h.name,tag);
  b.onclick=()=>{$('#list').close();if(h!==hero)location.hash=h.id};
  $('#cards').append(b);
 });
 $('#list').showModal();
};
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
});
$('#play').onclick=()=>{
 $('#full').hidden=true;player.hidden=false;
 player.poster=path(hero.art);
 player.src=path(hero.preview);player.loop=true;
 viewer.showModal();player.play().catch(()=>{});
};
viewer.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load()});
$('#detail').onclick=()=>{
 player.hidden=true;
 $('#full').hidden=false;
 $('#full').src=$('#drawing').src;
 $('#full').alt=$('#drawing').alt;
 viewer.showModal();
};
const share=$('#share'),hint=$('#hint'),direct=$('#direct'),meter=$('progress');
const fallback='下载后，在 iPhone「文件」里打开视频，点分享，选择「存储视频」。';
function clearFile(){
 reader?.abort(); reader=null; readyFile=null;
 meter.hidden=true;share.hidden=true;share.disabled=false;
}
function select(i){
 clearFile();version=hero.files[i];choose($('#choices'),i);
 direct.href=path(version.src);direct.download=version.src;
 direct.textContent='下载 MP4 · '+version.size;
 const file=new File(['test'],'video.mp4',{type:'video/mp4'});
 if(!navigator.canShare?.({files:[file]})){hint.textContent=fallback;return}
 hint.textContent='准备好后点「打开分享菜单」，再选「存储视频」。';
 share.hidden=false;share.textContent='正在准备视频…';share.disabled=true;
 const req=new XMLHttpRequest();reader=req;
 req.open('GET',direct.href);req.responseType='blob';req.timeout=90000;
 const fail=()=>{if(reader!==req)return;meter.hidden=true;share.hidden=true;hint.textContent=fallback};
 req.onprogress=e=>{
  if(reader!==req||!e.lengthComputable)return;
  meter.hidden=false;meter.value=e.loaded/e.total;
  share.textContent='正在准备视频 '+Math.round(meter.value*100)+'%';
 };
 req.ontimeout=req.onerror=fail;
 req.onload=()=>{
  if(reader!==req)return;
  if(req.status!==200||!req.response.size||/text/.test(req.response.type))return fail();
  readyFile=new File([req.response],version.src,{type:'video/mp4'});
  if(!navigator.canShare({files:[readyFile]}))return fail();
  meter.hidden=true;share.textContent='打开分享菜单';share.disabled=false;
 };
 req.send();
}
share.onclick=async()=>{
 if(!readyFile)return;
 try{await navigator.share({files:[readyFile]})}
 catch(e){if(e.name!=='AbortError')hint.textContent=fallback}
};
download.onclose=clearFile;
$('#save').onclick=()=>{
 $('#clip').textContent=hero.name+' · '+hero.duration+' · 有声展示';
 $('#choices').replaceChildren();
 hero.files.forEach((f,i)=>{
  const b=el('button'),small=el('small');
  small.textContent=f.format+' · '+f.size;
  b.append(f.name,small);b.onclick=()=>{if(version!==f)select(i)};
  $('#choices').append(b);
 });
 download.showModal();select(0);
};
