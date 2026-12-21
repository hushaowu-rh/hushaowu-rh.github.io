{
const downloadFile=(src,name,format='H.264')=>({name,src,format,size:files[src]});
const files={
  "mobile.mp4": "5.0 MB",
  "rowan-4k.mp4": "50.6 MB",
  "rowan-clean-4k.mp4": "49.2 MB",
  "rowan.mp4": "13.8 MB",
  "skills/bloom-4k.mp4": "18.4 MB",
  "skills/bloom-mobile.mp4": "2.0 MB",
  "skills/bloom-stage.mp4": "6.3 MB",
  "skills/bloom.mp4": "6.3 MB",
  "skills/heal-4k.mp4": "22.3 MB",
  "skills/heal-mobile.mp4": "2.3 MB",
  "skills/heal-stage.mp4": "7.3 MB",
  "skills/heal.mp4": "7.3 MB",
  "skills/pollen-4k.mp4": "33.3 MB",
  "skills/pollen-mobile.mp4": "2.8 MB",
  "skills/pollen-stage.mp4": "8.9 MB",
  "skills/pollen.mp4": "8.9 MB",
  "skills/reel-mobile.mp4": "12.1 MB",
  "skills/reel-stage.mp4": "36.4 MB",
  "skills/reel.mp4": "36.3 MB",
  "skills/voice-bloom.mp4": "0.7 MB",
  "skills/voice-heal.mp4": "0.5 MB",
  "skills/voice-pollen.mp4": "1.4 MB",
  "stage.mp4": "13.9 MB",
  "whisper.mp4": "0.6 MB"
};
const story=[
 '罗温的马甲上有两枝绯红石南。衣摆上那枝是绣的。口袋里那枝，他每天清晨都换。',
 '在苏格兰高地，罗温花了整整一个夏天，把眠月蝶振翅的节拍记进手账。他照着手账，用祖父留下的风笛吹了一遍。曲子将尽，他故意漏掉最后一个音。蝶翼轻颤，替他补上了。',
 '如今，队友们也听懂了他的曲子。要是有人落在后头，罗温就把最后一小节再吹一遍。'
];
const lines=[
 {name:'初绽', quote:'慢慢呼吸。', src:'skills/voice-heal.mp4', poster:'skills/heal.jpg', captions:[[0.1,1.36,0]]},
 {name:'盛放', quote:'风会送你一程。', src:'skills/voice-bloom.mp4', poster:'skills/bloom.jpg', captions:[[0.19,1.61,1]]},
 {name:'蝶蚀', quote:'你的影子……慢了一拍。', src:'skills/voice-pollen.mp4', poster:'skills/pollen.jpg', captions:[[0.14,1.27,'你的影子……'],[1.68,2.95,'慢了一拍。']]},
 {name:'高地夜曲', quote:'嘘……它们要入梦了。', src:'whisper.mp4', poster:'hero.jpg', captions:[[0.1,0.88,'嘘……'],[1.14,2.58,'它们要入梦了。']]}
].map(line=>({...line,size:files[line.src]}));
const nightFiles=[downloadFile('rowan.mp4','高清 1080p'),downloadFile('rowan-4k.mp4','超清 4K','HEVC'),downloadFile('stage.mp4','无界面 1080p'),downloadFile('rowan-clean-4k.mp4','无界面 4K','HEVC')];
const skills=[
 {id:'heal',kind:'治疗',desc:'白色石南花落在队友胸前，立即为其恢复生命。随后花心轻颤，再送去两次治疗。',captions:[[0.55,1.86,0]],icon:'<path d="M10 44C24 40 10 21 27 21M19 34Q22 32 24 29M18 29Q15 21 8 24M8 24L5 30Q9 34 11 30ZM28 21Q32 12 26 6Q23 17 28 21Q23 16 15 10Q15 21 28 21Q16 22 17 18M30 21Q37 13 45 14Q42 22 30 21Q39 22 43 29Q32 29 30 21Q29 30 23 33Q22 27 28 21M32 37Q32 34 36 32Q37 35 40 37Q42 43 36 44Q30 43 32 37Z"/><path d="M10 44L6 40M13 40Q16 35 8 35"/>'},
 {id:'bloom',kind:'增益',desc:'三朵石南花乘风追上队友。花瓣绕上脚踝与手腕，提升移动速度和攻击速度。',captions:[[0.48,1.99,1]],icon:'<path d="M5 35C16 35 17 30 24 28Q26 13 38 9Q35 18 27 26Q39 17 48 21Q41 27 27 28Q40 30 42 36Q35 38 25 29Q18 24 15 15Q23 17 24 25M8 40C24 39 18 33 31 35M15 45Q31 44 33 40M4 29Q9 29 13 26"/>'},
 {id:'pollen',kind:'伤害 · 减益',desc:'三只眠月蝶绕敌而飞，骤然合拢。蝶群幻灭时造成范围伤害，胸前的月牙印记使敌人易伤，缠在脚踝的蝶粉使其减速。',captions:[[3.91,5.04,'你的影子……'],[6.01,7.24,'慢了一拍。']],icon:'<path d="M6 32C17 18 24 5 45 8Q30 15 28 25Q36 24 42 20C37 33 17 28 23 46Q14 40 17 32L6 32ZM11 27L6 21M14 24L12 17M28 34Q30 41 44 41M33 32Q39 37 50 33M27 18Q21 21 24 25M12 36L5 42"/>'},
 {id:'night',kind:'终极技能',desc:'笛声渐远，蝶影中的敌人逐渐减速。眠月蝶双翼上的眼纹闭合时，仍在范围内的敌人陷入沉睡，受到直接伤害便会惊醒。',captions:[[0.36,1.12,'嘘……'],[1.39,2.94,'它们要入梦了。']],icon:'<path d="M27 23Q18 10 5 12Q7 25 17 28Q10 37 22 39L16 46Q26 43 27 28Q28 43 38 46L32 39Q44 37 37 28Q47 25 49 12Q36 10 27 23ZM12 20Q16 26 21 22M42 20Q38 26 33 22M24 34L19 31M30 34L35 31M27 23Q27 16 31 13M27 23Q27 16 23 13"/><path fill="currentColor" stroke="none" d="M28 4A5 5 0 1 0 33 11Q26 12 28 4"/>'}
].map((s,i)=>{
 const f='skills/'+s.id,night=s.id==='night';
 return {...s,voiceIndex:i,name:lines[i].name,art:night?'open.jpg':f+'.jpg',poster:night?'hero.jpg':f+'.jpg',
  play4k:night?undefined:f+'-stage-4k.mp4',hevcCodec:night?undefined:'hvc1.2.4.H150.90',
  src:night?'stage.mp4':f+'-stage.mp4',mobile:night?'mobile.mp4':f+'-mobile.mp4',
  files:night?nightFiles:[downloadFile(f+'.mp4','高清 1080p'),downloadFile(f+'-4k.mp4','超清 4K','HEVC'),downloadFile(f+'-stage.mp4','无界面 1080p'),downloadFile(f+'-mobile.mp4','无界面 720p')]};
});
const chapters=[0,144/24,266/24,446/24];
const reel={
 name:'花与蝶', label:'四技连播', src:'skills/reel-stage.mp4', mobile:'skills/reel-mobile.mp4',poster:'hero.jpg',chapters,
 captions:skills.flatMap((s,i)=>s.captions.map(([a,b,line])=>[a+chapters[i],b+chapters[i],line])),
 files:[downloadFile('skills/reel.mp4','四技 · 1080p'),downloadFile('skills/reel-mobile.mp4','无界面 720p')]
};
window.HEROES.push({
 id:'rowan',name:'罗温',roman:'ROWAN',seal:'rowan',line:'最后一个音，留给它。',tag:'辅助 · 高地的少年生物学家',
 bio:story,passive:{name:'传粉',desc:'眠月蝶掠过盛开的石南花时会带走花粉。携粉的蝶命中敌人时，也会为附近的队友恢复生命。'},
 wide:true,keepPosition:true,slowReplay:true,deepLinks:true,duration:'0:14',
 art:'hero.jpg',face:'face.jpg',preview:'stage.mp4',mobile:'mobile.mp4',
 showTitle:skills[3].name,showKind:skills[3].kind,summary:skills[3].desc,captions:skills[3].captions,
 revisions:Object.fromEntries(['face.jpg','hero.jpg','portrait.jpg','mobile.mp4','stage.mp4','whisper.mp4','rowan.mp4','rowan-4k.mp4','rowan-clean-4k.mp4','lift-thumb.jpg','open-thumb.jpg','sleep-thumb.jpg','lift.jpg','open.jpg','song.jpg','return.jpg','sleep.jpg'].map(file=>[file,'heather2'])),
 scenes:[{at:.92,name:'起蝶',thumb:'lift-thumb.jpg'},{at:6.66,name:'展翼',thumb:'open-thumb.jpg'},{at:8.29,name:'入梦',thumb:'sleep-thumb.jpg'}],
 stills:[{name:'罗温',src:'portrait.jpg'},{name:'湖畔手账',src:'hero.jpg'},...skills.map(s=>({name:s.name,src:s.art})),{name:'眼纹闭合',src:'sleep.jpg'},{name:'归页',src:'return.jpg'}],
 stillLabel:'大图',listen:'听罗温的低语',files:nightFiles,skills,lines,reel
});
}
