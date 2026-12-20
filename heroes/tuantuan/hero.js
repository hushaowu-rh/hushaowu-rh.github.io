{
  const attention = '全体注意！';
  const charge = '小的们，出击！';
  const hd = { name: '高清 1080p', src: 'tuantuan.mp4', size: '15.8 MB', format: 'H.264' };
  const clip = (name, quote, src, poster, size, start, end) => ({
    name, quote, src, poster, size, captions: [[start, end, quote]],
    files: [
      { name: '台词 · ' + name, src, size, format: 'H.264' },
      { ...hd, name: '完整展示 1080p' }
    ]
  });
  window.HEROES.push({
    id: 'tuantuan', name: '团长', roman: 'TUANTUAN', seal: 'tuantuan',
    tag: '空中支援 · 四川熊猫飞行员', line: charge,
    bio: [
      '在四川山里的小镇上，大家都叫他团团。自从有了一队发条小鸭，他就坚持让大家叫他团长。每回点名，他都要先把帽檐上的金色祥云扶正。',
      '他的座驾「笋尖号」有两只橙色脚蹼，跑起来比飞得还欢。拐弯全靠撞墙。团长说这是他发明的，鸭鸭说，嘎。',
      '队里有只小鸭总戴歪蛋壳，跑着跑着就掉了队。团长每次都说下回不带它了。可到起飞前，他总要趴在玻璃上，找到那顶歪帽子才肯走。'
    ],
    wide: true, keepPosition: true, slowReplay: true, deepLinks: true,
    duration: '0:14', audio: '横冲直撞', art: 'hero.jpg', face: 'face.jpg',
    preview: 'stage.mp4', mobile: 'mobile.mp4', captions: [[.25,1.51,attention],[6.42,8.22,charge]],
    showTitle: '横冲直撞', showKind: '终极技能',
    summary: '团长驾驶「笋尖号」高速冲刺，撞飞沿途的敌人。撞墙后借力反弹，展开旋翼升空，沿途投下鸭蛋。发条小鸭破壳而出，追上敌人后接连引爆。',
    scenes: [
      { at: 1.24, name: '冲刺', thumb: 'dash-thumb.jpg' },
      { at: 3.02, name: '撞墙', thumb: 'hit-thumb.jpg' },
      { at: 5.16, name: '起飞', thumb: 'flight-thumb.jpg' },
      { at: 7.51, name: '投蛋', thumb: 'drop-thumb.jpg' },
      { at: 9.44, name: '破壳', thumb: 'squad-thumb.jpg' },
      { at: 11.92, name: '连爆', thumb: 'pop-thumb.jpg' }
    ],
    skills: [],
    files: [
      hd,
      { name: '超清 4K', src: 'tuantuan-4k.mp4', size: '55.8 MB', format: 'HEVC' },
      { name: '无界面 1080p', src: 'stage.mp4', size: '15.9 MB', format: 'H.264' },
      { name: '无界面 4K', src: 'tuantuan-clean-4k.mp4', size: '55.7 MB', format: 'HEVC' }
    ],
    listen: '听团长发号施令',
    lines: [
      clip('集合', attention, 'attention.mp4', 'hero.jpg', '1.2 MB', .23, 1.50),
      clip('出击', charge, 'charge.mp4', 'flight.jpg', '2.5 MB', .28, 2.08)
    ],
    stills: [
      { name: '云边飞行帽', src: 'cloud.jpg' }, { name: '发现蝴蝶', src: 'hero.jpg' },
      { name: '撒开脚丫', src: 'dash.jpg' }, { name: '撞墙瞬间', src: 'hit.jpg' },
      { name: '巷口弹射', src: 'bounce.jpg' }, { name: '展翼起飞', src: 'flight.jpg' },
      { name: '空中投蛋', src: 'drop.jpg' }, { name: '广场集合', src: 'egg.jpg' },
      { name: '歪帽子', src: 'hatch.jpg' }, { name: '小鸭出击', src: 'squad.jpg' },
      { name: '连锁爆破', src: 'pop.jpg' }, { name: '最后一朵花', src: 'flower.jpg' }
    ]
  });
}
