// 作品集配置文件：后续新增 Part 1 / Part 3 / Part 4 的图片或视频时，只需编辑此文件，无需改动 index.html
const CAREER_STORIES = {
  "01": [
    "我从快消品牌的促销海报和卖场陈列做起，后来转向房地产广告。那几年，行业里到处都是机会。大家像是进了同一座舞池，拼命工作，仿佛有用不完的力气。",
    "从项目主视觉到楼书、海报、单张和围挡，一稿接一稿，抬头又是天亮。舞池里的音乐从没停过，我却渐渐跳累了。",
    "我决定换个行业，去做日化包装。一天十几张效果图，有时，换来换去的只是一朵花。"
  ],
  "02": [
    "离开包装公司后，朋友介绍了一份私单。我在家替白鹿青崖做稿子，做着做着，老板邀请我去公司上班。",
    "后来，疫情中公司关了门。整个世界突然安静下来。",
    "我留在家里，从头学起了三维建模。日子看似停在了原地，一些新的东西却在悄悄生长。"
  ],
  "03": [
    "我学三维，本想给自己找一条新路。没想到，帮老同事渲染的一个 3D Logo，又把我带回了熟悉的房地产广告行业。",
    "在东莞的那段日子，像是一场独奏。从三维制作到 AI 影像，作曲、编曲、演奏，都得我一个人来。连「乐器」也是我自己带去的那台电脑。",
    "离开东莞，那场独奏也就告一段落了。",
    "回到广州后，我加入了凡奇广告。那段时间，我在剪辑上学到了很多。一个镜头多停半秒，下一幕早一点接进来，整段片子的节奏就变了。"
  ],
  "04": [
    "离开广州后，我回家试着创业。给自己留了半年，慢慢想清楚一件事。几次想离开地产广告，我始终舍不得放下的，是做视觉设计这件事。",
    "这一次，我走得更远，来到了杭州。在千问 AI 平台官网项目里，我为其中一些页面模块做视觉设计，也制作了网站上的部分视频和动效。",
    "平面、三维、动态影像，这些年一路学来的本事，像几根音色不同的弦，终于在同一首曲子里响了起来。"
  ]
};

const PORTFOLIO_WORKS = {
  "01": [
    {
      slug: "packaging-slot",
      status: "ready",
      code: "SIDE A · PACKAGING",
      year: "阶段一 / 阶段二",
      category: "包装设计",
      title: "包装设计 · 日用消费品",
      tag: "湿巾 / 个护 / 家清",
      summary: "选自我在奔步和白鹿青崖工作期间的包装设计。",
      themeAccent: "#ef813f",
      layout: "packaging-slot",
      cover: "work/part-1/效1果图.png",
      media: [
        { title:"蓝色湿巾", cutout:"Image 6.png", src:"work/part-1/效果图1.png", ratio:1673/1004 },
        { title:"浅蓝湿巾", cutout:"Image 3.png", src:"work/part-1/效果图3.jpg", bounds:[145,275,1710,770] },
        { title:"粉色湿巾", cutout:"Image 4.png", src:"work/part-1/效果图2.jpg", bounds:[145,275,1710,770] },
        { title:"蜜桃色湿巾", cutout:"Image 2.png", src:"work/part-1/效果图5.jpg", bounds:[145,275,1710,770] },
        { title:"紫色湿巾", cutout:"Image 7.png", src:"work/part-1/效果图1.jpg", bounds:[145,275,1710,770] },
        { title:"白茶", cutout:"Image-5.png", src:"work/part-1/白茶效果图.jpg", ratio:419/1710 },
        { title:"蜜桃", cutout:"Image 9.png", src:"work/part-1/桃子效果图.jpg", ratio:494/1814 },
        { title:"莲花", cutout:"Image 1.png", src:"work/part-1/蛋白效果图.jpg", ratio:636/1799 },
        { title:"草莓洗护", cutout:"Image 11.png", src:"work/part-1/瓶子3.png", bounds:[815,90,370,880] },
        { title:"洗衣液", cutout:"Image 10.png", src:"work/part-1/瓶子.png", ratio:555/814 },
        { title:"立白洗洁精", cutout:"Image 12.png", src:"work/part-1/瓶子2.png", bounds:[740,100,550,870] },
        { title:"薄荷绿湿巾", cutout:"Image 8.png", src:"work/part-1/效1果图.png", ratio:797/1327 },
        { title:"白茶外盒", cutout:"Image-05.png", src:"work/part-1/白茶效果图.jpg", ratio:500/1909 },
        { title:"蜜桃外盒", cutout:"Image-09.png", src:"work/part-1/桃子效果图.jpg", ratio:557/1908 },
        { title:"莲花外盒", cutout:"Image-01.png", src:"work/part-1/蛋白效果图.jpg", ratio:707/1908 },
        { title:"洗衣液补充装", cutout:"Image-101.png", src:"work/part-1/瓶子.png", ratio:606/814 }
      ]
    },
    {
      slug: "real-estate-visuals",
      status: "coming-soon",
      code: "SIDE A · CASE 01",
      year: "2015–2020",
      category: "品牌与地产",
      title: "房地产广告设计",
      tag: "地产主视觉 / 品牌画册 / 空间导视",
      summary: "为保利、合景、新鸿基、中海等地产项目设计主视觉、楼书和户外广告。",
      themeAccent: "#d1aa86",
      deliverables: ["项目主视觉", "高定楼书画册", "户外与展厅视觉"],
      placeholderSlots: [
        { code: "SLOT 01", label: "保利 · 地产主视觉", note: "作品整理中" },
        { code: "SLOT 02", label: "合景 / 新鸿基画册", note: "作品整理中" },
        { code: "SLOT 03", label: "中海 / 融创空间导视", note: "作品整理中" }
      ]
    },
    {
      slug: "fmcg-campaigns",
      status: "coming-soon",
      code: "SIDE A · CASE 02",
      year: "2017–2021",
      category: "品牌与礼盒",
      title: "快消品牌推广设计",
      tag: "整合营销 KV / 包装延展 / 终端陈列",
      summary: "为快消品牌设计促销海报、卖场陈列物料和产品包装。",
      themeAccent: "#c89b6e",
      deliverables: ["营销主视觉 KV", "产品包装延展", "渠道传播物料"],
      placeholderSlots: [
        { code: "SLOT 04", label: "立白 · 整合营销 KV", note: "作品整理中" },
        { code: "SLOT 05", label: "红牛 / 康师傅视觉", note: "作品整理中" },
        { code: "SLOT 06", label: "维他可可包装延展", note: "作品整理中" }
      ]
    }
  ],
  "02": [
    {
      slug: "yueguangshuishou",
      code: "SIDE A · CASE 01",
      year: "2021",
      category: "品牌与礼盒",
      layout: "masonry-gallery",
      themeAccent: "#76a8d8",
      title: "月光水手 · 中秋礼盒",
      shortTitle: "月光水手",
      tag: "节日礼盒 / 插画延展 / 周边体验",
      tagline: "这份中秋礼盒，始于一幅在市集上遇见的画。",
      summary: "从市集插画中提取夜蓝与月白，应用在礼盒、光盘和随身周边上。",
      credits: ["礼盒包装设计", "插画视觉延展", "周边体验策划", "中秋限定"],
      background: "团队在创意市集买下了一幅画的版权，打算把它做成中秋礼盒，送给客户和朋友。",
      goal: "沿着画里的月光航线，把礼盒、光盘和随身物件设计成一套。",
      insights: [
        { label: "音乐光盘", desc: "把中秋夜的音乐收进光盘，节后也能随时重听。" },
        { label: "随身周边", desc: "挑选日常用得上的织物和小物件，让插画从礼盒走进日常。" },
        { label: "微光与香气", desc: "用柔和的灯光和淡淡的香气，呼应画里的月夜。" }
      ],
      commercialPath: [
        { label: "插画与配色", desc: "保留原画笔触，用夜蓝和月白统一礼盒与周边的配色。" },
        { label: "开盒体验", desc: "打开礼盒看见插画，播放光盘听见音乐，随身小物上也能找到画里的细节。" }
      ],
      characters: [],
      cover: "work/part-2/yueguangshuishou/yueguangshuishou-1.png",
      series: [
        {
          id: "moonlit-main",
          title: "01",
          layout: "hero4",
          items: [
            { type: "image", hero: true, src: "work/part-2/yueguangshuishou/yueguangshuishou-1.png", width: 1920, height: 1080 },
            { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-2.png", width: 1920, height: 1080 },
            { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-3.png", width: 1920, height: 1080 },
            { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-6.png", width: 1920, height: 1080 },
            { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-7.png", width: 1920, height: 1080 },
            { type: "image", span2: true, src: "work/part-2/yueguangshuishou/yueguangshuishou-4.png", width: 1920, height: 1080 },
            { type: "image", span2: true, src: "work/part-2/yueguangshuishou/yueguangshuishou-5.png", width: 1920, height: 1080 }
          ]
        }
      ],
      scatterShards: [
        { src: "work/part-2/yueguangshuishou/yueguangshuishou-1.png", label: "月光水手", kind: "hero", shape: "portrait", pos: "52% 50%" },
        { src: "work/part-2/yueguangshuishou/yueguangshuishou-3.png", label: "月光水手 · 主题光盘", kind: "card", shape: "square", pos: "50% 50%" },
        { src: "work/part-2/yueguangshuishou/yueguangshuishou-4.png", label: "月光水手 · 周边延展", kind: "card", shape: "wide", pos: "50% 50%" }
      ],
      media: [
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-1.png", caption: "礼盒整体主视觉 · 月光航行意象定调", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-1-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-1-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-1-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-2.png", caption: "开盒结构与内衬视觉延展", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-2-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-2-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-2-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-3.png", caption: "主题光盘与月光印记细节", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-3-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-3-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-3-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-4.png", caption: "插画延展物料与织物周边", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-4-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-4-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-4-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-5.png", caption: "配件陈列与多维开盒体验", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-5-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-5-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-5-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-6.png", caption: "白模结构推演与比例验证", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-6-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-6-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-6-960.webp 960w" },
        { type: "image", src: "work/part-2/yueguangshuishou/yueguangshuishou-7.png", caption: "平面展开刀版与视觉规范总览", width: 1920, height: 1080, mobileWebp: "work/part-2/yueguangshuishou/yueguangshuishou-7-480.webp", webp: "work/part-2/yueguangshuishou/yueguangshuishou-7-640.webp 640w, work/part-2/yueguangshuishou/yueguangshuishou-7-960.webp 960w" }
      ]
    },
    {
      slug: "mingqibangongshi",
      code: "SIDE B · CASE 02",
      year: "2022",
      category: "IP 与 3D",
      layout: "masonry-gallery",
      themeAccent: "#9b6bff",
      title: "名创优品 · 名气办公室",
      shortTitle: "名气办公室",
      tag: "社群 IP 设计 / 2D 角色群像 × 3D 装备延展",
      tagline: "五位性格各异的同事，一间热闹的办公室。",
      summary: "我负责名气办公室的全部平面设计。项目结束后，我为作品集制作了三维场景，并用 AI 探索五位角色的新形象。",
      credits: ["社群 IP 设计", "5 位原创角色", "2D 群像 × 3D 装备延展", "MINISO"],
      background: "名创优品希望在促销信息之外，给社群成员一些能聊起来的日常话题。",
      goal: "用五位办公室角色讲上班趣事，把新品介绍和福利消息穿插在故事里。",
      insights: [
        { label: "为兴趣买单", desc: "年轻用户更愿意为个人热爱与情绪价值买单，重视消费过程中的自我满足。" },
        { label: "看重性价比", desc: "拒绝盲目溢价，追求合理预算内的高品质与好设计，看重真实性价比。" },
        { label: "喜欢新鲜设计", desc: "对具有视觉冲击力与精致细节的潮玩好物天然敏感，乐于主动分享。" },
        { label: "在意角色个性", desc: "比起冰冷的卖点罗列，更愿意与“有性格、懂自己”的品牌人设建立长期关系。" }
      ],
      commercialPath: [
        { label: "角色分工", desc: "五位角色各有专长，分别介绍好物、发布福利或发起讨论。" },
        { label: "办公室日常", desc: "从同事间的小事里找故事，持续更新社群内容。" },
        { label: "收集产品建议", desc: "把社群里的吐槽和点子整理成产品建议。" }
      ],
      characters: [
        {
          id: "01",
          code: "EMP-01",
          enRole: "BOSS",
          badge: "私域吉祥物 · 幕后大老板",
          accent: "#d9a441",
          stageTint: "rgba(217, 164, 65, 0.16)",
          name: "名老师 -- 老板",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-8.png",
          quote: "“好好干啊同学们”",
          traits: [
            "心怀宏图大志，立志将名气办公室做大做强",
            "偶尔犯迷糊，日常被聪明员工反套路发福利",
            "私域社群里的精神吉祥物",
            "保持老板神秘人设，很少亲自在粉丝群露面"
          ]
        },
        {
          id: "02",
          code: "EMP-02",
          enRole: "ACTUARY",
          badge: "省钱担当 · 套路老板 No.1",
          accent: "#df5a4f",
          stageTint: "rgba(223, 90, 79, 0.15)",
          name: "小算盘 -- 精算师",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-3.png",
          quote: "“再少点”",
          traits: [
            "精明爱算账，帮粉丝把每一笔优惠打到极致",
            "砍价省钱全靠撒娇耍赖两手抓",
            "干啥啥不行，套路老板放福利第一名"
          ]
        },
        {
          id: "03",
          code: "EMP-03",
          enRole: "STYLIST",
          badge: "颜值先锋 · 傲娇嘴强王者",
          accent: "#f08a4b",
          stageTint: "rgba(240, 138, 75, 0.15)",
          name: "小 A -- 品牌师",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-2.png",
          quote: "“学着点”",
          traits: [
            "办公室行走的穿搭与美妆教科书",
            "傲娇毒舌但审美在线的嘴强王者",
            "总因品味太挑剔而自带“格格不入”的喜剧反差"
          ]
        },
        {
          id: "04",
          code: "EMP-04",
          enRole: "INTERN",
          badge: "社群播报员 · 粉丝共鸣担当",
          accent: "#e2787d",
          stageTint: "rgba(226, 120, 125, 0.15)",
          name: "茶水白 -- 实习生",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-1.png",
          quote: "“好的，让我来”",
          traits: [
            "天然呆又热心肠的职场新人",
            "负责私域社群日常对接、答疑与活动播报",
            "自带“打工人共情体质”，最容易拉近与粉丝的亲近感"
          ]
        },
        {
          id: "05",
          code: "EMP-05",
          enRole: "MASTER ZAO",
          badge: "2D → 3D 限定企划主角",
          featured3d: true,
          accent: "#6bf254",
          stageTint: "rgba(136, 92, 246, 0.16)",
          name: "造师傅 -- 产品经理",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-9.png",
          quote: "“这不很简单嘛”",
          traits: [
            "高智商低情商的硬核技术宅",
            "脑洞大开的发明家，专造稀奇古怪的趣味好物",
            "嘴上说着很简单，造了一堆又好像什么都没造"
          ]
        }
      ],
      artifactsIntro: "项目结束后，我为发明家造师傅补做了三维设计，把他的三件发明分别装进透明吸塑包装。",
      artifacts: [
        {
          id: "01",
          code: "GEAR-01",
          watermark: "VISION",
          name: "幻创灵瞳",
          enName: "PHANTOM VISOR",
          accent: "#3de5e8",
          tags: ["AR 目镜模块", "全息真视", "吸塑收藏卡"],
          lore: "赋予你真视之力，识破一切幻术和假象，还原世界的本来面目。",
          detail: "冰青色半透吸塑外壳搭配战术目镜全息光环特写，以清冷科技质感塑造造师傅的“洞察之眼”。",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-4.png"
        },
        {
          id: "02",
          code: "GEAR-02",
          watermark: "CORE",
          name: "幻创星核",
          enName: "STARLIGHT CORE",
          accent: "#f5b841",
          tags: ["悬浮光核", "灵感驱动", "吸塑收藏卡"],
          lore: "亮起时，是一道灵感的闪电，点亮造师傅的创造力；暗淡时，是一个等待被解开的谜团，激发着造师傅探索的欲望。",
          detail: "熔金晶体吸塑卡配以高折射多面体星核特写，将抽象的“脑洞与灵感”转化为可视化的能量核心。",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-5.png"
        },
        {
          id: "03",
          code: "GEAR-03",
          watermark: "GRIP",
          name: "量子锁臂",
          enName: "QUANTUM ARM",
          accent: "#62f042",
          tags: ["量子机械臂", "精准操控", "吸塑收藏卡"],
          lore: "运用量子锁定技术，稳定抓取物体，精准操作。",
          detail: "高饱和荧光绿吸塑卡与微做旧机械臂关节、工业标贴特写呼应，强化潮玩级机能细节与硬核造物气质。",
          image: "work/part-2/mingchuangyoupin/mingchuangyoupin-6.png"
        }
      ],
      cover: "work/part-2/mingchuangyoupin/00.jpg",
      series: [
        {
          title: "名气办公室 · 五人群像",
          layout: "office",
          items: [{ src: "work/part-2/mingchuangyoupin/00.jpg", wide: true }]
        },
        {
          title: "办公室日常 · 表情包与四格漫画",
          layout: "office",
          items: [
            { src: "work/part-2/mingchuangyoupin/01.jpg", label: "社群表情包" },
            { src: "work/part-2/mingchuangyoupin/02.jpg", label: "小算盘与名老师的四格漫画" }
          ]
        },
        {
          title: "个人三维延展 · 名老师与造师傅",
          layout: "office",
          items: [
            { src: "work/part-2/mingchuangyoupin/03.jpg", label: "名老师的办公室" },
            { src: "work/part-2/mingchuangyoupin/04.jpg", label: "名老师 · 办公桌特写" },
            { src: "work/part-2/mingchuangyoupin/05.jpg", label: "造师傅的芯片工作台" },
            { src: "work/part-2/mingchuangyoupin/06.jpg", label: "造师傅 · 机械臂特写" }
          ]
        },
        {
          id: "miniso-kv",
          title: "造起来 · 主视觉与收藏装备",
          layout: "office",
          items: [
            { type: "image", wide: true, src: "work/part-2/mingchuangyoupin/mingchuangyoupin-7.png", width: 1932, height: 1088 },
            { type: "image", span2: true, src: "work/part-2/mingchuangyoupin/mingchuangyoupin-4.png", width: 1920, height: 1080 },
            { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-5.png", width: 1920, height: 1080 },
            { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-6.png", width: 1920, height: 1080 }
          ]
        },
        {
          title: "AI 辅助延展 · 五人群像与珠江新城合影",
          layout: "office",
          items: [
            { src: "work/part-2/mingchuangyoupin/Gemini_Generated_Image_yoif7lyoif7lyoif.jpeg", label: "五位角色的三维形象" },
            { src: "work/part-2/mingchuangyoupin/珠江新城背景版.png", label: "珠江新城 · 办公室合影" }
          ]
        }
      ],
      scatterShards: [
        { src: "work/part-2/mingchuangyoupin/mingchuangyoupin-7.png", label: "名气办公室", kind: "hero", shape: "wide", pos: "50% 45%" },
        { src: "work/part-2/mingchuangyoupin/mingchuangyoupin-4.png", label: "名气办公室 · 幻创灵瞳", kind: "card", shape: "portrait", pos: "0% 50%", zoom: 1.46, origin: "8% 50%" },
        { src: "work/part-2/mingchuangyoupin/mingchuangyoupin-5.png", label: "名气办公室 · 幻创星核", kind: "card", shape: "portrait", pos: "100% 50%", zoom: 1.46, origin: "92% 50%" },
        { src: "work/part-2/mingchuangyoupin/mingchuangyoupin-6.png", label: "名气办公室 · 量子锁臂", kind: "card", shape: "portrait", pos: "0% 50%", zoom: 1.46, origin: "8% 50%" },
        { src: "work/part-2/mingchuangyoupin/mingchuangyoupin-9.png", label: "造师傅 · 点击进专场", kind: "sticker" },
        { src: "work/part-2/mingchuangyoupin/mingchuangyoupin-8.png", label: "名老师 · 点击进专场", kind: "sticker" }
      ],
      media: [
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-1.png", width: 742, height: 958, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-1-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-1-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-1-742.webp 742w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-2.png", width: 700, height: 1008, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-2-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-2-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-2-700.webp 700w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-3.png", width: 1054, height: 933, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-3-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-3-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-3-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-4.png", width: 1920, height: 1080, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-4-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-4-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-4-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-5.png", width: 1920, height: 1080, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-5-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-5-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-5-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-6.png", width: 1920, height: 1080, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-6-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-6-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-6-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-7.png", width: 1932, height: 1088, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-7-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-7-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-7-960.webp 960w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-8.png", width: 837, height: 964, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-8-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-8-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-8-837.webp 837w" },
        { type: "image", src: "work/part-2/mingchuangyoupin/mingchuangyoupin-9.png", width: 959, height: 931, mobileWebp: "work/part-2/mingchuangyoupin/mingchuangyoupin-9-480.webp", webp: "work/part-2/mingchuangyoupin/mingchuangyoupin-9-640.webp 640w, work/part-2/mingchuangyoupin/mingchuangyoupin-9-959.webp 959w" }
      ]
    },
    {
      slug: "lianxi-3d",
      layout: "masonry-gallery",
      code: "SIDE B · LAB 01",
      year: "2022–2023",
      category: "个人 3D 练习",
      themeAccent: "#6da698",
      title: "3D 视觉练习册 · 花朵 / 兔年 / 月光 / 实景合成",
      shortTitle: "3D 视觉练习册",
      tag: "Blender / C4D · 四组个人练习",
      tagline: "工作之余，用不同题材练习造型、材质和布光。",
      summary: "2022–2023 年的四组个人练习，涵盖花朵、兔年、月光和实景合成。",
      credits: ["个人 3D 练习", "花朵系列", "兔年系列", "月光实验", "实景与 3D 结合"],
      cover: "work/part-2/lianxi/web/hua (1).jpg",
      series: [
        {
          id: "moon",
          title: "01",
          layout: "hero4",
          items: [
            { type: "image", hero: true, src: "work/part-2/lianxi/web/yueguang-1 (1).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/yueguang-card-1.jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/yueguang-card-2.jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/yueguang-1 (2).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/yueguang-1 (3).jpg", width: 1600, height: 900 }
          ]
        },
        {
          id: "real3d",
          title: "02",
          layout: "row3",
          items: [
            { type: "image", src: "work/part-2/lianxi/web/shijing-1.jpg", width: 646, height: 871 },
            { type: "image", src: "work/part-2/lianxi/web/shijing-2.jpg", width: 646, height: 871 },
            { type: "image", src: "work/part-2/lianxi/web/shijing-3.jpg", width: 646, height: 871 }
          ]
        },
        {
          id: "flower",
          title: "03",
          layout: "hero4",
          items: [
            { type: "image", hero: true, src: "work/part-2/lianxi/web/hua (1).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/hua (2).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/hua (3).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/hua (4).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/1.jpg", width: 1600, height: 900 },
            { type: "image", span2: true, src: "work/part-2/lianxi/web/2.jpg", width: 1600, height: 900 },
            { type: "image", span2: true, src: "work/part-2/lianxi/web/1untitled.jpg", width: 1600, height: 900 }
          ]
        },
        {
          id: "rabbit",
          title: "04",
          layout: "hero4",
          items: [
            { type: "image", hero: true, src: "work/part-2/lianxi/web/tunian (3).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/tunian (2).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/tunian (1).jpg", width: 1600, height: 901 },
            { type: "image", src: "work/part-2/lianxi/web/tunian (4).jpg", width: 1600, height: 900 },
            { type: "image", src: "work/part-2/lianxi/web/tunian (5).jpg", width: 1600, height: 900 }
          ]
        }
      ],
      media: [
        { type: "image", featured: true, src: "work/part-2/lianxi/web/yueguang-1 (1).jpg", caption: "03 月光实验 · 氛围与光影构图 01", width: 1600, height: 900 },
        { type: "image", featured: true, src: "work/part-2/lianxi/web/hua (1).jpg", caption: "01 花朵系列 · 造型与透光材质实验 01", width: 1600, height: 900 },
        { type: "image", featured: true, src: "work/part-2/lianxi/web/tunian (1).jpg", caption: "02 兔年系列 · 主题 3D 造型视觉 01", width: 1600, height: 901 },
        { type: "image", src: "work/part-2/lianxi/web/hua (2).jpg", caption: "01 花朵系列 · 造型与透光材质实验 02", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/hua (3).jpg", caption: "01 花朵系列 · 光影构图探索 03", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/hua (4).jpg", caption: "01 花朵系列 · 光影构图探索 04", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/1.jpg", caption: "01 花朵系列 · 延伸场景渲染 05", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/2.jpg", caption: "01 花朵系列 · 延伸场景渲染 06", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/1untitled.jpg", caption: "01 花朵系列 · 材质特写研究 07", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/tunian (2).jpg", caption: "02 兔年系列 · 主题 3D 造型视觉 02", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/tunian (3).jpg", caption: "02 兔年系列 · 场景与质感延展 03", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/tunian (4).jpg", caption: "02 兔年系列 · 场景与质感延展 04", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/tunian (5).jpg", caption: "02 兔年系列 · 细节与配色变体 05", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/yueguang-card-1.jpg", caption: "03 月光实验 · 星夜水球主视觉", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/yueguang-card-2.jpg", caption: "03 月光实验 · 星光幻彩主视觉", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/yueguang-1 (2).jpg", caption: "03 月光实验 · 氛围与光影构图 02", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/yueguang-1 (3).jpg", caption: "03 月光实验 · 氛围与光影构图 03", width: 1600, height: 900 },
        { type: "image", src: "work/part-2/lianxi/web/shijing-1.jpg", caption: "04 实景与 3D 结合 · 场景合成实验 01", width: 646, height: 871 },
        { type: "image", src: "work/part-2/lianxi/web/shijing-2.jpg", caption: "04 实景与 3D 结合 · 场景合成实验 02", width: 646, height: 871 },
        { type: "image", src: "work/part-2/lianxi/web/shijing-3.jpg", caption: "04 实景与 3D 结合 · 场景合成实验 03", width: 646, height: 871 }
      ]
    },
    {
      slug: "lianxi-video",
      layout: "masonry-gallery",
      code: "SIDE B · LAB 02",
      year: "2022–2025",
      category: "动态影像练习",
      themeAccent: "#f5b841",
      title: "三维动画与 AI 视频练习",
      shortTitle: "三维动画与 AI 视频练习",
      tag: "三维动画 18 支 · AI 视频 6 支",
      tagline: "物理模拟、镜头运动与后期合成练习。",
      summary: "18 支三维动画，6 支 AI 视频。",
      credits: ["3D 动效", "物理模拟", "后期合成", "AI 影像", "24 支短片"],
      cover: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-48-25.png",
      media: [
        { type: "video", wide: true, src: "work/part-2/lianxi/web-a/合成 2.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-47-33.png", caption: "01 · 视觉动效合成" },
        { type: "video", wide: true, src: "work/part-2/lianxi/web-a/合成-mov.mp4", poster: "work/part-2/lianxi/封面/yueguang-1 (1).jpg", caption: "02 · 月光水球动效" },
        { type: "video", src: "work/part-2/lianxi/web-a/垃圾袋.blend.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-48-25.png", caption: "03 · Blender 布料与物理动态模拟" },
        { type: "video", src: "work/part-2/lianxi/web-a/kaqius合成.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-47-20.png", caption: "04 · Kaqius 动态合成实验" },
        { type: "video", src: "work/part-2/lianxi/web-a/合成.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-47-47.png", caption: "05 · 视觉动效合成 01" },
        { type: "video", src: "work/part-2/lianxi/web-a/合成_1.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-48-06.png", caption: "06 · 视觉动效合成 03" },
        { type: "video", src: "work/part-2/lianxi/web-a/输出.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-48-41.png", caption: "07 · 渲染输出测试" },
        { type: "video", src: "work/part-2/lianxi/web-a/89b968c21b750500144a600e3030fefe_raw.mp4 合成 1.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-11_23-46-07.png", caption: "08 · 动态合成片段" },
        { type: "video", wide: true, src: "work/part-2/lianxi/web-a/huakaifugui.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_13-55-21.png" },
        { type: "video", wide: true, src: "work/part-2/lianxi/web-a/Stars.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_13-50-20.png" },
        { type: "video", src: "work/part-2/lianxi/web-a/Keyboard.mp4", poster: "work/part-2/lianxi/web/posters/Keyboard.jpg" },
        { type: "video", src: "work/part-2/lianxi/web-a/Watch.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_13-48-38.png" },
        { type: "video", src: "work/part-2/lianxi/web-a/xiaolian.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_13-44-58.png" },
        { type: "video", src: "work/part-2/lianxi/web-a/tree.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_13-44-33.png" },
        { type: "video", src: "work/part-2/lianxi/web-a/草地.mp4", poster: "work/part-2/lianxi/web/posters/草地.jpg" },
        { type: "video", src: "work/part-2/lianxi/web-a/合成_3.mp4", poster: "work/part-2/lianxi/web/posters/合成_3.jpg" },
        { type: "video", src: "work/part-2/lianxi/web-a/恐龙宝宝-清明blend.blend_1.mp4", poster: "work/part-2/lianxi/web/posters/恐龙宝宝-清明blend.blend_1.jpg" },
        { type: "video", src: "work/part-2/lianxi/web-a/踏青.mp4", poster: "work/part-2/lianxi/web/posters/踏青.jpg" },
        { practice: "ai", type: "video", src: "work/part-2/lianxi/web-a/盾山鲁班.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_14-17-02.png" },
        { practice: "ai", type: "video", src: "work/part-2/lianxi/web-a/跑酷.mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_14-17-34.png" },
        { practice: "ai", type: "video", src: "work/part-2/lianxi/web-a/12月5日 (1)(5).mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_14-18-36.png" },
        { practice: "ai", type: "video", src: "work/part-2/lianxi/web-a/12月8日 (1)(4).mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-12_14-17-47.png" },
        { practice: "ai", type: "video", src: "work/part-2/lianxi/web-a/杀马特哆啦A梦.mp4", poster: "work/part-2/lianxi/web/posters/doraemon-first.jpg" },
        { practice: "ai", type: "video", src: "work/part-2/lianxi/web-a/12月4日(1).mp4", poster: "work/part-2/lianxi/封面/Snipaste_2026-12-13_11-21-00.png" }
      ]
    }
  ],
  "03": [
    {
      slug: "3d-asset-motion",
      status: "coming-soon",
      code: "SIDE B · CASE 01",
      year: "2023–2024",
      category: "IP 与 3D",
      title: "三维建模与渲染练习",
      tag: "C4D / Blender 建模渲染 / 材质光影",
      summary: "练习产品建模、材质、布光和镜头运动。",
      themeAccent: "#7b9ba6",
      deliverables: ["3D 资产建模", "材质光影渲染", "动态镜头实验"],
      placeholderSlots: [
        { code: "SLOT 01", label: "三维盲测代表作", note: "作品整理中" },
        { code: "SLOT 02", label: "产品级 3D 渲染", note: "作品整理中" },
        { code: "SLOT 03", label: "材质光影实验", note: "作品整理中" }
      ]
    },
    {
      slug: "brand-film-reel",
      status: "ready",
      cover: "work/part-3/封面/Snipaste_2026-12-13_08-49-21.png",
      code: "SIDE B · CASE 02",
      year: "2023–2025",
      category: "动态视频",
      title: "重返舞池的独奏 · 视频作品",
      tag: "动态海报 / AI 影像 / 视频剪辑",
      summary: "旋转浏览 18 条影像作品，点击画面观看完整视频。",
      themeAccent: "#b57a4c"
    }
  ],
  "04": [
    {
      slug: "qwen-official-web",
      status: "coming-soon",
      code: "SIDE B · CASE 01",
      year: "2026–至今",
      category: "官网视觉",
      title: "千问 AI 平台官网 · 模块设计、视频与动效",
      tag: "页面模块 / 视频制作 / 网页动效",
      summary: "我以博彦科技驻场设计师的身份参与千问 AI 平台官网部分模块的视觉设计，并制作站内视频和动效。",
      themeAccent: "#86bbae",
      deliverables: ["部分页面模块设计", "站内视频制作", "网页动效"],
      placeholderSlots: [
        { code: "SLOT 01", label: "页面模块设计", note: "作品整理中" },
        { code: "SLOT 02", label: "站内视频", note: "作品整理中" },
        { code: "SLOT 03", label: "网页动效", note: "作品整理中" }
      ]
    },
    {
      slug: "ai-visual-workflow",
      status: "coming-soon",
      code: "SIDE B · CASE 02",
      year: "2026",
      category: "动态视频",
      title: "AI 视频与视觉设计",
      tag: "AI 视觉工作流 / 动态视频包装 / 概念探索",
      summary: "用即梦、可灵生成画面，再结合三维渲染和后期合成制作短片。",
      themeAccent: "#97c8bc",
      deliverables: ["AI 视觉工作流", "动态概念片", "品牌延展实验"],
      placeholderSlots: [
        { code: "SLOT 04", label: "AI 概念视觉实验", note: "作品整理中" },
        { code: "SLOT 05", label: "动态视频包装片段", note: "作品整理中" },
        { code: "SLOT 06", label: "跨媒介商业落地", note: "作品整理中" }
      ]
    }
  ]
};
