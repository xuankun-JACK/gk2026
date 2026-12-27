/* 昆山高中 2026 届高考成绩档案 —— 唯一数据源
   供《全国院校匹配工具-江苏浙江-2026-12-26-h.html》加载（同目录，file:// 可直接引用）
   更新：2026-12-27  版本：2026-12-27.4
   约定：
   - c600.total = 全校 600 分以上人数（物理+历史合计）；c600.phy / c600.his 为分科类人数，未公布写 null
   - line.v = 特控线（一本）上线人数；ref.v = 参考人数
   - pub=false 表示官方与公开渠道均未公布（值写 null），界面不得用其他口径顶替
   - approx=true 表示约数（如「20 余人」），界面按约数展示并提示
   - src 记录来源与日期；conflicts 记录互相打架的其他说法
*/
window.SCHOOLS_2026 = {
  ver: "2026-12-27.4",
  year: 2026,
  scope: "昆山 10 所高中（2026 届）",
  list: [
    {n:"昆山震川高级中学", star:"四星",
     ref:{v:831, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:394, phy:349, his:45, approx:false, pub:true, label:"394（物理 349、历史 45）",
           src:"昆山市教育局 2026-07-21 帖《昆山震川高级中学2026届高考成果汇报》", conflicts:[]},
     line:{v:813, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 97.80%"}},

    {n:"江苏省昆山中学", star:"四星",
     ref:{v:812, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:564, phy:508, his:56, approx:false, pub:true, label:"564（物理 508、历史 56）",
           src:"昆山论坛《昆中2026年高考情况》24 楼 2026-06-29", conflicts:["一点升学网 2026-10-07 写 570，无拆分依据"]},
     line:{v:798, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 98.23%；本科 99.29%"}},

    {n:"昆山市第一中学", star:"四星",
     ref:{v:926, approx:false, pub:true, src:"一点升学网 2026-10-07"},
     c600:{total:168, phy:null, his:null, approx:false, pub:true, label:"168",
           src:"一点升学网 2026-10-07；昆山论坛对比表 2026-08-24", conflicts:[]},
     line:{v:856, approx:false, pub:true, src:"一点升学网 2026-10-07", note:"特控率 92.44%"}},

    {n:"昆山经济技术开发区高级中学", star:"四星",
     ref:{v:717, approx:false, pub:true, src:"昆山论坛 2026-07-24 捷报帖"},
     c600:{total:105, phy:null, his:null, approx:false, pub:true, label:"105",
           src:"昆山论坛 2026-07-24 捷报帖（据网友不完全统计）、2026-07-23 回帖、2026-08-24 对比表；学校未发喜报",
           conflicts:[]},
     line:{v:611, approx:false, pub:true, src:"昆山论坛 2026-07-24 捷报帖", note:"特控率 85.22%；985 16、211 83、双一流 165"}},

    {n:"昆山陆家高级中学", star:"四星",
     ref:{v:615, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:20, phy:null, his:null, approx:true, pub:true, label:"20 余人",
           src:"一点升学网 2026-10-07（20 余人）", conflicts:["昆山论坛 2026-08-05 回帖说 30 多"]},
     line:{v:471, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 76.60%"}},

    {n:"昆山柏庐高级中学", star:"四星",
     ref:{v:830, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:null, phy:null, his:null, approx:false, pub:false, label:null, src:"未公布", conflicts:[]},
     line:{v:581, approx:true, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 70.00%；论坛有 68%、70%、78%、88% 四版，取 70%，属约数"}},

    {n:"昆山市周市高级中学", star:"三星",
     ref:{v:714, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:null, phy:null, his:null, approx:false, pub:false, label:null, src:"未公布", conflicts:[]},
     line:{v:387, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 54.20%"}},

    {n:"昆山市巴城高级中学", star:"三星",
     ref:{v:824, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:null, phy:null, his:null, approx:false, pub:false, label:null, src:"未公布", conflicts:[]},
     line:{v:362, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 43.93%"}},

    {n:"昆山市花桥高级中学", star:"三星",
     ref:{v:695, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:null, phy:null, his:null, approx:false, pub:false, label:null, src:"未公布", conflicts:[]},
     line:{v:251, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 36.12%"}},

    {n:"昆山市锦溪高级中学", star:"未定级",
     ref:{v:410, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19"},
     c600:{total:null, phy:null, his:null, approx:false, pub:false, label:null, src:"未公布", conflicts:[]},
     line:{v:110, approx:false, pub:true, src:"昆山论坛统计表 2026-08-19", note:"特控率 26.83%；一点升学网写 28.89%，冲突"}}
  ]
};
