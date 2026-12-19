{
  const quote = '跟得上吗？';
  const hd = { name: '高清 1080p', src: 'nico.mp4', size: '15.8 MB', format: 'H.264' };
  const captions = [[0.72, 1.78, quote]];
  const nico = {
    id: 'nico', name: '尼科', roman: 'NICO', seal: 'nico',
    tag: '近战突击 · 巴西街舞冠军', line: quote,
    bio: [
      '在里约，尼科总是第一个到练舞房。铁门刚拉起半截，队友们就从底下钻进来，抢着放自己带来的唱片。那年他们拿了冠军。',
      '舞团散了，练舞房也换了锁。尼科把最后一把钥匙嵌进腰扣，照旧每天擦亮舞鞋，去海边的广场跳舞。哪怕只有一个孩子停下来看，他也会跳完整支舞。',
      '孩子们都学会了他开场前按一下耳机的动作。只有尼科知道，那副耳机早就坏了。金属链轻轻一响，他就听见了第一拍。'
    ],
    wide: true, keepPosition: true, slowReplay: true, deepLinks: true,
    duration: '0:14', audio: '主场时刻', art: 'hero.jpg', face: 'face.jpg',
    preview: 'stage.mp4', mobile: 'mobile.mp4', captions,
    showTitle: '主场时刻', showKind: '终极技能',
    summary: '尼科滑步甩棍，踩准节拍就能加速连击。他单手撑地回旋，扫飞身边的敌人。鼓点骤停，尼科倒立定格，随即腾空翻身，一棍砸出环形冲击波。',
    scenes: [
      { at: 2.55, name: '甩棍', thumb: 'flare-thumb.jpg' },
      { at: 4.38, name: '回旋', thumb: 'freeze-thumb.jpg' },
      { at: 9.12, name: '重击', thumb: 'strike-thumb.jpg' }
    ],
    overviewSkill: 2, stillLabel: '大图',
    files: [
      hd,
      { name: '超清 4K', src: 'nico-4k.mp4', size: '62.9 MB', format: 'HEVC' },
      { name: '无界面 1080p', src: 'stage.mp4', size: '15.9 MB', format: 'H.264' },
      { name: '无界面 4K', src: 'nico-clean-4k.mp4', size: '62.5 MB', format: 'HEVC' }
    ],
    listen: '听尼科说',
    lines: [{
      name: '主场时刻', quote, src: 'challenge.mp4', poster: 'start.jpg', size: '1.5 MB',
      captions,
      files: [
        { name: '台词 · 主场时刻', src: 'challenge.mp4', size: '1.5 MB', format: 'H.264' },
        { ...hd, name: '完整展示 1080p' }
      ]
    }],
    stills: [
      { name: '最后一把钥匙', src: 'key.jpg' }, { name: '细纹黑胶', src: 'gloves.jpg' },
      { name: '束辫', src: 'portrait.jpg' }, { name: '里约街角', src: 'hero.jpg' },
      { name: '第一拍', src: 'start.jpg' }, { name: '棍花', src: 'flare.jpg' },
      { name: '低位横扫', src: 'sweep.jpg' }, { name: '俯瞰回旋', src: 'orbit.jpg' },
      { name: '单手定格', src: 'freeze.jpg' }, { name: '重拍落地', src: 'strike.jpg' }
    ]
  };

  const moves = [
    {
      id: 'tether', name: '长线回收', kind: '一技能 · 追击',
      desc: '尼科甩出双截棍，银链伸长，远端短棍扣住目标。再次发动时，他借银链回卷的拉力贴地滑近，转身追击。',
      icon: '<path d="M5 36l12-9 4 5-12 9zM33 19l11-8 4 5-11 8zM19 29l3-2m3-2 3-2m3-2 3-2M4 22l12-9m-6 11 15-11M28 40l12-9m-9 0 11-8"/>',
      art: 'reach', quote: '换我追你了！', speech: [2.56, 3.91], voiceEnd: 1.79,
      hdSize: '6.8 MB', uhdSize: '14.0 MB'
    },
    {
      id: 'guard', name: '风车防线', kind: '二技能 · 反击',
      desc: '尼科贴地错步，快速翻腕舞棍，交替护住面门和胸口。借最后一拨腾空前跃，短链略微伸长，两截棍在落地瞬间甩成一字，重砸身前。',
      icon: '<path d="M8 31a19 19 0 1 1 38-1M13 24a14 14 0 0 1 24-8M9 36h13v5H9zM32 36h13v5H32zM22 38.5h3m4 0h3M27 18v11m-5-5 5 5 5-5"/>',
      art: 'guard', quote: '就这点节奏？', speech: [.18, 1.46], voiceEnd: 1.60,
      hdSize: '9.5 MB', uhdSize: '20.4 MB'
    }
  ];
  const lines = [];
  nico.skills = moves.map((move, voiceIndex) => {
    const { id, name, kind, desc, icon, quote, speech, voiceEnd, art, hdSize, uhdSize } = move;
    const base = 'skills/' + id;
    const poster = 'skills/' + art + '.jpg';
    const src = base + '.mp4';
    const files = [
      { name: '高清 1080p', src, size: hdSize, format: 'H.264' },
      { name: '超清 4K', src: base + '-4k.mp4', size: uhdSize, format: 'HEVC' }
    ];
    const voice = base + '-voice.mp4';
    lines.push({
      name, quote, src: voice, poster, size: '1.5 MB', captions: [[.26, voiceEnd, quote]],
      files: [
        { name: '台词 · ' + name, src: voice, size: '1.5 MB', format: 'H.264' },
        { ...files[0], name: '技能演示 1080p' }
      ]
    });
    return { id, name, kind, desc, icon, src, mobile: base + '-mobile.mp4',
      art: poster, poster, files, voiceIndex, captions: [[...speech, quote]] };
  });
  nico.lines.unshift(...lines);
  nico.skills.push({
    id: 'showtime', name: nico.showTitle, kind: nico.showKind, desc: nico.summary,
    src: nico.preview, mobile: nico.mobile, art: 'freeze.jpg', poster: nico.art,
    scenes: nico.scenes, files: nico.files, voiceIndex: 2, captions,
    icon: '<path d="M7 30v-6a20 20 0 0 1 40 0v6M7 27l8-2 3 17-7 2Q7 41 7 27ZM47 27l-8-2-3 17 7 2q4-3 4-17ZM21 23v9m6-15v22m6-16v9"/>'
  });
  nico.stills.push(
    { name: '长线回收', src: 'skills/reach.jpg' }, { name: '追击', src: 'skills/tether.jpg' },
    { name: '风车防线', src: 'skills/parry.jpg' }, { name: '一字重砸', src: 'skills/guard.jpg' }
  );
  window.HEROES.push(nico);
}
