{
  const captions = [
    [1.04,1.74,'一！'], [2.2,2.95,'二！'],
    [3.22,3.93,'阿南，'], [4.05,5.41,'输了也没关系。'], [5.79,7.02,'记得回家吃饭。']
  ];
  window.HEROES.push({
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
  });
}
