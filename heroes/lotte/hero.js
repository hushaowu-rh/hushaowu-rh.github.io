{
  const quote = '一个都别想跑！';
  const hd = { name: '高清 1080p', src: 'lotte.mp4', size: '15.7 MB', format: 'H.264' };
  window.HEROES.push({
    id: 'lotte', name: '洛特', roman: 'LOTTE', seal: 'lotte',
    tag: '远程狙击 · 荷兰化学家', line: quote,
    bio: [
      '洛特小时候跟着父亲去打猎，兜里揣着一瓶肥皂水。父亲刚瞄准，一颗泡泡就从镜片前飘过去。鹿跑了。父亲放下枪，回头看了她好一会儿，先笑了出来。',
      '后来她打开父亲留下的枪盒，才发现那只小瓶子还在。水早干了，枪托的绿皮套上多了一头金线绣的小鹿，正追着一颗珍珠。',
      '如今，洛特带着小猎犬出门，背的还是那把老枪。身为化学家，她的发明都装在腰间的小皮盒里。每一发药剂弹，都要等到命中才会起泡。'
    ],
    wide: true, keepPosition: true, slowReplay: true, deepLinks: true,
    duration: '0:14', audio: '连锁沸腾', art: 'hero.jpg', face: 'face.jpg',
    preview: 'stage.mp4', mobile: 'mobile.mp4', captions: [[5.17, 6.39, quote]],
    showTitle: '连锁沸腾', showKind: '终极技能',
    summary: '第一枪命中地面，泡泡从落点向外涌起，裹住范围内的敌人并将其托上半空。洛特踩着泡膜跃起，凌空击破一颗，整片泡群随之连锁爆裂。',
    scenes: [
      { at: 3.04, name: '起泡', thumb: 'bloom-thumb.jpg' },
      { at: 6.55, name: '腾空', thumb: 'leap-thumb.jpg' },
      { at: 8.92, name: '连爆', thumb: 'crash-thumb.jpg' }
    ],
    skills: [],
    files: [
      hd,
      { name: '超清 4K', src: 'lotte-4k.mp4', size: '62.0 MB', format: 'HEVC' },
      { name: '无界面 1080p', src: 'stage.mp4', size: '15.7 MB', format: 'H.264' },
      { name: '无界面 4K', src: 'lotte-clean-4k.mp4', size: '61.6 MB', format: 'HEVC' }
    ],
    listen: '听洛特的台词',
    lines: [{
      name: '连锁沸腾', quote, src: 'voice.mp4', poster: 'bloom.jpg', size: '2.4 MB',
      captions: [[0.49, 1.68, quote]],
      files: [
        { name: '台词 · 连锁沸腾', src: 'voice.mp4', size: '2.4 MB', format: 'H.264' },
        { ...hd, name: '完整展示 1080p' }
      ]
    }],
    stills: [
      { name: '温室晨光', src: 'field.jpg' }, { name: '跟上啦', src: 'run.jpg' },
      { name: '那年夏天', src: 'summer.jpg' }, { name: '等你出发', src: 'hero.jpg' },
      { name: '滑跪架枪', src: 'kneel.jpg' }, { name: '落点', src: 'trail.jpg' },
      { name: '泡群浮起', src: 'bloom.jpg' }, { name: '踏浪', src: 'spring.jpg' },
      { name: '凌空一击', src: 'leap.jpg' }, { name: '连锁沸腾', src: 'crash.jpg' }
    ]
  });
}
