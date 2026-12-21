window.HEROES.push({
  id: 'qinghe',
  name: '青鹤',
  roman: 'QING HE',
  seal: 'qinghe',
  line: '风止，鹤归。',
  tag: '少林门下 · 青鹤',
  bio: [
    '小时候，青鹤把一段少林功夫的录像看了几百遍。后来他背上行囊，漂洋过海，到嵩山拜了师。',
    '山上起风时，他最爱在银杏树下练棍。满院的叶子随他起舞。等最后一片落进掌心，他才肯收功。'
  ],
  wide: true,
  keepPosition: true,
  slowReplay: true,
  deepLinks: true,
  duration: '0:14',
  art: 'hero.jpg',
  face: 'face.jpg',
  preview:'stage.mp4', play4k:'stage-4k.mp4', previewCodec:'hvc1.2.4.H150.90',
  mobile: 'mobile.mp4',
  showTitle: '鹤归',
  showKind: '终极技能',
  summary: '棍影划圆，披风上的鹤纹亮起。棍端一点，白鹤破水展翼，掠过石台，化作银线收回披风。',
  scenes: [
    { at: 3.65, name: '起势', thumb: 'arc-thumb.jpg' },
    { at: 5.34, name: '展翼', thumb: 'wings-thumb.jpg' },
    { at: 9.55, name: '收势', thumb: 'rest-thumb.jpg' }
  ],
  files: [
    { name: '高清 1080p', src: 'qinghe.mp4', size: '11.0 MB', format: 'H.264' },
    { name: '超清 4K', src: 'qinghe-4k.mp4', size: '40.4 MB', format: 'HEVC' }
  ],
  stills: [
    { name: '听风', src: 'hero.jpg' },
    { name: '旋身', src: 'lift.jpg' },
    { name: '鹤归', src: 'wings.jpg' },
    { name: '落叶', src: 'rest.jpg' },
    { name: '掠', src: 'skills/lue.jpg' },
    { name: '翻', src: 'skills/fan.jpg' },
    { name: '追', src: 'skills/zhui.jpg' }
  ],
  stillLabel: '大图',
  reel: {
    name: '掠 · 翻 · 追', label: '三技连播',
    src: 'skills/reel.mp4', mobile: 'skills/reel-mobile.mp4', poster: 'skills/lue.jpg',
    chapters: [0, 2.75, 4.125],
    files: [
      { name: '高清 1080p', src: 'skills/reel.mp4', size: '6.6 MB', format: 'H.264' },
      { name: '超清 4K', src: 'skills/reel-4k.mp4', size: '16.1 MB', format: 'HEVC' }
    ]
  },
  skills: [
    {
      id: 'lue', name: '掠', kind: '横扫',
      desc: '青鹤疾步掠过，身侧棍影连成青弧。披风一展，横扫收尾。',
      icon: '<path d="M6 20C2 35 43 35 48 17Q35 30 12 23M9 34Q26 46 45 30M16 15L40 21M10 12L13 14"/>',
      src: 'skills/lue.mp4', mobile: 'skills/lue-mobile.mp4',
      art: 'skills/lue.jpg', poster: 'skills/lue.jpg',
      files: [
        { name: '高清 1080p', src: 'skills/lue.mp4', size: '3.6 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/lue-4k.mp4', size: '6.6 MB', format: 'HEVC' }
      ]
    },
    {
      id: 'fan', name: '翻', kind: '跃击',
      desc: '青鹤腾空回旋，棍影随身翻落。双足点地，薄尘向两侧散开。',
      icon: '<path d="M8 34Q9 9 29 9Q45 10 46 30L36 24M46 30L47 19M15 30L28 17L33 24L21 36M6 44L19 40L27 45L34 39L48 43"/>',
      src: 'skills/fan.mp4', mobile: 'skills/fan-mobile.mp4',
      art: 'skills/fan.jpg', poster: 'skills/fan.jpg',
      files: [
        { name: '高清 1080p', src: 'skills/fan.mp4', size: '1.9 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/fan-4k.mp4', size: '3.3 MB', format: 'HEVC' }
      ]
    },
    {
      id: 'zhui', name: '追', kind: '突进连击',
      desc: '青鹤步步逼近，棍影左右交错。最后一击，青金碎光在棍端迸开。',
      icon: '<path d="M6 15L20 27L6 39M17 13L32 27L17 41M30 12L38 20M30 42L38 34M43 19L45 25L51 27L45 29L43 35L41 29L35 27L41 25Z"/>',
      src: 'skills/zhui.mp4', mobile: 'skills/zhui-mobile.mp4',
      art: 'skills/zhui.jpg', poster: 'skills/zhui.jpg',
      files: [
        { name: '高清 1080p', src: 'skills/zhui.mp4', size: '3.8 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/zhui-4k.mp4', size: '6.4 MB', format: 'HEVC' }
      ]
    }
  ],
  listen: '听他喊招',
  lines: [{ name: '鹤归', quote: '鹤归！', src: 'call.mp4', size: '1.9 MB', poster: 'arc.jpg', captions: [[0.24, 1.73, 0]] }],
  captions: [[4.28, 5.77, 0]]
});
