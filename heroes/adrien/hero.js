{
  const files = [
    { name:'高清 1080p', src:'zero.mp4', format:'H.264' },
    { name:'超清 4K', src:'zero-4k.mp4', format:'HEVC' },
    { name:'无界面 1080p', src:'stage.mp4', format:'H.264' },
    { name:'无界面 720p', src:'mobile.mp4', format:'H.264' }
  ];
  const rushFiles = [
    { name:'高清 1080p', src:'rush.mp4', format:'H.264' },
    { name:'超清 4K', src:'rush-4k.mp4', format:'HEVC' }
  ];
  const lines = [
    { name:'零刻', quote:'别眨眼。', src:'voice.mp4', poster:'hero.jpg', captions:[[.49,1.38,0]] }
  ];
  const sizes = {
    "mobile.mp4": "7.3 MB",
    "rush-4k.mp4": "31.9 MB",
    "rush.mp4": "11.4 MB",
    "stage.mp4": "18.8 MB",
    "voice.mp4": "1.0 MB",
    "zero-4k.mp4": "71.9 MB",
    "zero.mp4": "27.0 MB"
  };
  for (const f of [...files,...rushFiles,...lines]) f.size = sizes[f.src];
  const scenes = [
    {at:.88, name:'戴罩', thumb:'mask-thumb.jpg'},
    {at:2.25, name:'闪刺', thumb:'rush-thumb.jpg'},
    {at:8.12, name:'收剑礼', thumb:'salute-thumb.jpg'}
  ];
  const summary = '护手上的三盏灯依次亮起。阿德里安连续变向穿刺，最后一剑迎面而来。剑身与面罩上的红光交成十字，计时归零。';
  const captions = [[1.1,1.94,0]];
  window.HEROES.push({
    id:'adrien', name:'阿德里安', roman:'ADRIEN', seal:'adrien',
    line:'别眨眼。', tag:'突击 · 法国击剑冠军',
    bio:[
      '阿德里安第一次拿下世界冠军时，领奖服的袖口露出了一只白兔。记者问那是不是他的幸运符。',
      '“耳朵折反了。”他盯着照片看了很久。',
      '那是他最喜欢的一部日本漫画里的角色。赛季一结束，他就会把餐桌腾出来，摊开纸样，亲手缝好去漫展穿的每一件衣服。如今，那只折耳兔挂在他的腰间。'
    ],
    wide:true, keepPosition:true, slowReplay:true, deepLinks:true,
    art:'hero.jpg', face:'face.jpg', preview:'stage.mp4', mobile:'mobile.mp4',
    duration:'0:11.5', showTitle:'零刻', showKind:'终极技能', summary, captions, scenes,
    files, lines, listen:'听他说', stillLabel:'大图', overviewSkill:0,
    skills:[
      {
        id:'zero', name:'零刻', label:'完整演出', kind:'终极技能', desc:summary,
        src:'stage.mp4', mobile:'mobile.mp4', art:'salute.jpg', poster:'hero.jpg',
        scenes, captions, files,
        icon:'<path d="M27 4L31 31L27 34L23 31Z M15 35Q27 26 39 35Q27 42 15 35Z M27 39V50"/><path d="M5 22H49" stroke="#ff8388"/><path d="M27 18L31 22L27 26L23 22Z" fill="#ef3555"/>'
      },
      {
        id:'rush', name:'连续闪刺', label:'纯动作', kind:'零刻 · 4.5 秒',
        desc:'八次变向，远近交错。打开半速回放，可以看清每次折返时，银发和燕尾怎样追上他的脚步。',
        src:'rush.mp4', mobile:'rush-mobile.mp4', art:'rush.jpg', poster:'rush.jpg', files:rushFiles,
        icon:'<path d="M4 38L43 9L31 25L16 36L24 40L7 47L11 37Z M5 26L24 12 M28 42L48 25"/><path d="M41 4L44 10L51 11L45 14L44 20L41 14L35 13L40 10Z" fill="#f65563" stroke="none"/>'
      }
    ],
    stills:[
      {name:'黑红礼服',src:'portrait.jpg'},{name:'巴黎剑道',src:'hero.jpg'},
      {name:'面罩',src:'mask.jpg'},{name:'起势',src:'stance.jpg'},
      {name:'折返',src:'rush.jpg'},{name:'迎面一刺',src:'point.jpg'},
      {name:'收剑礼',src:'salute.jpg'}
    ]
  });
}
