{
  const sayo = '姐姐，陪我玩吧。';
  const reply = '好啊……就这一次。';
  const hd = { name: '高清 1080p', src: 'chiyo.mp4', size: '15.9 MB', format: 'H.264' };
  const voiceClip = function(name, quote, src, poster, size, start, end) {
    return { name, quote, src, poster, size, captions: [[start, end, quote]],
      files: [
        { name: '台词 · ' + name, src, size, format: 'H.264' },
        { ...hd, name: '完整展示 1080p' }
      ]
    };
  };
  window.HEROES.push({
    id: 'chiyo', name: '千代', roman: 'CHIYO', seal: 'chiyo',
    tag: '控场辅助 · 日本提线师', line: reply,
    bio: [
      '小时候，小夜想找姐姐玩，总爱隔着门敲三下。千代手里的线还没绕完，门外就已经笑出了声。',
      '妹妹去世后，千代把她最喜欢的人偶收进了朱漆木匣。一个雨夜，匣子里传来三声轻响。接着，她又听见了那声“姐姐”。',
      '从那晚起，千代走到哪里都背着木匣。她从不解开匣上的红结。有时她已经收了扇，手腕却还会被红线轻轻提起。'
    ],
    wide: true, keepPosition: true, slowReplay: true, deepLinks: true,
    duration: '0:14', audio: '人形剧场', art: 'hero.jpg', face: 'face.jpg',
    preview: 'stage.mp4', mobile: 'mobile.mp4', captions: [[1.85,3.68,sayo],[3.75,5.78,reply]],
    showTitle: '人形剧场', showKind: '终极技能',
    summary: '千代展开「月织」，燕尾针牵出红线，将敌人提至半空。掌心的「结花」沿金线治疗队友。月幕上的影子一握拳，红线收紧，花雨落下，为队友披上护盾。',
    scenes: [
      { at: 0, name: '匣响', thumb: 'knock-thumb.jpg' },
      { at: 2.36, name: '提线', thumb: 'lift-thumb.jpg' },
      { at: 4.90, name: '齐射', thumb: 'fan-thumb.jpg' },
      { at: 7.28, name: '结花', thumb: 'gold-thumb.jpg' },
      { at: 8.62, name: '月影', thumb: 'moon-thumb.jpg' },
      { at: 10.28, name: '收线', thumb: 'bind-thumb.jpg' }
    ],
    skills: [],
    files: [
      hd,
      { name: '超清 4K', src: 'chiyo-4k.mp4', size: '63.1 MB', format: 'HEVC' },
      { name: '无界面 1080p', src: 'stage.mp4', size: '16.0 MB', format: 'H.264' },
      { name: '无界面 4K', src: 'chiyo-clean-4k.mp4', size: '62.8 MB', format: 'HEVC' }
    ],
    listen: '听千代的回答',
    lines: [
      voiceClip('小夜', sayo, 'sayo.mp4', 'knock.jpg', '2.5 MB', .91, 2.86),
      voiceClip('千代', reply, 'reply.mp4', 'lift.jpg', '2.2 MB', .17, 2.20)
    ],
    stills: [
      { name: '月下牵丝', src: 'thread.jpg' }, { name: '薄绢燕影', src: 'silk.jpg' },
      { name: '结花', src: 'bloom.jpg' }, { name: '雨夜回眸', src: 'hero.jpg' },
      { name: '匣响', src: 'knock.jpg' }, { name: '悬丝', src: 'lift.jpg' },
      { name: '月织齐射', src: 'fan.jpg' }, { name: '回身', src: 'dance.jpg' },
      { name: '金线', src: 'gold.jpg' }, { name: '月幕巨影', src: 'moon.jpg' },
      { name: '收线', src: 'bind.jpg' }, { name: '掩扇', src: 'veil.jpg' }
    ]
  });
}
