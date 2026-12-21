// Add one object per hero. Assets are relative to the folder named by id.
window.HEROES = [
  {
    "id": "yuegu",
    "name": "月鼓",
    "play4k": "debut-4k.mp4",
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
    "seal": "archer",
    "line": "你看的是我，还是箭？",
    "duration": "0:14",
    "art": "hero.jpg",
    "face": "face.jpg",
    "preview": "debut.mp4",
    "mobile": "mobile.mp4",
    "focus": "50%",
    "framing": {
      "height": 0.76,
      "shift": 0.24
    },
    "scenes": [
      {
        "at": 0,
        "name": "待机",
        "thumb": "wait.jpg"
      },
      {
        "at": 4.5,
        "name": "拉弓",
        "thumb": "draw.jpg"
      },
      {
        "at": 8.96,
        "name": "巴索",
        "thumb": "duet.jpg"
      }
    ],
    "files": [
      {
        "name": "高清 1080p",
        "src": "felix.mp4",
        "size": "25.8 MB",
        "format": "H.264"
      },
      {
        "name": "超清 4K",
        "src": "felix-4k.mp4",
        "size": "50.8 MB",
        "format": "HEVC"
      }
    ],
    "stills": [
      {
        "name": "待机",
        "src": "hero.jpg"
      },
      {
        "name": "满弓",
        "src": "cue.jpg"
      },
      {
        "name": "裂羽",
        "src": "split.jpg"
      },
      {
        "name": "逐影",
        "src": "pursuit.jpg"
      },
      {
        "name": "锁域",
        "src": "tether.jpg"
      },
      {
        "name": "魔临 · 共弓",
        "src": "basso.jpg"
      },
      {
        "name": "魔临 · 离弦",
        "src": "release.jpg"
      }
    ],
    "skills": [
      {
        "name": "裂羽",
        "kind": "分裂箭",
        "desc": "一箭离弓，分成一金两红三道光矢，呈扇形掠过前方。",
        "icon": "<path d=\"M7 45L24 28M23 29L22 7M22 7L17 14M22 7L27 14M23 29L46 28M46 28L39 23M46 28L39 33M23 29L42 10M33 12L42 10L40 19M7 37L7 45L15 45\"/>",
        "art": "split.jpg",
        "src": "split.mp4",
        "size": "3.5 MB",
        "poster": "hero.jpg",
        "framing": {
          "focus": 49,
          "height": 0.656,
          "shift": 0.245
        },
        "captions": [
          [
            0.27,
            3.54,
            1
          ]
        ],
        "field": {
          "src": "split-field.mp4",
          "size": "6.1 MB",
          "name": "裂羽",
          "poster": "practice.jpg",
          "art": "triple.jpg",
          "desc": "一箭分出三道光矢，分别命中前方的三枚晶体。",
          "fieldView": true,
          "captions": [
            [
              0.23,
              3.42,
              1
            ]
          ]
        }
      },
      {
        "name": "逐影",
        "kind": "位移箭",
        "desc": "光箭在前方留下锚点。菲利克斯沿箭迹疾掠，抵达时锚点消散。",
        "icon": "<path d=\"M8 38Q22 20 37 17M8 45Q27 39 39 23M8 27L15 23M14 18L21 15M40 6L47 15L40 24L33 15Z\"/><path fill=\"currentColor\" d=\"M17 34L29 23L26 30L31 30Z\"/>",
        "art": "pursuit.jpg",
        "src": "pursuit.mp4",
        "size": "5.1 MB",
        "poster": "shoulder.jpg",
        "framing": {
          "focus": 38,
          "height": 0.69,
          "shift": 0.325
        },
        "captions": [
          [
            0.85,
            3.33,
            2
          ]
        ],
        "field": {
          "src": "pursuit-field.mp4",
          "size": "7.0 MB",
          "name": "逐影",
          "poster": "shoulder.jpg",
          "art": "roof.jpg",
          "desc": "红箭留下锚点。菲利克斯沿箭迹越过拱门，落在高处的露台上。",
          "fieldView": true,
          "captions": [
            [
              0.81,
              3.18,
              2
            ]
          ]
        }
      },
      {
        "name": "锁域",
        "kind": "控场箭",
        "desc": "一箭落地，三枚光锚连成封锁区。区内的对手减速，触碰边线时会被短暂束缚。",
        "icon": "<path d=\"M24 13L9 37M13 41H41M45 37L30 13M27 15V30L13 38M27 30L41 38M27 5L32 10L27 15L22 10ZM4 41L9 36L14 41L9 46ZM40 41L45 36L50 41L45 46Z\"/>",
        "art": "tether.jpg",
        "src": "tether.mp4",
        "size": "4.5 MB",
        "poster": "back.jpg",
        "framing": {
          "focus": 50,
          "height": 0.565,
          "shift": 0.29
        },
        "captions": [
          [
            1.26,
            4.8,
            3
          ]
        ],
        "field": {
          "src": "tether-field.mp4",
          "size": "7.1 MB",
          "name": "锁域",
          "poster": "practice.jpg",
          "art": "lock.jpg",
          "desc": "落点展开三角封锁区。越过红线的目标会被短暂缚住。",
          "fieldView": true,
          "captions": [
            [
              1.09,
              4.71,
              3
            ]
          ]
        }
      },
      {
        "name": "魔临",
        "kind": "终极技能",
        "desc": "弓上的红光凝成巴索。两人一同拉满弓，弦响时，巴索化作那一箭。",
        "icon": "<path d=\"M6 6Q7 22 19 22L27 15L35 22Q47 22 48 6Q51 25 41 30L39 38L27 49L15 38L13 30Q3 25 6 6ZM17 28L24 31M37 28L30 31M24 37L27 41L30 37\"/>",
        "art": "basso.jpg",
        "src": "basso.mp4",
        "size": "11.0 MB",
        "poster": "lake.jpg",
        "captions": [
          [
            0.78,
            1.68,
            "巴索。"
          ],
          [
            2.16,
            3.43,
            "我在。"
          ]
        ],
        "field": {
          "src": "basso-field.mp4",
          "size": "10.0 MB",
          "name": "魔临",
          "poster": "practice.jpg",
          "art": "gate.jpg",
          "desc": "弓徽亮起，巴索从菲利克斯肩后现身。两人合力射出一箭，击退沿途的目标。",
          "fieldView": true,
          "captions": [
            [
              0.78,
              1.68,
              "巴索。"
            ],
            [
              2.16,
              3.43,
              "我在。"
            ]
          ]
        },
        "fullFrame": true,
        "defaultView": "show",
        "files": [
          {
            "name": "高清 1080p",
            "src": "basso.mp4",
            "size": "11.0 MB",
            "format": "H.264"
          },
          {
            "name": "超清 4K",
            "src": "basso-4k.mp4",
            "size": "55.7 MB",
            "format": "HEVC"
          }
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
        "name": "裂羽",
        "quote": "看仔细了。一箭，三道光。",
        "src": "archer1.mp4",
        "size": "0.7 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "逐影",
        "quote": "箭到哪儿，我就到哪儿。",
        "src": "archer2.mp4",
        "size": "0.6 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "锁域",
        "quote": "三点，连成一片。锁定！",
        "src": "archer3.mp4",
        "size": "0.7 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "魔临",
        "quote": "巴索。　我在。",
        "src": "answer.mp4",
        "size": "3.7 MB",
        "poster": "lake.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        },
        "fullFrame": true,
        "captions": [
          [
            0.78,
            1.68,
            "巴索。"
          ],
          [
            2.16,
            3.43,
            "我在。"
          ]
        ]
      },
      {
        "name": "搭档",
        "quote": "他的脾气可没我这么好。",
        "src": "archer5.mp4",
        "size": "0.8 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      },
      {
        "name": "爱好",
        "quote": "空闲的时候，我喜欢拉小提琴。",
        "src": "archer6.mp4",
        "size": "0.7 MB",
        "poster": "face.jpg",
        "framing": {
          "height": 1.05,
          "focus": 50,
          "shift": 0.27
        }
      }
    ],
    "showTitle": "弓与恶魔",
    "showKind": "待机演出",
    "audio": "原创配乐",
    "summary": "菲利克斯理好衣领，转身拉开弓。巴索在他身后睁眼。",
    "tag": "维也纳的弓手",
    "bio": [
      "维也纳的菲利克斯总爱给人留一个破绽。你还看着他刚才站过的地方，他已经追着箭光到了另一头。",
      "平日里，他喜欢在露台上拉小提琴。巴索嫌他练琴吵，可每次菲利克斯收好琴走回屋里，弓里都会传来一句低低的「再拉一遍」。"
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
      "desc": "背上的红色弓徽在疾行时亮起。弓随左手摆动，燕尾在腰后分开，视线越过右肩就能看清前方。",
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
    },
    "redirects": {
      "chord": "split",
      "skip": "pursuit",
      "rest": "tether",
      "finale": "basso"
    },
    "reel": {
      "name": "越肩视角 · 四技连播",
      "src": "field.mp4",
      "poster": "practice.jpg",
      "fieldView": true,
      "chapters": [
        0,
        6,
        13,
        20
      ],
      "captions": [
        [
          0.23,
          3.42,
          1
        ],
        [
          6.81,
          9.18,
          2
        ],
        [
          14.09,
          17.71,
          3
        ],
        [
          20.78,
          21.68,
          "巴索。"
        ],
        [
          22.16,
          23.43,
          "我在。"
        ]
      ],
      "files": [
        {
          "name": "高清 1080p",
          "src": "field.mp4",
          "size": "30.4 MB",
          "format": "H.264"
        },
        {
          "name": "超清 4K",
          "src": "field-4k.mp4",
          "size": "88.5 MB",
          "format": "HEVC"
        }
      ]
    },
    "revisions": {
      "basso.mp4": "duo2",
      "basso-field.mp4": "duo2",
      "basso.jpg": "duo2",
      "gate.jpg": "duo2",
      "field.mp4": "duo2",
      "field-4k.mp4": "duo2",
      "skills.mp4": "duo2"
    }
  }
];
