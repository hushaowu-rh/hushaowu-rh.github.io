{
const kikyo = {
  id: 'kikyo',
  name: '桔梗',
  roman: 'KIKYO',
  seal: 'kikyo',
  line: '一伞听雨，万象为棋。',
  tag: '远程法师 · 雨夜棋师',
  bio: [
    '桔梗只在雨天开馆。来客在廊下等她，往往先听见棋子落下的声音。走近了才发现，那是雨打在伞骨上。',
    '她最喜欢看对手找到活路的那一刻。有人刚露出笑意，她便把伞沿压低几分，藏起自己的笑。',
    '那天夜里，湖上黑白各有八子，只剩同一口气。桔梗执黑，轻轻一落。八颗白子消失时，满湖的浪正悬在半空。'
  ],
  wide: true,
  keepPosition: true,
  slowReplay: true,
  deepLinks: true,
  duration: '0:15',
  art: 'hero.jpg',
  face: 'face.jpg',
  preview: 'stage.mp4',
  mobile: 'mobile.mp4',
  showTitle: '入局',
  showKind: '终极技能',
  summary: '桔梗撑伞凌空，以湖为盘。黑白两方争最后一口气。她落子提去八颗白子，救回八颗黑子，激起的巨浪对范围内的敌人造成伤害与眩晕。',
  scenes: [
    { at: 2.72, name: '腾空', thumb: 'rise-thumb.jpg' },
    { at: 6.58, name: '对杀', thumb: 'atari-thumb.jpg' },
    { at: 7.92, name: '提子', thumb: 'take-thumb.jpg' }
  ],
  files: [
    { name: '高清 1080p', src: 'kikyo.mp4', size: '16.0 MB', format: 'H.264' },
    { name: '超清 4K', src: 'kikyo-4k.mp4', size: '87.5 MB', format: 'HEVC' },
    { name: '无界面 1080p', src: 'stage.mp4', size: '20.7 MB', format: 'H.264' },
    { name: '无界面 4K', src: 'kikyo-clean-4k.mp4', size: '87.1 MB', format: 'HEVC' }
  ],
  stills: [
    { name: '藤花 · 微光', src: 'portrait.jpg' },
    { name: '月蚀', src: 'hero.jpg' },
    { name: '执黑', src: 'study.jpg' },
    { name: '渡月', src: 'skills/flight.jpg' },
    { name: '飞子', src: 'skills/stone.jpg' },
    { name: '布阵', src: 'skills/lattice.jpg' },
    { name: '留印', src: 'skills/trail.jpg' },
    { name: '追踪', src: 'skills/pursuit.jpg' },
    { name: '凌空', src: 'rise.jpg' },
    { name: '最后一气', src: 'atari.jpg' },
    { name: '提子', src: 'take.jpg' },
    { name: '凝潮', src: 'wave.jpg' }
  ],
  overviewSkill: 3,
  stillLabel: '大图',
  listen: '听她落子',
  lines: [
    { name: '入局', quote: '落子之前，你已入局。', src: 'line.mp4', size: '2.3 MB', poster: 'study.jpg',
      captions: [[0.45, 1.83, '落子之前，'], [2.06, 3.45, '你已入局。']] }
  ],
  captions: [[0.78, 2.23, '落子之前，'], [6.54, 7.88, '你已入局。']]
};
const sizes = {
  "skills/flight-4k.mp4": "15.4 MB",
  "skills/flight-mobile.mp4": "1.5 MB",
  "skills/flight-stage.mp4": "5.4 MB",
  "skills/flight-voice.mp4": "1.0 MB",
  "skills/flight.mp4": "5.4 MB",
  "skills/reel-mobile.mp4": "10.5 MB",
  "skills/reel-stage.mp4": "39.7 MB",
  "skills/reel.mp4": "35.1 MB",
  "skills/stone-4k.mp4": "17.0 MB",
  "skills/stone-mobile.mp4": "1.6 MB",
  "skills/stone-stage.mp4": "5.4 MB",
  "skills/stone-voice.mp4": "1.8 MB",
  "skills/stone.mp4": "5.4 MB",
  "skills/trail-4k.mp4": "34.0 MB",
  "skills/trail-mobile.mp4": "2.5 MB",
  "skills/trail-stage.mp4": "8.6 MB",
  "skills/trail-voice.mp4": "1.4 MB",
  "skills/trail.mp4": "8.6 MB"
};
const file = (name,src,format='H.264') => ({name,src,format,size:sizes[src]});
const moves = [
  {id:'flight', name:'渡月', kind:'飞行位移', quote:'借一阵风。',
   desc:'桔梗旋伞借风，贴水飞向另一座石台。伞面回正，她便轻点水面，稳稳落地。',
   captions:[[.25,1.43,0]], voice:[[.11,1.30,0]], icon:'<path d="M5 27Q8 11 27 11T49 27Q43 23 38 27Q32 23 27 27Q22 23 16 27Q11 23 5 27ZM27 8V32M16 26Q18 13 27 11Q36 13 38 26M4 35H30Q36 34 35 31M11 41H35Q44 41 43 34M19 46H32"/>'},
  {id:'stone', name:'飞子', kind:'远程攻击', quote:'这一手，接好了。',
   desc:'桔梗拈起黑子，屈指轻弹。棋子掠过水面，在落点迸开一圈墨浪，造成伤害。',
   captions:[[.25,1.12,'这一手，'],[1.22,2.36,'接好了。']], voice:[[.15,1.16,'这一手，'],[1.36,2.44,'接好了。']], icon:'<g transform="rotate(-24 27 27)"><ellipse cx="34" cy="25" rx="14" ry="10"/><path d="M20 25V29C20 43 48 43 48 29V25M27 22Q31 18 37 19M4 22H15M6 28H12M2 34H17M8 40H24"/></g>'},
  {id:'trail', name:'留印', kind:'追踪陷阱', quote:'找到你了。',
   desc:'四颗黑子各镇一角，布下五路棋局。敌人踏入时，棋盘隐去，金色印记仍跟着他，显露行踪。',
   captions:[[4.8,6.28,2]], voice:[[.19,1.65,2]], icon:'<path d="M10 20V10H20M34 10H44V20M10 34V44H20M34 44H44V34M5 27Q27 3 49 27Q27 51 5 27Z"/><circle cx="27" cy="27" r="8"/><circle cx="27" cy="27" r="3" fill="currentColor"/>'}
];
kikyo.skills=moves.map(({id,name,kind,desc,icon,captions},voiceIndex)=>{
  const f='skills/'+id;
  return {id,name,kind,desc,icon,captions,voiceIndex,poster:'hero.jpg',art:f+'.jpg',
    src:f+'-stage.mp4',play4k:f+'-stage-4k.mp4',hevcCodec:'hvc1.2.4.H150.90',mobile:f+'-mobile.mp4',
    files:[file('高清 1080p',f+'.mp4'),file('超清 4K',f+'-4k.mp4','HEVC'),
           file('无界面 1080p',f+'-stage.mp4'),file('无界面 720p',f+'-mobile.mp4')]};
});
kikyo.lines.unshift(...moves.map(({id,name,quote,voice})=>{
  const src='skills/'+id+'-voice.mp4';
  return {name,quote,src,size:sizes[src],poster:'skills/'+id+'.jpg',captions:voice};
}));
kikyo.skills.push({
  id:'last',name:kikyo.showTitle,kind:kikyo.showKind,desc:kikyo.summary,voiceIndex:3,
  src:kikyo.preview,mobile:kikyo.mobile,art:'wave.jpg',poster:kikyo.art,
  files:kikyo.files,scenes:kikyo.scenes,captions:kikyo.captions,
  icon:'<path d="M6 27L27 15L48 27L27 40ZM16 21L37 34M17 34L38 21M6 33L27 46L48 33"/><ellipse cx="27" cy="14" rx="9" ry="5" fill="currentColor"/><path d="M27 6V3M40 11L44 7M14 11L10 7"/>'
});
const chapters=[0,102/24,206/24,377/24];
kikyo.reel={
  name:'雨夜四技', label:'四技连播', chapters,
  src:'skills/reel-stage.mp4', mobile:'skills/reel-mobile.mp4',poster:kikyo.art,
  captions:kikyo.skills.flatMap((skill,i)=>skill.captions.map(([a,b,line])=>[a+chapters[i],b+chapters[i],line])),
  files:[file('四技 · 1080p','skills/reel.mp4'),file('无界面 1080p','skills/reel-stage.mp4'),file('无界面 720p','skills/reel-mobile.mp4')]
};
window.HEROES.push(kikyo);
}
