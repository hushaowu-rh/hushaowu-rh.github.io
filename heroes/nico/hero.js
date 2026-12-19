{
  const quote = '跟得上吗？';
  const hd = { name: '高清 1080p', src: 'nico.mp4', size: '15.8 MB', format: 'H.264' };
  const captions = [[0.72, 1.78, quote]];
  window.HEROES.push({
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
    skills: [],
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
  });
}
