{
  const captions = [
    [1.04,1.74,'一！'], [2.2,2.95,'二！'],
    [3.22,3.93,'阿南，'], [4.05,5.41,'输了也没关系。'], [5.79,7.02,'记得回家吃饭。']
  ];
  const anan = {
    id:'anan', name:'阿南', roman:'ANAN', seal:'anan',
    tag:'重装 · 曼谷泰拳手', line:'还没数完。',
    bio:[
      '第一次上台前，妈妈蹲下来，把一根红绳系在阿南额头上。绳子正中缝着一朵小小的黄铜莲花。',
      '“阿南，输了也没关系。记得回家吃饭。”',
      '后来他拿了世界冠军。红绳断过几次，都是他自己缝的。每回倒地，他总会先用指尖扶正那朵莲花，再抬头看向对手。'
    ],
    wide:true, keepPosition:true, slowReplay:true, deepLinks:true,
    duration:'0:17.8', audio:'还没数完', art:'knee.jpg', face:'face.jpg',
    preview:'stage.mp4', mobile:'mobile.mp4', captions,
    showTitle:'还没数完', showKind:'终极技能',
    summary:'裁判数到二，阿南扶正额前的莲花，蹬地起身。三记快拳后，他沉肩转髋，一拳打出气浪，再接横肘、扫腿和腾空飞膝。',
    scenes:[
      {at:1.92,name:'扶正莲花',thumb:'lotus-thumb.jpg'},
      {at:6.92,name:'重拳',thumb:'power-thumb.jpg'},
      {at:13.22,name:'飞膝',thumb:'knee-thumb.jpg'}
    ],
    skills:[],
    files:[
      {name:'高清 1080p',src:'stage.mp4',size:'25.5 MB',format:'H.264'},
      {name:'超清 4K',src:'anan-4k.mp4',size:'31.2 MB',format:'HEVC'}
    ],
    listen:'听妈妈的声音',
    lines:[{name:'读秒 · 妈妈的声音',quote:'阿南，输了也没关系。记得回家吃饭。',src:'line.mp4',poster:'down.jpg',size:'2.3 MB',captions}],
    stills:[
      {name:'读秒',src:'down.jpg'}, {name:'妈妈的莲花',src:'lotus.jpg'},
      {name:'抬眼',src:'eyes.jpg'}, {name:'起势',src:'guard.jpg'},
      {name:'重拳',src:'power.jpg'}, {name:'飞膝',src:'knee.jpg'},
      {name:'收势',src:'stand.jpg'}, {name:'还没数完 · 分镜',src:'story.png'}
    ]
  };
  const sizes = {
    "clinch-4k.mp4": "12.2 MB",
    "clinch-mobile.mp4": "4.0 MB",
    "clinch-voice.mp4": "1.3 MB",
    "clinch.mp4": "10.4 MB",
    "combo-4k.mp4": "8.9 MB",
    "combo-mobile.mp4": "2.8 MB",
    "combo-voice.mp4": "0.9 MB",
    "combo.mp4": "7.4 MB",
    "guard-4k.mp4": "8.8 MB",
    "guard-mobile.mp4": "2.7 MB",
    "guard-voice.mp4": "1.4 MB",
    "guard.mp4": "7.1 MB",
    "knee-4k.mp4": "5.9 MB",
    "knee-mobile.mp4": "1.8 MB",
    "knee-voice.mp4": "0.6 MB",
    "knee.mp4": "5.0 MB",
    "reel-4k.mp4": "38.3 MB",
    "reel-mobile.mp4": "12.5 MB",
    "reel.mp4": "30.3 MB"
};

  const files = id => [['','高清 1080p','H.264'],['-4k','超清 4K','HEVC']].map(([suffix,name,format])=>{
    const file=id+suffix+'.mp4';
    return {name,format,src:'skills/'+file,size:sizes[file]};
  });
  const chapters = [0,4,7,10.75];
  const actions = [
    {id:'combo',name:'八极连击',kind:'普攻 · 连段',
     desc:'按住普攻，直拳起手，转身横击，扫腿后提膝击退敌人。想把人留在身边，可以在扫腿后接锁颈。',
     icon:'<path d="M6 19H18L26 10L47 16L28 22H20M8 30H25L34 25L46 30L30 35H15M15 42H32L39 39"/>',
     captions:[[.12,1.38,'跟上我的节奏。']]},
    {id:'knee',name:'破空膝',kind:'一技能 · 突进',
     desc:'朝准星方向蹬地飞膝，撞上首名敌人时停下并将其击退。落空后会向前滑行一段距离。',
     icon:'<path d="M5 38L26 12L41 9L32 37L24 42L28 23L13 39ZM41 18L50 15M40 24L48 26M21 10L10 22"/>',
     captions:[[.15,1.18,'还差一步？']]},
    {id:'guard',name:'铁壁',kind:'二技能 · 防御',
     desc:'按住抱架，左右格挡，再合臂承受正面火力。松手震开近身敌人。抱架时移动减慢，留意侧后方。',
     icon:'<path d="M27 6L45 12V25Q43 38 27 47Q11 38 9 25V12ZM16 17L31 35M38 17L23 35"/>',
     captions:[[.15,1.03,'这拳，'],[1.4,2.3,'我接。']]},
    {id:'clinch',name:'锁颈',kind:'三技能 · 控制',
     desc:'抓住一名近身敌人，连续两次顶膝，转身将他摔向选定的一侧。可以把突进者从队友身边带走。',
     icon:'<path d="M7 29Q4 7 29 8L38 14L27 18M47 25Q50 47 25 46L16 40L27 36"/><circle cx="27" cy="27" r="6"/>',
     captions:[[3.71,4.39,'好招！'],[4.68,5.74,'再来一次！']]}
  ];
  const mother=anan.lines.pop();
  anan.skills=actions.map((move,i)=>{
    const base='skills/'+move.id, art=base+'.jpg';
    const voiceIndex=anan.lines.push({name:move.name,quote:move.captions.map(c=>c[2]).join(''),src:base+'-voice.mp4',
      poster:art,size:sizes[move.id+'-voice.mp4'],captions:move.captions.map(([a,b,q])=>[a-(i===3?3.53:0),b-(i===3?3.53:0),q])})-1;
    return {...move,voiceIndex,art,poster:art,src:base+'.mp4',mobile:base+'-mobile.mp4',files:files(move.id)};
  });
  anan.stills.unshift(...anan.skills.map(s=>({name:s.name,src:s.art})));
  anan.listen='听妈妈的声音';
  anan.lines.push(mother);
  anan.overviewSkill=4;
  anan.stillLabel='大图';
  anan.skills.push({id:'count',name:anan.showTitle,label:'还没数完',kind:anan.showKind,desc:anan.summary,
    src:anan.preview,mobile:anan.mobile,art:anan.art,poster:anan.art,scenes:anan.scenes,captions,files:anan.files,voiceIndex:4,
    icon:'<path d="M27 45Q7 43 5 19Q22 20 27 45Q32 20 49 19Q47 43 27 45ZM16 21Q17 14 27 6Q37 14 38 21M27 16V39M16 48H38"/>'});
  anan.reel={label:'守擂 · 四段连播',name:'守擂 · 四段连播',chapters,poster:'skills/combo.jpg',src:'skills/reel.mp4',
    mobile:'skills/reel-mobile.mp4',files:files('reel'),captions:actions.flatMap((s,i)=>s.captions.map(([a,b,q])=>[a+chapters[i],b+chapters[i],q]))};
  window.HEROES.push(anan);
}
