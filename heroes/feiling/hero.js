{
  const greeting = '诸位，瞧好了！';
  const phoenix = '凤——舞——九——天！';
  const hd = { name: '高清 1080p', src: 'feiling.mp4', size: '15.8 MB', format: 'H.264' };
  function line(name, quote, file, poster, size, duration) {
    const src = file + '.mp4';
    return { name, quote, src, poster, size, captions: [[0.16, duration, quote]],
      files: [
        { name: '台词 · ' + name, src, size, format: 'H.264' },
        { ...hd, name: '完整展示 1080p' }
      ]
    };
  }
  window.HEROES.push({
    id: 'feiling', name: '绯翎', roman: 'FEI LING', seal: 'feiling',
    tag: '近战突击 · 京剧男旦', line: greeting,
    bio: [
      '绯翎小时候，最怕师父坐在练功房外喝茶。隔着一道门，枪一落地，院子里就传来一声杯盖碰瓷的轻响。又得从头来。',
      '他把第一杆枪练得掉了漆。后来，枪能稳稳落进掌心了，师父却问他：“眼睛怎么还跟着枪走？台下的人等着看你呢。”',
      '如今唱到最险处，绯翎一脚把枪踢过头顶，偏要回眸朝台下一笑。满堂喝彩里，他偶尔还能听见那一声轻响。'
    ],
    wide: true, keepPosition: true, slowReplay: true, deepLinks: true,
    duration: '0:14', audio: '凤舞九天', art: 'hero.jpg', face: 'face.jpg',
    preview: 'stage.mp4', mobile: 'mobile.mp4', captions: [[0.22, 3.24, greeting], [5.06, 9.31, phoenix]],
    showTitle: '凤舞九天', showKind: '终极技能',
    summary: '绯翎横枪突进，翻身踢枪，枪尖划出的火弧在身后化作凤翼。他凌空接枪，俯冲贯地，烈焰向前铺开。双翼随即合拢，再次重击范围内的敌人。',
    scenes: [
      { at: 4.84, name: '踢枪', thumb: 'kick-thumb.jpg' },
      { at: 7.38, name: '展翼', thumb: 'sky-thumb.jpg' },
      { at: 9.46, name: '贯地', thumb: 'strike-thumb.jpg' }
    ],
    skills: [],
    files: [
      hd,
      { name: '超清 4K', src: 'feiling-4k.mp4', size: '64.0 MB', format: 'HEVC' },
      { name: '无界面 1080p', src: 'stage.mp4', size: '15.8 MB', format: 'H.264' },
      { name: '无界面 4K', src: 'feiling-clean-4k.mp4', size: '63.5 MB', format: 'HEVC' }
    ],
    listen: '听绯翎唱一声',
    lines: [
      line('开场念白', greeting, 'greeting', 'hero.jpg', '2.5 MB', 3.28),
      line('凤舞九天', phoenix, 'phoenix', 'sky.jpg', '4.2 MB', 4.49)
    ],
    stills: [
      { name: '正面候场', src: 'front.jpg' }, { name: '牡丹翻红', src: 'peony.jpg' },
      { name: '海棠点珠', src: 'portrait.jpg' }, { name: '持枪登场', src: 'hero.jpg' },
      { name: '枪花', src: 'wheel.jpg' }, { name: '回身横扫', src: 'sweep.jpg' },
      { name: '凌空踢枪', src: 'kick.jpg' }, { name: '火凤展翼', src: 'sky.jpg' },
      { name: '贯地', src: 'strike.jpg' }, { name: '回眸亮相', src: 'pose.jpg' }
    ]
  });
}
