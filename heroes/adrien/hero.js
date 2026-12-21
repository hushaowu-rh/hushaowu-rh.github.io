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
    { name:'零刻', quote:'别眨眼。', src:'voice.mp4', poster:'hero.jpg', captions:[[.49,1.38,0]] },
    { name:'三连刺', quote:'一、二……第三分。', src:'skills/point-voice.mp4', poster:'skills/point.jpg',
      captions:[[.20,.54,'一。'],[.66,1.10,'二。'],[1.59,2.32,'第三分。']] },
    { name:'蓄力穿刺', quote:'先走一步。', src:'skills/advance-voice.mp4', poster:'skills/advance.jpg', captions:[[.31,1.07,2]] },
    { name:'还击', quote:'原样奉还。', src:'skills/return-voice.mp4', poster:'skills/return.jpg', captions:[[.25,1.32,3]] }
  ];
  const sizes = {
    "mobile.mp4": "7.3 MB",
    "rush-4k.mp4": "31.9 MB",
    "rush.mp4": "11.4 MB",
    "skills/advance-4k.mp4": "19.1 MB",
    "skills/advance-voice.mp4": "1.0 MB",
    "skills/advance.mp4": "8.3 MB",
    "skills/point-4k.mp4": "15.0 MB",
    "skills/point-voice.mp4": "1.6 MB",
    "skills/point.mp4": "6.7 MB",
    "skills/reel-4k.mp4": "49.2 MB",
    "skills/reel.mp4": "21.8 MB",
    "skills/return-4k.mp4": "15.1 MB",
    "skills/return-voice.mp4": "1.0 MB",
    "skills/return.mp4": "6.7 MB",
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
  const clips = id => [
    {name:'高清 1080p', src:'skills/'+id+'.mp4', format:'H.264'},
    {name:'超清 4K', src:'skills/'+id+'-4k.mp4', format:'HEVC'}
  ].map(file => ({...file, size:sizes[file.src]}));
  const moves = [
    {
      id:'point', name:'三连刺', kind:'连击',
      desc:'前两剑快速连刺，稍停一拍，第三剑重刺，剑光贯穿一线上的敌人。',
      icon:'<path d="M7 21L30 11L19 20ZM11 34L48 17L27 34L16 36ZM21 43L43 34L31 43Z"/><path d="M38 4V15M32 10H44"/>', captions:lines[1].captions
    },
    {
      id:'advance', name:'蓄力穿刺', kind:'突进',
      desc:'按住蓄力，松开后向瞄准的方向突进，穿过沿途的敌人。蓄力越久，突进越远。',
      icon:'<path d="M6 19H23L31 27L23 35H6M6 27H23M22 9L45 27L22 45M41 17L49 27L41 37"/>', captions:lines[2].captions
    },
    {
      id:'return', name:'还击', kind:'反制',
      desc:'截住迎面而来的第一发远程攻击。护手由蓝转红时，可以重新瞄准，随后向准星所指的方向送出强化剑光。',
      icon:'<path d="M36 7Q48 29 30 47L25 43Q37 29 36 7ZM10 9L29 22L25 24ZM6 40L16 26L22 36ZM13 33L29 24"/><path d="M15 16V26M10 21H20"/>', captions:[[.91,1.98,3]]
    }
  ].map((s,i)=>{
    const base='skills/'+s.id;
    return {...s, art:base+'.jpg', poster:base+'.jpg', src:base+'.mp4',
      mobile:base+'-mobile.mp4', files:clips(s.id), voiceIndex:i+1};
  });
  const chapters = [0,72/24,150/24];
  const reel = {
    name:'剑礼 · 三技连播', label:'三技连播', chapters,
    src:'skills/reel.mp4', mobile:'skills/reel-mobile.mp4',
    poster:moves[0].poster, files:clips('reel'),
    captions:moves.flatMap((s,i)=>s.captions.map(([a,b,line])=>[a+chapters[i],b+chapters[i],line]))
  };
  window.HEROES.push({
    id:'adrien', name:'阿德里安', roman:'ADRIEN', seal:'adrien',
    line:'别眨眼。', tag:'突击 · 法国击剑冠军',
    bio:[
      '阿德里安第一次拿下世界冠军时，领奖服的袖口露出了一只白兔。记者问那是不是他的幸运符。',
      '“耳朵折反了。”他盯着照片看了很久。',
      '那是他最喜欢的一部日本漫画里的角色。赛季一结束，他就会把餐桌腾出来，摊开纸样，亲手缝好去漫展穿的每一件衣服。如今，那只折耳兔挂在他的腰间。'
    ],
    wide:true, keepPosition:true, slowReplay:true, deepLinks:true,
    art:'hero.jpg', face:'face.jpg', preview:'stage.mp4', play4k:'stage-4k.mp4', hevcCodec:'hvc1.2.4.H150.90', mobile:'mobile.mp4',
    duration:'0:11.5', showTitle:'零刻', showKind:'终极技能', summary, captions, scenes,
    files, lines, listen:'听他说', stillLabel:'大图', overviewSkill:moves.length, reel,
    skills:[
      ...moves,
      {
        id:'zero', name:'零刻', kind:'终极技能', desc:summary,
        src:'stage.mp4', mobile:'mobile.mp4', art:'salute.jpg', poster:'hero.jpg',
        scenes, captions, files,
        icon:'<path d="M27 4L31 31L27 34L23 31Z M15 35Q27 26 39 35Q27 42 15 35Z M27 39V50"/><path d="M5 22H49" stroke="#ff8388"/><path d="M27 18L31 22L27 26L23 22Z" fill="#ef3555"/>'
      },
      {
        id:'rush', name:'连续闪刺', label:'大招纯动作', replay:true, kind:'零刻 · 4.5 秒',
        desc:'八次变向，远近交错。打开半速回放，可以看清每次折返时，银发和燕尾怎样追上他的脚步。',
        src:'rush.mp4', mobile:'rush-mobile.mp4', art:'rush.jpg', poster:'rush.jpg', files:rushFiles,
        icon:'<path d="M4 38L43 9L31 25L16 36L24 40L7 47L11 37Z M5 26L24 12 M28 42L48 25"/><path d="M41 4L44 10L51 11L45 14L44 20L41 14L35 13L40 10Z" fill="#f65563" stroke="none"/>'
      }
    ],
    stills:[
      {name:'黑红礼服',src:'portrait.jpg'},{name:'巴黎剑道',src:'hero.jpg'},
      ...moves.map(s=>({name:s.name,src:s.art})),
      {name:'面罩',src:'mask.jpg'},{name:'起势',src:'stance.jpg'},
      {name:'折返',src:'rush.jpg'},{name:'迎面一刺',src:'point.jpg'},
      {name:'收剑礼',src:'salute.jpg'}
    ]
  });
}
