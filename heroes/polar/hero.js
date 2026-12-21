{
const polar = {
  id: 'polar',
  name: '极性',
  roman: 'POLAR',
  seal: 'polar',
  line: '小家伙，站我身后。',
  tag: '马蒂亚斯·凯勒 · 轨道救援工程师',
  bio: [
    '在太空港，别人忙着给失控的运输舱让路，马蒂亚斯却迎着它张开双臂。他总说，最难的是把它接稳，别让里面的人洒了咖啡。',
    '他照着自家猫的模样改了推进器。至于手套上那几块粉色肉垫，他坚持说那是最先进的缓冲材料。'
  ],
  wide: true,
  keepPosition: true,
  slowReplay: true,
  deepLinks: true,
  duration: '0:16',
  art: 'hero.jpg',
  face: 'face.jpg',
  preview:'stage.mp4', play4k:'stage-4k.mp4', hevcCodec:'hvc1.2.4.H150.90',
  mobile: 'mobile.mp4',
  showTitle: '极点',
  showKind: '终极技能',
  summary: '背上的猫眼睁开，银爪弹出。极性猛然合拳，把周围的目标拉到身边，同时震晕。',
  scenes: [
    { at: 1.92, name: '猫眼启动', thumb: 'eyes-thumb.jpg' },
    { at: 3.8, name: '亮爪', thumb: 'claw-thumb.jpg' },
    { at: 6.2, name: '聚集眩晕', thumb: 'field-thumb.jpg' }
  ],
  files: [
    { name: '高清 1080p', src: 'awakening.mp4', size: '31.8 MB', format: 'H.264' },
    { name: '超清 4K', src: 'awakening-4k.mp4', size: '69.6 MB', format: 'HEVC' }
  ],
  stills: [
    { name: '猫眼启动', src: 'eyes.jpg' },
    { name: '亮爪', src: 'claw.jpg' },
    { name: '牵引', src: 'field.jpg' },
    { name: '眩晕', src: 'stun.jpg' },
    { name: '猫猫拳', src: 'skills/claw.jpg' },
    { name: '极跃', src: 'skills/jump.jpg' },
    { name: '冲撞', src: 'skills/charge.jpg' },
    { name: '盾护', src: 'skills/shield.jpg' }
  ],
  stillLabel: '大图',
  reel: {
    name: '极跃 · 冲撞 · 盾护', label: '三技连播', firstSkill: 1,
    src: 'skills/reel.mp4', poster: 'skills/jump.jpg',
    chapters: [0, 5.5, 8.75],
    captions: [[0.08, 1.77, 4], [5.6, 6.62, 5], [12.16, 14.03, 6]],
    files: [{ name: '三技连播', src: 'skills/reel.mp4', size: '11.5 MB', format: '720p' }]
  },
  skills: [
    {
      id: 'claw', name: '猫猫拳', kind: '普通攻击',
      desc: '亮爪横挥，反向回扫。第三下双爪一齐落地，在身前震开扇形冲击。',
      icon: '<ellipse cx="15" cy="20" rx="3.4" ry="5" transform="rotate(-24 15 20)"/><ellipse cx="23" cy="15" rx="3.3" ry="5"/><ellipse cx="31" cy="15" rx="3.3" ry="5"/><ellipse cx="39" cy="20" rx="3.4" ry="5" transform="rotate(24 39 20)"/><path d="M16 31Q27 13 38 31C46 44 32 39 27 39S8 44 16 31Z"/><path d="M10 41h4M40 41h4M16 45h22"/>',
      src: 'skills/claw.mp4', mobile: 'skills/claw-mobile.mp4', art: 'skills/claw.jpg', poster: 'skills/claw.jpg',
      captions: [[0.45, 2.2, 3]],
      files: [
        { name: '高清 1080p', src: 'skills/claw.mp4', size: '11.4 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/claw-4k.mp4', size: '41.7 MB', format: 'HEVC' }
      ]
    },
    {
      id: 'jump', name: '极跃', kind: '跃击',
      desc: '压低重心，跃向瞄准的落点。可以越过断层，也可以落在敌人身边，将他们震开。',
      icon: '<path d="M7 33Q24 -13 43 28M33 24L44 30L47 18M7 38l8-7M13 41l8-7M23 42l7-5 5 5 5-5 9 5"/><path d="M31 46h14"/>',
      src: 'skills/jump.mp4', mobile: 'skills/jump-mobile.mp4', art: 'skills/jump.jpg', poster: 'skills/jump.jpg',
      captions: [[0.08, 1.77, 4]],
      files: [
        { name: '高清 1080p', src: 'skills/jump.mp4', size: '8.0 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/jump-4k.mp4', size: '28.2 MB', format: 'HEVC' }
      ]
    },
    {
      id: 'charge', name: '冲撞', kind: '突进',
      desc: '压肩直冲，顶住迎面撞上的第一个敌人。撞墙时，目标受到重击并眩晕。',
      icon: '<path d="M5 19H18M4 27H13M6 35H18M16 39L28 27 16 15L28 15 39 27 28 39Z M45 9V45M37 11L40 16M37 43L40 38"/>',
      src: 'skills/charge.mp4', mobile: 'skills/charge-mobile.mp4', art: 'skills/charge.jpg', poster: 'skills/charge.jpg',
      captions: [[0.1, 1.12, 5]],
      files: [
        { name: '高清 1080p', src: 'skills/charge.mp4', size: '5.0 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/charge-4k.mp4', size: '16.3 MB', format: 'HEVC' }
      ]
    },
    {
      id: 'shield', name: '盾护', kind: '单体防护',
      desc: '给自己或一名队友套上球形护盾，吸收各方向的伤害。护盾随目标移动，持盾期间仍能攻击。',
      icon: '<circle cx="27" cy="27" r="21"/><path d="M10 25A17 17 0 0 1 23 10M45 28A18 18 0 0 1 35 43M15 19l7 4q5-1 10 0l7-4-1 13-11 8-11-8Z M20 29l4 2 M34 29l-4 2 M26 34h2"/>',
      src: 'skills/shield.mp4', mobile: 'skills/shield-mobile.mp4', art: 'skills/shield.jpg', poster: 'skills/shield.jpg',
      captions: [[3.41, 5.28, 6]],
      files: [
        { name: '高清 1080p', src: 'skills/shield.mp4', size: '10.4 MB', format: 'H.264' },
        { name: '超清 4K', src: 'skills/shield-4k.mp4', size: '39.5 MB', format: 'HEVC' }
      ]
    }
  ],
  listen: '听他说',
  lines: [
    { name: '登场', quote: '小家伙，站我身后。', src: 'intro.mp4', size: '0.9 MB' },
    { name: '极点', quote: '都给我过来！', src: 'summon.mp4', size: '1.6 MB', poster: 'field.jpg' },
    { name: '收势', quote: '嗯……有点挤。', src: 'crowd.mp4', size: '1.3 MB', poster: 'stun.jpg' },
    { name: '猫猫拳', quote: '可别小看这对爪子。', src: 'skills/voice0.mp4', size: '0.8 MB', poster: 'skills/claw.jpg' },
    { name: '极跃', quote: '下一站，云顶！', src: 'skills/voice1.mp4', size: '1.0 MB', poster: 'skills/jump.jpg' },
    { name: '冲撞', quote: '借过一下！', src: 'skills/voice2.mp4', size: '0.7 MB', poster: 'skills/charge.jpg' },
    { name: '盾护', quote: '别怕，我挡着。', src: 'skills/voice3.mp4', size: '0.9 MB', poster: 'skills/shield.jpg' },
    { name: '私语', quote: '嘘，这身装备，是我家猫挑的。', src: 'skills/voice4.mp4', size: '1.2 MB', poster: 'hero.jpg' }
  ],
  captions: [[0.22, 2.18, 0], [8.88, 10.42, 1], [12.25, 14.19, 2]]
};
polar.skills.push({
  id: 'apex', name: polar.showTitle, kind: polar.showKind, desc: polar.summary,
  icon: '<path d="M11 25A16 16 0 0 1 25 11M29 11A16 16 0 0 1 43 25M43 29A16 16 0 0 1 29 43M25 43A16 16 0 0 1 11 29M27 4V19L23 15M27 19L31 15M4 27H19L15 23M19 27L15 31M50 27H35L39 23M35 27L39 31M27 50V35L23 39M27 35L31 39"/><path d="M27 23L31 27L27 31L23 27Z" fill="currentColor"/>',
  src: polar.preview, mobile: polar.mobile, art: 'field.jpg', poster: polar.art,
  files: polar.files, captions: polar.captions, scenes: polar.scenes
});
window.HEROES.push(polar);
}
