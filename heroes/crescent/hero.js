{
  const captions = [[0.63, 1.49, '跑吧。'], [2.69, 4.13, '我让你三步。']];
  window.HEROES.push({
    id: 'crescent', name: '弦月', roman: 'CRESCENT', seal: 'crescent',
    tag: '近战刺客 · 肯尼亚追踪者', line: '跑吧。我让你三步。',
    bio: [
      '在肯尼亚的草原上，弦月第一次跟着母亲追踪猎豹，整整半天都盯着脚印。母亲拍了拍她的肩，把她的下巴往上托了托。十步开外，草尖正逆着风倒下。',
      '如今，她能把自己的身影藏进暮色里。可她总记得那些草尖。追人时，她会借着一阵风换步，把脚步声藏进草浪。',
      '只有在拔刀前，她肯让人听见一点动静。日刃与月刃轻轻一碰，她开始数数。'
    ],
    wide: true, keepPosition: true, slowReplay: true, deepLinks: true,
    duration: '0:16', audio: '日蚀', art: 'hero.jpg', face: 'face.jpg',
    preview: 'stage.mp4', mobile: 'mobile.mp4', captions,
    showTitle: '日蚀', showKind: '终极技能',
    summary: '弦月隐去身形，压低身位潜行。逼近时，她以日刃挑起，腾空旋身，借势用月刃反向横斩。双脚落地，身后的斩痕才亮起。',
    scenes: [
      { at: 2.28, name: '潜行', thumb: 'veil-thumb.jpg' },
      { at: 8.36, name: '跃斩', thumb: 'leap-thumb.jpg' },
      { at: 11.38, name: '回眸', thumb: 'mark-thumb.jpg' }
    ],
    skills: [],
    files: [
      { name: '高清 1080p', src: 'crescent.mp4', size: '18.1 MB', format: 'H.264' },
      { name: '超清 4K', src: 'crescent-4k.mp4', size: '62.0 MB', format: 'HEVC' },
      { name: '无界面 1080p', src: 'stage.mp4', size: '18.2 MB', format: 'H.264' },
      { name: '无界面 4K', src: 'crescent-clean-4k.mp4', size: '62.2 MB', format: 'HEVC' }
    ],
    listen: '听弦月的台词',
    lines: [{ name: '日蚀', quote: '跑吧。我让你三步。', src: 'voice.mp4', poster: 'hero.jpg', size: '2.8 MB', captions,
      files: [
        { name: '台词 · 日蚀', src: 'voice.mp4', size: '2.8 MB', format: 'H.264' },
        { name: '完整展示 1080p', src: 'crescent.mp4', size: '18.1 MB', format: 'H.264' }
      ]
    }],
    stills: [
      { name: '日月双刃', src: 'design.jpg' }, { name: '金蚀', src: 'portrait.jpg' },
      { name: '逐风', src: 'veil.jpg' }, { name: '伏身', src: 'stalk.jpg' },
      { name: '锁定', src: 'glance.jpg' }, { name: '飞掠', src: 'leap.jpg' },
      { name: '日刃', src: 'sun.jpg' }, { name: '月刃', src: 'moon.jpg' },
      { name: '止步', src: 'turn.jpg' }, { name: '回眸', src: 'mark.jpg' }
    ]
  });
}
