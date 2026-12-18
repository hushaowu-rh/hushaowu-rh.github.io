{
  const captions = [
    [0.43,1.65,'队长，几发？'],
    [3.44,4.27,'六发？！'],
    [4.88,5.96,'收到，长官！']
  ];
  window.HEROES.push({
    id:'tama', name:'塔马', roman:'TAMA & CAPTAIN', seal:'tama',
    tag:'远程治疗 · 新西兰毛利救援员', line:'收到，长官！',
    bio:[
      '塔马出海救援时，船上总有一只小海鸥跟着他。它爱窝在他的卷发里，风浪再大也不肯挪窝。',
      '后来，塔马在背后的救生圈上装了软垫、摇杆和一对小踏板。第一次试炮，他刚问完“队长，几发？”，六盏灯就全亮了。',
      '从那天起，塔马一直管它叫队长。至于那副圆墨镜，现在也归队长了。'
    ],
    wide:true, keepPosition:true, slowReplay:true, deepLinks:true,
    duration:'0:16.7', audio:'听我指挥', art:'hero.jpg', face:'face.jpg',
    preview:'stage.mp4', mobile:'mobile.mp4', captions,
    showTitle:'听我指挥', showKind:'终极技能',
    summary:'队长轻踩踏板，塔马向空中齐射六枚医疗弹。药剂在上空散开，化作治疗雨，持续为范围内的队友恢复生命。无需锁定目标。',
    scenes:[
      {at:1.84,name:'队长下令',thumb:'order-thumb.jpg'},
      {at:6.45,name:'六发齐射',thumb:'salvo-thumb.jpg'},
      {at:13.67,name:'墨镜彩蛋',thumb:'glasses-thumb.jpg'}
    ],
    skills:[],
    files:[
      {name:'高清 1080p',src:'stage.mp4',size:'40.8 MB',format:'H.264'},
      {name:'超清 4K',src:'tama-4k.mp4',size:'79.5 MB',format:'HEVC'}
    ],
    listen:'听塔马报到',
    lines:[{name:'听我指挥',quote:'队长，几发？六发？！收到，长官！',src:'voice.mp4',poster:'hero.jpg',size:'5.3 MB',captions}],
    stills:[
      {name:'队长带路',src:'run.jpg'}, {name:'还我墨镜',src:'shade.jpg'},
      {name:'救生圈指挥台',src:'captain.jpg'}, {name:'后坐力',src:'recoil.jpg'},
      {name:'六发齐射',src:'volley.jpg'}, {name:'听候命令',src:'hero.jpg'},
      {name:'轻踩踏板',src:'order.jpg'}, {name:'起飞',src:'salvo.jpg'},
      {name:'治疗雨',src:'rain.jpg'}, {name:'新主人',src:'glasses.jpg'}
    ]
  });
}
