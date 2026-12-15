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
  }
];
