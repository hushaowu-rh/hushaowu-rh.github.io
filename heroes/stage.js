'use strict';
const heroes=window.HEROES, $=s=>document.querySelector(s), el=t=>document.createElement(t);
const player=$('#film'),viewer=$('#view'),download=$('#download'),main=$('main');
const path=file=>folder+file+(hero?.revisions?.[file]?'?v='+encodeURIComponent(hero.revisions[file]):'');
const glyph=(id)=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
// Keep the selected hero, skill or tab when coming back from the album.
document.querySelectorAll('a.photos').forEach(link=>{
 link.addEventListener('click',()=>{
  link.href=location.hash?'./photos/?from='+encodeURIComponent(location.hash.slice(1)):'./photos/';
 });
});
const choose=(collection,i)=>Array.from(collection.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
let hero,folder,version,reader,readyFile,clip,mode,skill=-1,voice=-1,request=0,muted=true,pausedByUser=false,hasStarted=false,resume=false;
let angle=null, halfSpeed=false;
const icon=(id,name)=>$(id+' use').setAttribute('href','#'+name);
function setSound(off){
 muted=off; player.muted=muted;
 icon('#sound',muted?'mute':'on');
 $('#sound').classList.toggle('audible',!muted);
 $('#sound span').textContent=muted?'开启声音':'声音已开';
 $('#sound').setAttribute('aria-label',muted?'开启声音':'静音');
}
function transport(){
 const stop=player.paused||player.ended;
 const name=stop?'播放':'暂停';
 icon('#pauseBtn',stop?'triangle':'pause');
 $('#pauseBtn').title=name;$('#pauseBtn').setAttribute('aria-label',name);
}
function start(){
 const ticket=request;
 $('#fallback').hidden=true;
 pausedByUser=false;
 player.play().catch(err=>{
  if(request!==ticket||err.name==='AbortError')return;
  $('#fallback').innerHTML=glyph('triangle')+(player.error?'重试加载':'轻点播放');
  $('#fallback').hidden=false;transport();
 });
}
// Only stage clips opt into UHD. A voice or isolated action must never load the full film.
function stageSource(item){
 const phone=navigator.userAgentData?.mobile||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  ||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
  ||matchMedia('(hover: none) and (pointer: coarse)').matches;
 if(phone||window.innerWidth<=700||navigator.connection?.saveData)
  return {src:item.mobile||item.src};

 const mainFilm=item.src===hero.preview;
 const versions=item.files||(mainFilm?hero.files:[])||[];
 // Some download editions have a title card or controls baked into the image.
 const uhd=item.play4k||(mainFilm&&hero.play4k)
  ||versions.find(f=>f.src.endsWith('-clean-4k.mp4'))?.src
  ||versions.find(f=>/-4k(?:-|\.)/i.test(f.src))?.src;
 if(!uhd)return {src:item.src};
 const codec=item.hevcCodec||(mainFilm&&hero.previewCodec)||hero.hevcCodec||'hvc1.2.4.L150.90';
 return player.canPlayType('video/mp4; codecs="'+codec+'"')
  ? {src:uhd,fallbackSrc:item.src} : {src:item.src};
}
function cue(item,loop=true){
 request++;clip=item;
 const fieldView=!!item.fieldView;
 main.classList.toggle('field-view',fieldView||!!item.fullFrame||!!hero.wide);
 main.classList.toggle('duet-view',!!item.fullFrame);
 $('#speed').hidden=mode!==0||!(hero.slowReplay||(hero.reel&&skill>=0));
 const label=item.name||hero.skills[skill]?.name||'英雄演出';
 player.setAttribute('aria-label',hero.name+' · '+label+(fieldView&&!item.chapters?' · 越肩视角':''));
 player.loop=loop;player.muted=muted;
 $('#caption').hidden=true;
 $('#progress i').style.transform='scaleX(0)';
 player.poster=path(item.poster||hero.art);
 player.src=path(item.src);setRate();framing();
 start();
}
function setRate(){
 const slow=halfSpeed&&!$('#speed').hidden;
 player.playbackRate=slow ? 0.5 : 1;
 $('#speed').textContent=slow?'½×':'1×';
 $('#speed').setAttribute('aria-pressed',String(slow));
 $('#speed').setAttribute('aria-label',slow?'恢复正常速度':'半速观看');
}
$('#speed').onclick=()=>{halfSpeed=!halfSpeed;setRate()};
function subtitle(){
 const t=player.currentTime;
 if(clip?.chapters){
  const i=(clip.firstSkill??0)+Math.max(0,clip.chapters.filter(at=>at<=t).length-1);
  if(i!==skill)describeSkill(i);
 }
 if(clip?.scenes){
  const i=clip.scenes.filter(s=>t>=s.at).length-1;
  if(i!==clip.scene){choose($('#scenes'),i);clip.scene=i}
 }
 const sentence=clip?.captions?.find(([from,to])=>t>=from&&t<to);
 const cap=$('#caption');
 if(sentence){
  const q=typeof sentence[2]==='string'?sentence[2]:hero.lines[sentence[2]].quote;
  if(cap.textContent!==q)cap.textContent=q;
 }
 cap.hidden=!sentence;
 $('#progress i').style.transform='scaleX('+(t/player.duration||0)+')';
}
// Keep both moving semicircles, the tip of the raised beater and the face visible in portrait.
const vertical=matchMedia('(max-aspect-ratio:11/10)');
function framing(){
 if(!clip)return;
 if(clip.fieldView||hero.wide)return;
 const t=player.currentTime;
 if(clip.fullFrame){
  // Keep the entire flight in frame, easing in only for the standing poses.
  const u=Math.min(1,Math.max(0,(3.45-t)/2.55,(t-7.6)/1.95));
  player.style.setProperty('--duet-scale',String(1+0.38*u*u*(3-2*u)));
  return;
 }
 const at=clip.zoomAt===undefined?-1:t+clip.zoomAt;
 const u=Math.min(1,Math.max(0,Math.min((at-2.6)/1.25,(12.9-at)/1.4)));
 const pull=u*u*(3-2*u);
 const screen=$('.screen'),w=screen.clientWidth,h=screen.clientHeight;
 if(vertical.matches){
  const min=Math.min(1,w*0.742/h);
  const base=Math.min(1,w*(clip.framing?.height??1.17)/h);
  const k=base+(min-base)*pull;
  player.style.setProperty('--height',(100*k)+'%');
  player.style.setProperty('--inset',((1-k)*(hero.rear?22:41))+'%');
  const x=(clip.framing?.focus??parseFloat(hero.focus))-pull*5;
  player.style.setProperty('--focus',x+'%');
 }else{
  const width=Math.min(w,h*16/9);
  const drift=clip.framing?.shift??(.19*pull);
  const shift=drift*Math.min(1,1.9*h/w);
  const bw=(1-shift*.79);
  const vw=width*bw;
  player.style.setProperty('--w',vw+'px');
  player.style.setProperty('--h',(vw*9/16)+'px');
  player.style.setProperty('--x',(w-width)*.72+shift*w+'px');
  player.style.setProperty('--y',((h-vw*9/16)/2)+'px');
 }
}
window.addEventListener('resize',framing);
player.addEventListener('timeupdate',()=>{framing();subtitle()});
player.addEventListener('loadedmetadata',()=>{framing();setRate()});
player.addEventListener('seeked',framing);

player.addEventListener('playing',()=>{$('#fallback').hidden=true;transport()});
player.addEventListener('pause',transport);
player.addEventListener('error',()=>{
 if(!player.error||!player.hasAttribute('src'))return;
 if(clip?.fallbackSrc){
  // Retry only this clip, once. Invalidate any pending play() from the failed source.
  const at=player.currentTime;
  request++;
  clip.src=clip.fallbackSrc;
  clip.fallbackSrc=null;
  player.src=path(clip.src);
  if(at>0)player.currentTime=at;
  setRate();
  if(pausedByUser||document.querySelector('dialog[open]'))player.pause();
  else start();
  return;
 }
 $('#fallback').hidden=false;
 $('#fallback').innerHTML=glyph('repeat')+'重试加载';
});
player.addEventListener('ended',transport);
$('#fallback').onclick=()=>{if(player.error)player.load();start()};
$('#pauseBtn').onclick=()=>{
 if(player.paused||player.ended)start();else{pausedByUser=true;player.pause()}
};
$('#replay').onclick=()=>{player.currentTime=0;start()};
$('#sound').onclick=()=>{
 setSound(!muted);
 if(!muted){
  if((!hasStarted&&!clip.chapters&&!hero.keepPosition)||player.ended)player.currentTime=0;
  hasStarted=true;start();
 }
};
function clean(state){
 main.classList.toggle('clean',state);
 framing();
 $('#leave').hidden=!state;
 if(state)$('#leave').focus();else $('#expand').focus({preventScroll:true});
}
$('#expand').onclick=()=>clean(true);
$('#leave').onclick=()=>clean(false);
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&main.classList.contains('clean'))clean(false);
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('#pauseBtn').click()}
 if(!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key>='1'&&Number(e.key)<=$('#skills').children.length)$('#skills').children[Number(e.key)-1]?.click();
});
function tab(n){
 mode=n;
 if(hero.rear||hero.deepLinks){
  const view=['','bio','voices','art','rear'][n];
  const fragment='#'+hero.id+(view?'/'+view:'');
  if(location.hash!==fragment)history.replaceState(null,'',fragment);
 }
 choose($('nav'),n);
 ['#moves','#profile','#lines','#stills','#rearPanel'].forEach((sel,i)=>$(sel).hidden=i!==n);
 $('#content').scrollTop=0;
}
function viewingField(s){
 return s?.field && (angle||s.defaultView||'field')==='field';
}
function describeSkill(i){
 skill=i;
 const s=hero.skills[i];choose($('#skills'),i<0||s?.replay?(hero.overviewSkill??i):i);
 const shot=viewingField(s)&&s.field;
 $('#closeup').textContent=s?.fullFrame?'完整演出':'技能特写';
 $('h2').textContent=s?.name||hero.showTitle||'英雄登场';
 $('#kind').textContent=s?.kind||hero.showKind||'全身展示';
 $('#desc').textContent=shot?.desc||s?.desc||hero.summary;
 $('#artBtn').hidden=!s;
 $('#artBtn').lastChild.textContent=shot?'画面':hero.stillLabel||'原画';
 $('#artBtn').setAttribute('aria-label',shot?'越肩画面':hero.stillLabel||'技能原画');
 $('#scenes').hidden=!(s?s.scenes:hero.scenes)?.length;
 main.dataset.action=s?.id||s?.src.split('.')[0]||'show';
}
function playSkill(i,all=false){
 if(all){i=hero.reel.firstSkill??0;angle='field'}
 if(vertical.matches&&scrollY>65)window.scrollTo({top:0,behavior:'smooth'});
 tab(0);voice=-1;
 describeSkill(i);
 const s=hero.skills[i];
 const field=viewingField(s);
 const item=all?hero.reel:field?s.field:s;
 $('#angles').hidden=!hero.reel;
 $('#reel').lastChild.textContent=hero.reel?.label||'四技连播';
 $('#field').hidden=$('#closeup').hidden=!s?.field;
 choose($('#angles'),all?2:s?.replay?3:!s?-1:field?0:1);
 if(s&&(hero.rear||hero.deepLinks)){
  const suffix=!s.field?'':!field?'/show':s.defaultView==='show'?'/field':'';
  const slug=all?'reel':main.dataset.action+suffix;
  history.replaceState(null,'','#'+hero.id+'/'+slug);
 }
 const stage=item||{src:hero.preview,mobile:hero.mobile,captions:hero.captions,
  framing:hero.framing,scenes:hero.scenes,zoomAt:hero.framing?undefined:0};
 cue({...stage,...stageSource(stage)});
}
$('#field').onclick=()=>{angle='field';playSkill(skill)};
$('#closeup').onclick=()=>{angle='show';playSkill(skill)};
$('#reel').onclick=()=>playSkill(0,true);
function playLine(i,fromLink=false){
 tab(2);voice=i;
 if(!fromLink){setSound(false);hasStarted=true}
 main.dataset.action='lines';
 choose($('#lines'),i);
 const line=hero.lines[i];
 const row=$('#lines').children[i];
 const parent=$('#lines');
 if(row.getBoundingClientRect().bottom>parent.getBoundingClientRect().bottom || row.getBoundingClientRect().top<parent.getBoundingClientRect().top)
  parent.scrollTop+=row.getBoundingClientRect().top-parent.getBoundingClientRect().top;
 cue({framing:hero.framing,...line,captions:line.captions||[[.1,99,i]]},false);
 if(vertical.matches && scrollY>75)window.scrollTo({top:0,behavior:'smooth'});
}
$('#overview').onclick=()=>playSkill(-1);
$('#bio').onclick=()=>{if(mode!==0||skill!==-1)playSkill(-1);tab(1)};
$('#voices').onclick=()=>playLine(voice<0?(hero.skills[skill]?.voiceIndex??0):voice);
$('#artwork').onclick=()=>{if(mode!==0||skill!==-1)playSkill(-1);tab(3)};
$('#rear').onclick=()=>{
 if(!hero.rear)return;
 tab(4);skill=voice=-1;main.dataset.action='rear';
 cue(hero.rear);
 if(vertical.matches && scrollY>65)window.scrollTo({top:0,behavior:'smooth'});
};
function showArt(file,name){
 hold();$('#full').src=path(file);$('#full').alt=hero.name+' · '+name;viewer.showModal();
}
function drawStills(target,items=[]){
 target.replaceChildren();
 for(const item of items){
  const b=el('button'),img=el('img');
  img.src=path(item.src);img.alt='';img.loading='lazy';
  b.append(img,item.name);b.onclick=()=>showArt(item.src,item.name);target.append(b);
 }
}
function display(){
 const [id,view,perspective]=location.hash.slice(1).split('/');
 angle=['show','field'].includes(perspective)?perspective:null;halfSpeed=false;
 hero=heroes.find(h=>h.id===id)||heroes[0];
 folder='./'+hero.id+'/';
 main.dataset.hero=hero.id;
 icon('#roster',hero.seal||'moon');
 document.querySelector('link[rel="icon"]').href=path(hero.face);
 player.setAttribute('aria-label',hero.name+' · 英雄演出');
 hasStarted=false;
 document.title=hero.name+' · 英雄图鉴';
 main.style.setProperty('--poster','url("'+path(hero.art)+'")');
 $('h1').textContent=hero.name;
 $('#line').textContent=hero.line;$('#roman').textContent=hero.roman;
 const profile=$('#profile'),skills=$('#skills'),lines=$('#lines');
 profile.replaceChildren();skills.replaceChildren();lines.replaceChildren();
 skills.hidden=!hero.skills.length;
 $('#voices').hidden=!hero.lines.length;
 $('#artwork').hidden=!hero.stills?.length;
 $('#rear').hidden=!hero.rear;
 $('#rearPanel p').textContent=hero.rear?.desc||'';
 drawStills($('#rearStills'),hero.rear?.stills);
 drawStills($('#stills'),hero.stills);
 const scenes=$('#scenes');
 scenes.replaceChildren();
 for(const scene of hero.scenes||[]){
  const b=el('button'),img=el('img');
  img.src=path(scene.thumb);img.alt='';
  b.append(img,scene.name);
  b.onclick=()=>{
   const offset=clip?.chapters?.[skill-(clip.firstSkill??0)]??0;
   player.currentTime=offset+scene.at;start();
  };
  scenes.append(b);
 }
 const h=el('h2');h.textContent=hero.tag;profile.append(h);
 hero.bio.forEach(copy=>{const p=el('p');p.textContent=copy;profile.append(p)});
 if(hero.lines.length){
  const listen=el('button');listen.innerHTML=glyph('wave');listen.append(hero.listen||'听她说');listen.onclick=()=>playLine(hero.lines.length-1);profile.append(listen);
 }
 if(hero.passive){
  const note=el('aside'),title=el('strong'),copy=el('p');
  title.textContent='被动 · '+hero.passive.name;
  copy.textContent=hero.passive.desc;
  note.append(title,copy);profile.append(note);
 }
 $('#angles .replay')?.remove();
 hero.skills.forEach((s,i)=>{
  const b=el('button');
  b.setAttribute('aria-label',s.label||s.name);
  b.innerHTML='<div><svg aria-hidden="true" viewBox="0 0 54 54">'+s.icon+'</svg></div>';
  b.append(s.label||s.name);
  b.onclick=()=>{
   if(mode===0&&clip?.chapters&&clip.fieldView){
    player.currentTime=clip.chapters[i];describeSkill(i);start();
   }else playSkill(i);
  };
  if(s.replay){
   b.className='replay';
   b.replaceChildren(s.label||s.name);
   $('#angles').append(b);
  }else skills.append(b);
 });
 hero.lines.forEach((s,i)=>{
  const b=el('button'),label=el('small');label.textContent=s.name;
  b.innerHTML=glyph('wave');b.append(label,s.quote);
  b.onclick=()=>playLine(i);lines.append(b);
 });
 const page=hero.redirects?.[view]||view;
 const target=hero.skills.findIndex(s=>(s.id||s.src.split('.')[0])===page);
 if(hero.reel&&page==='reel')return playSkill(0,true);
 if(hero.rear && page==='rear')return $('#rear').click();
 if((hero.rear||hero.deepLinks) && view==='voices')return playLine(0,true);
 playSkill(target);
 if((hero.rear||hero.deepLinks) && view==='art')tab(3);
 if((hero.rear||hero.deepLinks) && view==='bio')tab(1);
}
window.addEventListener('hashchange',()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());display()});
$('#roster').onclick=()=>{
 hold();
 $('#cards').replaceChildren();
 heroes.forEach(h=>{
  const b=el('button'),img=el('img'),tag=el('span');
  img.src='./'+h.id+'/'+h.face+(h.revisions?.[h.face]?'?v='+encodeURIComponent(h.revisions[h.face]):'');img.alt='';tag.textContent=h===hero?'当前英雄':h.roman;
  b.append(img,h.name,tag);
  b.onclick=()=>{$('#list').close();if(h!==hero)location.hash=h.id};
  $('#cards').append(b);
 });
 $('#list').showModal();
};
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
 d.addEventListener('close',()=>{if(resume&&!pausedByUser&&player.paused)start();resume=false});
});
function hold(){
 resume=!player.paused;
 if(resume)player.pause();
}
$('#artBtn').onclick=()=>{
 const current=hero.skills[skill];if(!current)return;
 if(clip.fieldView)return showArt(current.field.art,current.name+' · 越肩画面');
 showArt(current.art,current.name+' · '+(hero.stillLabel||'技能原画'));
};
const share=$('#share'),hint=$('#hint'),direct=$('#direct'),meter=$('progress');
const fallback='下载后，在 iPhone「文件」里打开视频，点分享，选择「存储视频」。';
function clearFile(){
 reader?.abort(); reader=null; readyFile=null;
 meter.hidden=true;share.hidden=true;share.disabled=false;
}
let choices=[];
function select(i){
 clearFile();version=choices[i];choose($('#choices'),i);
 direct.href=path(version.src);direct.download=version.src.split('/').pop();
 direct.textContent='下载 MP4 · '+version.size;
 const file=new File(['test'],'video.mp4',{type:'video/mp4'});
 if(!navigator.share||!navigator.canShare?.({files:[file]})){hint.textContent=fallback;return}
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
  readyFile=new File([req.response],direct.download,{type:'video/mp4'});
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
 let current=null;
 if(mode===4)current=hero.rear;
 if(mode===2)current=hero.lines[voice];
 if(mode===0&&skill>=0)current=(clip.fieldView||clip.chapters)?clip:hero.skills[skill];
 const collection=current?.files?current:current?.fieldView?hero.reel:hero;
 choices=collection.files.slice();
 const single=current&&!current.files;
 if(single){
  const label=mode===4?'背视':mode===2?'台词':current.fieldView?'越肩':'技能';
  choices.unshift({name:label+' · '+current.name,src:current.src,size:current.size,format:'MP4'});
 }
 $('#clip').textContent=hero.name+' · '+(current?current.name:(hero.audio||'中文配音')+' · '+hero.duration);
 $('#choices').classList.toggle('withClip',!!single);
 $('#choices').replaceChildren();
 choices.forEach((f,i)=>{
  const b=el('button'),small=el('small');
  small.textContent=f.format+' · '+f.size;
  const prefix=current?.fieldView?'连播':'完整';
  b.append(single&&i>0?prefix+' · '+f.name.split(' ')[1]:f.name,small);b.onclick=()=>{if(version!==f)select(i)};
  $('#choices').append(b);
 });
 hold();download.showModal();select(0);
};
display();
