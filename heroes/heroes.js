// Add one object per hero. Assets are relative to the folder named by id.
window.HEROES = [
  {
    "id": "yuegu",
    "name": "月鼓",
    "roman": "YUE GU",
    "line": "半月入怀，满月应声。",
    "duration": "0:14",
    "art": "hero.jpg",
    "face": "face.jpg",
    "preview": "debut.mp4",
    "mobile": "mobile.mp4",
    "focus": "60%",
    "files": [
      {
        "name": "高清 1080p",
        "src": "yuegu-vo.mp4",
        "size": "7.8 MB",
        "format": "H.264"
      },
      {
        "name": "超清 4K",
        "src": "yuegu-4k-vo.mp4",
        "size": "25.4 MB",
        "format": "HEVC"
      }
    ],
    "skills": [
      {
        "name": "点月",
        "art": "strike.jpg",
        "desc": "她连敲三拍，三道弯月形声波向前飞出。",
        "icon": "<path d=\"M9 34Q26 44 44 32M6 39Q27 51 48 37M15 29q10 6 21 0M28 20L42 6l4 4-15 13\"/><circle cx=\"26\" cy=\"24\" r=\"4\" fill=\"currentColor\"/><path d=\"M21 15q-9 16 11 12Q11 40 21 15Z\"/>",
        "src": "point.mp4",
        "framing": {"focus":54,"height":1.03,"shift":0.1},
        "kind": "轻击",
        "captions": [
          [
            2.5,
            4.63,
            1
          ]
        ],
        "size": "2.3 MB"
      },
      {
        "name": "掠影",
        "art": "glide.jpg",
        "desc": "她借鼓声滑向一侧。追上那片落叶时，她早已归位。",
        "icon": "<path d=\"M5 31C21 31 29 6 48 13 32 14 29 38 9 36M14 42Q26 43 43 23Q38 40 25 44M6 24Q15 22 21 15\"/><path d=\"M33 12l2-5 2 5-2 3z\" fill=\"currentColor\"/>",
        "src": "step.mp4",
        "framing": {"focus":39,"height":0.76,"shift":0.23},
        "kind": "位移",
        "captions": [
          [
            2,
            3.94,
            2
          ]
        ],
        "size": "2.2 MB"
      },
      {
        "name": "回响",
        "art": "echo.jpg",
        "desc": "银槌越肩，轻叩背鼓。回声从她身边一圈圈荡开。",
        "icon": "<path d=\"M9 29a18 18 0 0 1 36 0zM10 29l10-9 12 9m-6-4 8-5 10 9M7 33q20 8 40 0M14 40q13 6 26 0\"/><circle cx=\"27\" cy=\"17\" r=\"3.2\" fill=\"currentColor\"/>",
        "src": "resound.mp4",
        "poster": "back.jpg",
        "kind": "范围",
        "captions": [
          [
            1.9,
            4.25,
            3
          ]
        ],
        "size": "2.1 MB"
      },
      {
        "name": "合月",
        "art": "full.jpg",
        "desc": "两半月鼓在身侧扣合。她踏前一步，一槌震开满湖月色。",
        "icon": "<path d=\"M9 25a18 18 0 0 1 36 0H31l-4-4-4 4zM9 29a18 18 0 0 0 36 0H31l-4 4-4-4zM15 22Q20 11 31 14M39 32q-6 10-16 8\"/><path fill=\"currentColor\" d=\"M27 24l3 3-3 3-3-3z\"/>",
        "src": "crescent.mp4",
        "zoomAt": 2.55,
        "kind": "终极技能",
        "captions": [
          [
            1.8,
            4.74,
            4
          ]
        ],
        "size": "4.4 MB"
      }
    ],
    "summary": "她将山背在肩上，把水系在腰间。最后一拍，留给群山。",
    "tag": "苗岭小鼓手",
    "bio": [
      "月鼓是个苗族小鼓手。她最早的玩伴，是寨子对面那座山。她在溪边敲一声，山就还她一声。",
      "跟着伙伴们走出山寨以后，她总把最后一拍留给群山。有时等久了，她会轻轻摇头。山又慢了半拍。"
    ],
    "lines": [
      {
        "name": "登场",
        "quote": "我叫月鼓。听好，要起拍了。",
        "src": "line0.mp4",
        "size": "0.8 MB"
      },
      {
        "name": "点月",
        "quote": "这一下，听清了吗？",
        "src": "line1.mp4",
        "size": "0.6 MB"
      },
      {
        "name": "掠影",
        "quote": "慢了半拍哦。",
        "src": "line2.mp4",
        "size": "0.6 MB"
      },
      {
        "name": "回响",
        "quote": "嘘，山在回答。",
        "src": "line3.mp4",
        "size": "0.6 MB"
      },
      {
        "name": "合月",
        "quote": "两半合圆，群山应声！",
        "src": "line4.mp4",
        "size": "0.8 MB"
      },
      {
        "name": "得意",
        "quote": "我的鼓，连雾都能敲散。",
        "src": "line5.mp4",
        "size": "0.7 MB"
      },
      {
        "name": "想家",
        "quote": "阿婆说，走得再远，山也认得我的鼓声。",
        "src": "line6.mp4",
        "size": "1.0 MB"
      }
    ],
    "captions": [
      [
        0.32,
        3.47,
        0
      ],
      [
        4.4,
        7.32,
        4
      ]
    ]
  },
  {
    "id": "felix",
    "name": "菲利克斯",
    "roman": "FELIX & BASSO",
    "seal": "baton",
    "line": "低音部，看我的手。",
    "duration": "0:14",
    "art": "hero.jpg",
    "face": "face.jpg",
    "preview": "debut.mp4",
    "mobile": "mobile.mp4",
    "focus": "50%",
    "framing": {"height": 0.76, "shift": 0.24},
    "scenes": [
      {"at": 0, "name": "候场", "thumb": "wait.jpg"},
      {"at": 4.5, "name": "拉弓", "thumb": "draw.jpg"},
      {"at": 8.96, "name": "合奏", "thumb": "duet.jpg"}
    ],
    "files": [
      {"name": "高清 1080p", "src": "felix.mp4", "size": "25.8 MB", "format": "H.264"},
      {"name": "超清 4K", "src": "felix-4k.mp4", "size": "50.8 MB", "format": "HEVC"}
    ],
    "stills": [
      {"name": "候场", "src": "hero.jpg"},
      {"name": "起拍", "src": "cue.jpg"}
    ],
    "skills": [
      {
        "name": "双音",
        "kind": "连击",
        "desc": "菲利克斯挥出金色声弧。半拍后，巴索沿同一路径补上低音，连续命中会加重第二拍。",
        "icon": "<path d=\"M11 42C15 32 32 33 29 12C38 28 30 40 11 42ZM29 44C40 38 48 26 37 9M12 30L17 17M17 17L23 15\"/><circle cx=\"10\" cy=\"32\" r=\"3\"/>",
        "art": "chord.jpg",
        "src": "chord.mp4",
        "poster": "hero.jpg",
        "size": "3.2 MB",
        "framing": {
          "focus": 50,
          "height": 0.72,
          "shift": 0.22
        },
        "captions": [
          [
            1.38,
            3.4,
            1
          ]
        ]
      },
      {
        "name": "错拍",
        "kind": "位移",
        "desc": "向侧面滑步，把上一拍的身影留在原地。残影消散时震出低音，让追上来的对手减速。",
        "icon": "<path d=\"M6 23H19M4 30H16M9 37H18M20 15L31 27 20 39M30 10L46 27 30 44 35 27Z\"/>",
        "art": "skip.jpg",
        "src": "skip.mp4",
        "poster": "back.jpg",
        "size": "3.2 MB",
        "framing": {
          "focus": 50,
          "height": 0.81,
          "shift": 0.24
        },
        "captions": [
          [
            1.58,
            4.01,
            2
          ]
        ]
      },
      {
        "name": "休止",
        "kind": "控场",
        "desc": "背后的节拍器亮起，脚下展开休止区。场内对手短暂沉默，红色音柱落尽时恢复。",
        "icon": "<ellipse cx=\"27\" cy=\"35\" rx=\"21\" ry=\"7\"/><path d=\"M7 33V25M12 30V19M17 28V15M37 28V15M42 30V19M47 33V25\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M22 10h3v21h-3zM29 10h3v21h-3z\"/>",
        "art": "rest.jpg",
        "src": "rest.mp4",
        "poster": "back.jpg",
        "size": "3.2 MB",
        "framing": {
          "focus": 50,
          "height": 0.86,
          "shift": 0.22
        },
        "captions": [
          [
            0.89,
            3.98,
            3
          ]
        ]
      },
      {
        "name": "终曲",
        "kind": "终极技能",
        "desc": "金色第一拍标记范围内的对手。巴索应声现身，以低音重击标记目标，再向外荡开一圈余波。",
        "icon": "<path d=\"M27 41L11 25Q6 20 7 9Q12 18 22 18L27 11 32 18Q42 18 47 9Q48 20 43 25ZM18 23L24 26M36 23L30 26M27 30V36M8 34Q27 52 46 34M12 42Q27 54 42 42\"/>",
        "art": "finale.jpg",
        "src": "finale.mp4",
        "poster": "hero.jpg",
        "size": "8.7 MB",
        "framing": {
          "focus": 50,
          "height": 0.66,
          "shift": 0.24
        },
        "captions": [
          [
            0.86,
            3.62,
            4
          ]
        ]
      }
    ],
    "lines": [
      {
        "name": "登场",
        "quote": "我叫菲利克斯。",
        "src": "line0.mp4",
        "size": "0.4 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "双音",
        "quote": "听，还有第二声。",
        "src": "line1.mp4",
        "size": "0.5 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "错拍",
        "quote": "你慢了半拍。",
        "src": "line2.mp4",
        "size": "0.7 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "休止",
        "quote": "嘘。这一小节，休止。",
        "src": "line3.mp4",
        "size": "0.9 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "终曲",
        "quote": "巴索，跟上！最后一拍！",
        "src": "line4.mp4",
        "size": "1.0 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "得意",
        "quote": "刚才的坏主意？当然是他的。",
        "src": "line5.mp4",
        "size": "0.8 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "搭档",
        "quote": "我最喜欢的，是我们合奏的那一刻。",
        "src": "line6.mp4",
        "size": "0.7 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      }
    ],
    "showTitle": "起拍",
    "showKind": "待机演出",
    "audio": "原创配乐",
    "summary": "菲利克斯理了理衣领，抬手给出第一拍。巴索睁开眼睛，低音从身后响起。",
    "tag": "菲利克斯与巴索",
    "bio": [
      "在维也纳的音乐厅里，菲利克斯有个小习惯。乐团已经准备好了，他偏要多等半拍，看看谁先忍不住。",
      "每次都是巴索。藏在弓里的数字搭档会轻轻哼一声。少年一笑，转身拉开弓，巴索巨大的身影便在他身后浮现。"
    ],
    "listen": "听他说",
    "rear": {
      "name": "越肩跟拍",
      "src": "shoulder.mp4",
      "poster": "shoulder.jpg",
      "size": "6.3 MB",
      "framing": {
        "height": 0.64,
        "focus": 31,
        "shift": 0.33
      },
      "desc": "节拍器藏在肩胛之间，起拍时亮起。弓留在左侧，燕尾顺着步伐分开，前方道路始终可见。",
      "stills": [
        {
          "name": "背面定妆",
          "src": "back.jpg"
        },
        {
          "name": "越肩视角",
          "src": "shoulder.jpg"
        }
      ]
    }
  }
];
