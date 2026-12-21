{
  const captions = [[72/24,100/24,'痛快！'],[408/24,421/24,'哈！']];
  window.HEROES.push({
    id:'naran', name:'娜仁', roman:'NARAN', seal:'naran',
    tag:'重装 · 蒙古摔跤冠军', line:'痛快！',
    bio:[
      '娜仁在草原上长大。她从马背上学会甩索，从摔跤场上学会等对手先动重心。',
      '她给圆盾装了一只钢环。弯钩扣进去，左手一松，原本护在身前的盾就成了她手里的流星锤。',
      '这位摔跤冠军也有拔河输掉的时候。小羊「勇士」咬住她的辫子，她就乖乖低下头，等它松口。'
    ],
    wide:true, keepPosition:true, slowReplay:true, deepLinks:true,
    duration:'0:20.7', audio:'震天撼地 · 重击版', art:'hero.jpg', face:'face.jpg',
    preview:'stage.mp4', hevcCodec:'hvc1.2.4.H150.90', mobile:'mobile.mp4', captions,
    showTitle:'震天撼地', showKind:'终极技能',
    summary:'无需锁定目标。娜仁收钩扣住盾环，向前盾击，借势抡起圆盾横扫四周，最后跃起砸地，击飞落点附近的敌人。',
    scenes:[
      {at:0,name:'烈酒',thumb:'drink-thumb.jpg'},
      {at:84/24,name:'出钩',thumb:'cast-thumb.jpg'},
      {at:163/24,name:'扣盾',thumb:'lock-thumb.jpg'},
      {at:237/24,name:'盾击',thumb:'bash-thumb.jpg'},
      {at:284/24,name:'旋盾',thumb:'spin-thumb.jpg'},
      {at:374/24,name:'撼地',thumb:'strike-thumb.jpg'}
    ],
    skills:[],
    files:[
      {name:'高清 1080p',src:'stage.mp4',size:'61.6 MB',format:'H.264'},
      {name:'超清 4K',src:'naran-4k.mp4',size:'88.7 MB',format:'HEVC'}
    ],
    listen:'听娜仁的战吼',
    lines:[
      {name:'烈酒',quote:'痛快！',src:'toast.mp4',poster:'flask.jpg',size:'2.5 MB',captions:[[1,52/24,'痛快！']]},
      {name:'撼地',quote:'哈！',src:'shout.mp4',poster:'apex.jpg',size:'2.7 MB',captions:[[1,37/24,'哈！']]}
    ],
    stills:[
      {name:'蓝衣赤缰',src:'ready.jpg'},{name:'出钩',src:'cast.jpg'},
      {name:'赤缰钩盾',src:'gear.jpg'},{name:'举壶',src:'flask.jpg'},
      {name:'起势',src:'hero.jpg'},{name:'钩尖入环',src:'hook.jpg'},
      {name:'横扫',src:'sweep.jpg'},{name:'腾空',src:'apex.jpg'},
      {name:'重击',src:'crash.jpg'},{name:'收盾',src:'return.jpg'}
    ]
  });
}
