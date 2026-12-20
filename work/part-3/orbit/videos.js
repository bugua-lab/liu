// Featured portraits first, followed by quieter palettes and brighter campaigns.
const orbitVideos = [
  {
    "src": "ae 动态海报/天奕190产品力视频.mp4",
    "ratio": 0.6428571428571429,
    "seconds": 29,
    "group": 1,
    "cover": "web/封面/Snipaste_2026-12-13_08-49-21.webp",
    "row": 0,
    "slot": 1,
    "web": "web/ae 动态海报/天奕190产品力视频.mp4"
  },
  {
    "src": "剪辑/1231天奕比稿 (4).mp4",
    "ratio": 0.75,
    "seconds": 26,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_09-03-40.webp",
    "row": 1,
    "slot": 1,
    "web": "web/剪辑/1231天奕比稿 (4).mp4"
  },
  {
    "src": "剪辑/1231天奕比稿 (5).mp4",
    "ratio": 0.75,
    "seconds": 35,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_09-03-56.webp",
    "row": 1,
    "slot": 2,
    "web": "web/剪辑/1231天奕比稿 (5).mp4"
  },
  {
    "src": "ae 动态海报/甲第比稿动态海报.mp4",
    "ratio": 0.5625,
    "seconds": 19,
    "group": 1,
    "cover": "web/封面/Snipaste_2026-12-13_08-48-09.webp",
    "row": 0,
    "slot": 0,
    "web": "web/ae 动态海报/甲第比稿动态海报.mp4"
  },
  {
    "src": "剪辑/1231天奕比稿 (6).mp4",
    "ratio": 1.7777777777777777,
    "seconds": 25,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_09-04-10.webp",
    "row": 2,
    "slot": 1,
    "web": "web/剪辑/1231天奕比稿 (6).mp4"
  },
  {
    "src": "剪辑/1231天奕比稿 (2).mp4",
    "ratio": 1.7777777777777777,
    "seconds": 23,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_09-03-15.webp",
    "row": 3,
    "slot": 0,
    "web": "web/剪辑/1231天奕比稿 (2).mp4"
  },
  {
    "src": "ae 动态海报/湖南天珺户型动态海报.mp4",
    "ratio": 2.5,
    "seconds": 10,
    "group": 1,
    "cover": "web/封面/Snipaste_2026-12-13_08-47-31.webp",
    "row": 6,
    "slot": 0,
    "web": "web/ae 动态海报/湖南天珺户型动态海报.mp4"
  },
  {
    "src": "剪辑/0225 入市视频脚本.mp4",
    "ratio": 1.7777777777777777,
    "seconds": 64,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_08-53-41.webp",
    "row": 5,
    "slot": 1,
    "web": "web/剪辑/0225 入市视频脚本.mp4"
  },
  {
    "src": "剪辑/0211保利江苏比稿.mp4",
    "ratio": 2.1670428893905194,
    "seconds": 144,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_08-52-58.webp",
    "row": 6,
    "slot": 1,
    "web": "web/剪辑/0211保利江苏比稿.mp4"
  },
  {
    "src": "ae 动态海报/山东健康户型视频2.mp4",
    "ratio": 0.6677083333333333,
    "seconds": 40,
    "group": 1,
    "cover": "web/封面/Snipaste_2026-12-13_08-49-05.webp",
    "row": 0,
    "slot": 2,
    "web": "web/ae 动态海报/山东健康户型视频2.mp4"
  },
  {
    "src": "剪辑/1231天奕比稿 (3).mp4",
    "ratio": 0.75,
    "seconds": 21,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_09-03-31.webp",
    "row": 1,
    "slot": 0,
    "web": "web/剪辑/1231天奕比稿 (3).mp4"
  },
  {
    "src": "剪辑/1231天奕比稿 (1).mp4",
    "ratio": 1.7777777777777777,
    "seconds": 23,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_09-03-01.webp",
    "row": 3,
    "slot": 1,
    "web": "web/剪辑/1231天奕比稿 (1).mp4"
  },
  {
    "src": "剪辑/已复制_天奕比稿2 (4).mp4",
    "ratio": 1.7777777777777777,
    "seconds": 90,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_08-55-47.webp",
    "coverFit": "cover",
    "row": 2,
    "slot": 0,
    "web": "web/剪辑/已复制_天奕比稿2 (4).mp4"
  },
  {
    "src": "剪辑/0210星友汇视频增加素材.mp4",
    "ratio": 2.1670428893905194,
    "seconds": 170,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_08-52-34.webp",
    "row": 7,
    "slot": 0,
    "web": "web/剪辑/0210星友汇视频增加素材.mp4"
  },
  {
    "src": "剪辑/0408中山琅悦入市形象片文件夹.mp4",
    "ratio": 1.7777777777777777,
    "seconds": 62,
    "group": 3,
    "cover": "web/封面/Snipaste_2026-12-13_08-54-11.webp",
    "row": 5,
    "slot": 0,
    "web": "web/剪辑/0408中山琅悦入市形象片文件夹.mp4"
  },
  {
    "src": "ai视频/0519-悬念视频01.mp4",
    "ratio": 0.46153846153846156,
    "seconds": 14,
    "group": 2,
    "cover": "web/封面/Snipaste_2026-12-13_08-51-35.webp",
    "row": 4,
    "slot": 0,
    "web": "web/ai视频/0519-悬念视频01.mp4"
  },
  {
    "src": "ai视频/0519-悬念视频02.mp4",
    "ratio": 0.4619332763045338,
    "seconds": 18,
    "group": 2,
    "cover": "web/封面/Snipaste_2026-12-13_08-51-46.webp",
    "row": 4,
    "slot": 1,
    "web": "web/ai视频/0519-悬念视频02.mp4"
  },
  {
    "src": "ai视频/0519-悬念视频03.mp4",
    "ratio": 0.46153846153846156,
    "seconds": 14,
    "group": 2,
    "cover": "web/封面/Snipaste_2026-12-13_08-52-02.webp",
    "row": 4,
    "slot": 2,
    "web": "web/ai视频/0519-悬念视频03.mp4"
  }
];
