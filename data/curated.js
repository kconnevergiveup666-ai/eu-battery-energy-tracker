/*
 * curated.js —— 人工整理层（监测清单 + 中文解读 + 理事会内部节点 + 实施节点）
 *
 * 1. 每条记录的  oeil: "YYYY/NNNN(COD)"  决定了 tools/update-oeil.ps1 要抓取哪些程序。
 *    新增一部法规：复制一条记录，填好 oeil 编号，然后运行更新脚本即可。
 * 2. 欧委会提案、议会各委员会（主审/意见/联合委员会、报告员、影子报告员）、
 *    议会全会、理事会最终通过、签署、公报发布 —— 全部由脚本从 OEIL 自动抓取，无需手填。
 * 3. OEIL 不记录理事会内部进程（工作组 / COREPER 授权 / 部长理事会总体方针）以及三方谈判结果，
 *    这些写在 council 数组里；实施与适用节点写在 milestones 数组里。
 *    council / milestones 的 verified:false 表示日期尚待对照官方来源核实。
 *
 * council[].stage 取值：
 *   wp        理事会工作组审议          coreper   COREPER 谈判授权
 *   ga        部长理事会总体方针         trilogue  三方谈判（中间轮次）
 *   deal      三方达成临时协议           endorse   COREPER 确认协议文本
 * milestones[].kind 取值：force 生效 / apply 开始适用 / deadline 义务期限 / transpose 转化期限 /
 *   secondary 授权法案/实施法案/指南 / review 评估审查
 * council[].planned:true / tracking.items[].planned:true 表示“已排期/预计”的未来节点。
 *
 * batteryImpact —— 对电池生产企业的主要影响（视角：对欧出口或在欧设厂的电池企业）
 *   { level: high|medium|low, levelNote, segments: [受影响业务环节],
 *     compliance: [合规义务], access: [市场准入影响], support: [政策支持与机会], actions: [建议行动] }
 *   “待核实”写在文本中；关键时间点取自 milestones，无需重复填写。
 *
 * 二级法案 / 尚未提出的立法：oeil 留空，secondary:true 表示二级法案，
 *   act: { kind: delegated|implementing|guideline|decision|restriction|clp|trade|planned,
 *          ref: 编号, status: adopted|draft|planned, url, statusNote, basis: 法律依据 }
 *
 * tracking —— 在审法规的动态跟进（Legislative Train 等来源，人工阅读后整理；脚本无法自动抓取这些站点）
 *   { asOf: 来源版本日期, source, url,
 *     items: [{ date, lane: commission|epc|epp|council|trilogue|other, text, planned?, src? }],
 *     outlook: 下一步展望 }
 * 二级立法（授权/实施法案、指南、草案、意见征求）由 tools/update-secondary.ps1 自动抓取，配置见 data/sources.json。
 */
window.CURATED = [
  /* ================= 电池与关键原材料 ================= */
  {
    id: "batteries",
    oeil: "2020/0353(COD)",
    nameZh: "电池与废电池法规（新电池法）",
    shortZh: "新电池法",
    category: "battery",
    relevance: "core",
    tags: ["电池护照", "碳足迹", "再生料含量", "尽职调查", "回收"],
    summaryZh: "取代 2006 年电池指令，是欧盟首部覆盖电池全生命周期的“法规”（直接适用）。对动力电池、工业电池、轻型交通工具电池等设定碳足迹申报与分级、再生材料最低含量、性能耐久性、可拆卸、电池护照、供应链尽职调查及回收效率/材料回收率目标。",
    impactZh: [
      "进入欧盟市场的 EV/工业电池需提交碳足迹声明，后续按等级设上限——对上游正极、电芯制造的用电结构构成直接压力",
      "2031 年起钴 16%、锂 6%、镍 6%、铅 85% 的再生料最低含量；2036 年提高至钴 26%、锂 12%、镍 15%",
      "2027 年 2 月起 EV、LMT 及 >2kWh 工业电池须配备数字电池护照",
      "供应链尽职调查义务经 Omnibus IV 推迟至 2027 年 8 月 18 日"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "直接规制电池产品本身，是对欧销售电池必须满足的基础法规",
      segments: [
        "电芯/模组制造",
        "储能系统集成",
        "材料采购",
        "对欧出口",
        "在欧设厂",
        "回收"
      ],
      compliance: [
        "自 2024-08-18 起电池须通过合格评定、加贴 CE 标志并出具欧盟符合性声明；欧盟境外制造商须有在欧盟设立的经济经营者（进口商或授权代表）承担责任",
        "生产者责任延伸（EPR）：生产者须在每个首次提供电池的成员国登记，承担回收处理费用；通过远程合同直接卖给某国终端用户、但未在该国设立的企业，须在每个销售国以书面委托指定 EPR 授权代表（第 56 条第 3 款）；经欧盟进口商或分销商销售时，由对方承担生产者责任",
        "碳足迹声明：EV、>2kWh 可充电工业电池、LMT 电池按类别分阶段适用，并以相关授权法案生效后 12 个月为准；EV 电池的计算方法授权法案截至 2026 年仍未通过，需持续跟踪",
        "固定式储能系统（SBESS）须满足第 12 条安全要求并提供测试文件；工业电池须提供电化学性能与耐久性参数",
        "2026-08-18 起标签要求适用，2027-02-18 起电池护照与 QR 码适用（EV、LMT、>2kWh 工业电池）",
        "2027-08-18 起须建立供应链尽职调查体系（钴、天然石墨、锂、镍及其化合物），并经公告机构核查"
      ],
      access: [
        "不满足 CE、EPR 登记或护照要求的电池不得投放欧盟市场，属于硬性准入门槛",
        "碳足迹后续将引入性能等级和最大限值——电网结构以煤电为主的生产基地将处于劣势，可能被挡在限值之外",
        "2031 年起再生料最低含量（钴 16%、锂 6%、镍 6%）要求企业具备可追溯的再生材料来源"
      ],
      support: [
        "第 85 条要求公共采购考虑电池的可持续性标准，低碳、高再生料产品在公共项目中更具优势",
        "统一的欧盟规则取代各国规定，合规一次即可进入全部 27 国市场"
      ],
      actions: [
        "核对每个销售国的 EPR 登记和授权代表安排",
        "按产品类别建立碳足迹核算数据（含上游材料与生产用电），评估绿电采购或欧洲本地生产的必要性",
        "启动电池护照数据架构与 QR 码方案，2027-02 前完成",
        "按 OECD 指南搭建关键矿产尽调体系，选定公告机构"
      ]
    },
    council: [
      { date: "2022-03-17", stage: "ga", label: "环境理事会达成总体方针", body: "环境理事会 (ENVI Council)" },
      { date: "2022-12-09", stage: "deal", label: "理事会与议会达成临时协议", body: "捷克轮值主席国" },
      { date: "2023-01-18", stage: "endorse", label: "COREPER 确认三方协议文本", body: "COREPER I", note: "OEIL 收录的 COREPER 确认函 GEDA/A/(2023)000527" }
    ],
    milestones: [
      { date: "2023-08-17", kind: "force", label: "法规生效" },
      { date: "2024-02-18", kind: "apply", label: "法规整体开始适用" },
      { date: "2025-12-31", kind: "deadline", label: "锂电池回收效率 ≥65%（2030 年 ≥70%）" },
      { date: "2026-08-18", kind: "deadline", label: "电池标签要求适用" },
      { date: "2027-02-18", kind: "deadline", label: "电池护照、QR 码及便携电池可拆卸要求适用" },
      { date: "2027-08-18", kind: "deadline", label: "供应链尽职调查义务适用（原定 2025-08-18，经 2025/1561 推迟）" },
      { date: "2027-12-31", kind: "deadline", label: "材料回收率：锂 50%，钴/镍/铜 90%" },
      { date: "2031-08-18", kind: "deadline", label: "再生料最低含量第一阶段（Co16% / Li6% / Ni6% / Pb85%）" },
      { date: "2036-08-18", kind: "deadline", label: "再生料最低含量第二阶段（Co26% / Li12% / Ni15% / Pb85%）" }
    ]
  },
  {
    id: "batteries-dd-omnibus",
    oeil: "2025/0129(COD)",
    parent: "batteries",
    nameZh: "电池尽职调查义务推迟（Omnibus IV“暂停时钟”）",
    shortZh: "电池尽调推迟",
    category: "battery",
    relevance: "core",
    tags: ["Omnibus 简化", "尽职调查"],
    summaryZh: "简化一揽子（Omnibus IV）的一部分，将新电池法下经济经营者的供应链尽职调查义务推迟两年至 2027 年 8 月 18 日，并相应推迟委员会发布尽调指南的期限。走紧急程序，议会无三方谈判直接一读通过。",
    impactZh: [
      "电池企业尽调体系建设窗口延长两年",
      "委员会尽调指南发布期限顺延至 2026 年 7 月 26 日"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "在新电池法基础上把尽调义务推迟两年，不改变实质要求",
      segments: [
        "材料采购",
        "电芯/模组制造",
        "对欧出口"
      ],
      compliance: [
        "供应链尽职调查义务适用日推迟至 2027-08-18；尽调政策的审查与报告周期据报道从每年改为每三年一次（待核实）",
        "豁免门槛扩大到更多中型企业（据报道，待核实）"
      ],
      access: [
        "2027-08-18 后未建立并经核查尽调体系的企业，电池不得投放欧盟市场"
      ],
      support: [
        "企业多出两年时间建设体系；欧委会尽调指南原定 2026-07-26 前发布，可作为体系设计依据"
      ],
      actions: [
        "利用缓冲期完成上游矿产溯源与第三方审核",
        "跟踪欧委会尽调指南是否按期发布并据此调整体系"
      ]
    },
    council: [],
    milestones: [
      { date: "2025-07-31", kind: "force", label: "修订条例生效" },
      { date: "2026-07-26", kind: "secondary", label: "委员会发布电池尽职调查指南的期限" },
      { date: "2027-08-18", kind: "deadline", label: "尽职调查义务新的适用日期" }
    ]
  },
  {
    id: "bat-cfb",
    oeil: "",
    parent: "batteries",
    secondary: true,
    act: {
      kind: "delegated",
      ref: "草案 Ares(2024)3131389（未通过）",
      status: "draft",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=PI_COM:Ares(2024)3131389",
      statusNote: "2024 年 4 月发布草案征求意见；截至 2026 年 10 月仍未通过",
      basis: "新电池法第 7 条"
    },
    nameZh: "电动车电池碳足迹计算与核查方法（CFB-EV 授权法案）",
    shortZh: "电池碳足迹方法（CFB）",
    category: "battery",
    relevance: "core",
    tags: [
      "碳足迹",
      "CFB",
      "授权法案",
      "电池护照"
    ],
    summaryZh: "依据新电池法第 7 条，规定电动车电池全生命周期碳足迹的计算与核查规则（功能单位、系统边界、电力建模、数据质量等），并配套一项规定碳足迹声明格式的实施法案。新电池法原定 2025-02-18 前通过，草案已于 2024 年 4 月征求意见，但截至 2026 年 10 月仍未在公报发布。碳足迹声明义务以该授权法案生效后 12 个月为准，因此 EV 电池的碳足迹声明实际上尚未开始。轻型交通工具电池（CFB-LMT）的规则由 JRC 另行研究。",
    impactZh: [
      "碳足迹声明、后续性能等级和最大限值均以此方法为基础——电力建模规则（是否认可绿电合同）直接决定以煤电为主的生产基地的碳足迹数值",
      "通过时间推迟使声明义务顺延，但最终规则一旦生效 12 个月即须申报"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "碳足迹声明、分级和限值的计算基础，决定企业碳足迹数值高低",
      segments: [
        "电芯/模组制造",
        "材料采购",
        "对欧出口",
        "在欧设厂"
      ],
      compliance: [
        "授权法案生效 12 个月后，EV 电池须随产品提供按该方法计算、经公告机构核查的碳足迹声明",
        "须按规定的数据质量要求收集上游材料和生产环节的一手数据"
      ],
      access: [
        "电力建模规则若只认可电网平均排放因子、不认可绿电购电协议，中国生产基地的碳足迹将明显偏高，未来面临限值淘汰风险"
      ],
      support: [],
      actions: [
        "按草案方法先行测算主力产品碳足迹",
        "跟踪电力建模条款的最终文本，评估绿电采购和欧洲生产的必要性",
        "提前选定碳足迹核查的公告机构"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2024-04-15",
        kind: "secondary",
        label: "草案发布征求意见",
        verified: false
      },
      {
        date: "2025-02-18",
        kind: "deadline",
        label: "新电池法规定的通过期限（已错过）"
      }
    ]
  },
  {
    id: "bat-recycled",
    oeil: "",
    parent: "batteries",
    secondary: true,
    act: {
      kind: "delegated",
      ref: "草案（2026 年 8 月征求意见，尚未通过）",
      status: "draft",
      statusNote: "征求意见期 2026-08-12 至 09-09；法定通过期限 2026-08-18",
      basis: "新电池法第 8 条"
    },
    nameZh: "电池再生料含量计算与核查方法（授权法案）",
    shortZh: "再生料含量方法",
    category: "battery",
    relevance: "core",
    tags: [
      "再生料",
      "质量平衡",
      "授权法案"
    ],
    summaryZh: "依据新电池法第 8 条，规定钴、锂、镍、铅再生料含量的计算与核查方法及文件格式。草案采用按工厂、按电池型号、按年度的质量平衡法，并据报道对在欧盟境内回收的材料设 1.3 的修正系数。草案于 2026-08-12 至 09-09 征求意见，尚未正式通过。",
    impactZh: [
      "决定 2031 年再生料最低含量（钴 16%、锂 6%、镍 6%）如何计算和证明",
      "对欧盟境内回收材料的修正系数将使在欧回收的再生料更“值钱”"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "决定再生料目标如何计算，以及境外再生料是否吃亏",
      segments: [
        "材料采购",
        "电芯/模组制造",
        "回收",
        "在欧设厂"
      ],
      compliance: [
        "须按质量平衡法逐工厂、逐型号记录再生料投入和产出，并在合格评定中由公告机构核查数据"
      ],
      access: [
        "若欧盟境内回收材料享有 1.3 修正系数（据报道，待核实），使用中国或其他地区再生料的产品更难达到 2031 年目标"
      ],
      support: [
        "在欧回收或与欧洲回收企业合作，可利用修正系数更容易满足目标"
      ],
      actions: [
        "建立再生料采购的溯源与质量平衡记账体系",
        "评估与欧洲回收企业签订再生料长期供应协议"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2026-08-12",
        kind: "secondary",
        label: "草案开始征求意见（至 09-09）"
      },
      {
        date: "2026-08-18",
        kind: "deadline",
        label: "新电池法规定的通过期限"
      },
      {
        date: "2028-08-18",
        kind: "deadline",
        label: "再生料含量文件要求开始适用（或授权法案生效后 24 个月）",
        verified: false
      },
      {
        date: "2031-08-18",
        kind: "deadline",
        label: "再生料最低含量第一阶段"
      }
    ]
  },
  {
    id: "bat-recycling-eff",
    oeil: "",
    parent: "batteries",
    secondary: true,
    act: {
      kind: "delegated",
      ref: "条例 (EU) 2025/606",
      status: "adopted",
      url: "https://eur-lex.europa.eu/eli/reg_del/2025/606/oj/eng",
      basis: "新电池法第 71 条"
    },
    nameZh: "废电池回收效率与材料回收率计算和核查方法",
    shortZh: "回收效率计算方法",
    category: "battery",
    relevance: "high",
    tags: [
      "回收效率",
      "材料回收率",
      "授权法案"
    ],
    summaryZh: "授权条例 (EU) 2025/606，2025-03-21 通过，2025-07-04 公报发布，2025-07-24 生效。规定回收企业计算回收效率（废电池总质量中被回收的比例）和材料回收率（钴、铜、锂、镍等）的输入、输出口径和核查方式，覆盖铅酸、镍镉、锂及其他电池。2026 年欧委会评估是否调整附件十二的目标。",
    impactZh: [
      "锂电池回收效率 2025 年底须达 65%（2030 年 70%），锂材料回收率 2027 年底 50%"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "主要约束回收企业，电池企业的回收合作方须达标",
      segments: [
        "回收",
        "在欧设厂"
      ],
      compliance: [
        "自建或合作的回收设施须按该方法计算并报告回收效率和材料回收率"
      ],
      access: [
        "回收合作伙伴达不到目标会影响生产者责任延伸（EPR）义务的履行"
      ],
      support: [],
      actions: [
        "核查回收合作方的回收效率数据是否按新方法计算"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-07-24",
        kind: "force",
        label: "授权条例生效"
      },
      {
        date: "2025-12-31",
        kind: "deadline",
        label: "锂电池回收效率 ≥65%"
      },
      {
        date: "2027-12-31",
        kind: "deadline",
        label: "材料回收率：锂 50%，钴/镍/铜 90%"
      }
    ]
  },
  {
    id: "bat-dd-guidelines",
    oeil: "",
    parent: "batteries",
    secondary: true,
    act: {
      kind: "guideline",
      ref: "欧委会指南（第 48–50 条）",
      status: "planned",
      statusNote: "法定发布期限 2026-07-26，截至目前未见发布",
      basis: "新电池法第 48–50 条"
    },
    nameZh: "电池尽职调查义务指南",
    shortZh: "电池尽调指南",
    category: "battery",
    relevance: "high",
    tags: [
      "尽职调查",
      "指南",
      "供应链"
    ],
    summaryZh: "新电池法要求欧委会就第 48–50 条的尽职调查义务（附件十所列社会和环境风险）发布指南，并与企业可持续发展尽职调查指令（CSDDD）的指南协调。原定 2025-02-18 发布，经条例 (EU) 2025/1561 推迟至 2026-07-26；截至目前未见正式发布。",
    impactZh: [
      "是企业设计电池尽调体系、准备公告机构核查的主要依据"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "尽调体系设计的直接依据",
      segments: [
        "材料采购",
        "电芯/模组制造"
      ],
      compliance: [
        "指南将明确风险识别、第三方核查和信息披露的具体做法"
      ],
      access: [
        "2027-08-18 起未按要求建立尽调体系的电池不得投放欧盟市场"
      ],
      support: [],
      actions: [
        "跟踪指南发布，据此对照修正现有尽调体系"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2026-07-26",
        kind: "secondary",
        label: "指南法定发布期限"
      },
      {
        date: "2027-08-18",
        kind: "deadline",
        label: "尽职调查义务适用"
      }
    ]
  },
  {
    id: "crma",
    local: true,
    oeil: "2023/0079(COD)",
    nameZh: "关键原材料法案（CRMA）",
    shortZh: "关键原材料法",
    category: "battery",
    relevance: "core",
    tags: ["锂", "钴", "镍", "石墨", "战略项目", "供应安全"],
    summaryZh: "确立 34 种关键原材料与 17 种战略原材料清单，设定 2030 年基准：欧盟开采满足 10%、加工 40%、回收 25% 的年消费需求，单一第三国供应任一战略原材料不超过 65%。建立战略项目认定、加速许可（开采 27 个月/加工回收 15 个月）和供应链监测、储备协调机制。",
    impactZh: [
      "锂、镍、钴、天然石墨、锰等电池材料均列入战略原材料",
      "“65% 单一来源上限”对电池材料进口结构形成政策导向",
      "大型企业须对战略原材料供应链开展风险评估"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "锂、镍、钴、石墨、锰均为战略原材料，影响原料采购结构",
      segments: [
        "材料采购",
        "在欧设厂",
        "回收"
      ],
      compliance: [
        "生产电池等战略技术的大型企业须定期（每三年）开展战略原材料供应链风险评估，结果报送董事会"
      ],
      access: [
        "“单一第三国供应不超过 65%”的基准是政策导向而非硬性限制，但会影响补贴、采购和项目审批中对供应链的评价，高度依赖中国石墨、前驱体的供应链面临压力"
      ],
      support: [
        "正负极材料、前驱体、回收项目可申请“战略项目”：加速许可（加工/回收 15 个月）、优先融资对接",
        "第三国战略项目同样可申请，海外矿产与材料项目可借此进入欧盟供应链",
        "欧盟原材料联合采购平台为下游企业提供采购渠道"
      ],
      actions: [
        "梳理关键材料来源国集中度，准备供应链风险评估",
        "评估在欧材料或回收项目申请战略项目的可行性"
      ]
    },
    council: [
      { date: "2023-06-30", stage: "coreper", label: "COREPER 通过理事会谈判授权", body: "COREPER I" },
      { date: "2023-11-13", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [
      { date: "2024-05-23", kind: "force", label: "法规生效" },
      { date: "2025-03-25", kind: "secondary", label: "委员会公布首批 47 个欧盟境内战略项目" },
      { date: "2025-06-04", kind: "secondary", label: "委员会公布 13 个第三国战略项目" },
      { date: "2030-12-31", kind: "deadline", label: "10% 开采 / 40% 加工 / 25% 回收 / 65% 来源上限 基准年" }
    ]
  },
  {
    id: "crma-strategic",
    oeil: "",
    parent: "crma",
    secondary: true,
    act: {
      kind: "decision",
      ref: "欧委会决定（2025-03-25、2025-06-04）",
      status: "adopted",
      basis: "关键原材料法第 6–7 条"
    },
    nameZh: "关键原材料战略项目认定",
    shortZh: "战略项目认定",
    category: "battery",
    relevance: "high",
    tags: [
      "战略项目",
      "锂",
      "石墨",
      "加工",
      "回收"
    ],
    summaryZh: "欧委会依据关键原材料法认定战略项目：2025-03-25 公布首批 47 个欧盟境内项目，2025-06-04 公布 13 个第三国项目，涵盖锂、镍、钴、石墨、锰等电池材料的开采、加工和回收。战略项目享有加速许可、融资对接和优先行政处理。",
    impactZh: [
      "获认定项目可更快获得许可和融资，形成欧洲本土电池材料供应链"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "为在欧材料与回收项目提供加速通道",
      segments: [
        "材料采购",
        "在欧设厂",
        "回收"
      ],
      compliance: [],
      access: [
        "战略项目的产品更容易进入欧洲电池供应链，非战略项目来源的材料在采购评价中可能处于劣势"
      ],
      support: [
        "正负极材料、前驱体、回收项目（含第三国项目）可申请认定，享受加速许可和融资对接"
      ],
      actions: [
        "评估在欧或海外材料项目申请下一轮战略项目的可行性",
        "关注已认定项目作为潜在供应商"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-03-25",
        kind: "secondary",
        label: "首批 47 个欧盟境内战略项目"
      },
      {
        date: "2025-06-04",
        kind: "secondary",
        label: "13 个第三国战略项目"
      }
    ]
  },
  {
    id: "cea",
    oeil: "",
    act: {
      kind: "proposal",
      status: "draft",
      statusNote: "欧委会 2026-12-15 提出一揽子提案（循环经济法条例与 WEEE 条例等），待议会和理事会审议"
    },
    nameZh: "循环经济法（Circular Economy Act）",
    shortZh: "循环经济法",
    category: "circular",
    relevance: "high",
    tags: [
      "二次原材料",
      "WEEE 修订",
      "黑粉",
      "单一市场"
    ],
    summaryZh: "《清洁工业协议》提出的旗舰立法，欧委会已于 2026 年 12 月 15 日提出一揽子提案，目标是建立二次原材料和循环产品的欧盟单一市场。一揽子提案包括循环经济法条例（据报道为 COM(2026) 1162）和取代 WEEE 指令的 WEEE 条例（COM(2026) 1163）。主要内容：废物终止和副产品标准上收至欧盟层面，欧盟标准缺位时成员国相互承认；统一生产者责任规则，使用再生料可降低费用；欧委会可在供应安全受威胁时限制含关键原材料废物出口（出口关税或数量限制，可针对特定国家，并非全面禁令）；对含金属和关键原材料的废物设定最低处理要求；电池黑粉的欧盟废物终止标准计划 2030 年底前出台。欧委会估计每年可增加回收 4,200 万吨、多回收 28 万吨关键原材料，为企业节省 38 亿欧元合规成本。",
    impactZh: [
      "黑粉等含关键原材料的废物出口可能被加征关税或限量，叠加黑粉危险废物分类，在欧回收的电池废料更难流回中国",
      "欧盟统一废物终止标准和生产者责任规则，降低跨成员国销售再生材料和履行回收义务的成本",
      "WEEE 改为直接适用的条例，储能系统电子部件、逆变器、充电设备的生产者责任在各国统一"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "已提出提案，将重塑电池回收与再生料市场规则",
      segments: [
        "回收",
        "材料采购",
        "在欧设厂"
      ],
      compliance: [
        "WEEE 条例（提案）统一生产者责任，逆变器、储能电子部件等仍须登记并承担回收费用"
      ],
      access: [
        "欧委会可限制含关键原材料废物（含黑粉）出口，在欧工厂生产废料和回收料的出口路径可能进一步收窄"
      ],
      support: [
        "二次原材料单一市场有利于在欧回收和再生料采购"
      ],
      actions: [
        "跟踪提案在议会和理事会的审议",
        "评估在欧回收布局"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2026-12-15",
        kind: "secondary",
        label: "欧委会提出循环经济法提案"
      },
      {
        date: "2030-12-31",
        kind: "deadline",
        label: "电池黑粉欧盟废物终止标准计划出台",
        verified: false
      }
    ]
  },
  {
    id: "wsr",
    oeil: "2021/0367(COD)",
    nameZh: "废物运输条例（WSR）",
    shortZh: "废物运输条例",
    category: "circular",
    relevance: "high",
    tags: [
      "废电池运输",
      "黑粉",
      "出口限制",
      "电子申报"
    ],
    summaryZh: "条例 (EU) 2024/1157，取代 2006 年废物运输条例。欧盟内废物运输全面电子化申报，强化“事先书面通知与同意”程序；禁止向非 OECD 国家出口危险废物，非危险废物只能出口到申请并获准、证明能环境无害化处理的国家；向 OECD 国家出口受更严格监控。",
    impactZh: [
      "废锂电池（16 06 07*）及黑粉被列为危险废物后，不能出口到非 OECD 国家（含中国）",
      "欧盟内跨境运输废电池须走电子化事先通知与同意程序"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "决定废电池和黑粉能否跨境运输、能否运出欧盟",
      segments: [
        "回收",
        "在欧设厂",
        "材料采购"
      ],
      compliance: [
        "2026-05-21 起欧盟内废物运输须通过电子系统申报，并取得事先书面同意",
        "在欧工厂的生产废料（含锂电池生产废料 16 06 24*）跨境运输同样受约束"
      ],
      access: [
        "黑粉 2026 年 12 月起按危险废物管理后，不能出口到中国等非 OECD 国家——把在欧回收的黑粉运回国内提炼的路径基本被切断"
      ],
      support: [
        "推动在欧盟境内形成回收—提炼—再生料闭环，在欧建设湿法冶金产能的企业受益"
      ],
      actions: [
        "梳理现有废料和黑粉的跨境流向，2026 年 12 月前调整",
        "评估在欧建设或合作湿法冶金产能"
      ]
    },
    council: [
      {
        date: "2023-11-17",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "西班牙轮值主席国",
        verified: false
      }
    ],
    milestones: [
      {
        date: "2024-05-20",
        kind: "force",
        label: "条例生效"
      },
      {
        date: "2026-05-21",
        kind: "apply",
        label: "条例开始适用；电子化申报强制实施"
      },
      {
        date: "2026-12-09",
        kind: "deadline",
        label: "黑粉等按危险废物分类开始适用（见废物清单授权决定）",
        verified: false
      }
    ]
  },
  {
    id: "black-mass",
    oeil: "",
    parent: "wsr",
    secondary: true,
    act: {
      kind: "decision",
      ref: "授权决定 (EU) 2025/934",
      status: "adopted",
      url: "https://eur-lex.europa.eu/eli/dec_del/2025/934/oj/eng",
      statusNote: "2025-03-05 通过；经 2025-08-19 更正，2026-12-09 起适用",
      basis: "废物框架指令（修订废物清单 2000/532/EC）"
    },
    nameZh: "电池相关废物代码更新：黑粉列为危险废物",
    shortZh: "黑粉列为危险废物",
    category: "circular",
    relevance: "core",
    tags: [
      "黑粉",
      "废物清单",
      "危险废物"
    ],
    summaryZh: "授权决定 (EU) 2025/934（C(2025) 1360），修订欧盟废物清单第 16 06 章：新增按化学体系区分的电池废物代码，其中废锂电池为 16 06 07*、锂电池生产废料为 16 06 24*，并将黑粉作为危险废物管理。经 2025 年 8 月 19 日公报更正，自 2026-12-09 起适用（原为 11 月 9 日）。理事会文件指出欧委会可在必要时提出进一步出口限制。",
    impactZh: [
      "黑粉成为危险废物，叠加废物运输条例，不能出口到非 OECD 国家",
      "在欧回收企业须按危险废物管理要求运营"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "切断黑粉出口到非 OECD 国家的路径",
      segments: [
        "回收",
        "在欧设厂"
      ],
      compliance: [
        "在欧工厂的锂电池生产废料须按危险废物代码分类、储存、运输和交付处理"
      ],
      access: [
        "黑粉不能再出口到中国等非 OECD 国家提炼"
      ],
      support: [
        "欧洲本土湿法冶金和再生料产能需求上升"
      ],
      actions: [
        "2026 年 12 月前完成废料分类与处理合同调整",
        "评估在欧提炼产能或与欧洲回收企业合作"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-03-05",
        kind: "secondary",
        label: "欧委会通过授权决定"
      },
      {
        date: "2026-12-09",
        kind: "apply",
        label: "新废物代码开始适用"
      }
    ]
  },
  {
    id: "ppwr",
    oeil: "2022/0396(COD)",
    nameZh: "包装与包装废物条例（PPWR）",
    shortZh: "包装与包装废物条例",
    category: "circular",
    relevance: "high",
    tags: [
      "运输包装",
      "可回收性",
      "重复使用",
      "包装 EPR"
    ],
    summaryZh: "条例 (EU) 2025/40，以直接适用的条例取代包装指令。所有包装须可回收（2030 年起分级要求），塑料包装设再生料最低含量，设定运输包装和托盘的重复使用目标，限制空隙率和过度包装，统一包装标签，并要求各国建立包装生产者责任延伸制度。",
    impactZh: [
      "电池和储能产品的运输包装、托盘、缓冲材料须满足可回收性和重复使用要求",
      "进口商在欧盟投放包装即承担包装 EPR 义务"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "影响电池产品的包装设计和物流成本",
      segments: [
        "对欧出口",
        "在欧设厂",
        "储能系统集成"
      ],
      compliance: [
        "2026-08-12 起包装须满足基本要求；进口商须在各国履行包装 EPR 登记与申报",
        "欧盟内运输使用的托盘、周转箱等运输包装 2030 年起须达到重复使用比例"
      ],
      access: [
        "不满足可回收性或标签要求的包装不得投放欧盟市场"
      ],
      support: [],
      actions: [
        "梳理出口包装材料与结构，按可回收性要求重新设计",
        "在欧仓储与工厂间物流推行可循环周转包装"
      ]
    },
    council: [
      {
        date: "2023-12-18",
        stage: "ga",
        label: "环境理事会达成总体方针",
        body: "环境理事会",
        verified: false
      },
      {
        date: "2024-03-04",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "比利时轮值主席国",
        verified: false
      }
    ],
    milestones: [
      {
        date: "2025-02-11",
        kind: "force",
        label: "条例生效"
      },
      {
        date: "2026-08-12",
        kind: "apply",
        label: "条例开始适用"
      },
      {
        date: "2030-01-01",
        kind: "deadline",
        label: "包装可回收性与运输包装重复使用目标",
        verified: false
      }
    ]
  },
  {
    id: "weee",
    oeil: "2008/0241(COD)",
    nameZh: "报废电子电气设备指令（WEEE）",
    shortZh: "WEEE 指令",
    category: "circular",
    relevance: "medium",
    tags: [
      "电子废物",
      "生产者责任",
      "储能系统",
      "逆变器"
    ],
    summaryZh: "指令 2012/19/EU（重订版）。电子电气设备的生产者须为其产品的报废回收承担责任：在各成员国登记、标注分类回收标识、承担收集处理费用，并满足收集率和回收率目标。电池本身由新电池法管理，但储能系统中的电子部件、逆变器、充电设备属于 WEEE 范围。欧委会 2026 年 12 月 15 日随循环经济法提出 WEEE 条例提案（COM(2026) 1163），以直接适用的条例取代指令：保留现有 6 类设备并据报道新增 4 类（光伏组件、风机、电缆、数据中心设备），第 1–6 类各自适用 65% 收集目标（按前三年平均投放量计算），据报道在生效两年后适用。在条例通过并适用前，现行指令继续有效。",
    impactZh: [
      "储能系统、逆变器、充电桩生产商须在各销售国履行 WEEE 登记与回收义务",
      "条例提案将统一各国规则并提高收集目标，生产者回收费用可能上升"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "影响储能系统、逆变器等电气设备的回收责任",
      segments: [
        "储能系统集成",
        "对欧出口"
      ],
      compliance: [
        "在每个销售国登记为 WEEE 生产者，产品加贴回收标识，承担回收费用；指令第 17 条要求欧盟境内的远程卖家在其他成员国指定授权代表，对第三国企业的要求由各国国内法规定（德、法等国要求指定）",
        "电池部分按新电池法履行 EPR，与 WEEE 分开登记"
      ],
      access: [
        "未完成 WEEE 登记的设备在多数成员国不得销售"
      ],
      support: [],
      actions: [
        "核对储能系统中哪些部件适用 WEEE、哪些适用新电池法",
        "跟踪 WEEE 条例提案（COM(2026) 1163）在议会和理事会的审议"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2012-08-13",
        kind: "force",
        label: "指令生效"
      },
      {
        date: "2014-02-14",
        kind: "transpose",
        label: "成员国转化期限"
      },
      {
        date: "2026-12-15",
        kind: "secondary",
        label: "欧委会提出以 WEEE 条例取代指令（COM(2026) 1163）"
      }
    ]
  },
  {
    id: "weee-2024",
    oeil: "2023/0025(COD)",
    parent: "weee",
    nameZh: "WEEE 指令定向修订（光伏组件等）",
    shortZh: "WEEE 定向修订",
    category: "circular",
    relevance: "related",
    tags: [
      "光伏组件",
      "回溯责任"
    ],
    summaryZh: "指令 (EU) 2024/884，回应欧盟法院判决，修改光伏组件和 2018 年开放范围后新纳入设备的回收费用分担规则，取消对过去投放产品的回溯责任。",
    impactZh: [
      "光储一体产品中光伏组件的回收费用规则更清晰"
    ],
    batteryImpact: {
      level: "low",
      levelNote: "主要涉及光伏组件",
      segments: [
        "储能系统集成"
      ],
      compliance: [
        "光储一体产品中的光伏组件按修订后的规则承担回收费用"
      ],
      access: [],
      support: [],
      actions: []
    },
    council: [],
    milestones: [
      {
        date: "2025-10-09",
        kind: "transpose",
        label: "成员国转化期限"
      }
    ]
  },
  {
    id: "elv",
    oeil: "2023/0284(COD)",
    nameZh: "车辆设计循环性要求与报废车辆管理法规（ELV 法规）",
    shortZh: "报废车辆法规",
    category: "circular",
    relevance: "high",
    tags: ["循环设计", "再生塑料", "动力电池拆解"],
    summaryZh: "以“法规”取代报废车辆指令与 3R 型式认证指令，引入车辆循环设计要求、新车再生塑料最低含量，并规定报废车辆中动力电池与电机的拆除义务。",
    impactZh: [
      "报废车辆中 EV 电池须在处理前拆除，与新电池法回收体系衔接",
      "新车再生塑料含量要求将影响整车与零部件供应链"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "通过整车厂传导要求，影响动力电池设计与回收",
      segments: [
        "电芯/模组制造",
        "回收"
      ],
      compliance: [
        "整车须设计为动力电池可被拆除，报废车辆在处理前须拆下动力电池；整车厂会要求电池供应商提供拆解信息和配合设计"
      ],
      access: [
        "不满足整车厂循环设计要求的电池包，难以进入欧洲车型供应链"
      ],
      support: [
        "报废车辆电池集中拆除，为梯次利用和回收业务提供稳定原料"
      ],
      actions: [
        "在电池包设计中预留可拆卸结构并准备拆解说明",
        "评估在欧回收或梯次利用布局"
      ]
    },
    council: [
      { date: "2025-06-17", stage: "ga", label: "环境理事会达成总体方针", body: "环境理事会", verified: false }
    ],
    milestones: []
  },

  /* ================= 工业与制造 ================= */
  {
    id: "nzia",
    local: true,
    oeil: "2023/0081(COD)",
    nameZh: "净零工业法案（NZIA）",
    shortZh: "净零工业法",
    category: "industry",
    relevance: "core",
    tags: ["电池制造", "本土产能 40%", "非价格标准", "加速许可"],
    summaryZh: "目标到 2030 年欧盟本土净零技术制造能力满足 40% 部署需求。将电池/储能列为净零技术，设立“净零战略项目”加速许可、公共采购与可再生能源拍卖中的非价格（可持续性与韧性）标准、净零工业加速区与“监管沙盒”。",
    impactZh: [
      "电池与储能被列为净零技术，可申请战略项目和快速许可（制造项目 ≤12/18 个月）",
      "可再生能源拍卖至少 30% 容量（或每年 6GW）须适用韧性等非价格标准——若某国在某技术上供应占比超过 50%，将受到不利评分",
      "公共采购中引入可持续性和韧性评价"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "电池与储能被列为净零技术，同时影响公共项目准入",
      segments: [
        "电芯/模组制造",
        "储能系统集成",
        "在欧设厂",
        "对欧出口"
      ],
      compliance: [
        "参与公共采购和可再生能源拍卖时，须提供可持续性、网络安全和供应链韧性方面的证明"
      ],
      access: [
        "可再生能源拍卖至少 30%（或每年 6GW）须适用非价格标准；若某技术来自单一第三国的供应超过 50%，该国产品会被扣分——中国储能和逆变器产品在这类招标中竞争力下降",
        "公共采购同样引入韧性评价"
      ],
      support: [
        "在欧电池厂可申请“净零战略项目”，许可时限缩短至 12 或 18 个月，并有优先行政处理",
        "可设立净零工业加速区和监管沙盒"
      ],
      actions: [
        "评估目标国家拍卖和采购中非价格标准的具体规则",
        "在欧建厂项目尽早申请战略项目认定"
      ]
    },
    council: [
      { date: "2023-12-07", stage: "ga", label: "竞争力理事会达成总体方针", body: "竞争力理事会 (COMPET)" },
      { date: "2024-02-06", stage: "deal", label: "理事会与议会达成临时协议", body: "比利时轮值主席国" }
    ],
    milestones: [
      { date: "2024-06-29", kind: "force", label: "法规生效" },
      { date: "2025-05-23", kind: "secondary", label: "委员会通过关于可再生能源拍卖非价格标准的实施条例", verified: false },
      { date: "2025-12-30", kind: "apply", label: "拍卖非价格标准义务开始适用" },
      { date: "2030-12-31", kind: "deadline", label: "40% 本土制造能力基准年" }
    ]
  },
  {
    id: "iaa",
    local: true,
    oeil: "2026/0068(COD)",
    parent: "nzia",
    nameZh: "工业加速法案（IAA）",
    shortZh: "工业加速法",
    category: "industry",
    relevance: "core",
    tags: ["欧盟制造", "低碳标签", "外资审查", "电池"],
    summaryZh: "加速战略行业产能与脱碳的新框架：在公共采购与公共支持中引入“欧盟制造（Made in EU）”与低碳要求，对战略行业（含电池）中的大额外国直接投资附加条件（如合资、技术转让、本地雇员），并修订 NZIA 等法规。议会由 INTA/ITRE/IMCO 三委员会联合审议。",
    impactZh: [
      "电池被列入战略行业，外资电池项目可能面临持股、技术转让、本地化等条件",
      "公共采购/补贴中的“欧盟制造”及低碳要求影响电池与电动车供应链布局",
      "议会报告员草案提出：战略行业“欧洲制造”与低碳产品门槛 2036 年提高至 50%，并收紧第三国成分视为欧盟原产的七项条件"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "“欧盟制造”与外资条件直接决定中国电池企业在欧盟的市场空间",
      segments: [
        "电芯/模组制造",
        "储能系统集成",
        "BMS/EMS",
        "在欧设厂",
        "对欧出口"
      ],
      compliance: [
        "进入公共采购或补贴项目须证明电池及关键部件的欧盟原产地（提案按阶段扩展到电芯、BMS、正极材料等部件）"
      ],
      access: [
        "公共采购和补贴将倾向“欧盟制造”：提案要求储能电池系统源自欧盟，>1MWh 系统须使用欧盟制造的 BMS；电动车补贴分阶段要求电池部件在欧盟生产",
        "战略行业的大额外国直接投资可能被附加合资、技术转让、本地雇员等条件，影响中国企业在欧新建或扩建电池厂",
        "法德协议提出的电芯欧洲制造比例（10%→20%→70%）仍在谈判中，最终门槛决定进口电芯的空间"
      ],
      support: [
        "在欧生产的电池可享受“欧盟制造”带来的采购和补贴优势——已在欧设厂的企业受益"
      ],
      actions: [
        "测算不同“欧盟制造”比例下现有产品的合规差距",
        "评估欧洲工厂的本地化部件（BMS、正极材料）方案",
        "跟踪外资审查条件的最终文本，提前规划合资或技术合作结构"
      ]
    },
    council: [
      { date: "2026-09-09", stage: "wp", label: "竞争力与增长工作组审议主席国妥协文本（9–10 日）", body: "竞争力与增长工作组", note: "主要改动：以贸易协定与产品特定市场准入体系取代宽泛的“欧洲制造”概念" },
      { date: "2026-09-24", stage: "wp", label: "竞争力理事会：爱尔兰主席国通报谈判进展", body: "竞争力理事会 (COMPET)" }
    ],
    tracking: {
      asOf: "2026-10-25", source: "EP Legislative Train",
      url: "https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-industrial-decarbonisation-accelerator-act",
      items: [
        { date: "2025-04-16", lane: "commission", text: "欧委会启动公众咨询（至 2025-07-09）" },
        { date: "2026-03-04", lane: "commission", text: "欧委会发布 IAA 提案 COM(2026)100：2035 年制造业占 GDP 20% 目标、“欧洲制造”与低碳偏好、外资审查强化、工业加速区、简化许可" },
        { date: "2026-04-29", lane: "epc", text: "INTA/ITRE/IMCO 联合委员会程序（第59条），三位报告员任命：Cavazzini（INTA）、Grudler（ITRE）、Jouvet（IMCO）" },
        { date: "2026-09-09", lane: "epc", text: "三位报告员发布联合报告草案（267 条修正案）：“欧洲制造”与低碳门槛 2036 年升至 50%；纳入海事制造；战略材料扩展至建筑用塑料；提高风机/光伏/热泵/核电的欧盟成分" },
        { date: "2026-12-01", lane: "epc", text: "联合委员会表决（Legislative Train 排期）", planned: true },
        { date: "2026-12-14", lane: "epc", text: "三委员会联合表决通过报告 A10-0349/2026，并决定进入三方谈判（此前 MLex 报道修正案超过 5,000 条）" },
        { date: "2026-12-15", lane: "epp", text: "全会宣布委员会进入三方谈判的决定（议事规则第 72 条）" }
      ],
      outlook: "议会三委员会已于 2026-12-14 获得谈判授权；理事会立场预计 2027 年初前后形成，随后进入三方谈判；理事会内部对“欧洲制造”概念分歧明显。"
    },
    milestones: []
  },
  {
    id: "nzia-nonprice",
    oeil: "",
    parent: "nzia",
    secondary: true,
    act: {
      kind: "implementing",
      ref: "实施条例 (EU) 2025/1176",
      status: "adopted",
      url: "https://eur-lex.europa.eu/eli/reg_impl/2025/1176/oj",
      statusNote: "2025-05-23 通过；欧委会 2026 年发布适用指南（C/2026/4113）",
      basis: "净零工业法第 26 条"
    },
    nameZh: "可再生能源拍卖非价格标准实施条例",
    shortZh: "拍卖非价格标准",
    category: "industry",
    relevance: "high",
    tags: [
      "拍卖",
      "韧性标准",
      "网络安全",
      "单一来源依赖"
    ],
    summaryZh: "依据净零工业法第 26 条，规定可再生能源拍卖中必须适用的非价格标准：负责任商业行为、网络安全与数据安全、按时交付能力，以及韧性标准——若某净零技术或其主要部件来自单一第三国的供应超过 50%，该国产品在评标中处于不利地位。2025-12-30 起拍卖须适用。",
    impactZh: [
      "光伏、风电、储能等拍卖中，来自中国的主要部件可能被扣分"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "直接影响中国储能和逆变器在欧洲拍卖项目中的竞争力",
      segments: [
        "储能系统集成",
        "对欧出口",
        "在欧设厂"
      ],
      compliance: [
        "投标时须提供网络安全、数据安全、负责任商业行为方面的证明文件"
      ],
      access: [
        "每年至少 30% 拍卖容量（或 6GW）须适用韧性标准；依赖度超过 50% 的国家（如中国）的产品处于不利地位"
      ],
      support: [
        "在欧生产的储能系统和部件在评标中更具优势"
      ],
      actions: [
        "研究重点国家拍卖规则中韧性标准的具体评分方式",
        "评估关键部件本地化以满足韧性要求"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-05-23",
        kind: "secondary",
        label: "欧委会通过实施条例"
      },
      {
        date: "2025-12-30",
        kind: "apply",
        label: "拍卖非价格标准义务开始适用"
      }
    ]
  },
  {
    id: "fsr",
    oeil: "2021/0114(COD)",
    nameZh: "外国补贴条例（FSR）",
    shortZh: "外国补贴条例",
    category: "industry",
    relevance: "high",
    tags: [
      "外国补贴",
      "并购申报",
      "公共采购",
      "依职权调查"
    ],
    summaryZh: "条例 (EU) 2022/2560。欧委会可审查扭曲内部市场的外国补贴：营业额 ≥5 亿欧元、外国财政资助 ≥5000 万欧元的并购须事先申报；预估价值 ≥2.5 亿欧元的公共采购投标须申报外国财政资助；欧委会还可依职权调查。可采取承诺、禁止交易或排除投标等措施。曾用于调查中国企业参与罗马尼亚光伏电站招标（投标方随后退出）和风电设备。",
    impactZh: [
      "中国电池企业在欧并购、新建工厂获得的国内补贴可能被审查",
      "参与大型储能、电网公共采购项目须申报外国财政资助"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "中国企业在欧投资和投标的重要审查工具",
      segments: [
        "在欧设厂",
        "储能系统集成",
        "对欧出口"
      ],
      compliance: [
        "达到门槛的并购和公共采购投标须向欧委会申报所获外国财政资助（含政府补贴、低息贷款、税收优惠）"
      ],
      access: [
        "欧委会可依职权调查在欧电池厂所获补贴，可能要求承诺或附加条件；公共采购中可被排除投标"
      ],
      support: [],
      actions: [
        "梳理集团所获国内补贴与融资支持，建立 FSR 申报材料库",
        "大型储能项目投标前评估是否达到申报门槛"
      ]
    },
    council: [
      {
        date: "2022-06-30",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "法国轮值主席国",
        verified: false
      }
    ],
    milestones: [
      {
        date: "2023-01-12",
        kind: "force",
        label: "条例生效"
      },
      {
        date: "2023-07-12",
        kind: "apply",
        label: "条例开始适用"
      },
      {
        date: "2023-10-12",
        kind: "apply",
        label: "并购与公共采购事先申报义务开始适用"
      }
    ]
  },
  {
    id: "forced-labour",
    oeil: "2022/0269(COD)",
    nameZh: "禁止强迫劳动产品条例",
    shortZh: "强迫劳动产品禁令",
    category: "supply",
    relevance: "high",
    tags: [
      "强迫劳动",
      "供应链",
      "市场禁入"
    ],
    summaryZh: "条例 (EU) 2024/3015。禁止在欧盟市场投放、提供或出口使用强迫劳动生产的产品（不论产地、不论企业规模）。主管机关和欧委会基于风险开展调查，查实后产品须撤出市场并处置。欧委会须发布指南并建立强迫劳动风险领域与产品数据库。",
    impactZh: [
      "石墨、锂、多晶硅等原材料供应链若被认定涉及强迫劳动，相关电池产品将被禁止销售"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "适用于所有企业和产品，查实即禁售",
      segments: [
        "材料采购",
        "电芯/模组制造",
        "对欧出口"
      ],
      compliance: [
        "须能证明供应链不涉及强迫劳动，配合调查提供溯源信息"
      ],
      access: [
        "被认定涉及强迫劳动的产品须撤出欧盟市场，相关零部件替换后才能重新投放——对原料来自高风险地区的供应链构成直接风险"
      ],
      support: [],
      actions: [
        "对石墨、锂等原料开展到矿源的溯源核查",
        "跟踪欧委会风险领域与产品数据库"
      ]
    },
    council: [
      {
        date: "2024-01-26",
        stage: "coreper",
        label: "COREPER 通过理事会谈判授权",
        body: "COREPER II",
        verified: false
      },
      {
        date: "2024-03-05",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "比利时轮值主席国",
        verified: false
      }
    ],
    milestones: [
      {
        date: "2024-12-13",
        kind: "force",
        label: "条例生效"
      },
      {
        date: "2026-06-14",
        kind: "secondary",
        label: "欧委会发布指南与风险数据库的期限",
        verified: false
      },
      {
        date: "2027-12-14",
        kind: "apply",
        label: "条例开始适用"
      }
    ]
  },
  {
    id: "csddd",
    oeil: "2022/0051(COD)",
    nameZh: "企业可持续发展尽职调查指令（CSDDD）",
    shortZh: "CSDDD",
    category: "supply",
    relevance: "high",
    tags: [
      "尽职调查",
      "人权",
      "环境",
      "价值链"
    ],
    summaryZh: "指令 (EU) 2024/1760。要求大型企业识别、预防和减轻其自身运营、子公司及上游业务伙伴的人权与环境不利影响。经 Omnibus I（指令 (EU) 2026/470）大幅收窄范围并推迟适用：取消欧盟统一民事责任和气候转型计划义务，适用日推迟至 2029 年 7 月。",
    impactZh: [
      "与新电池法的电池尽调要求叠加，大型在欧企业须统一设计尽调体系"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "经 Omnibus I 收窄后只覆盖超大型企业",
      segments: [
        "在欧设厂",
        "材料采购"
      ],
      compliance: [
        "达到门槛的在欧企业（及在欧营业额达标的非欧盟企业）须开展价值链尽调；门槛经 Omnibus I 提高"
      ],
      access: [
        "欧洲客户（车企、能源企业）会把尽调要求传导给电池供应商"
      ],
      support: [],
      actions: [
        "对照新电池法尽调体系，评估是否需要扩展到 CSDDD 范围",
        "准备应对客户的尽调问卷"
      ]
    },
    council: [
      {
        date: "2022-12-01",
        stage: "ga",
        label: "竞争力理事会达成总体方针",
        body: "竞争力理事会"
      },
      {
        date: "2023-12-14",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "西班牙轮值主席国"
      }
    ],
    milestones: [
      {
        date: "2024-07-25",
        kind: "force",
        label: "指令生效"
      },
      {
        date: "2028-07-26",
        kind: "transpose",
        label: "成员国转化期限（经 Omnibus I 修订）"
      },
      {
        date: "2029-07-26",
        kind: "apply",
        label: "尽调义务开始适用（经 Omnibus I 修订）"
      }
    ]
  },
  {
    id: "omnibus-i",
    oeil: "2025/0045(COD)",
    parent: "csddd",
    nameZh: "Omnibus I：简化 CSRD 与 CSDDD",
    shortZh: "Omnibus I 简化",
    category: "supply",
    relevance: "medium",
    tags: [
      "Omnibus 简化",
      "CSRD",
      "CSDDD"
    ],
    summaryZh: "指令 (EU) 2026/470，2026-02-26 公报发布，2026-03-18 生效。大幅收窄企业可持续发展报告指令（CSRD）和 CSDDD 的适用范围，以更严格的累计门槛取代“三选二”规则；CSDDD 删除欧盟统一民事责任和气候转型计划义务。CSRD 相关修改的转化期限为 2027-03-19，CSDDD 为 2028-07-26。",
    impactZh: [
      "多数中型在欧子公司不再需要 CSRD 报告或 CSDDD 尽调"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "降低在欧子公司的报告与尽调负担",
      segments: [
        "在欧设厂"
      ],
      compliance: [
        "按新门槛重新判断在欧子公司是否仍需 CSRD 报告和 CSDDD 尽调（具体员工和营业额门槛待核实）"
      ],
      access: [],
      support: [
        "报告和尽调负担减轻"
      ],
      actions: [
        "按新门槛复核 CSRD 报告计划"
      ]
    },
    council: [
      {
        date: "2025-06-23",
        stage: "coreper",
        label: "理事会通过谈判授权",
        body: "COREPER I",
        verified: false
      },
      {
        date: "2025-12-08",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "丹麦轮值主席国",
        verified: false
      }
    ],
    milestones: [
      {
        date: "2026-03-18",
        kind: "force",
        label: "指令生效"
      },
      {
        date: "2027-03-19",
        kind: "transpose",
        label: "CSRD 相关修改转化期限"
      },
      {
        date: "2028-07-26",
        kind: "transpose",
        label: "CSDDD 相关修改转化期限"
      }
    ]
  },
  {
    id: "gpsr",
    oeil: "2021/0170(COD)",
    nameZh: "通用产品安全条例（GPSR）",
    shortZh: "通用产品安全条例",
    category: "safety",
    relevance: "medium",
    tags: [
      "消费品安全",
      "召回",
      "线上销售",
      "移动电源"
    ],
    summaryZh: "条例 (EU) 2023/988，取代通用产品安全指令。适用于消费品（含移动电源、便携储能、户用储能等消费类电池产品），要求安全评估、技术文件、可追溯信息和欧盟责任人，线上市场负有配合义务，事故须通过 Safety Business Gateway 报告，并规范召回程序。",
    impactZh: [
      "面向消费者销售的电池产品须有欧盟责任人，并满足标签、追溯与事故报告要求"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "影响移动电源、便携储能等消费类电池产品",
      segments: [
        "对欧出口",
        "储能系统集成"
      ],
      compliance: [
        "消费类电池产品须有欧盟境内责任经营者，产品和包装标注制造商与责任人信息",
        "发生安全事故须通过欧盟平台报告，召回须按规定通知消费者并提供补救"
      ],
      access: [
        "在亚马逊等线上平台销售时，平台会要求提供责任人和安全信息，否则下架"
      ],
      support: [],
      actions: [
        "核对消费类产品的欧盟责任人与标签信息",
        "建立事故报告与召回流程"
      ]
    },
    council: [
      {
        date: "2022-11-28",
        stage: "deal",
        label: "理事会与议会达成临时协议",
        body: "捷克轮值主席国",
        verified: false
      }
    ],
    milestones: [
      {
        date: "2023-06-12",
        kind: "force",
        label: "条例生效"
      },
      {
        date: "2024-12-13",
        kind: "apply",
        label: "条例开始适用"
      }
    ]
  },
  {
    id: "rohs",
    oeil: "2008/0240(COD)",
    nameZh: "电子电气设备有害物质限制指令（RoHS）",
    shortZh: "RoHS 指令",
    category: "safety",
    relevance: "medium",
    tags: [
      "有害物质",
      "BMS",
      "变流器",
      "CE"
    ],
    summaryZh: "指令 2011/65/EU（RoHS 2），限制电子电气设备中铅、汞、镉、六价铬、多溴联苯、多溴二苯醚及四种邻苯二甲酸酯的含量，作为 CE 标志的前提。电池本身不适用 RoHS（由新电池法管理），但储能系统中的 BMS、变流器、线缆和充电设备须符合。",
    impactZh: [
      "储能系统中的电子部件须提供 RoHS 符合性文件"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "储能系统的电子部件须符合",
      segments: [
        "储能系统集成",
        "BMS/EMS",
        "对欧出口"
      ],
      compliance: [
        "储能系统、逆变器、充电设备中的电子部件须满足有害物质限值，并纳入技术文件和符合性声明"
      ],
      access: [
        "不符合 RoHS 的电子电气设备不能加贴 CE 标志"
      ],
      support: [],
      actions: [
        "核对储能系统电子部件供应商的 RoHS 检测报告"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2011-07-21",
        kind: "force",
        label: "指令生效"
      },
      {
        date: "2013-01-02",
        kind: "transpose",
        label: "成员国转化期限"
      }
    ]
  },
  {
    id: "pfas",
    oeil: "",
    secondary: true,
    act: {
      kind: "restriction",
      ref: "REACH 附件十七限制提案（PFAS 通用限制）",
      status: "draft",
      url: "https://echa.europa.eu/-/echa-to-consult-on-pfas-draft-opinion-in-spring-2026",
      statusNote: "RAC 已出意见；SEAC 最终意见预计 2026 年底",
      basis: "REACH 第 68–73 条"
    },
    nameZh: "PFAS（全氟和多氟烷基物质）通用限制",
    shortZh: "PFAS 通用限制",
    category: "safety",
    relevance: "high",
    tags: [
      "PFAS",
      "PVDF",
      "电解液",
      "REACH"
    ],
    summaryZh: "五国于 2023 年提交、按 REACH 限制程序推进的 PFAS 通用限制提案，覆盖约一万种物质。ECHA 风险评估委员会（RAC）于 2026-03-02 通过意见，拒绝对含氟聚合物整体豁免；社会经济分析委员会（SEAC）2026-03-10 通过意见草案并征求意见至 05-25，未接受将含氟聚合物排除在范围外，但支持对无替代品的特定用途给予有针对性的豁免，最终意见预计 2026 年底，之后由欧委会和 REACH 委员会决定。欧委会 2026-04 宣布不再提出 REACH 全面修订，但明确 PFAS 限制不受影响。",
    impactZh: [
      "PVDF 粘结剂、含氟电解液添加剂和隔膜涂层可能受限，取决于电池用途能否获得豁免及过渡期长短"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "PVDF 等含氟材料广泛用于电极粘结剂和电解液",
      segments: [
        "电芯/模组制造",
        "材料采购",
        "在欧设厂"
      ],
      compliance: [
        "若限制通过，在欧生产和投放的电池中含 PFAS 材料须在过渡期内替代，或依据豁免条件使用并申报"
      ],
      access: [
        "没有获得豁免的含 PFAS 电池部件可能被禁止在欧盟市场使用"
      ],
      support: [],
      actions: [
        "盘点电芯中 PFAS 材料的用途和用量（粘结剂、电解液、隔膜、密封件）",
        "评估无氟粘结剂等替代方案的研发进度",
        "通过行业协会参与 SEAC 意见征求和后续欧委会决策"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2026-03-02",
        kind: "secondary",
        label: "ECHA 风险评估委员会（RAC）通过意见"
      },
      {
        date: "2026-05-25",
        kind: "secondary",
        label: "SEAC 意见草案征求意见截止"
      },
      {
        date: "2026-12-31",
        kind: "secondary",
        label: "SEAC 最终意见（预计）",
        verified: false
      }
    ]
  },
  {
    id: "lithium-clp",
    oeil: "",
    secondary: true,
    act: {
      kind: "clp",
      ref: "CLP 第 24 次适应技术进步修订（ATP）草案",
      status: "draft",
      statusNote: "2025-11-27 向 WTO 通报，原计划 2026 年第一季度通过，最新状态待核实",
      basis: "CLP 条例 (EC) 1272/2008 附件六"
    },
    nameZh: "锂盐有害性分类（碳酸锂、氢氧化锂、氯化锂）",
    shortZh: "锂盐有害性分类",
    category: "safety",
    relevance: "high",
    tags: [
      "碳酸锂",
      "氢氧化锂",
      "生殖毒性",
      "CLP"
    ],
    summaryZh: "ECHA 风险评估委员会 2021 年建议将碳酸锂、氯化锂、氢氧化锂统一分类为生殖毒性 1A 类，并在复审后维持该意见。欧委会在 CLP 第 24 次适应技术进步修订草案中纳入这三种锂盐，2025-11-27 向 WTO 通报，原计划 2026 年第一季度通过，是否已通过尚待核实。",
    impactZh: [
      "锂盐被列为 1A 类生殖毒性物质后，可能触发 REACH 下的后续管控和职业健康要求，增加在欧正极材料与电芯生产成本"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "影响在欧正极材料、电芯工厂的职业健康与合规成本",
      segments: [
        "材料采购",
        "在欧设厂"
      ],
      compliance: [
        "分类生效后，锂盐须按 1A 类生殖毒性物质标签和包装，工厂须加强职业暴露控制"
      ],
      access: [
        "可能被纳入 REACH 授权或限制候选，长期影响在欧使用"
      ],
      support: [],
      actions: [
        "评估在欧工厂锂盐操作环节的暴露控制",
        "跟踪 ATP 通过与适用日期"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-11-27",
        kind: "secondary",
        label: "ATP 草案向 WTO 通报"
      }
    ]
  },
  {
    id: "espr",
    oeil: "2022/0095(COD)",
    nameZh: "可持续产品生态设计法规（ESPR）",
    shortZh: "生态设计法规",
    category: "circular",
    relevance: "high",
    tags: ["数字产品护照", "耐用性", "钢铁铝"],
    summaryZh: "将生态设计框架从能源相关产品扩展至几乎所有实物产品，设定耐用性、可修复性、再生料含量、碳/环境足迹等要求，并建立数字产品护照（DPP）。电池的产品要求在新电池法中单独规定，但 DPP 体系与电池护照共用。",
    impactZh: [
      "数字产品护照基础设施与电池护照互通",
      "首个工作计划优先涵盖钢铁、铝等电池与能源装备上游材料"
    ],
    batteryImpact: {
      level: "low",
      levelNote: "电池的产品要求由新电池法单独规定，ESPR 主要通过数字产品护照体系间接影响",
      segments: [
        "材料采购"
      ],
      compliance: [
        "电池不直接适用 ESPR 产品要求；但数字产品护照的技术标准与电池护照共用，数据系统需兼容"
      ],
      access: [
        "钢、铝等上游材料未来的生态设计要求会传导到电池壳体和结构件采购"
      ],
      support: [],
      actions: [
        "电池护照系统按 ESPR 数字产品护照的通用标准设计，避免重复建设"
      ]
    },
    council: [
      { date: "2023-05-22", stage: "ga", label: "竞争力理事会达成总体方针", body: "竞争力理事会" },
      { date: "2023-12-04", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [
      { date: "2024-07-18", kind: "force", label: "法规生效" },
      { date: "2025-04-16", kind: "secondary", label: "委员会通过 2025–2030 年首个 ESPR 工作计划" }
    ]
  },

  /* ================= 电力与能源市场 ================= */
  {
    id: "emd-reg",
    oeil: "2023/0077A(COD)",
    nameZh: "电力市场设计改革（条例部分）",
    shortZh: "电力市场改革-条例",
    category: "power",
    relevance: "core",
    tags: ["差价合约 CfD", "PPA", "灵活性", "储能"],
    summaryZh: "修订电力市场条例 2019/943：新建可再生能源与核电的公共支持须采用双向差价合约，鼓励长期购电协议（PPA），引入非化石灵活性需求评估与支持机制，强化储能和需求响应。",
    impactZh: [
      "成员国须评估灵活性需求，可设立针对储能/需求响应的支持计划",
      "PPA 推广与担保机制利好电池储能项目的收益锁定"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "为储能创造收益机制，主要影响储能业务的市场需求",
      segments: [
        "储能系统集成"
      ],
      compliance: [],
      access: [],
      support: [
        "成员国须评估灵活性需求，可设立针对储能和需求响应的非化石灵活性支持计划，直接拉动储能需求",
        "长期购电协议（PPA）和双向差价合约推广，有利于储能项目锁定收益、提高融资能力"
      ],
      actions: [
        "跟踪重点国家的灵活性需求评估和储能支持计划，提前准备投标"
      ]
    },
    council: [
      { date: "2023-10-17", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会 (TTE Energy)" },
      { date: "2023-12-14", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [
      { date: "2024-07-16", kind: "force", label: "条例生效" }
    ]
  },
  {
    id: "emd-dir",
    oeil: "2023/0077B(COD)",
    parent: "emd-reg",
    nameZh: "电力市场设计改革（指令部分）",
    shortZh: "电力市场改革-指令",
    category: "power",
    relevance: "high",
    tags: ["消费者保护", "能源共享"],
    summaryZh: "修订电力指令 2019/944 与可再生能源指令：强化消费者权利、固定价格合同、能源共享（含储能共享）、供应商风险对冲义务。",
    impactZh: ["分布式储能与能源共享获得明确法律地位"],
    batteryImpact: {
      level: "low",
      levelNote: "主要利好户用和分布式储能市场",
      segments: [
        "储能系统集成"
      ],
      compliance: [],
      access: [],
      support: [
        "能源共享（含储能共享）获得法律地位，带动户用、社区储能需求"
      ],
      actions: [
        "关注各国转化情况，评估户用储能产品机会"
      ]
    },
    council: [
      { date: "2023-10-17", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会" },
      { date: "2023-12-14", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [
      { date: "2024-07-16", kind: "force", label: "指令生效" },
      { date: "2025-01-17", kind: "transpose", label: "成员国转化期限" }
    ]
  },
  {
    id: "remit",
    oeil: "2023/0076(COD)",
    nameZh: "批发能源市场完整性与透明度（REMIT 修订）",
    shortZh: "REMIT 修订",
    category: "power",
    relevance: "related",
    tags: ["市场监管", "ACER"],
    summaryZh: "与电力市场改革同步提出，强化 ACER 对跨境市场操纵案件的调查权，扩大报告义务（含 LNG 与算法交易）。",
    impactZh: ["参与批发电力市场的储能运营商面临更完整的交易报告义务"],
    batteryImpact: {
      level: "low",
      levelNote: "只影响自营参与批发电力交易的储能电站",
      segments: [
        "储能系统集成"
      ],
      compliance: [
        "如企业自营储能电站并参与欧盟批发电力市场，须履行交易报告义务"
      ],
      access: [],
      support: [],
      actions: [
        "自营电站业务须确认是否落入报告范围"
      ]
    },
    council: [],
    milestones: [{ date: "2024-05-07", kind: "force", label: "条例生效" }]
  },
  {
    id: "dr-nc",
    oeil: "",
    parent: "emd-reg",
    secondary: true,
    act: {
      kind: "implementing",
      ref: "网络规范（委员会条例，尚未通过）",
      status: "draft",
      url: "https://www.acer.europa.eu/news/new-network-code-demand-response-will-further-advance-energy-transition",
      statusNote: "ACER 2025-03-07 提交建议；截至 2026 年中尚未通过",
      basis: "电力市场条例 (EU) 2019/943 第 59 条"
    },
    nameZh: "需求响应网络规范（NC DR）",
    shortZh: "需求响应网络规范",
    category: "power",
    relevance: "high",
    tags: [
      "需求响应",
      "储能",
      "聚合商",
      "灵活性市场"
    ],
    summaryZh: "依据电力市场条例第 59 条制定，由 ENTSO-E 与欧盟配电运营商实体联合起草、ACER 修订后于 2025-03-07 提交欧委会。统一需求响应、聚合、储能参与平衡市场和配电网灵活性服务的规则，并修订平衡导则、系统运行导则和需求连接网络规范。截至 2026 年中尚未通过。",
    impactZh: [
      "统一储能和聚合商参与各国平衡与灵活性市场的准入规则，打开储能收益空间"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "为储能参与欧洲灵活性市场统一规则",
      segments: [
        "储能系统集成",
        "BMS/EMS"
      ],
      compliance: [
        "储能系统参与灵活性服务须满足资格预审、计量和数据交换要求，EMS 需支持相应接口"
      ],
      access: [],
      support: [
        "统一规则降低储能进入各国平衡市场的门槛，扩大工商业和户用储能的收益来源"
      ],
      actions: [
        "跟踪网络规范通过时间",
        "评估 EMS 对资格预审和数据交换要求的支持"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-03-07",
        kind: "secondary",
        label: "ACER 向欧委会提交建议"
      }
    ]
  },
  {
    id: "gas-h2-dir",
    oeil: "2021/0425(COD)",
    nameZh: "氢能与脱碳气体市场指令",
    shortZh: "氢气市场指令",
    category: "power",
    relevance: "related",
    tags: ["氢能", "天然气"],
    summaryZh: "建立氢气网络与市场的共同规则，设立氢网络运营商、拆分与第三方准入规则，推动可再生与低碳气体市场化。",
    impactZh: ["为氢能与储能互补的长时储能路径提供市场框架"],
    batteryImpact: {
      level: "low",
      levelNote: "对电池企业几乎无直接影响",
      segments: [],
      compliance: [],
      access: [],
      support: [
        "氢能与电池在长时储能领域既互补又竞争，可作为市场研判参考"
      ],
      actions: []
    },
    council: [
      { date: "2023-03-28", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会" },
      { date: "2023-11-27", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [{ date: "2026-08-05", kind: "transpose", label: "成员国转化期限（大部分条款）" }]
  },
  {
    id: "gas-h2-reg",
    oeil: "2021/0424(COD)",
    parent: "gas-h2-dir",
    nameZh: "氢能与脱碳气体市场条例",
    shortZh: "氢气市场条例",
    category: "power",
    relevance: "related",
    tags: ["氢能", "ENNOH"],
    summaryZh: "与指令配套，设立欧洲氢网络运营商网络（ENNOH），规定跨境氢基础设施规划与关税规则。",
    impactZh: [],
    batteryImpact: {
      level: "low",
      levelNote: "对电池企业几乎无直接影响",
      segments: [],
      compliance: [],
      access: [],
      support: [],
      actions: []
    },
    council: [
      { date: "2023-03-28", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会" },
      { date: "2023-12-08", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: []
  },
  {
    id: "grids-tene",
    oeil: "2025/0399(COD)",
    nameZh: "跨欧洲能源基础设施指南（TEN-E 修订，欧洲电网一揽子）",
    shortZh: "TEN-E 修订（电网包）",
    category: "power",
    relevance: "high",
    tags: ["电网", "跨境互联", "PCI/PMI"],
    summaryZh: "“欧洲电网一揽子”核心立法之一，重构跨欧洲能源基础设施规划方式，引入欧盟层面集中式跨境基础设施规划，扩展至储能与配电网项目。",
    impactZh: ["储能与配电网有望更多纳入共同利益项目（PCI）清单获得资金与快速许可"],
    batteryImpact: {
      level: "medium",
      levelNote: "储能有望纳入跨境基础设施规划和资金",
      segments: [
        "储能系统集成"
      ],
      compliance: [],
      access: [],
      support: [
        "储能项目有望更多纳入共同利益项目（PCI）清单，获得欧盟资金（CEF）与快速许可"
      ],
      actions: [
        "关注共同利益项目清单评选，寻找大型储能项目合作机会"
      ]
    },
    council: [
      { date: "2026-06-26", stage: "ga", label: "能源理事会通过电网一揽子（TEN-E + 许可指令）谈判立场", body: "能源理事会 (TTE Energy)", note: "要求就中央情景制定实施法案；阻塞收入未用部分 10%（逐步升至 25%）用于跨境基础设施" },
      { date: "2026-09-30", stage: "trilogue", label: "首轮（介绍性）三方谈判", body: "爱尔兰轮值主席国" },
      { date: "2026-10-13", stage: "trilogue", label: "第二轮三方谈判：原则同意敏感性分析为强制要求", body: "爱尔兰轮值主席国" },
      { date: "2026-11-17", stage: "trilogue", label: "第三轮三方谈判", body: "爱尔兰轮值主席国", planned: true },
      { date: "2026-12-01", stage: "trilogue", label: "计划中的最后一轮三方谈判", body: "爱尔兰轮值主席国", planned: true }
    ],
    tracking: {
      asOf: "2026-10-25", source: "EP Legislative Train",
      url: "https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-guidelines-for-trans-european-energy-infrastructure",
      items: [
        { date: "2025-12-10", lane: "commission", text: "欧委会发布欧洲电网一揽子，TEN-E 条例重订为核心立法之一" },
        { date: "2026-04-24", lane: "epc", text: "报告员 Tsvetelina Penkova（S&D）发布报告草案：强化欧委会在共同能源情景中的作用，新建前须优先考虑电网优化与需求侧方案" },
        { date: "2026-09-10", lane: "epc", text: "ITRE 委员会表决" }
      ],
      outlook: "目标在 2026-12-01 最后一轮三方谈判中达成协议。"
    },
    milestones: []
  },
  {
    id: "grids-permitting",
    oeil: "2025/0400(COD)",
    nameZh: "加速许可程序指令（欧洲电网一揽子）",
    shortZh: "电网许可加速指令",
    category: "power",
    relevance: "high",
    tags: ["许可", "储能", "电网接入"],
    summaryZh: "“欧洲电网一揽子”的许可加速部分，修订电力指令、可再生能源指令及气体指令，缩短电网、可再生能源、储能与充电设施项目的许可时限，改进电网接入排队规则。",
    impactZh: ["电池储能项目的许可与并网时限有望缩短", "电网接入“先到先得”规则可能调整为基于成熟度的排序", "议会与理事会均支持“压倒性公共利益”推定与默示批准机制"],
    batteryImpact: {
      level: "medium",
      levelNote: "缩短储能项目许可与并网时间，加快需求释放",
      segments: [
        "储能系统集成"
      ],
      compliance: [],
      access: [],
      support: [
        "电池储能项目许可和并网时限缩短，“压倒性公共利益”推定和默示批准机制加快项目落地",
        "并网排队规则可能从先到先得改为按项目成熟度排序，有利于成熟项目"
      ],
      actions: [
        "跟踪三方谈判结果，据此调整重点国家储能项目开发节奏"
      ]
    },
    council: [
      { date: "2026-06-26", stage: "ga", label: "能源理事会通过谈判立场（与 TEN-E 一并）", body: "能源理事会 (TTE Energy)", note: "数字化申请门户；电力与可再生项目推定为压倒性公共利益；成员国可规定中间步骤默示批准；社区利益分享" },
      { date: "2026-07-14", stage: "trilogue", label: "首轮三方谈判", body: "爱尔兰轮值主席国" },
      { date: "2026-10-06", stage: "trilogue", label: "第二轮三方谈判", body: "爱尔兰轮值主席国" },
      { date: "2026-11-17", stage: "trilogue", label: "第三轮三方谈判", body: "爱尔兰轮值主席国", planned: true }
    ],
    tracking: {
      asOf: "2026-10-25", source: "EP Legislative Train",
      url: "https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-acceleration-of-permit-granting-procedures",
      items: [
        { date: "2026-04-16", lane: "epc", text: "报告员 Niels Fuglsang（S&D）发布报告草案：小型项目与改造项目加速、环评豁免、默示批准、能效优先与“非电网方案”、全流程数字化与单一窗口" },
        { date: "2026-05-11", lane: "epc", text: "委员会修正案提交截止" },
        { date: "2026-07-02", lane: "epc", text: "ITRE 通过报告：57 票赞成、3 票反对、8 票弃权；以 64:3 授权启动三方谈判" }
      ],
      outlook: "三方谈判进行中，第三轮定于 2026-11-17。"
    },
    milestones: []
  },

  /* ================= 可再生能源与能效 ================= */
  {
    id: "red3",
    oeil: "2021/0218(COD)",
    nameZh: "可再生能源指令修订（RED III）",
    shortZh: "RED III",
    category: "renewable",
    relevance: "high",
    tags: ["42.5% 目标", "加速区", "储能"],
    summaryZh: "将 2030 年可再生能源占比目标提高至 42.5%（力争 45%），设立可再生能源加速区与许可时限，明确同址储能纳入快速许可，并强化交通、工业、建筑分领域目标。",
    impactZh: ["与可再生能源同址的储能设施适用同样的加速许可", "交通领域可再生电力计入目标，利好电动车充电"],
    batteryImpact: {
      level: "medium",
      levelNote: "含对电池管理系统数据访问的直接义务，并利好储能部署",
      segments: [
        "BMS/EMS",
        "储能系统集成",
        "电芯/模组制造"
      ],
      compliance: [
        "第 20a 条要求户用和工业电池以及电动车的制造商实时开放电池管理系统（BMS）基本数据（健康状态、充电状态、功率设定等），供用户和第三方使用；各国转化后执行"
      ],
      access: [
        "BMS 不开放数据接口的产品在部分国家可能无法满足要求"
      ],
      support: [
        "与可再生能源同址的储能设施适用加速许可",
        "交通领域可再生电力计入目标，利好电动车与充电需求"
      ],
      actions: [
        "检查 BMS 数据接口与访问权限设计，跟踪重点国家的转化细则"
      ]
    },
    council: [
      { date: "2022-06-27", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会" },
      { date: "2023-03-30", stage: "deal", label: "理事会与议会达成临时协议", body: "瑞典轮值主席国" }
    ],
    milestones: [
      { date: "2023-11-20", kind: "force", label: "指令生效" },
      { date: "2024-07-01", kind: "transpose", label: "许可相关条款转化期限" },
      { date: "2025-05-21", kind: "transpose", label: "其余条款转化期限" }
    ]
  },
  {
    id: "eed",
    oeil: "2021/0203(COD)",
    nameZh: "能源效率指令重订（EED）",
    shortZh: "能效指令",
    category: "renewable",
    relevance: "related",
    tags: ["能效优先", "数据中心"],
    summaryZh: "将 2030 年最终能源消费较 2020 参考情景降低 11.7% 列为约束性目标，确立“能效优先”原则，强化公共部门与企业能源审计义务。",
    impactZh: ["大型工业用户能源管理体系义务影响电池制造厂运营"],
    batteryImpact: {
      level: "low",
      levelNote: "只影响在欧盟运营的工厂",
      segments: [
        "在欧设厂"
      ],
      compliance: [
        "在欧工厂按能耗规模承担义务：较高能耗企业须实施能源管理体系，其余须定期开展能源审计（据第 11 条，具体门槛待核实）"
      ],
      access: [],
      support: [],
      actions: [
        "在欧工厂评估能耗水平，提前建立能源管理体系（如 ISO 50001）"
      ]
    },
    council: [
      { date: "2022-06-27", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会" },
      { date: "2023-03-10", stage: "deal", label: "理事会与议会达成临时协议", body: "瑞典轮值主席国" }
    ],
    milestones: [{ date: "2025-10-11", kind: "transpose", label: "成员国转化期限" }]
  },
  {
    id: "epbd",
    oeil: "2021/0426(COD)",
    nameZh: "建筑能效指令重订（EPBD）",
    shortZh: "建筑能效指令",
    category: "renewable",
    relevance: "related",
    tags: ["零排放建筑", "充电桩预布线", "太阳能"],
    summaryZh: "新建筑 2030 年起须为零排放建筑，逐步引入建筑太阳能义务，并对新建与大修建筑设定电动车充电点与预布线要求。",
    impactZh: ["建筑充电基础设施要求带动家用/商用充电与户用储能需求"],
    batteryImpact: {
      level: "low",
      levelNote: "间接带动户用储能和充电需求",
      segments: [
        "储能系统集成"
      ],
      compliance: [],
      access: [],
      support: [
        "新建和大修建筑须配置充电点和预布线，并逐步引入屋顶光伏义务，带动户用储能需求"
      ],
      actions: [
        "关注各国转化进度，评估户用光储一体产品机会"
      ]
    },
    council: [
      { date: "2022-10-25", stage: "ga", label: "能源理事会达成总体方针", body: "能源理事会" },
      { date: "2023-12-07", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [{ date: "2026-05-29", kind: "transpose", label: "成员国转化期限" }]
  },

  /* ================= 交通与充电 ================= */
  {
    id: "co2-cars",
    oeil: "2021/0197(COD)",
    nameZh: "乘用车与轻型商用车 CO2 排放标准（2035 零排放）",
    shortZh: "汽车 CO2 标准",
    category: "transport",
    relevance: "core",
    tags: ["2035", "电动车", "需求侧"],
    summaryZh: "修订条例 2019/631：2030 年新乘用车 CO2 较 2021 年减 55%、轻型商用车减 50%，2035 年均减 100%，即事实上禁售新燃油车。是欧盟动力电池需求最核心的政策驱动。",
    impactZh: ["决定欧盟动力电池需求曲线", "后续经 2025/1214（三年平均合规）及 2025/0420(COD)（2035 目标调整）修订"],
    batteryImpact: {
      level: "high",
      levelNote: "欧盟动力电池需求的核心驱动",
      segments: [
        "电芯/模组制造",
        "对欧出口",
        "在欧设厂"
      ],
      compliance: [],
      access: [
        "车企的电动化节奏决定动力电池订单，目标调整（见 2035 修订）会直接改变需求曲线"
      ],
      support: [
        "2030 年 -55%、2035 年大幅减排的目标保证了欧洲电动车和动力电池的长期需求"
      ],
      actions: [
        "按目标调整情况更新欧洲动力电池需求预测和产能规划"
      ]
    },
    council: [
      { date: "2022-06-29", stage: "ga", label: "环境理事会达成总体方针", body: "环境理事会" },
      { date: "2022-10-27", stage: "deal", label: "理事会与议会达成临时协议", body: "捷克轮值主席国" }
    ],
    milestones: [
      { date: "2023-05-15", kind: "force", label: "修订条例生效" },
      { date: "2030-01-01", kind: "deadline", label: "乘用车 -55% / 轻商车 -50%" },
      { date: "2035-01-01", kind: "deadline", label: "乘用车与轻商车 -100%（原文）" }
    ]
  },
  {
    id: "co2-flex-2025",
    oeil: "2025/0070(COD)",
    parent: "co2-cars",
    nameZh: "汽车 CO2 标准 2025–2027 合规灵活性",
    shortZh: "CO2 三年平均合规",
    category: "transport",
    relevance: "high",
    tags: ["汽车行动计划", "紧急程序"],
    summaryZh: "允许车企以 2025–2027 三年平均排放评估合规，而非逐年考核，缓解 2025 年目标下的罚款压力。议会采用紧急程序快速通过。",
    impactZh: ["短期内减缓车企为合规而压价推广电动车的压力，影响 2025–2026 年电池需求节奏"],
    batteryImpact: {
      level: "medium",
      levelNote: "改变 2025–2027 年动力电池需求节奏",
      segments: [
        "电芯/模组制造",
        "对欧出口"
      ],
      compliance: [],
      access: [
        "三年平均合规缓解车企短期压力，2025–2026 年的电动车推广节奏可能放缓，订单预期需下调"
      ],
      support: [],
      actions: [
        "与欧洲车企客户核对 2025–2027 年订单节奏"
      ]
    },
    council: [],
    milestones: [{ date: "2025-06-20", kind: "force", label: "修订条例生效", verified: false }]
  },
  {
    id: "co2-revision-2035",
    local: true,
    oeil: "2025/0420(COD)",
    parent: "co2-cars",
    nameZh: "轻型车 CO2 标准修订与车辆标签（汽车一揽子）",
    shortZh: "2035 目标调整",
    category: "transport",
    relevance: "core",
    tags: ["汽车一揽子", "2035", "欧盟制造低碳钢"],
    summaryZh: "2025 年 12 月“汽车一揽子”的核心提案：将 2035 年 100% 减排调整为 90%，剩余 10% 可通过欧盟生产的低碳钢与可持续燃料抵扣；轻型商用车 2030 年目标由 50% 降至 40%；为小型欧盟制造电动车设超级积分；并以新车辆标签规定取代 1999/94/EC。同一一揽子还包括“电池助推器（Battery Booster）”战略。",
    impactZh: ["2035 年后保留部分插混/增程空间，长期电池需求预期下调", "“欧盟制造”小型电动车超级积分利好本土电池供应链", "2030–2032 年引入多年平均合规"],
    batteryImpact: {
      level: "high",
      levelNote: "决定 2035 年后欧洲动力电池需求规模，并与“欧洲制造”挂钩",
      segments: [
        "电芯/模组制造",
        "对欧出口",
        "在欧设厂"
      ],
      compliance: [],
      access: [
        "2035 年目标从 100% 降至 90%（议会讨论中的方案更低），保留插混和增程空间，纯电车占比与电池需求预期下调",
        "欧盟制造的小型电动车可获超级积分，使用欧洲生产电池的车型更有优势",
        "法德协议提出购车补贴和公共采购仅限欧洲制造车辆，并逐步提高电池欧洲制造比例"
      ],
      support: [
        "“汽车一揽子”同时推出“电池助推器”战略，支持欧洲电池生产（在欧工厂可关注）"
      ],
      actions: [
        "分情景（90%、87.5% 等）测算欧洲动力电池需求",
        "评估插混和增程电池产品线的机会",
        "跟踪电池助推器的资金和申请条件"
      ]
    },
    council: [
      { date: "2026-01-13", stage: "wp", label: "环境工作组非正式会议首次交换意见", body: "环境工作组" },
      { date: "2026-03-17", stage: "wp", label: "环境理事会政策辩论", body: "环境理事会" },
      { date: "2026-06-25", stage: "wp", label: "环境理事会第二次政策辩论", body: "环境理事会" },
      { date: "2026-12-09", stage: "wp", label: "成员国未能就理事会立场达成一致（媒体报道）", body: "常驻代表委员会" },
      { date: "2026-12-21", stage: "wp", label: "成员国仍未达成一致，理事会立场推迟至 2027 年（媒体报道）", body: "理事会" }
    ],
    tracking: {
      asOf: "2026-10-25", source: "EP Legislative Train",
      url: "https://www.europarl.europa.eu/legislative-train/package-automotive-package/file-co2-emission-standards-for-new-light-duty-vehicles-and-labelling",
      items: [
        { date: "2026-01-28", lane: "commission", text: "Hoekstra 委员在 ENVI 委员会介绍提案并答询" },
        { date: "2026-03-19", lane: "epc", text: "Massimiliano Salini（EPP）被任命为报告员" },
        { date: "2026-04-17", lane: "epc", text: "报告员发布报告草案（提出进一步重大修改）" },
        { date: "2026-04-29", lane: "other", text: "欧洲经济和社会委员会通过意见（报告员 Matteo Borsani）" },
        { date: "2026-10-14", lane: "other", text: "欧洲地区委员会通过“汽车一揽子”意见" },
        { date: "2026-12-15", lane: "epp", text: "全会通过议会谈判立场（363 : 189 : 102），2035 年乘用车减排 95%，其中至多 7.5% 用欧盟低碳钢补偿" },
        { date: "2026-12-10", lane: "other", text: "媒体报道（electrive）：成员国 12 月 9 日仍未就理事会立场达成一致，主席国将于 12 月 16 日再试", src: "electrive（媒体）" },
        { date: "2026-12-21", lane: "other", text: "媒体报道（electrive）：磋商仍未达成妥协，理事会表决推迟到 2027 年，由立陶宛主席国接手", src: "electrive（媒体）" }
      ],
      outlook: "议会已于 2026-12-15 通过谈判立场；理事会立场 12-09 未能达成，据媒体报道此后再次尝试也未成功，表决推迟到 2027 年；理事会立场形成后启动三方谈判，最早 2027 年上半年。"
    },
    milestones: []
  },
  {
    id: "afir",
    oeil: "2021/0223(COD)",
    nameZh: "替代燃料基础设施法规（AFIR）",
    shortZh: "充电设施法规",
    category: "transport",
    relevance: "high",
    tags: ["充电桩", "TEN-T", "重卡充电", "加氢站", "岸电", "支付与价格透明", "AFIR 审查"],
    summaryZh: "取代 2014 年替代燃料基础设施指令（AFID），以直接适用的“条例”对成员国设定强制性目标：按车队规模的充电功率目标（每辆纯电乘用车 1.3kW、每辆插混 0.8kW），TEN-T 核心网/综合网沿线快充站间距与站点功率要求，重型车辆充电与加氢站目标，以及港口岸电和机场地面供电要求；同时规定刷卡即充（ad hoc）、价格透明、数据开放与智能充电/双向充电技术要求。条例第 24 条要求欧委会于 2026 年底前完成审查，欧委会已于 2026 年 3 月启动证据征集。",
    impactZh: [
      "快充与重卡兆瓦级充电网络建设带动大功率充电设备与站端储能（削峰、电网容量受限场景）需求",
      "新建 ≥50kW 充电桩须支持刷卡支付，存量 TEN-T 沿线 ≥50kW 桩须在 2027 年前改造——充电桩硬件与支付模块的合规窗口",
      "数据开放与智能充电、V2G 相关技术要求为车网互动和储能参与灵活性市场奠定基础",
      "2026 年审查可能调整目标（成员国要求更多灵活性，行业呼吁维持目标），关注重卡充电和岸电目标的变化"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "通过充电网络建设带动需求，充电桩配储受益",
      segments: [
        "储能系统集成"
      ],
      compliance: [
        "如企业生产充电设备：新建 ≥50kW 公共充电桩须支持刷卡支付，并满足数据和智能充电要求"
      ],
      access: [],
      support: [
        "快充和重卡兆瓦级充电网络建设，带动站端储能（削峰、缓解电网容量不足）需求",
        "2026 年审查结果将决定目标是维持还是放松"
      ],
      actions: [
        "开发充电站配储方案",
        "跟踪 2026 年底的 AFIR 审查结果"
      ]
    },
    council: [
      { date: "2022-06-02", stage: "ga", label: "交通理事会达成总体方针", body: "交通理事会" },
      { date: "2023-03-28", stage: "deal", label: "理事会与议会达成临时协议", body: "瑞典轮值主席国" }
    ],
    tracking: {
      asOf: "2026-05-31", source: "欧委会 Have Your Say / 行业公开资料",
      url: "https://ec.europa.eu/info/law/better-regulation/have-your-say_en",
      items: [
        { date: "2026-03-23", lane: "commission", text: "欧委会就 AFIR 审查发布证据征集（Call for evidence），重点评估目标是否仍然适当，尤其是重型车辆充电基础设施，以及港口岸电与航空" },
        { date: "2026-12-31", lane: "commission", text: "AFIR 审查报告（第 24 条），可能附带修订提案", planned: true }
      ],
      outlook: "2025 年 12 月十个成员国要求在完成目标上获得更多灵活性；Eurelectric、充电行业等主张“完善而非推倒”。审查结果预计 2026 年第四季度发布，若提出修订提案，将作为本条下的新程序加入。"
    },
    milestones: [
      { date: "2023-10-12", kind: "force", label: "法规生效" },
      { date: "2024-04-13", kind: "apply", label: "法规开始适用；新建 ≥50kW 公共充电桩须支持刷卡/非接触支付" },
      { date: "2025-12-31", kind: "deadline", label: "TEN-T 核心网每 60km 一处快充站（站点 ≥400kW，含至少 1 个 ≥150kW 充电桩）" },
      { date: "2026-12-31", kind: "review", label: "欧委会完成 AFIR 审查（第 24 条）" },
      { date: "2027-01-01", kind: "deadline", label: "TEN-T 沿线存量 ≥50kW 公共充电桩完成刷卡支付改造" },
      { date: "2027-12-31", kind: "deadline", label: "TEN-T 核心网快充站功率提高至 ≥600kW（含至少 2 个 ≥150kW 充电桩）", verified: false },
      { date: "2030-12-31", kind: "deadline", label: "TEN-T 核心网每 60km 重卡充电站（≥3600kW）；核心网每 200km 及城市节点设加氢站", verified: false }
    ]
  },

  /* ================= 碳定价与贸易 ================= */
  {
    id: "cbam",
    oeil: "2021/0214(COD)",
    nameZh: "碳边境调节机制（CBAM）",
    shortZh: "CBAM",
    category: "carbon",
    relevance: "high",
    tags: ["碳关税", "钢铝", "电力"],
    summaryZh: "对进口钢铁、铝、水泥、化肥、电力和氢征收与欧盟碳价挂钩的 CBAM 证书费用。2023-10 起过渡期仅申报，2026-01-01 起进入正式征收期。",
    impactZh: ["电池壳体、结构件所用铝/钢及进口电力受影响", "下游扩围已达成临时协议，2028 年起纳入 417 种钢铝下游产品（是否涉及电池部件待核对最终清单）"],
    batteryImpact: {
      level: "medium",
      levelNote: "电池本身不在征收范围内，但在欧工厂的钢铝原料成本上升",
      segments: [
        "在欧设厂",
        "材料采购"
      ],
      compliance: [
        "在欧工厂进口钢、铝（壳体、结构件、箔材）须通过授权申报人申报并购买 CBAM 证书（2026 年起正式征收）"
      ],
      access: [
        "电池目前不是 CBAM 产品；下游扩围临时协议 2028 年起纳入 417 种钢铝下游产品，需对照最终清单核对是否涉及电池或电池部件"
      ],
      support: [],
      actions: [
        "测算在欧工厂进口钢铝的 CBAM 成本，评估改为欧盟内采购或采购低碳铝",
        "跟踪下游产品扩围进展"
      ]
    },
    council: [
      { date: "2022-03-15", stage: "ga", label: "经济与财政理事会达成总体方针", body: "ECOFIN" },
      { date: "2022-12-13", stage: "deal", label: "理事会与议会达成临时协议", body: "捷克轮值主席国" }
    ],
    milestones: [
      { date: "2023-10-01", kind: "apply", label: "过渡期开始（仅申报）" },
      { date: "2026-01-01", kind: "apply", label: "正式征收期开始" }
    ]
  },
  {
    id: "cbam-omnibus",
    oeil: "2025/0039(COD)",
    parent: "cbam",
    nameZh: "CBAM 简化与强化（Omnibus I）",
    shortZh: "CBAM 简化",
    category: "carbon",
    relevance: "related",
    tags: ["Omnibus 简化", "50 吨豁免"],
    summaryZh: "引入每年 50 吨的进口量豁免门槛，免除约 90% 小进口商义务；简化排放计算与核查规则，推迟证书出售至 2027 年。",
    impactZh: ["中小进口商合规负担降低"],
    batteryImpact: {
      level: "low",
      levelNote: "降低小批量进口的合规负担",
      segments: [
        "在欧设厂",
        "材料采购"
      ],
      compliance: [
        "每年进口量 50 吨以下的进口商免除 CBAM 义务；证书出售推迟到 2027 年"
      ],
      access: [],
      support: [],
      actions: [
        "小批量进口钢铝的在欧工厂可评估是否适用豁免"
      ]
    },
    council: [],
    milestones: []
  },
  {
    id: "cbam-downstream",
    oeil: "2025/0419(COD)",
    parent: "cbam",
    nameZh: "CBAM 扩展至下游产品与反规避",
    shortZh: "CBAM 下游扩围",
    category: "carbon",
    relevance: "high",
    tags: [
      "下游产品",
      "钢铝制品",
      "反规避"
    ],
    summaryZh: "2025-12-17 提出（COM(2025) 989），拟将 CBAM 扩展至钢铝密集型下游产品，并增加反规避措施、修改进口电力隐含排放的计算方法。理事会 2026-06-12 达成总体方针，议会 2026-09-15 通过一读立场；双方 2026-12-01 达成临时协议，2028-01-01 起纳入 417 种钢铝下游产品（提案约 180 种，议会立场 457 种），议会主管委员会 2026-12-10 批准协议文本，尚待全会和理事会正式通过。",
    impactZh: [
      "需关注电池壳体、结构件、模组框架等钢铝部件是否在下游产品清单中"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "可能把电池用钢铝部件纳入征收范围",
      segments: [
        "在欧设厂",
        "材料采购",
        "对欧出口"
      ],
      compliance: [
        "若相关部件被纳入，进口时须申报隐含排放并购买 CBAM 证书"
      ],
      access: [
        "进口钢铝部件成本上升，削弱进口部件相对欧盟本地采购的价格优势"
      ],
      support: [],
      actions: [
        "对照下游产品清单（CN 编码）核查电池相关钢铝部件",
        "测算 2028 年起的潜在成本"
      ]
    },
    council: [
      {
        date: "2026-06-12",
        stage: "ga",
        label: "理事会达成总体方针",
        body: "理事会"
      }
    ],
    milestones: [
      {
        date: "2028-01-01",
        kind: "apply",
        label: "下游产品纳入 CBAM（拟议）",
        verified: false
      }
    ]
  },
  {
    id: "ets",
    oeil: "2021/0211A(COD)",
    nameZh: "欧盟碳排放交易体系修订（ETS，Fit for 55）",
    shortZh: "ETS 修订",
    category: "carbon",
    relevance: "high",
    tags: ["碳价", "免费配额退出", "ETS2"],
    summaryZh: "将 ETS 覆盖行业 2030 年减排目标提高至较 2005 年 -62%，随 CBAM 引入逐步退出免费配额（2026–2034），设立覆盖建筑与道路交通燃料的 ETS2。",
    impactZh: ["碳价上行提高电力成本，影响电池制造的能源成本", "ETS2 推高燃油成本，间接利好电动车"],
    batteryImpact: {
      level: "medium",
      levelNote: "碳价推高在欧工厂电价，同时为欧盟电池补贴提供资金来源",
      segments: [
        "在欧设厂"
      ],
      compliance: [
        "电池制造一般不直接纳入 ETS（除非厂内有大型燃烧装置），主要通过电价间接承担碳成本"
      ],
      access: [],
      support: [
        "ETS 收入资助的创新基金曾设立电动车电池制造专项招标，是在欧电池项目的重要资金来源",
        "ETS2 推高燃油成本，间接利好电动车需求"
      ],
      actions: [
        "在欧工厂签订长期绿电 PPA 对冲碳价风险",
        "跟踪创新基金电池相关招标"
      ]
    },
    council: [
      { date: "2022-06-29", stage: "ga", label: "环境理事会达成总体方针", body: "环境理事会" },
      { date: "2022-12-18", stage: "deal", label: "理事会与议会达成临时协议", body: "捷克轮值主席国" }
    ],
    milestones: [
      { date: "2023-06-05", kind: "force", label: "指令生效" },
      { date: "2026-01-01", kind: "apply", label: "CBAM 行业免费配额开始逐步削减" }
    ]
  },
  {
    id: "ets-2026",
    oeil: "2026/0212(COD)",
    parent: "ets",
    nameZh: "ETS 与市场稳定储备修订：竞争力与成本有效的脱碳",
    shortZh: "ETS 2026 修订",
    category: "carbon",
    relevance: "high",
    tags: ["ETS 审查", "工业竞争力"],
    summaryZh: "2026 年 7 月 17 日提出，使 ETS 与 2040 年净减排 90% 目标衔接：线性减排因子由 4.4% 降至 3.7%（2031–2035）与 1.7%（2036–2040）；2036–2040 年允许最多 2% 高质量国际信用；拍卖 2.5 亿配额支持 BioCCS/DACCS 碳移除；扩展至航空、海运小型船舶与城市垃圾焚烧；保留免费配额、CBAM 与间接成本补偿；获免费配额企业须自 2029-09-30 起制定脱碳投资计划；新设工业脱碳银行（2031–2040，约 1000 亿欧元），之前以 ETS 投资助推器过渡。",
    impactZh: ["减排因子放缓与国际信用引入将压低 2030 年后碳价预期，影响工业电价", "间接成本补偿延续，利好电池等高耗电制造业", "工业脱碳银行可能成为电池与清洁技术项目的新资金来源"],
    batteryImpact: {
      level: "medium",
      levelNote: "影响 2030 年后的碳价与工业电价，并新增资金工具",
      segments: [
        "在欧设厂"
      ],
      compliance: [],
      access: [],
      support: [
        "新设工业脱碳银行（2031–2040，约 1000 亿欧元），之前以 ETS 投资助推器过渡，可能成为电池项目的新资金来源",
        "间接成本补偿延续，需确认电池制造是否在补偿行业名单内（待核实）",
        "减排因子放缓有助于抑制 2030 年后碳价，降低在欧工厂电价风险"
      ],
      actions: [
        "跟踪工业脱碳银行的设计和申请条件"
      ]
    },
    council: [
      { date: "2026-10-12", stage: "wp", label: "环境理事会政策辩论", body: "环境理事会" },
      { date: "2026-12-11", stage: "wp", label: "环境理事会未能达成总体方针，2027 年上半年再议", body: "环境理事会" }
    ],
    tracking: {
      asOf: "2026-10-25", source: "EP Legislative Train",
      url: "https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-update-of-the-eu-emissions-trading-system-(eu-ets)",
      items: [
        { date: "2026-07-17", lane: "commission", text: "欧委会发布 ETS 指令与 MSR 决定修订提案；另有基准值调整、停止 MSR 配额失效两项配套提案" },
        { date: "2026-09-15", lane: "epc", text: "ENVI 报告员 Peter Liese（EPP）提交报告草案" },
        { date: "2026-10-06", lane: "epc", text: "委员会修正案提交截止" },
        { date: "2026-10-21", lane: "other", text: "欧洲经济和社会委员会通过意见（报告员 Kädi Ristkok）" },
        { date: "2026-12-16", lane: "epp", text: "议会全会表决从 12 月议程撤下，预计 2027 年 1–2 月表决" }
      ],
      outlook: "理事会 12 月 11 日未能达成总体方针，议会也推迟了全会表决；双方目标在 2027 年初各自形成立场。"
    },
    milestones: []
  },
  {
    id: "ev-duties",
    oeil: "",
    secondary: true,
    act: {
      kind: "trade",
      ref: "实施条例 (EU) 2024/2754",
      status: "adopted",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202402754",
      basis: "反补贴基本条例 (EU) 2016/1037"
    },
    nameZh: "对中国产纯电动车征收最终反补贴税",
    shortZh: "对华电动车反补贴税",
    category: "carbon",
    relevance: "high",
    tags: [
      "反补贴",
      "电动车",
      "贸易救济"
    ],
    summaryZh: "实施条例 (EU) 2024/2754，2024-10-30 起对中国产纯电动乘用车征收为期五年的最终反补贴税：比亚迪 17.0%、吉利 18.8%、上汽 35.3%、特斯拉（上海）7.8%，其他合作企业 20.7%，非合作企业 35.3%（在 10% 普通关税之上）。行业组织呼吁对电池供应链另行发起反补贴调查。",
    impactZh: [
      "整车出口欧洲成本上升，推动中国车企和电池企业在欧本地化",
      "电池目前不在征税范围内，但行业呼吁对电芯、正负极材料另行调查"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "通过整车传导影响动力电池出口，并推动在欧本地化",
      segments: [
        "对欧出口",
        "在欧设厂"
      ],
      compliance: [],
      access: [
        "搭载中国电池的中国产电动车在欧洲价格竞争力下降，间接影响动力电池出口",
        "存在对电池及材料另行发起反补贴调查的风险"
      ],
      support: [
        "在欧设厂为欧洲车企或在欧建厂的中国车企配套的电池企业受益"
      ],
      actions: [
        "评估跟随客户在欧本地化配套",
        "跟踪是否对电池供应链发起新的贸易救济调查"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2024-10-30",
        kind: "apply",
        label: "最终反补贴税开始征收（为期五年）"
      }
    ]
  },
  /* ================= 网络安全与人工智能 ================= */
  {
    id: "cra",
    oeil: "2022/0272(COD)",
    nameZh: "网络韧性法案（CRA）",
    shortZh: "网络韧性法",
    category: "digital",
    relevance: "high",
    tags: ["数字产品", "CE 标志", "漏洞报告", "SBOM", "BMS/EMS", "充电桩", "逆变器"],
    summaryZh: "条例 (EU) 2024/2847。首次对所有“含数字元素的产品”（联网硬件和软件）设定横向网络安全强制要求，作为 CE 标志的前提：安全设计与默认安全、漏洞处理、软件物料清单（SBOM）、支援期内免费安全更新（原则上不少于 5 年），以及对被积极利用漏洞和严重事件的 24 小时预警/72 小时报告义务。已有专门网络安全规则的产品（如整车型式认证、医疗器械）除外。",
    impactZh: [
      "联网的户用/工商业储能系统、BMS 与 EMS 软件、充电桩、逆变器等出口欧盟须满足 CRA 基本要求并在 DoC/CE 中体现",
      "2026 年 9 月 11 日起须向 ENISA 单一报告平台报告被积极利用的漏洞和严重安全事件——已在售产品同样适用",
      "需建立产品全生命周期漏洞管理、SBOM 和安全更新机制，支援期内持续承担义务",
      "部分产品类别（“重要产品”“关键产品”）需第三方合格评定；协调标准由 CEN/CENELEC/ETSI 制定中"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "联网储能、BMS/EMS 软件属于“含数字元素的产品”，是 CE 标志的新前提",
      segments: [
        "储能系统集成",
        "BMS/EMS",
        "对欧出口"
      ],
      compliance: [
        "2026-09-11 起须向 ENISA 平台报告被积极利用的漏洞和严重安全事件（24 小时预警、72 小时报告），已在售的联网产品同样适用",
        "2027-12-11 起新上市产品须满足基本网络安全要求：安全设计、漏洞处理、SBOM、支援期内免费安全更新（原则上不少于 5 年）"
      ],
      access: [
        "不满足 CRA 的联网储能系统、带通信功能的 BMS/EMS 无法加贴 CE 标志，不能在欧盟销售",
        "专家组建议把光伏逆变器列为 II 类重要产品（须第三方合格评定），储能变流器和 EMS 是否被类似归类值得关注"
      ],
      support: [
        "满足 CRA 可作为产品安全卖点，应对欧洲客户对中国设备的网络安全疑虑"
      ],
      actions: [
        "梳理所有联网产品，确定是否属于重要或关键产品类别",
        "建立漏洞报告流程和 PSIRT 团队，2026-09 前就位",
        "建立 SBOM 和安全更新机制，确定支援期"
      ]
    },
    council: [
      { date: "2023-07-19", stage: "coreper", label: "COREPER 通过理事会谈判授权", body: "COREPER I" },
      { date: "2023-11-30", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [
      { date: "2024-12-10", kind: "force", label: "法规生效" },
      { date: "2026-06-11", kind: "apply", label: "合格评定机构（公告机构）相关条款开始适用" },
      { date: "2026-09-11", kind: "deadline", label: "被积极利用的漏洞与严重事件报告义务适用（含已上市产品）" },
      { date: "2027-12-11", kind: "apply", label: "法规全面适用：新上市产品须满足基本网络安全要求" }
    ]
  },
  {
    id: "cra-important",
    oeil: "",
    parent: "cra",
    secondary: true,
    act: {
      kind: "implementing",
      ref: "实施条例 (EU) 2025/2392",
      status: "adopted",
      statusNote: "2025-11-28 通过",
      basis: "网络韧性法第 7 条"
    },
    nameZh: "网络韧性法重要产品与关键产品技术描述",
    shortZh: "CRA 重要产品清单",
    category: "digital",
    relevance: "high",
    tags: [
      "重要产品",
      "关键产品",
      "合格评定"
    ],
    summaryZh: "实施条例 (EU) 2025/2392，为网络韧性法附件三、四中的 28 类重要产品和关键产品给出精确技术描述，决定哪些产品须采用协调标准或第三方合格评定。欧委会能源专家组已建议将光伏逆变器列为 II 类重要产品。",
    impactZh: [
      "储能系统中的网关、路由、操作系统类软件等若属于重要产品，合格评定要求更严格"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "决定联网储能部件的合格评定路径",
      segments: [
        "储能系统集成",
        "BMS/EMS",
        "对欧出口"
      ],
      compliance: [
        "对照技术描述判断产品是否属于 I 类、II 类重要产品或关键产品；II 类须第三方合格评定"
      ],
      access: [
        "若储能变流器、EMS 被归为 II 类（参照专家组对逆变器的建议），须经公告机构评定才能加贴 CE"
      ],
      support: [],
      actions: [
        "逐项对照 28 类技术描述，确定每个联网产品的合格评定路径",
        "提前预约公告机构产能"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2025-11-28",
        kind: "secondary",
        label: "欧委会通过实施条例"
      }
    ]
  },
  {
    id: "nis2",
    oeil: "2020/0359(COD)",
    nameZh: "网络与信息系统安全指令（NIS2）",
    shortZh: "NIS2 指令",
    category: "digital",
    relevance: "high",
    tags: ["关键基础设施", "能源行业", "储能运营商", "充电运营商", "电气设备制造", "事件报告", "供应链安全"],
    summaryZh: "指令 (EU) 2022/2555，取代 NIS1。将网络安全义务扩展到 18 个行业的中大型实体：附件一“高度关键行业”包括电力（发电、输配电、聚合商、需求响应与储能运营商、充电点运营商）、油气、氢能等；附件二“其他关键行业”包括电气设备制造和汽车制造。实体须落实风险管理措施（含供应链安全），并履行 24 小时预警/72 小时通报/1 个月最终报告的事件报告义务；管理层对网络安全承担个人责任。电力行业另有《网络安全网络规范》（授权条例 (EU) 2024/1366）。",
    impactZh: [
      "中大型电池/电气设备制造商属于“重要实体”，储能电站运营商、聚合商、充电运营商属于能源行业“基本实体”",
      "须建立网络安全风险管理体系与事件报告流程，最高罚款为全球营业额 2%（基本实体）或 1.4%（重要实体）",
      "供应链安全要求向上游传导：客户（电网、能源企业）将在采购中要求设备供应商提供安全保证",
      "电力行业网络安全网络规范（NCCS）对跨境电力流相关实体提出额外风险评估要求"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "中大型电池制造商在欧子公司属于“重要实体”，储能客户则是“基本实体”",
      segments: [
        "在欧设厂",
        "储能系统集成",
        "对欧出口"
      ],
      compliance: [
        "中大型电池/电气设备制造商（附件二）的在欧实体属于“重要实体”：须向所在国主管机关登记，落实网络安全风险管理（含供应链安全），并履行 24 小时预警、72 小时通报、1 个月最终报告的事件报告义务；管理层承担个人责任"
      ],
      access: [
        "储能电站运营商、聚合商、充电运营商属于能源行业“基本实体”，会在采购中要求设备供应商提供网络安全保证——直接影响储能产品的中标"
      ],
      support: [],
      actions: [
        "确认在欧子公司在各国的登记义务",
        "建立网络安全管理体系（如 ISO 27001），准备面向客户的供应链安全问卷答复材料"
      ]
    },
    council: [
      { date: "2021-12-03", stage: "ga", label: "电信理事会达成总体方针", body: "电信理事会" },
      { date: "2022-05-13", stage: "deal", label: "理事会与议会达成临时协议", body: "法国轮值主席国" }
    ],
    milestones: [
      { date: "2023-01-16", kind: "force", label: "指令生效" },
      { date: "2024-06-13", kind: "secondary", label: "电力行业网络安全网络规范（授权条例 (EU) 2024/1366）生效" },
      { date: "2024-10-17", kind: "transpose", label: "成员国转化期限" },
      { date: "2024-10-18", kind: "apply", label: "成员国措施开始适用；实施条例 (EU) 2024/2690（数字基础设施等风险管理措施）同步适用" },
      { date: "2025-04-17", kind: "deadline", label: "成员国确定基本实体与重要实体清单" }
    ]
  },
  {
    id: "nccs",
    oeil: "",
    parent: "nis2",
    secondary: true,
    act: {
      kind: "delegated",
      ref: "授权条例 (EU) 2024/1366",
      status: "adopted",
      basis: "电力市场条例 (EU) 2019/943 第 59 条"
    },
    nameZh: "电力行业跨境网络安全网络规范（NCCS）",
    shortZh: "电力网络安全网络规范",
    category: "digital",
    relevance: "medium",
    tags: [
      "电力行业",
      "网络安全",
      "风险评估"
    ],
    summaryZh: "授权条例 (EU) 2024/1366，2024-06-13 生效。为影响跨境电力流的实体规定网络安全风险评估、最低与高级安全控制、供应链安全和信息共享要求，按欧盟、区域和成员国三级周期性开展风险评估，与 NIS2 互补。",
    impactZh: [
      "被认定为高影响或关键影响实体的电网、大型储能运营商须落实额外安全控制，并向供应商提出要求"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "通过大型储能和电网客户传导安全要求",
      segments: [
        "储能系统集成",
        "BMS/EMS"
      ],
      compliance: [],
      access: [
        "高影响实体在采购中会要求储能设备满足规范规定的安全控制和供应链安全要求"
      ],
      support: [],
      actions: [
        "准备针对电网和大型储能客户的网络安全控制说明"
      ]
    },
    council: [],
    milestones: [
      {
        date: "2024-06-13",
        kind: "force",
        label: "授权条例生效"
      }
    ]
  },
  {
    id: "csa",
    oeil: "2017/0225(COD)",
    nameZh: "网络安全法（Cybersecurity Act，CSA）",
    shortZh: "网络安全法",
    category: "digital",
    relevance: "medium",
    tags: ["ENISA", "网络安全认证", "EUCC"],
    summaryZh: "条例 (EU) 2019/881。赋予欧盟网络安全局（ENISA）永久授权，并建立欧盟统一的 ICT 产品、服务和流程网络安全认证框架（如 EUCC 通用准则认证方案、5G、云服务方案）。认证总体上自愿，但其他法规可援引作为合规手段（如 CRA 下的推定符合）。2026 年 1 月欧委会提出“网络安全法 2.0”提案拟废止并取代本条例。",
    impactZh: [
      "欧盟网络安全认证可作为 CRA 合规的证明手段之一",
      "将被 2026/0011(COD) 新条例取代，关注过渡安排"
    ],
    batteryImpact: {
      level: "low",
      levelNote: "自愿性认证框架，可作为合规证明手段",
      segments: [
        "BMS/EMS"
      ],
      compliance: [],
      access: [],
      support: [
        "获得欧盟网络安全认证可用于证明符合 CRA 等法规"
      ],
      actions: [
        "关注将被网络安全法 2.0 取代后的认证过渡安排"
      ]
    },
    council: [],
    milestones: [
      { date: "2019-06-27", kind: "force", label: "法规生效" },
      { date: "2021-06-28", kind: "apply", label: "认证框架相关条款全面适用" }
    ]
  },
  {
    id: "csa2",
    oeil: "2026/0011(COD)",
    parent: "csa",
    nameZh: "网络安全法 2.0：ENISA、网络安全认证框架与 ICT 供应链安全",
    shortZh: "网络安全法 2.0",
    category: "digital",
    relevance: "high",
    tags: ["ICT 供应链安全", "高风险供应商", "关键 ICT 资产", "ENISA"],
    summaryZh: "2026 年 1 月 20 日提出，拟废止条例 (EU) 2019/881。核心新增内容是横向的 ICT 供应链安全框架：认定“构成网络安全关切的第三国”，据与这些国家的关系认定“高风险供应商”，并确定 NIS2 实体使用的“关键 ICT 资产”；被认定的高风险供应商可被排除在关键 ICT 组件采购、欧盟资助项目和欧盟网络安全认证之外，电信运营商移动网络须在最长 36 个月内逐步替换，违规最高罚款为全球营业额 7%。同时扩大 ENISA 职能，简化认证框架。",
    impactZh: [
      "能源行业是 NIS2 关键行业，若光伏逆变器、储能 EMS、充电桩管理平台等被列为“关键 ICT 资产”，来自被认定国家的供应商可能面临采购排除与逐步替换",
      "可能影响中国电池/储能企业参与欧盟能源项目、获得欧盟资金和认证",
      "高风险供应商的认定与关键资产清单将通过实施法案确定，需持续跟踪二级立法"
    ],
    batteryImpact: {
      level: "high",
      levelNote: "“高风险供应商”机制可能把中国能源设备排除在关键项目之外",
      segments: [
        "储能系统集成",
        "BMS/EMS",
        "对欧出口",
        "在欧设厂"
      ],
      compliance: [],
      access: [
        "若储能 EMS、变流器、逆变器等被列为 NIS2 实体使用的“关键 ICT 资产”，来自被认定国家的供应商可能被排除在采购、欧盟资助项目和网络安全认证之外，并面临逐步替换",
        "欧委会已于 2026-04 限制使用高风险供应商逆变器的光伏项目获得欧盟资金，类似做法可能延伸到储能",
        "专家组建议限制范围延伸到户用市场"
      ],
      support: [],
      actions: [
        "跟踪三方谈判中“高风险供应商”认定标准和关键资产清单",
        "评估本地化方案：欧洲数据存储、欧洲本地运维和软件控制权",
        "准备向客户和监管机构证明产品安全的材料"
      ]
    },
    council: [
      { date: "2026-02-02", stage: "wp", label: "网络问题横向工作组开始审议", body: "理事会网络问题横向工作组" },
      { date: "2026-05-22", stage: "wp", label: "轮值主席国提交进展报告", body: "理事会网络问题横向工作组", verified: false }
    ],
    milestones: []
  },
  {
    id: "ai-act",
    oeil: "2021/0106(COD)",
    nameZh: "人工智能法（AI Act）",
    shortZh: "人工智能法",
    category: "digital",
    relevance: "high",
    tags: ["高风险 AI", "关键基础设施", "通用 AI 模型", "AI 素养"],
    summaryZh: "条例 (EU) 2024/1689，全球首部综合性人工智能立法，按风险分级管理：禁止不可接受风险的 AI 实践；高风险 AI 系统（附件三列举的用途，以及附件一产品法规所涵盖产品中的 AI 安全组件）须满足风险管理、数据治理、技术文档、人工监督、准确性与网络安全等要求并进行合格评定；通用 AI 模型提供者承担透明与版权义务。高风险义务适用日期已由 AI 数字简化条例 (EU) 2026/1744 推迟。",
    impactZh: [
      "用于电力、供热等关键基础设施管理和运行的 AI 安全组件属于附件三高风险——电网调度、储能电站 EMS 中的 AI 功能需评估是否落入",
      "工厂中用于质检、设备控制的 AI 若构成机械等附件一产品的安全组件，适用附件一高风险义务（2028 年 8 月起）",
      "2025 年 2 月起企业须确保员工具备 AI 素养；使用通用 AI 模型的企业需关注上游提供者的合规信息"
    ],
    batteryImpact: {
      level: "medium",
      levelNote: "主要影响储能 EMS 中的 AI 功能和在欧工厂使用的 AI",
      segments: [
        "BMS/EMS",
        "在欧设厂"
      ],
      compliance: [
        "2025-02-02 起，在欧实体须确保使用 AI 的员工具备 AI 素养",
        "用作电力供应关键基础设施安全组件的 AI 属于附件三高风险（2027-12-02 起适用）：储能 EMS 中承担安全功能的 AI 需评估",
        "工厂中作为机械安全组件的 AI（质检、设备控制）适用附件一高风险义务（2028-08-02 起）；在欧招聘使用 AI 筛选简历同样属于高风险"
      ],
      access: [
        "被认定为高风险的 AI 功能须完成合格评定，否则相关产品不能在欧盟投放"
      ],
      support: [],
      actions: [
        "盘点产品和工厂中的 AI 应用，判断是否属于高风险",
        "在欧实体开展 AI 素养培训"
      ]
    },
    council: [
      { date: "2022-12-06", stage: "ga", label: "电信理事会达成总体方针", body: "电信理事会" },
      { date: "2023-12-08", stage: "deal", label: "理事会与议会达成临时协议", body: "西班牙轮值主席国" }
    ],
    milestones: [
      { date: "2024-08-01", kind: "force", label: "法规生效" },
      { date: "2025-02-02", kind: "apply", label: "禁止性 AI 实践与 AI 素养义务适用" },
      { date: "2025-08-02", kind: "apply", label: "通用 AI 模型义务、治理与罚则条款适用" },
      { date: "2026-08-02", kind: "apply", label: "法规一般性适用（高风险义务除外，见下）" },
      { date: "2027-12-02", kind: "deadline", label: "附件三高风险 AI 系统义务适用（原定 2026-08-02，经 2026/1744 推迟）" },
      { date: "2028-08-02", kind: "deadline", label: "附件一产品中的高风险 AI 系统义务适用（原定 2027-08-02，经 2026/1744 推迟）" }
    ]
  },
  {
    id: "ai-omnibus",
    oeil: "2025/0359(COD)",
    parent: "ai-act",
    nameZh: "AI 数字简化条例（Digital Omnibus on AI）",
    shortZh: "AI 简化条例",
    category: "digital",
    relevance: "high",
    tags: ["Omnibus 简化", "高风险推迟"],
    summaryZh: "2025 年 11 月 19 日作为“数字简化一揽子”的一部分提出，2026 年 7 月 24 日以条例 (EU) 2026/1744 发布。将高风险 AI 义务改为固定日期：附件三系统推迟至 2027 年 12 月 2 日，附件一产品中的系统推迟至 2028 年 8 月 2 日；成员国 AI 监管沙盒设立期限推迟至 2027 年 8 月 2 日；扩展中小企业简化措施至小型中型企业；新增两项禁止性实践（“裸体化”应用和 AI 生成儿童性虐待内容）；保留认为自身不属高风险的附件三系统的数据库登记义务。",
    impactZh: [
      "高风险 AI 合规准备窗口延长 12–16 个月",
      "关注配套协调标准和欧委会高风险分类指南的发布进度"
    ],
    batteryImpact: {
      level: "low",
      levelNote: "在 AI 法基础上推迟高风险义务",
      segments: [
        "BMS/EMS",
        "在欧设厂"
      ],
      compliance: [
        "附件三高风险义务推迟至 2027-12-02，附件一推迟至 2028-08-02"
      ],
      access: [],
      support: [
        "合规准备时间延长 12–16 个月"
      ],
      actions: [
        "按新日期调整 AI 合规计划，关注高风险分类指南和协调标准"
      ]
    },
    council: [
      { date: "2026-05-07", stage: "deal", label: "理事会与议会达成临时协议", body: "塞浦路斯轮值主席国" }
    ],
    milestones: [
      { date: "2026-07-27", kind: "force", label: "条例 (EU) 2026/1744 生效" },
      { date: "2027-08-02", kind: "deadline", label: "成员国设立 AI 监管沙盒的新期限" }
    ]
  },
  /* ================= 英国 ================= */
  {
   "id": "diversifyeu",
   "oeil": "",
   "act": {
    "kind": "proposal",
    "status": "draft",
    "statusNote": "2026-12-09 提出，议会与理事会审议中；正式程序编号待核实"
   },
   "nameZh": "DiversifyEU 一揽子（多元化工具、贸易救济提速、ReadyEU）",
   "shortZh": "DiversifyEU 多元化工具",
   "category": "supply",
   "relevance": "core",
   "tags": [
    "高风险依赖",
    "关税与配额",
    "反倾销提速",
    "投资审查"
   ],
   "summaryZh": "欧委会 2026 年 12 月 9 日提出 DiversifyEU 经济安全一揽子：①多元化工具（条例提案，据报道为 COM(2026) 1181）——欧委会识别“高风险依赖”（据报道典型门槛为单一第三国供应欧盟进口 50% 以上）后，可对相关商品或服务采取关税、配额、出口限制或服务条件等措施，紧急情况下可立即适用；生产受认定商品的企业投资须强制接受外资审查（第 20 条，据报道）。欧委会已点名永磁体和逆变器存在高风险依赖，锂电池列入优先关注，储能电池依赖度约 60%。②贸易救济提速：临时反倾销税期限由 7 个月缩短为 6 个月，反补贴设 7 个月指示性期限，立案即登记进口。③ReadyEU：第三国施压时可快速采取包括限制外资在内的反制。另修订机动车型式认证条例和商业秘密指令。",
   "impactZh": [
    "中国储能电池、逆变器、永磁体可能面临关税或配额",
    "反倾销、反补贴临时税更早落地，立案即登记进口，追溯征税风险上升",
    "在欧投资生产受认定商品的企业须接受强制外资审查"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "欧盟针对单一来源依赖的新贸易工具，储能电池和逆变器首当其冲",
    "segments": [
     "对欧出口",
     "储能系统集成",
     "在欧设厂"
    ],
    "compliance": [],
    "access": [
     "储能电池、逆变器等被认定为高风险依赖后，可能被征收额外关税或限量进口"
    ],
    "support": [],
    "actions": [
     "跟踪欧委会依赖评估报告与首批认定商品",
     "评估在欧或第三国产能以分散风险"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-12-09",
     "kind": "secondary",
     "label": "欧委会提出 DiversifyEU 一揽子提案"
    }
   ]
  },
  {
   "id": "crma-amend",
   "oeil": "2025/0385(COD)",
   "nameZh": "关键原材料法定向修订（RESourceEU）",
   "shortZh": "关键原材料法修订",
   "category": "supply",
   "relevance": "core",
   "tags": [
    "关键原材料中心",
    "联合采购",
    "储备",
    "回收"
   ],
   "summaryZh": "欧委会 2025 年 12 月 3 日随 RESourceEU 行动计划提出修订关键原材料法（条例 (EU) 2024/1252）：简化治理结构，扩大回收产能和二次原材料市场（尤其永磁体）。理事会 2026 年 3 月 4 日通过总体方针；议会 2026 年 10 月 20 日以 470 票赞成通过一读立场，提出设立欧盟层面的“欧洲关键原材料中心”，负责联合采购、储备协调等 18 类任务；据报道议会文本拟把来自占全球产能 40% 以上国家、或受其控制的供应商排除在联合采购之外。首轮三方谈判 2026 年 11 月 4 日举行。",
   "impactZh": [
    "若议会文本保留，中国企业将被排除在欧盟关键原材料联合采购之外",
    "回收与二次原材料支持措施利好在欧回收项目"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "决定中国企业能否参与欧盟关键原材料采购和储备体系",
    "segments": [
     "材料采购",
     "回收"
    ],
    "compliance": [],
    "access": [
     "联合采购可能排除来自全球产能占比超过 40% 国家的供应商"
    ],
    "support": [
     "在欧回收和永磁体项目可能获得支持"
    ],
    "actions": [
     "跟踪三方谈判中 40% 排除条款的去留"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-03",
     "kind": "secondary",
     "label": "欧委会提出修订提案"
    }
   ]
  },
  {
   "id": "bat-omnibus8",
   "oeil": "2025/0397(COD)",
   "nameZh": "电池法规简化修订（环境综合法案 Omnibus VIII）",
   "shortZh": "电池法规 Omnibus VIII 修订",
   "category": "battery",
   "relevance": "core",
   "tags": [
    "电池护照",
    "可拆卸",
    "生产者定义",
    "简化"
   ],
   "summaryZh": "欧委会 2025 年 12 月 10 日随环境综合法案提出修订新电池法（COM(2025) 981，同时修订工业排放门户条例）：轻型交通工具（LMT）电池可拆卸、可更换要求由电芯级改为模组级；只能由专业人员打开的电器中便携电池的用户可拆卸义务推迟到 2028 年 2 月；新增“高度关注物质”定义；生产者定义扩大到以各种销售方式向欧盟终端用户销售的远程卖家；减少重复报告。议会立场拟对 2023 年 8 月前签订合同的工业电池豁免电池护照。据报道理事会 2026 年 6 月形成立场，议会环境委员会 12 月 1 日通过报告。同一法案包中的 2025/0395(COD) 拟把电池和包装生产者责任中强制指定授权代表的要求暂停至 2035 年 1 月 1 日（仅适用于欧盟境内生产者）。电池护照（2027-02-18 起）和尽职调查等核心义务不变。",
   "impactZh": [
    "电池护照、尽职调查等核心义务不变，电池护照仍于 2027-02-18 起适用",
    "远程卖家须作为生产者履行责任，跨境电商销售电池的企业须注意",
    "授权代表暂停只惠及欧盟境内生产者，非欧盟企业仍须指定"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "技术性简化，不改变电池护照等核心义务",
    "segments": [
     "对欧出口",
     "合规"
    ],
    "compliance": [
     "按原时间表准备 2027-02-18 电池护照"
    ],
    "access": [],
    "support": [],
    "actions": [
     "跟踪电池护照豁免和生产者定义的最终文本"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-10",
     "kind": "secondary",
     "label": "欧委会提出环境综合法案（含电池法规修订）"
    }
   ]
  },
  {
   "id": "corporate-fleets",
   "oeil": "2025/0421(COD)",
   "nameZh": "企业车队清洁车辆条例",
   "shortZh": "企业车队清洁车辆",
   "category": "transport",
   "relevance": "high",
   "tags": [
    "企业车队",
    "零排放汽车",
    "欧盟制造",
    "补贴"
   ],
   "summaryZh": "欧委会 2025 年 12 月 16 日随汽车一揽子提出：对一定规模以上企业车队的新登记乘用车和轻型商用车设定零排放车辆比例，并授权欧委会以授权法案制定“欧盟制造”认定方法。欧洲议会 2026 年 12 月 15 日以 420 票赞成通过立场：以 2030、2035 年指示性国家目标取代强制目标，适用于员工超过 250 人、营业额超过 5,000 万欧元的企业；公共资金（购置、租赁或使用补贴）仅支持在欧盟制造的零排放或低排放车辆（起始年份报道不一，2028 年或 2032 年）。理事会尚未形成总体方针。",
   "impactZh": [
    "进口电动车在企业车队补贴中可能被排除",
    "企业车队约占欧盟新车销量一半以上，“欧盟制造”标准影响面大"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "“欧盟制造”补贴条件直接影响中国品牌电动车在企业车队市场的竞争力",
    "segments": [
     "对欧出口",
     "在欧设厂"
    ],
    "compliance": [],
    "access": [
     "进口电动车可能无法享受企业车队补贴"
    ],
    "support": [
     "在欧生产的电动车受益"
    ],
    "actions": [
     "跟踪“欧盟制造”认定方法的授权法案"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-16",
     "kind": "secondary",
     "label": "欧委会提出企业车队清洁车辆条例"
    }
   ]
  },
  {
   "id": "procurement-act",
   "oeil": "2026/0265(COD)",
   "nameZh": "欧盟公共采购法（含欧洲优先框架）",
   "shortZh": "欧盟公共采购法",
   "category": "industry",
   "relevance": "high",
   "tags": [
    "公共采购",
    "欧洲优先",
    "条例"
   ],
   "summaryZh": "欧委会 2026 年 9 月 9 日提出（COM(2026) 590），以一部直接适用的条例取代三部公共采购指令，并建立公共采购“欧洲优先”的横向框架（第 73 条列出采购方可采取的措施）。是否适用欧洲优先由采购方自愿决定，并设有防止采购无法进行或成本过高的保障条款。与工业加速器法中的“欧盟制造”要求相互配合。",
   "impactZh": [
    "储能、电网、公交车等公共采购中，非欧洲产品可能处于劣势"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "公共采购中的欧洲优先影响储能与电动客车投标",
    "segments": [
     "储能系统集成",
     "对欧出口"
    ],
    "compliance": [],
    "access": [
     "公共项目可能优先欧洲产品"
    ],
    "support": [],
    "actions": [
     "跟踪欧洲优先条款与工业加速器法的衔接"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-09-09",
     "kind": "secondary",
     "label": "欧委会提出公共采购条例"
    }
   ]
  },
  {
   "id": "fdi-screening",
   "oeil": "2024/0017(COD)",
   "nameZh": "外国直接投资审查条例（修订）",
   "shortZh": "外资审查条例",
   "category": "supply",
   "relevance": "high",
   "tags": [
    "外资审查",
    "绿地投资",
    "关键技术"
   ],
   "summaryZh": "条例 (EU) 2026/1386 取代 2019/452，2028 年 1 月 17 日起适用：所有成员国须建立外资审查机制，敏感行业设最低审查范围，并覆盖最终由非欧盟方控制的欧盟企业的投资；绿地投资是否审查由成员国决定；新增欧委会案例数据库和信息共享。DiversifyEU 提案拟把生产“高风险依赖”商品的企业纳入强制审查。",
   "impactZh": [
    "中国企业在欧收购和部分新建投资须经各国审查"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "影响中国电池、材料企业在欧投资的审批时间与条件",
    "segments": [
     "在欧设厂"
    ],
    "compliance": [
     "在欧投资须预留审查时间"
    ],
    "access": [],
    "support": [],
    "actions": [
     "在交易时间表中预留审查期"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2028-01-17",
     "kind": "apply",
     "label": "新外资审查条例开始适用"
    }
   ]
  },
  {
   "id": "auto-omnibus",
   "oeil": "",
   "act": {
    "kind": "proposal",
    "status": "draft",
    "statusNote": "2025-12-16 提出，议会与理事会审议中；程序编号待核实"
   },
   "nameZh": "汽车综合简化法案（型式认证、欧 7）",
   "shortZh": "汽车综合简化法案",
   "category": "transport",
   "relevance": "medium",
   "tags": [
    "型式认证",
    "欧 7",
    "小型电动车 M1E"
   ],
   "summaryZh": "欧委会 2025 年 12 月 16 日随汽车一揽子提出，修订型式认证框架条例 (EU) 2018/858、欧 7 条例 (EU) 2024/1257 和噪声规则：新增小型电动车子类别 M1E，取消强制低温实验室测试（Type 6）改以实际道路排放测试。议会和理事会审议中，成员国仍在讨论电动货车 N1/N2 重量门槛。DiversifyEU 另提出修订型式认证条例。",
   "impactZh": [
    "新的 M1E 小型电动车类别可能利好小型电动车进入欧盟"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "技术性调整，影响整车型式认证",
    "segments": [
     "对欧出口"
    ],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "跟踪 M1E 类别和电动货车重量门槛"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-16",
     "kind": "secondary",
     "label": "欧委会提出汽车综合简化法案"
    }
   ]
  },
  {
   "id": "rfg2",
   "oeil": "",
   "secondary": true,
   "act": {
    "kind": "implementing",
    "status": "draft",
    "statusNote": "2026-07-08 发布草案，征求意见已于 08-25 结束，待通过"
   },
   "nameZh": "发电机并网网络规范修订（RfG 2.0，纳入储能）",
   "shortZh": "并网规范 RfG 2.0",
   "category": "power",
   "relevance": "medium",
   "tags": [
    "并网",
    "储能",
    "构网"
   ],
   "summaryZh": "欧委会 2026 年 7 月 8 日发布并网网络规范修订草案，征求意见至 8 月 25 日：首次把电力储能模块正式纳入并网规范，对储能适用频率、电压和构网能力等要求。欧洲储能协会表示欢迎，但要求澄清对双向储能的具体适用。通过后以委员会条例形式直接适用，并设过渡期。",
   "impactZh": [
    "在欧储能项目须满足新的并网技术要求，产品认证须提前规划"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "影响储能产品并网认证",
    "segments": [
     "储能系统集成"
    ],
    "compliance": [
     "储能变流器和系统须满足频率、电压、构网要求"
    ],
    "access": [],
    "support": [],
    "actions": [
     "评估产品对构网等新要求的符合性"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-07-08",
     "kind": "consult",
     "label": "欧委会发布并网规范修订草案"
    },
    {
     "date": "2026-08-25",
     "kind": "consult",
     "label": "征求意见截止"
    }
   ]
  },
  {
   "id": "uk-zev",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "uk-si",
    "ref": "SI 2023/1394（VETS Order）",
    "status": "adopted",
    "url": "https://www.legislation.gov.uk/uksi/2023/1394/contents",
    "statusNote": "2024-01-01 起实施；2026 年初修订放宽灵活机制；2026-08-14 至 10-23 进行审查咨询，政府承诺 2027 年初前完成审查；结论尚未公布，据 2026 年 12 月媒体报道政府考虑把 2030 年目标从 80% 下调至 53%（另有报道为 60%），政府称尚未决定",
    "basis": "《车辆排放交易计划令》，由英国政府与苏格兰、威尔士、北爱尔兰共同制定"
   },
   "nameZh": "英国零排放汽车强制令（ZEV Mandate）",
   "shortZh": "英国 ZEV 强制令",
   "category": "uk",
   "relevance": "core",
   "tags": [
    "零排放车",
    "车企配额",
    "2030 禁售燃油车",
    "额度交易"
   ],
   "summaryZh": "英国的“零排放汽车强制令”要求每家车企每年在英国新注册的乘用车和货车中，零排放车（纯电、氢燃料）达到规定比例：乘用车 2024 年 22%，逐年提高到 2030 年 80%、2035 年 100%；货车 2024 年 10%，2030 年 70%、2035 年 100%。可通过 CO2 转换、借用（2030 年前偿还，年复利 3.5%）、储蓄（最长 3 年）、乘用车与货车额度互转以及车企间交易来履约；未达标须按每辆乘用车 £12,000、每辆货车 £15,000 缴纳合规款。2025 年 4 月政府确认：2030 年起停售纯燃油新车，混动和插混可销售至 2035 年。",
   "impactZh": [
    "审查结论尚未公布：据 2026 年 12 月媒体报道，政府考虑把 2030 年零排放占比从 80% 下调至 53%（另有报道为 60%），保留 2035 年停售燃油车；政府称尚未作出决定",
    "与欧盟按车队平均 CO2 考核不同，英国直接规定零排放车销量占比，并允许车企之间买卖额度",
    "纯电车销量高的车企（包括多数中国品牌）可产生富余额度，出售给传统车企获得收入",
    "2026 年审查可能调整年度目标和灵活机制，结果预计 2027 年初公布，直接影响额度价格",
    "2028 年 4 月起电动车将按里程缴税（eVED），可能抑制部分消费需求"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "间接影响：ZEV 比例决定英国动力电池需求增速",
    "segments": [
     "动力电池供货",
     "对英出口"
    ],
    "compliance": [
     "电池企业本身不承担 ZEV 配额义务，义务主体是在英注册新车的车企"
    ],
    "access": [
     "英国纯电车需求由强制令托底，2030 年乘用车零排放占比须达 80%"
    ],
    "support": [
     "配额刚性增长为在英设厂或向英国车企供货的电池企业提供需求确定性"
    ],
    "actions": [
     "跟踪 2026 年审查结论（预计 2027 年初），评估英国动力电池需求预测"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-01-01",
     "kind": "apply",
     "label": "VETS Order 开始实施（乘用车 22%、货车 10%）"
    },
    {
     "date": "2026-10-23",
     "kind": "review",
     "label": "ZEV 强制令审查咨询截止"
    },
    {
     "date": "2028-04-01",
     "kind": "deadline",
     "label": "电动车按里程征税（eVED）开始实施（相关税收措施）",
     "verified": false
    },
    {
     "date": "2030-01-01",
     "kind": "deadline",
     "label": "乘用车零排放占比 80%、货车 70%；停售纯燃油新车"
    },
    {
     "date": "2035-01-01",
     "kind": "deadline",
     "label": "乘用车和货车 100% 零排放"
    }
   ],
   "tracking": {
    "asOf": "2026-12-21",
    "source": "GOV.UK",
    "url": "https://www.gov.uk/government/consultations/zero-emission-vehicle-mandate-review",
    "items": [
     {
      "date": "2025-04-07",
      "lane": "uk",
      "text": "政府宣布调整：2030 年停售纯燃油新车，混动/插混可售至 2035 年；放宽借用和转换等灵活机制，降低合规款",
      "verified": false
     },
     {
      "date": "2026-08-14",
      "lane": "uk",
      "text": "发布 ZEV 强制令审查咨询：评估年度目标、灵活机制效果及替代方案，并就 2030 年停售纯燃油车的定义征求意见"
     },
     {
      "date": "2026-10-23",
      "lane": "uk",
      "text": "审查咨询截止"
     },
     {
      "date": "2027-03-31",
      "lane": "uk",
      "text": "政府承诺 2027 年初前完成 VETS 审查（具体日期未定）",
      "planned": true,
      "verified": false
     }
    ],
    "outlook": "审查结论尚未公布。据 2026 年 12 月媒体报道，政府考虑把 2030 年零排放占比从 80% 下调至 53%（另有报道为 60%），保留 2035 年停售燃油车，政府称尚未作出决定；结论将直接影响额度价格"
   }
  },
  {
   "id": "uk-ecg",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "uk-scheme",
    "ref": "Electric Car Grant（OZEV）",
    "status": "adopted",
    "url": "https://www.gov.uk/government/publications/how-to-apply-for-vehicle-eligibility-for-the-electric-car-grant",
    "statusNote": "2025 年 7 月推出；2025-08-29 起变体车型售价上限 £42,000；2026 年 3–4 月更新申请表，要求提供电芯生产地证据；政府保留随时调整补贴额和标准的权利",
    "basis": "交通部零排放车辆办公室（OZEV）补贴计划，车辆技术审核由 VCA 负责"
   },
   "nameZh": "英国电动车购车补贴（Electric Car Grant）",
   "shortZh": "英国购车补贴",
   "category": "uk",
   "relevance": "core",
   "tags": [
    "购车补贴",
    "生产碳排放",
    "电芯生产地",
    "科学碳目标"
   ],
   "summaryZh": "面向售价 £37,000 及以下的新纯电乘用车，按“生产过程的碳排放”分两档补贴：最高档 £3,750，第二档 £1,500。车型须由车企申请资格：技术上要求 M1 乘用车、零尾气排放、WLTP 续航不少于 100 英里、电池质保 8 年或 10 万英里且容量低于 70% 须更换；环境上要求生产商持有经核实的科学碳目标（SBTi）或 TPI 汽车评估 4 级及以上，并且整车组装地和电芯生产地的碳排放须低于规定阈值。所有材料须为英文。",
   "impactZh": [
    "补贴门槛与整车组装地和电芯生产地的碳排放挂钩，电网以煤电为主的生产地较难拿到高档补贴",
    "2026 年申请表新增电芯生产地证据要求，电池供应商需配合提供数据",
    "补贴直接影响售价 £37,000 以下车型的竞争力，是中国品牌在英定价的重要变量"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "电芯生产地的碳排放是车型能否获得补贴的条件之一",
    "segments": [
     "电芯/模组制造",
     "动力电池供货",
     "对英出口"
    ],
    "compliance": [
     "车企申请时须提供电芯生产地及其碳排放证据，电池企业需要提供工厂位置、用电结构等数据"
    ],
    "access": [
     "电芯在高碳电网地区生产，可能导致配套车型无法获得补贴或只能拿低档，影响电池订单"
    ],
    "support": [
     "使用绿电或在低碳电网地区（含欧洲、英国）生产的电芯更受车企青睐"
    ],
    "actions": [
     "准备各工厂的电力碳强度和绿电采购证明，主动提供给英国市场车型的客户",
     "评估为英国车型从低碳基地供货的可行性"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-14",
     "kind": "apply",
     "label": "发布车型资格申请表，补贴计划启动"
    },
    {
     "date": "2025-08-29",
     "kind": "deadline",
     "label": "变体车型售价上限 £42,000（超出不再符合资格）"
    },
    {
     "date": "2026-04-09",
     "kind": "secondary",
     "label": "申请表补充电芯生产地证据要求"
    }
   ]
  },
  {
   "id": "uk-roo",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "uk-trade",
    "ref": "TCA 伙伴关系理事会第 1/2023 号决定",
    "status": "adopted",
    "url": "https://www.gov.uk/government/publications/trade-and-cooperation-agreement-partnership-council-decision-number-1-2023-electric-vehicle-rules-of-origin",
    "statusNote": "过渡规则 2026-12-31 到期，2027-01-01 起适用协定附件 3 的最终规则；决定明确 2032 年前不得再修改（HS 编码更新除外）；据报道伙伴关系理事会 2026-12-21 通过第 2/2026 号决定，允许电池和电动车临时采用会计分离（据报道至 2029 年底，欧委会提案为 2028 年底），并延长部分原产地声明的有效期，最终规则本身照常适用",
    "basis": "《英欧贸易与合作协定》（TCA）第 68 条及附件 3、附件 5"
   },
   "nameZh": "英欧电动车与电池原产地规则（2027 年收紧）",
   "shortZh": "英欧电动车原产地规则",
   "category": "uk",
   "relevance": "core",
   "tags": [
    "原产地规则",
    "零关税",
    "电池包",
    "电芯"
   ],
   "summaryZh": "英欧《贸易与合作协定》下，电动车和动力电池要在英欧之间享受零关税，必须满足原产地规则。2023 年 12 月双方决定把较宽松的过渡规则延长到 2026 年底：电动车非原产材料不超过出厂价 60%；电池包可用非原产电芯或模组组装，或非原产材料不超过 70%；电芯和模组税目改变或非原产材料不超过 70%。2027 年 1 月 1 日起改为协定附件 3 的最终规则，对整车和电池的本地增值要求明显提高；决定同时写明不再推迟，2032 年前不得修改。",
   "impactZh": [
    "2027 年起，使用亚洲进口电芯或电池包的英国产电动车出口欧盟、欧盟产电动车出口英国，可能无法享受零关税，须按 10% 整车关税缴纳",
    "2027 年起最终规则：整车非原产材料不超过 45%（本地价值至少 55%），电池包本地价值 70%，电芯和模组 65%",
    "在英国或欧盟本地生产电芯、电池包的价值显著上升",
    "据报道伙伴关系理事会 2026-12-21 通过第 2/2026 号决定：整车厂一年使用的原产电池数量不少于出口车辆所需数量时，可按原产认定（会计分离，据报道至 2029 年底，覆盖电芯、模组、电池包和正极活性材料），部分原产地声明有效期延长；最终规则本身仍于 2027-01-01 适用，正式文本待核对"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "电池原产资格直接决定配套整车能否在英欧之间零关税流通",
    "segments": [
     "电芯/模组制造",
     "电池包组装",
     "在欧设厂",
     "对英出口"
    ],
    "compliance": [
     "为客户出具原产地声明所需的材料来源、成本构成和加工工序数据",
     "2027 年起按最终规则核算电池包和电芯的原产资格"
    ],
    "access": [
     "从中国进口的电芯、电池包难以满足最终规则，配套车辆在英欧之间流通将面临关税",
     "英国和欧盟本地电池产能成为整车厂维持零关税的关键"
    ],
    "support": [
     "在英国或欧盟设立电芯和电池包工厂的企业获得明显竞争优势"
    ],
    "actions": [
     "按附件 3 最终规则逐个产品测算原产资格",
     "评估英国或欧盟本地电芯、电池包产能的布局时间表"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2023-12-21",
     "kind": "secondary",
     "label": "伙伴关系理事会决定将过渡规则延长至 2026 年底"
    },
    {
     "date": "2026-12-21",
     "kind": "secondary",
     "label": "伙伴关系理事会通过第 2/2026 号决定：会计分离等过渡灵活安排（据报道）",
     "verified": false
    },
    {
     "date": "2026-12-31",
     "kind": "deadline",
     "label": "过渡性原产地规则到期"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "电动车和电池适用 TCA 附件 3 最终原产地规则"
    },
    {
     "date": "2032-01-01",
     "kind": "review",
     "label": "此前不得修改电动车和电池原产地规则"
    }
   ]
  },
  {
   "id": "uk-cbam",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "uk-act",
    "ref": "英国 CBAM（HMRC）",
    "status": "adopted",
    "url": "https://www.gov.uk/government/collections/carbon-border-adjustment-mechanism",
    "statusNote": "2027-01-01 起实施并须保存记录，2028-01-01 开放注册；2026 年 9 月发布《CBAM（排放与核查）条例 2026》；2026-11-23 公布对欧盟、EEA 和瑞士原产货物豁免的立法草案；2026-10-16 HMRC 公布默认值（570 个商品编码，2027–2028 年各原产国统一，除化肥外含 10% 加成，通知仍为草案）；据报道 12-18 公布 2027 年第一季度费率，每吨 CO2e 1.55–10.43 英镑（待 HMRC 核实）",
    "basis": "税收立法，由英国税务海关总署（HMRC）主管"
   },
   "nameZh": "英国碳边境调节机制（UK CBAM）",
   "shortZh": "英国 CBAM",
   "category": "uk",
   "relevance": "high",
   "tags": [
    "碳边境税",
    "铝",
    "钢铁",
    "进口商"
   ],
   "summaryZh": "英国自 2027 年 1 月 1 日起对进口的铝、水泥、化肥、氢、钢铁五个行业的特定商品，按其隐含碳排放征税（不含玻璃和陶瓷）。进口商从 2027 年起须保存排放记录，2028 年 1 月 1 日开放注册。HMRC 已发布海外设施监测排放、获取排放强度的指南，以及按商品编码查询是否在范围内的清单。英欧碳市场挂钩全面运行后，双方将互相豁免对方 CBAM；英国已公布对欧盟、EEA 和瑞士原产货物的豁免立法草案。",
   "impactZh": [
    "HMRC 已公布默认值（570 个商品编码，2027–2028 年各原产国统一，除化肥外含 10% 加成）；据报道 2027 年第一季度费率为每吨 CO2e 1.55–10.43 英镑（待 HMRC 核实）",
    "中国出口英国的铝材（含铝箔）、钢铁制品须提供隐含排放数据，否则按默认值计税",
    "英国 CBAM 起步时间与欧盟 CBAM 正式征税（2026 年）接近，但规则、默认值和申报系统各自独立",
    "欧盟产品将获豁免，中国产品相对欧盟产品的成本差距扩大"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "电池本身不在范围内，影响限于进口铝箔、钢壳等原材料",
    "segments": [
     "材料采购",
     "在英设厂"
    ],
    "compliance": [
     "在英电池厂直接进口铝箔、钢材时，作为进口商须保存排放记录，达到门槛后注册申报（注册门槛待核实）"
    ],
    "access": [
     "进口原材料成本上升"
    ],
    "support": [],
    "actions": [
     "梳理在英工厂进口原材料中的 CBAM 商品编码"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-10-16",
     "kind": "info",
     "label": "HMRC 公布默认值：570 个商品编码，2027–2028 年各原产国统一（通知仍为草案）"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "英国 CBAM 实施，进口商开始保存记录"
    },
    {
     "date": "2028-01-01",
     "kind": "deadline",
     "label": "CBAM 注册开放"
    }
   ],
   "tracking": {
    "asOf": "2026-12-21",
    "source": "GOV.UK / HMRC",
    "url": "https://www.gov.uk/government/collections/carbon-border-adjustment-mechanism",
    "items": [
     {
      "date": "2026-07-16",
      "lane": "uk",
      "text": "HMRC 发布按商品编码查询范围的清单（铝、水泥、化肥、氢、钢铁）"
     },
     {
      "date": "2026-09-09",
      "lane": "uk",
      "text": "发布《CBAM（排放与核查）条例 2026》和利息起算日令"
     },
     {
      "date": "2026-10-16",
      "lane": "uk",
      "text": "发布海外设施监测出口英国 CBAM 商品排放的指南"
     },
     {
      "date": "2026-10-16",
      "lane": "uk",
      "text": "HMRC 公布默认值：570 个商品编码，2027–2028 年对所有原产国统一适用，除化肥外含 10% 加成（通知仍为草案）"
     },
     {
      "date": "2026-11-10",
      "lane": "uk",
      "text": "确认 2027-01-01 起须保存记录，2028-01-01 开放注册"
     },
     {
      "date": "2026-11-23",
      "lane": "uk",
      "text": "公布对欧盟、EEA 和瑞士原产货物豁免 CBAM 的立法草案"
     },
     {
      "date": "2026-12-18",
      "lane": "uk",
      "text": "据报道公布 2027 年第一季度 CBAM 费率：每吨 CO2e 从化肥 1.55 英镑到铝 10.43 英镑",
      "verified": false
     }
    ],
    "outlook": "2027-01-01 起实施；关注默认值通知正式生效、季度费率和首次申报缴税时间；2029 年起改为分国别默认值"
   }
  },
  {
   "id": "uk-ets-link",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "uk-trade",
    "ref": "英欧碳市场挂钩协定",
    "status": "draft",
    "url": "https://www.gov.uk/government/publications/uk-eu-linking-agreement-explainer",
    "statusNote": "2026 年 11 月达成协议，政府先于法律文本发布说明；法律文本待公布并经双方批准，目标 2028-01-01 运行",
    "basis": "《英欧贸易与合作协定》碳定价合作条款；2025 年 5 月英欧峰会共同谅解"
   },
   "nameZh": "英欧碳市场挂钩协定（UK ETS–EU ETS）",
   "shortZh": "英欧碳市场挂钩",
   "category": "uk",
   "relevance": "high",
   "tags": [
    "碳市场",
    "碳价",
    "CBAM 豁免",
    "动态对齐"
   ],
   "summaryZh": "英国与欧盟已就英国碳市场（UK ETS）与欧盟碳市场（EU ETS）挂钩达成协议，目标 2028 年 1 月 1 日运行：届时双方配额可互相用于履约，包括 2027 年度排放的清缴。两个市场仍分别运行，英国须动态对齐协定附件所列欧盟碳市场法规（附有英国适配安排），并获得参与欧盟决策的权利。挂钩全面运行后双方互相豁免 CBAM（欧盟一侧须走立法程序），英国政府估计约 65 亿英镑英国出口可因此免缴欧盟 CBAM。",
   "impactZh": [
    "英国产品出口欧盟将免缴欧盟 CBAM，英国作为对欧生产基地的吸引力上升",
    "英国碳价将向欧盟碳价靠拢，在英生产的用能成本可能上升",
    "欧盟碳市场正在修订，修订结果将通过联合委员会延伸到英国"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "电池生产本身通常不在碳市场覆盖范围，主要影响电力价格和对欧出口",
    "segments": [
     "在英设厂",
     "对欧出口"
    ],
    "compliance": [],
    "access": [
     "英国工厂的产品出口欧盟时，所用铝、钢等 CBAM 商品若产自英国可免欧盟 CBAM"
    ],
    "support": [
     "英欧统一碳价减少在英与在欧设厂之间的碳成本差异"
    ],
    "actions": [
     "比较英国与欧盟设厂的电价和碳成本"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-05-19",
     "kind": "secondary",
     "label": "英欧峰会承诺推进碳市场挂钩"
    },
    {
     "date": "2026-11-20",
     "kind": "secondary",
     "label": "英国政府公布挂钩协定说明"
    },
    {
     "date": "2028-01-01",
     "kind": "apply",
     "label": "目标：英欧碳市场挂钩运行，配额互认"
    }
   ]
  },
  {
   "id": "uk-batteries",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "env",
   "local": false,
   "act": {
    "kind": "uk-si",
    "ref": "SI 2008/2164 · SI 2009/890",
    "status": "adopted",
    "url": "https://www.legislation.gov.uk/uksi/2008/2164/contents",
    "statusNote": "大不列颠（英格兰、苏格兰、威尔士）仍适用基于欧盟 2006 年电池指令的旧规则；北爱尔兰自 2024-02-18 起直接适用欧盟新电池法；政府表示将于 2026 年秋季就与欧盟新电池法一致的全英统一制度征求意见（截至 2026-11-25 未见发布）",
    "basis": "《电池与蓄电池（投放市场）条例 2008》《废电池与蓄电池条例 2009》；北爱尔兰依据《温莎框架》"
   },
   "nameZh": "英国电池法规（大不列颠现行规则与改革）",
   "shortZh": "英国电池法规",
   "category": "uk",
   "relevance": "core",
   "tags": [
    "电池",
    "生产者责任",
    "北爱尔兰",
    "与欧盟对齐"
   ],
   "summaryZh": "英国目前实行“一国两制”：大不列颠仍适用 2008 年投放市场条例（镉、汞、铅限制，容量标签，可拆卸）和 2009 年废电池条例（生产者登记、回收义务）；北爱尔兰根据《温莎框架》自 2024 年 2 月 18 日起直接适用欧盟新电池法 2023/1542，《2026 年电池（投放市场）（北爱尔兰）条例》停用了旧规则并建立处罚执行机制。英国政府表示将就与欧盟新电池法一致的全英统一制度征求意见。",
   "impactZh": [
    "目前对大不列颠出口电池无需电池护照、碳足迹声明等欧盟新要求，但须完成生产者登记和回收责任",
    "进入北爱尔兰的电池须满足欧盟新电池法，包括 2026-08-18 起的标签和 2027-02-18 起的电池护照",
    "英国计划向欧盟新电池法看齐，按欧盟标准建设的合规体系今后大概率可以沿用"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "直接规制对英销售的电池产品",
    "segments": [
     "电芯/模组制造",
     "储能系统集成",
     "对英出口",
     "回收"
    ],
    "compliance": [
     "大不列颠：须在英登记为电池生产者，履行工业电池、汽车电池或便携电池的回收义务；满足有害物质限制和标签要求",
     "北爱尔兰：按欧盟新电池法履行 CE、标签、护照、尽调等全部义务"
    ],
    "access": [
     "同时供应大不列颠和北爱尔兰时须满足两套规则",
     "全英统一新制度出台后，可能引入类似欧盟的碳足迹、护照和尽调要求"
    ],
    "support": [
     "向欧盟新电池法对齐将减少英欧两套合规的重复成本"
    ],
    "actions": [
     "确认英国生产者登记和回收合规安排",
     "跟踪全英统一制度咨询的发布和内容"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-02-18",
     "kind": "apply",
     "label": "欧盟新电池法在北爱尔兰直接适用"
    },
    {
     "date": "2026-08-18",
     "kind": "deadline",
     "label": "北爱尔兰：欧盟新电池法标签要求适用"
    },
    {
     "date": "2027-02-18",
     "kind": "deadline",
     "label": "北爱尔兰：电池护照要求适用"
    }
   ],
   "tracking": {
    "asOf": "2026-11-25",
    "source": "GOV.UK",
    "url": "https://www.gov.uk/guidance/eu-batteries-regulations-in-northern-ireland",
    "items": [
     {
      "date": "2023-12-06",
      "lane": "uk",
      "text": "政府发布《英国电池战略》"
     },
     {
      "date": "2026-07-17",
      "lane": "uk",
      "text": "发布北爱尔兰适用欧盟新电池法的企业指南，并表示秋季将就全英统一制度征求意见"
     },
     {
      "date": "2026-10-17",
      "lane": "uk",
      "text": "《2026 年电池（投放市场）（北爱尔兰）条例》生效：在北爱尔兰停用 2008 年条例，建立欧盟新电池法的处罚执行机制"
     }
    ],
    "outlook": "全英统一电池制度咨询原定 2026 年秋季发布，需关注是否引入碳足迹、电池护照和尽调要求以及过渡期"
   }
  },
  {
   "id": "uk-dpr",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "product",
   "local": false,
   "parent": "uk-batteries",
   "act": {
    "kind": "uk-consult",
    "ref": "数字产品记录证据征集",
    "status": "planned",
    "url": "https://www.gov.uk/government/calls-for-evidence/call-for-evidence-digital-product-record-policy",
    "statusNote": "2026-07-27 至 09-21 征集意见，尚无立法提案",
    "basis": "英国政府产品监管政策；欧盟数字产品护照通过《温莎框架》在北爱尔兰适用"
   },
   "nameZh": "英国数字产品记录（产品护照）政策",
   "shortZh": "英国数字产品记录",
   "category": "uk",
   "relevance": "medium",
   "tags": [
    "数字产品护照",
    "可追溯",
    "北爱尔兰"
   ],
   "summaryZh": "英国政府就“数字产品记录”（类似欧盟数字产品护照，包括电池护照）征集证据，研究是否建立英国版制度，用于在供应链中传递产品信息和可持续性数据，并便于市场监管。征集内容包括企业向欧盟和北爱尔兰销售时已受到的影响，以及英国国内政策应考虑的因素。欧盟数字产品护照将通过《温莎框架》在北爱尔兰适用。",
   "impactZh": [
    "英国是否建立自己的产品护照制度、是否与欧盟格式互通，决定企业是否需要准备两套数据",
    "目前处于证据征集阶段，尚无具体义务"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "与欧盟电池护照的互通程度直接影响数据系统投入",
    "segments": [
     "电芯/模组制造",
     "对英出口"
    ],
    "compliance": [],
    "access": [
     "若英国另行设立格式，可能需要额外的数据系统"
    ],
    "support": [
     "若英国认可欧盟护照，欧盟合规数据可以直接复用"
    ],
    "actions": [
     "跟踪证据征集的政府回应，表达与欧盟格式互通的诉求"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-07-27",
     "kind": "secondary",
     "label": "证据征集开始"
    },
    {
     "date": "2026-09-21",
     "kind": "secondary",
     "label": "证据征集截止"
    }
   ]
  },
  {
   "id": "uk-product-reg",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "uk-act",
    "ref": "Product Regulation and Metrology Act 2025 (c. 20)",
    "status": "adopted",
    "url": "https://www.legislation.gov.uk/ukpga/2025/20/contents",
    "statusNote": "2025-07-21 御准；配套条例分批制定；CE 标志在大不列颠的继续认可依据《2024 年产品安全与计量（修订）条例》",
    "basis": "英国议会法令"
   },
   "nameZh": "英国产品监管与计量法及 UKCA/CE 标志",
   "shortZh": "英国产品监管法",
   "category": "uk",
   "relevance": "high",
   "tags": [
    "UKCA",
    "CE 认可",
    "产品安全",
    "网络平台"
   ],
   "summaryZh": "《2025 年产品监管与计量法》授权英国政府通过条例制定和更新产品规则，包括选择与欧盟相应规则保持一致、规定在线平台等供应链主体的责任。在标志方面，对于大不列颠市场，英国根据《2024 年产品安全与计量（修订）条例》在大多数产品领域继续认可 CE 标志，可与 UKCA 并用或替代；还允许满足欧盟要求的产品走“快速 UKCA”。北爱尔兰继续适用欧盟产品规则。",
   "impactZh": [
    "按欧盟规则取得 CE 的产品多数可以直接进入大不列颠，无需重复认证",
    "该法让英国今后可以较快地跟进欧盟产品规则（如新电池法、生态设计），也可以选择不同做法",
    "在线平台和履约服务商的责任可能加强，影响跨境电商渠道"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "决定电池和储能产品进入英国的认证路径",
    "segments": [
     "对英出口",
     "储能系统集成"
    ],
    "compliance": [
     "确认产品所属领域是否继续认可 CE；需要 UKCA 时按英国指定标准或快速 UKCA 办理"
    ],
    "access": [
     "CE 继续认可降低了进入大不列颠的门槛"
    ],
    "support": [
     "一套欧盟合规文件可同时用于英欧两地"
    ],
    "actions": [
     "对照政府按领域列出的 UKCA/CE 现行做法，确认各产品的标志要求"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-21",
     "kind": "force",
     "label": "《产品监管与计量法》御准"
    }
   ]
  },
  {
   "id": "uk-minerals",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "minerals",
   "local": false,
   "act": {
    "kind": "uk-policy",
    "ref": "Vision 2035: Critical Minerals Strategy",
    "status": "adopted",
    "url": "https://www.gov.uk/government/publications/uk-critical-minerals-strategy",
    "statusNote": "2025-11-22 发布；2026-01-23 更新技术附件；配套最高 5,000 万英镑关键矿产基金",
    "basis": "英国政府政策文件（非立法）"
   },
   "nameZh": "英国关键矿产战略（Vision 2035）",
   "shortZh": "英国关键矿产战略",
   "category": "uk",
   "relevance": "high",
   "tags": [
    "关键矿产",
    "锂",
    "回收",
    "供应多元化"
   ],
   "summaryZh": "英国未来十年的关键矿产战略，重点发展中游加工和回收。到 2035 年的目标：国内生产（开采、加工、精炼）满足至少 10% 的年需求，其中锂产量至少 5 万吨（碳酸锂当量）；回收满足 20% 的需求；任何单一国家供应的总量不超过需求的 60%。配套措施包括最高 5,000 万英镑的关键矿产基金、DRIVE35 资金支持、审批加速和电价补贴。",
   "impactZh": [
    "“单一国家供应不超过 60%”的多元化目标主要针对对中国的依赖，可能影响政府支持项目的采购选择",
    "英国本土锂项目（如康沃尔）获得政府资金，未来可能成为欧洲锂资源来源之一",
    "回收目标为电池回收企业带来机会"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "影响在英电池企业的原材料来源和政策支持",
    "segments": [
     "材料采购",
     "回收",
     "在英设厂"
    ],
    "compliance": [],
    "access": [
     "政府支持的项目可能优先考虑供应多元化"
    ],
    "support": [
     "在英电池回收、材料加工项目可申请关键矿产基金和 DRIVE35 支持"
    ],
    "actions": [
     "关注 2026 年公布的关键矿产基金细则"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-11-22",
     "kind": "apply",
     "label": "关键矿产战略发布"
    },
    {
     "date": "2035-12-31",
     "kind": "deadline",
     "label": "目标：国内生产 10%、回收 20%、单一国家供应不超过 60%"
    }
   ],
   "tracking": {
    "asOf": "2026-11-25",
    "source": "GOV.UK",
    "url": "https://www.gov.uk/government/publications/uk-critical-minerals-strategy",
    "items": [
     {
      "date": "2026-09-27",
      "lane": "uk",
      "text": "Geothermal Engineering Limited 将在康沃尔投资约 4,300 万英镑建设锂提取设施，获 DRIVE35 近 1,000 万英镑原则性资助"
     }
    ],
    "outlook": "关注关键矿产基金细则和英国与资源国的合作协议"
   }
  },
  {
   "id": "uk-drive35",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "uk-scheme",
    "ref": "DRIVE35（工业战略·先进制造业计划）",
    "status": "adopted",
    "url": "https://www.gov.uk/government/publications/drive35-summary-business-case",
    "statusNote": "总额 25 亿英镑至 2035 年（含 2025/26–2029/30 财年 20 亿英镑主体计划和 5 亿英镑研发），由先进推进中心（APC）和创新英国（Innovate UK）发放",
    "basis": "英国《现代工业战略》（2025）及先进制造业行业计划"
   },
   "nameZh": "英国工业战略与 DRIVE35 汽车电动化资助",
   "shortZh": "英国 DRIVE35",
   "category": "uk",
   "relevance": "high",
   "tags": [
    "工业战略",
    "电池制造",
    "投资补贴",
    "汽车供应链"
   ],
   "summaryZh": "DRIVE35 是英国《现代工业战略》下的汽车电动化资助计划，总额 25 亿英镑、至 2035 年，用于零排放汽车制造、电池制造和供应链投资及研发，目标是到 2035 年英国汽车产量超过 130 万辆，并支撑电池制造产能。资金通过先进推进中心（APC）和创新英国以拨款形式发放。",
   "impactZh": [
    "在英国投资电池、电驱、材料等零排放汽车供应链项目可申请 DRIVE35 资助",
    "2026 年已有多批资助落地，包括新一代汽车项目和康沃尔锂项目",
    "与 ZEV 强制令、购车补贴、原产地规则一起构成英国吸引本地电池产能的政策组合"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "在英设立电池或材料产能可申请资助",
    "segments": [
     "在英设厂",
     "电芯/模组制造",
     "研发"
    ],
    "compliance": [],
    "access": [],
    "support": [
     "电池制造产能是 DRIVE35 明确支持的方向之一"
    ],
    "actions": [
     "结合 2027 年原产地规则收紧，评估在英电池项目并申请 DRIVE35"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-15",
     "kind": "secondary",
     "label": "DRIVE35 商业论证摘要发布"
    },
    {
     "date": "2035-12-31",
     "kind": "deadline",
     "label": "目标：英国汽车产量超过 130 万辆"
    }
   ],
   "tracking": {
    "asOf": "2026-11-25",
    "source": "GOV.UK",
    "url": "https://www.gov.uk/government/publications/drive35-summary-business-case",
    "items": [
     {
      "date": "2026-08-10",
      "lane": "uk",
      "text": "政府宣布 1.3 亿英镑支持新一代汽车项目，保障 1,800 多个就业岗位"
     },
     {
      "date": "2026-09-27",
      "lane": "uk",
      "text": "DRIVE35 为康沃尔锂提取项目提供近 1,000 万英镑原则性资助"
     }
    ],
    "outlook": "关注后续资助轮次和对外资项目的条件"
   }
  },
  {
   "id": "uk-esa",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "uk-si",
    "ref": "Energy Smart Appliances Regulations（草案）",
    "status": "draft",
    "url": "https://www.gov.uk/government/consultations/smart-secure-electricity-systems-sses-programme-first-phase-energy-smart-appliances-regulations",
    "statusNote": "2025-12-01 至 2026-02-05 就条例草案征求意见；2026-09-17 发布中期回应，电采暖设备实施日期改为 2028-10-31 或条例制定后两年（以较晚者为准）；须经议会批准",
    "basis": "《2023 年能源法》第 239、244 条"
   },
   "nameZh": "英国智能能源电器条例（SSES 第一阶段）",
   "shortZh": "英国智能电器条例",
   "category": "uk",
   "relevance": "high",
   "tags": [
    "户用储能",
    "充电桩",
    "网络安全",
    "需求响应"
   ],
   "summaryZh": "英国“智能安全电力系统”（SSES）计划第一阶段条例，覆盖家用电动车智能充电桩、电采暖设备和户用及小型非户用电池储能系统（BESS），对其智能功能、网络安全和电网稳定性规定最低要求。条例将吸收并修订《2021 年电动车（智能充电桩）条例》，对电采暖设备设智能强制要求；对储能，草案对“以智能功能销售”的户用储能适用相关要求，暂不强制所有储能具备智能功能，电网级储能不在范围内。",
   "impactZh": [
    "对英销售的智能户用储能和充电桩须满足英国的网络安全、智能功能和电网稳定性要求",
    "实施日期尚待最终条例确定，电采暖设备为 2028-10-31 或条例制定后两年",
    "政府保留今后对户用储能设智能强制要求的可能"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "户用储能系统直接受管，电芯企业通过系统客户间接受影响",
    "segments": [
     "储能系统集成",
     "户用/工商业储能"
    ],
    "compliance": [
     "户用储能若以智能功能销售，须满足英国规定的智能功能、网络安全和电网稳定性要求"
    ],
    "access": [],
    "support": [],
    "actions": [
     "跟踪最终条例的储能实施日期"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-02-05",
     "kind": "secondary",
     "label": "条例草案征求意见截止"
    },
    {
     "date": "2028-10-31",
     "kind": "deadline",
     "label": "电采暖设备智能要求最早实施日期（或条例制定后两年）"
    }
   ],
   "tracking": {
    "asOf": "2026-11-25",
    "source": "GOV.UK / DESNZ",
    "url": "https://www.gov.uk/government/consultations/smart-secure-electricity-systems-sses-programme-first-phase-energy-smart-appliances-regulations",
    "items": [
     {
      "date": "2025-12-01",
      "lane": "uk",
      "text": "发布智能能源电器条例草案和影响评估，征求意见"
     },
     {
      "date": "2026-09-17",
      "lane": "uk",
      "text": "发布中期回应：电采暖设备实施日期调整为 2028-10-31 或条例制定后两年（以较晚者为准）"
     }
    ],
    "outlook": "关注最终条例提交议会的时间以及储能、充电桩的实施日期"
   }
  },
  {
   "id": "uk-ldes",
   "oeil": "",
   "jurisdiction": "uk",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "uk-scheme",
    "ref": "LDES cap and floor（Ofgem）",
    "status": "adopted",
    "url": "https://www.gov.uk/government/publications/long-duration-electricity-storage-technical-details-of-the-scheme-and-its-operation",
    "statusNote": "2024 年 10 月决定设立；2025-03-11 发布技术决策文件；2026 年 6 月 Ofgem 初步同意，2026-12-04 最终批准首批 16 个项目",
    "basis": "能源安全与净零部决定，由 Ofgem 实施"
   },
   "nameZh": "英国长时储能收益托底机制（LDES Cap and Floor）",
   "shortZh": "英国长时储能机制",
   "category": "uk",
   "relevance": "medium",
   "tags": [
    "长时储能",
    "收益托底",
    "电网"
   ],
   "summaryZh": "英国为长时储能（LDES）设立“上限与下限”（cap and floor）收益机制，由 Ofgem 实施：项目收入低于下限时由消费者补足，高于上限的部分返还消费者，以降低长时储能的投资风险。2025 年 3 月政府和 Ofgem 发布技术决策文件，明确申请窗口时间、资格标准（含最短放电时长等）和所需容量。Ofgem 2026 年 6 月发布初步决定，2026 年 12 月 4 日最终批准首个申请窗口的 16 个项目获得上限与下限保障。",
   "impactZh": [
    "机制主要面向放电时长较长的储能技术，常规 2–4 小时锂电储能一般难以满足资格标准（具体时长要求待核实）",
    "为液流电池、压缩空气、抽水蓄能等长时技术带来稳定收益预期"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "主要惠及长时储能技术，常规锂电储能受益有限",
    "segments": [
     "储能系统集成"
    ],
    "compliance": [],
    "access": [
     "资格标准对放电时长有要求，短时锂电项目一般不在范围内（待核实）"
    ],
    "support": [
     "长时锂电或其他电化学长时技术项目可能符合条件"
    ],
    "actions": [
     "关注后续申请窗口和资格标准"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-03-11",
     "kind": "secondary",
     "label": "政府与 Ofgem 发布技术决策文件"
    },
    {
     "date": "2026-12-04",
     "kind": "adopt",
     "label": "Ofgem 最终批准首批 16 个长时储能项目"
    }
   ]
  },
  /* ================= 印度 · 印尼 · 越南 · 泰国 ================= */
  {
   "id": "in-pli-acc",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "PLI-ACC 计划（重工业部）",
    "status": "adopted",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287137",
    "statusNote": "已授予 40 GWh；截至 2026 年 7 月尚无企业申领激励",
    "basis": "内阁 2021 年 5 月批准，预算 ₹18,100 crore（约 1,810 亿卢比）"
   },
   "nameZh": "印度先进化学电池（ACC）生产挂钩激励计划",
   "shortZh": "印度 PLI-ACC 电池激励",
   "category": "in",
   "relevance": "core",
   "tags": [
    "电芯制造",
    "生产激励",
    "本地增值"
   ],
   "summaryZh": "印度 2021 年 5 月批准、预算 ₹18,100 crore 的电芯生产激励计划，目标在印度建成 50 GWh 先进化学电池产能。激励按企业投标的每 kWh 补贴额和实际销售中的本地增值比例发放；企业须在约定日起 2 年内达到 25% 本地增值（母工厂层面），5 年内达到 60%。目前已向 4 家企业授予 40 GWh（Ola 20 GWh、Reliance 两家共 15 GWh、ACC Energy Storage 5 GWh）。据重工业部 2026 年 7 月在议会的书面答复，尚无企业申领激励，已投资 ₹5,180 crore；延迟投产按日扣减履约保证金。",
   "impactZh": [
    "本地增值门槛（25% → 60%）意味着电芯材料和设备也要逐步在印度采购或生产",
    "补贴企业进度普遍落后，印度电芯产能短期仍依赖进口，中国电芯仍有出口窗口",
    "第二轮授予的 10 GWh 自 2025-07-01 起计算 7 年期限"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "直接针对电芯制造，决定在印电芯产能与补贴",
    "segments": [
     "电芯制造",
     "设备",
     "技术许可"
    ],
    "compliance": [],
    "access": [
     "中国电芯企业难以作为受益方直接参与，但可通过技术许可、设备和材料供应参与印度项目"
    ],
    "support": [],
    "actions": [
     "评估与印度受益企业的技术合作和设备、材料供应机会",
     "跟踪受益企业投产和本地增值核查进度"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2021-05-12",
     "kind": "adopt",
     "label": "内阁批准 PLI-ACC 计划（₹18,100 crore，50 GWh）"
    },
    {
     "date": "2025-07-01",
     "kind": "apply",
     "label": "第二轮（10 GWh）约定起始日，7 年计划期开始"
    },
    {
     "date": "2026-07-21",
     "kind": "info",
     "label": "议会答复：尚无企业申领激励，投资 ₹5,180 crore"
    },
    {
     "date": "2029-12-31",
     "kind": "deadline",
     "label": "第一轮受益企业 5 年绩效期结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287137",
    "items": [
     {
      "date": "2021-05-12",
      "lane": "in",
      "text": "内阁批准 PLI-ACC 计划（₹18,100 crore，50 GWh）"
     },
     {
      "date": "2025-07-01",
      "lane": "in",
      "text": "第二轮（10 GWh）约定起始日，7 年计划期开始"
     },
     {
      "date": "2026-07-21",
      "lane": "in",
      "text": "议会答复：尚无企业申领激励，投资 ₹5,180 crore"
     }
    ],
    "outlook": "已授予 40 GWh；截至 2026 年 7 月尚无企业申领激励"
   }
  },
  {
   "id": "in-pm-edrive",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "PM E-DRIVE 计划（重工业部）",
    "status": "adopted",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2154408",
    "statusNote": "期限至 2028-03-31；两轮车补贴 2026 年 8 月延长至 2028-03-31（单车上限 ₹5,000）",
    "basis": "2024-09-29 通知，预算 ₹10,900 crore，资金用完即止"
   },
   "nameZh": "印度 PM E-DRIVE 电动车补贴计划（含分阶段制造要求）",
   "shortZh": "印度 PM E-DRIVE",
   "category": "in",
   "relevance": "core",
   "tags": [
    "购车补贴",
    "电动大巴",
    "电动卡车",
    "分阶段制造"
   ],
   "summaryZh": "PM E-DRIVE 是印度现行的电动车需求补贴计划，2024 年 9 月 29 日通知，预算 ₹10,900 crore，覆盖电动两轮、三轮、大巴、卡车、救护车和充电设施。领取补贴的车型须通过重工业部指定检测机构的“分阶段制造计划”（PMP）认证，即电池、电机、控制器等关键部件须按时间表在印度生产。2025 年 8 月政府将计划延长至 2028 年 3 月 31 日，主要用于电动卡车、大巴和检测设备；两轮车补贴原定 2026 年 3 月结束，2026 年 3 月延至 7 月 31 日，8 月再延长至 2028 年 3 月 31 日并追加 ₹1,000 crore，单车上限 ₹5,000；三轮车补贴也延续至 2028 年。计划资金用完即提前关闭。",
   "impactZh": [
    "进口整车和进口电池包的车型拿不到补贴，PMP 实际是补贴版的本地化要求",
    "电动大巴（14,028 辆、₹4,391 crore）和电动卡车是 2026–2028 年剩余的主要补贴方向",
    "两轮车补贴 2026 年两度延期，现延续至 2028-03-31，单车上限 ₹5,000"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电池包须本地组装才能让整车拿到补贴",
    "segments": [],
    "compliance": [],
    "access": [
     "向印度车企出口电芯仍可行，出口整包则难以满足 PMP"
    ],
    "support": [],
    "actions": [
     "与印度车企或电池包企业合作在印组装电池包"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-09-29",
     "kind": "adopt",
     "label": "PM E-DRIVE 计划通知（₹10,900 crore）"
    },
    {
     "date": "2026-03-27",
     "kind": "amend",
     "label": "两轮车补贴截止日定为 2026-07-31，三轮车延续至 2028 年"
    },
    {
     "date": "2026-08-10",
     "kind": "amend",
     "label": "两轮车补贴延长至 2028-03-31，追加 ₹1,000 crore"
    },
    {
     "date": "2028-03-31",
     "kind": "deadline",
     "label": "计划结束（电动卡车、大巴、检测机构部分）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2154408",
    "items": [
     {
      "date": "2024-09-29",
      "lane": "in",
      "text": "PM E-DRIVE 计划通知（₹10,900 crore）"
     },
     {
      "date": "2026-03-27",
      "lane": "in",
      "text": "两轮车补贴截止日定为 2026-07-31，三轮车延续至 2028 年"
     },
     {
      "date": "2026-08-10",
      "lane": "in",
      "text": "两轮车补贴延长至 2028-03-31，追加 ₹1,000 crore"
     }
    ],
    "outlook": "期限至 2028-03-31；两轮车补贴延至 2028-03-31，追加 ₹1,000 crore"
   }
  },
  {
   "id": "in-spmepci",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "SPMEPCI 实施指南（重工业部，2025-06）",
    "status": "adopted",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2133258",
    "statusNote": "据议会 2026-07-24 答复，尚未收到申请",
    "basis": "2024 年 3 月内阁批准的电动乘用车制造促进计划"
   },
   "nameZh": "印度电动乘用车制造促进计划（SPMEPCI：投资换低关税进口）",
   "shortZh": "印度 SPMEPCI",
   "category": "in",
   "relevance": "core",
   "tags": [
    "进口关税",
    "投资承诺",
    "本地增值",
    "电动乘用车"
   ],
   "summaryZh": "获批企业承诺 3 年内在印度投资至少 ₹4,150 crore（约 5 亿美元）建设电动乘用车工厂，即可在 5 年内每年以 15% 关税（正常为 70%–110%）进口最多 8,000 辆到岸价不低于 3.5 万美元的电动乘用车；减免的关税总额以 ₹6,484 crore 和实际投资额中较低者为上限。本地增值须在 3 年内达到 25%、5 年内达到 50%，未达标将没收银行保函。据重工业部 2026 年 7 月在议会的答复，计划尚未收到任何申请；政府表示可能在印欧自贸协定后调整方案。",
   "impactZh": [
    "这是“投资换市场准入”的典型做法：低关税进口只是过渡，最终须在印生产",
    "中国车企在印投资仍须通过外资审查（见 Press Note 3），实际参与难度大",
    "3.5 万美元到岸价门槛主要面向高端车型"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接：配套工厂可能带来电池本地化需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-06-02",
     "kind": "adopt",
     "label": "重工业部发布 SPMEPCI 实施指南"
    },
    {
     "date": "2026-03-15",
     "kind": "deadline",
     "label": "申请窗口原定截止（可重新开放），待核实",
     "verified": false
    },
    {
     "date": "2026-07-24",
     "kind": "info",
     "label": "议会答复：尚未收到申请"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2133258",
    "items": [
     {
      "date": "2025-06-02",
      "lane": "in",
      "text": "重工业部发布 SPMEPCI 实施指南"
     },
     {
      "date": "2026-03-15",
      "lane": "in",
      "text": "申请窗口原定截止（可重新开放），待核实",
      "verified": false
     },
     {
      "date": "2026-07-24",
      "lane": "in",
      "text": "议会答复：尚未收到申请"
     }
    ],
    "outlook": "据议会 2026-07-24 答复，尚未收到申请"
   }
  },
  {
   "id": "in-bess-vgf",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "energy",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "储能可行性缺口资助（VGF）计划（电力部）",
    "status": "adopted",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2332486",
    "statusNote": "电池储能须满足最低 40% 国内含量（DCR）",
    "basis": "内阁 2026-11-04 批准，₹14,500 crore，2026-27 至 2030-31 财年"
   },
   "nameZh": "印度电网级储能可行性缺口资助计划（92 GWh，40% 国内含量）",
   "shortZh": "印度储能 VGF",
   "category": "in",
   "relevance": "core",
   "tags": [
    "储能",
    "电池储能",
    "国内含量",
    "竞价"
   ],
   "summaryZh": "印度内阁 2026 年 11 月 4 日批准 ₹14,500 crore 的储能可行性缺口资助计划，支持尚未投运的 92 GWh 储能：电池储能 30 GWh、抽水蓄能 60 GWh、其他新型储能 2 GWh，总投资约 ₹97,600 crore，目标满足 2031-32 年 411 GWh 的电网储能需求。容量通过电价竞价分配，配电公司可获资助。获资助的电池储能项目须满足最低 40% 的国内含量要求（DCR），以带动本国储能制造、减少进口依赖。",
   "impactZh": [
    "30 GWh 获资助电池储能是印度近年最大的储能需求来源之一",
    "40% 国内含量意味着系统集成、电池包乃至电芯须部分在印生产，整套进口难以中标",
    "此前一轮 VGF 据报道要求 20% 国内含量，新计划门槛明显提高"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电芯可能须部分本地化才能满足 40% 门槛",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "测算 40% 国内含量下电芯、电池包和系统的本地化组合"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-11-04",
     "kind": "adopt",
     "label": "内阁批准 ₹14,500 crore 储能 VGF（92 GWh）"
    },
    {
     "date": "2031-03-31",
     "kind": "deadline",
     "label": "资助期结束（2030-31 财年末）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2332486",
    "items": [
     {
      "date": "2026-11-04",
      "lane": "in",
      "text": "内阁批准 ₹14,500 crore 储能 VGF（92 GWh）"
     }
    ],
    "outlook": "电池储能须满足最低 40% 国内含量（DCR）"
   }
  },
  {
   "id": "in-pn3",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "invest",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "Press Note 3（2020）及 Press Note 2（2026）",
    "status": "adopted",
    "url": "https://www.newsonair.gov.in/cabinet-eases-fdi-norms-for-countries-sharing-land-border-with-india",
    "statusNote": "2026-03-10 内阁放宽；中国实体投资仍须事先审批",
    "basis": "印度外商直接投资政策第 3.1.1 段"
   },
   "nameZh": "印度对陆地邻国（含中国）投资的审批要求（Press Note 3）",
   "shortZh": "印度 Press Note 3",
   "category": "in",
   "relevance": "core",
   "tags": [
    "外资审查",
    "中国投资",
    "事先审批"
   ],
   "summaryZh": "2020 年 4 月起，来自与印度陆地接壤国家（中国、巴基斯坦、孟加拉国、尼泊尔、不丹、缅甸、阿富汗）的投资，或实际受益人位于这些国家的投资，无论行业和金额都须经印度政府事先批准，审批周期长且结果不确定。2026 年 3 月 10 日内阁放宽：来自这些国家、不具控制权、不超过 10% 的实际受益所有权可走自动路径；资本货物、电子元件、多晶硅和硅锭硅片等制造业、且由印方控股的申请须在 60 天内作出决定（清单不含电池）（DPIIT 以 Press Note 2（2026 年系列）落实）。在中国、香港注册的实体投资仍须事先批准。",
   "impactZh": [
    "中国企业在印设厂、合资或增资仍须逐案审批，是进入印度的首要门槛",
    "全球基金中中国持股不超过 10% 且无控制权的，可走自动路径",
    "放宽适用的具体制造业领域以 DPIIT 通知为准，电池是否在列待核实"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "在印设厂或合资须先过审批",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "选择以技术许可或少数股权合作方式进入，降低审批风险"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2020-04-17",
     "kind": "adopt",
     "label": "Press Note 3（2020）发布"
    },
    {
     "date": "2026-03-10",
     "kind": "amend",
     "label": "内阁放宽：≤10% 非控制性受益所有权走自动路径"
    },
    {
     "date": "2026-03-15",
     "kind": "amend",
     "label": "DPIIT 发布 Press Note 2（2026 年系列）落实"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.newsonair.gov.in/cabinet-eases-fdi-norms-for-countries-sharing-land-border-with-india",
    "items": [
     {
      "date": "2020-04-17",
      "lane": "in",
      "text": "Press Note 3（2020）发布"
     },
     {
      "date": "2026-03-10",
      "lane": "in",
      "text": "内阁放宽：≤10% 非控制性受益所有权走自动路径"
     },
     {
      "date": "2026-03-15",
      "lane": "in",
      "text": "DPIIT 发布 Press Note 2（2026 年系列）落实"
     }
    ],
    "outlook": "2026-03-10 内阁放宽；中国实体投资仍须事先审批"
   }
  },
  {
   "id": "in-customs",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "2026-27 财年预算关税调整",
    "status": "adopted",
    "url": "https://www.pv-magazine-india.com/2026/02/02/indias-union-budget-2026-27-removes-import-duties-on-solar-glass-inputs-lithium-battery-cell-machinery-and-critical-minerals-processing-equipment/",
    "statusNote": "锂电池制造设备免关税扩展到储能电芯",
    "basis": "《海关关税法》及财政部关税通知"
   },
   "nameZh": "印度电池与电动车相关进口关税（2026-27 预算）",
   "shortZh": "印度电池进口关税",
   "category": "in",
   "relevance": "core",
   "tags": [
    "进口关税",
    "生产设备",
    "电芯"
   ],
   "summaryZh": "印度以关税结构鼓励本地制造：制造锂电池所需的生产设备免征基本关税，2026 年 2 月 1 日公布的 2026-27 财年预算把这一豁免从电动车电池扩展到储能电池用电芯的生产设备，同时取消部分关键矿产加工设备的关税。对本地电动车生产使用的锂电池电芯和零部件的优惠关税据报道延长至 2028 年 3 月 31 日，待核实。整车进口关税仍维持高位（一般为 70%–110%）。",
   "impactZh": [
    "进口设备在印建电芯厂的成本下降，有利于中国设备商和技术方",
    "成品电池和整车进口仍面临较高关税"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "设备免税利好在印建厂，成品进口仍受关税约束",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "向印度电芯项目推广生产设备和整线方案"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-02-01",
     "kind": "adopt",
     "label": "2026-27 财年预算公布关税调整"
    },
    {
     "date": "2028-03-31",
     "kind": "deadline",
     "label": "电动车用锂电池电芯优惠关税据报道到期，待核实",
     "verified": false
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.pv-magazine-india.com/2026/02/02/indias-union-budget-2026-27-removes-import-duties-on-solar-glass-inputs-lithium-battery-cell-machinery-and-critical-minerals-processing-equipment/",
    "items": [
     {
      "date": "2026-02-01",
      "lane": "in",
      "text": "2026-27 财年预算公布关税调整"
     }
    ],
    "outlook": "锂电池制造设备免关税扩展到储能电芯"
   }
  },
  {
   "id": "in-bwmr",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "env",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "《电池废物管理规则（2022）》及修订",
    "status": "adopted",
    "url": "https://pib.gov.in/PressReleasePage.aspx?PRID=1854433",
    "statusNote": "2025 年修订要求电池标注 EPR 注册号二维码",
    "basis": "《环境保护法（1986）》授权，环境部制定"
   },
   "nameZh": "印度电池废物管理规则（生产者责任与再生料比例）",
   "shortZh": "印度电池 EPR 规则",
   "category": "in",
   "relevance": "core",
   "tags": [
    "生产者责任延伸",
    "回收",
    "再生料",
    "进口商义务"
   ],
   "summaryZh": "印度 2022 年 8 月发布《电池废物管理规则》，覆盖便携式、电动车、工业和汽车电池。生产者（包括进口商）须在中央污染控制委员会的 EPR 平台注册，按年度目标收集、回收或翻新废电池，只认可注册回收企业出具的证书；未完成目标须缴纳环境补偿金。规则还规定新电池须含最低比例的国内回收材料，电动车电池从 2027-28 财年的 5% 逐步提高到 2030-31 财年的 20%。2025 年修订要求电池或设备上以条形码或二维码标注 EPR 注册号。",
   "impactZh": [
    "向印度出口电池或含电池产品的企业通过进口商承担 EPR 义务",
    "再生料须来自印度国内回收，2027-28 财年起实际要求在印回收或采购印度再生材料"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "进口电池须注册 EPR 并满足再生料比例",
    "segments": [],
    "compliance": [
     "在 EPR 平台注册并完成年度回收目标",
     "2027-28 财年起电动车电池含 5% 国内再生料"
    ],
    "access": [],
    "support": [],
    "actions": [
     "与印度注册回收企业签订证书采购协议"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2022-08-24",
     "kind": "adopt",
     "label": "《电池废物管理规则（2022）》发布"
    },
    {
     "date": "2027-04-01",
     "kind": "apply",
     "label": "电动车电池最低国内再生料 5% 开始适用（2027-28 财年）"
    },
    {
     "date": "2030-04-01",
     "kind": "apply",
     "label": "电动车电池再生料比例提高到 20%（2030-31 财年）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://pib.gov.in/PressReleasePage.aspx?PRID=1854433",
    "items": [
     {
      "date": "2022-08-24",
      "lane": "in",
      "text": "《电池废物管理规则（2022）》发布"
     }
    ],
    "outlook": "2025 年修订要求电池标注 EPR 注册号二维码"
   }
  },
  {
   "id": "in-ais156",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "AIS-156 / AIS-038 Rev 2（道路运输部）",
    "status": "adopted",
    "url": "https://morth.nic.in/sites/default/files/ASI/AIS%20156_Amend%202.pdf",
    "statusNote": "2022-12-01、2023-03-31 两阶段强制实施",
    "basis": "《中央机动车规则》授权的汽车行业标准"
   },
   "nameZh": "印度电动车动力电池安全标准（AIS-156 / AIS-038 Rev 2）",
   "shortZh": "印度电池安全标准 AIS-156",
   "category": "in",
   "relevance": "core",
   "tags": [
    "电池安全",
    "型式认证",
    "热扩散"
   ],
   "summaryZh": "2022 年电动两轮车起火事故后，印度道路运输部修订电动车动力电池安全标准 AIS-156（L 类两三轮车）和 AIS-038 Rev 2（M、N 类乘用和商用车），增加对电芯、电池管理系统、电池包设计、车载充电机和热扩散的要求，并要求可追溯性。修订分两阶段强制实施：2022 年 12 月 1 日和 2023 年 3 月 31 日。车型须经 ARAI、ICAT 等检测机构认证。",
   "impactZh": [
    "出口印度的电池包和电芯须配合车企完成 ARAI/ICAT 认证测试",
    "对热扩散和 BMS 的要求与 UN R100 接近，可复用部分测试"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "动力电池须满足印度认证要求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "准备 AIS-156/038 测试报告和可追溯数据"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2022-12-01",
     "kind": "apply",
     "label": "AIS-156 / AIS-038 Rev 2 修订第一阶段实施"
    },
    {
     "date": "2023-03-31",
     "kind": "apply",
     "label": "第二阶段实施"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://morth.nic.in/sites/default/files/ASI/AIS%20156_Amend%202.pdf",
    "items": [
     {
      "date": "2022-12-01",
      "lane": "in",
      "text": "AIS-156 / AIS-038 Rev 2 修订第一阶段实施"
     },
     {
      "date": "2023-03-31",
      "lane": "in",
      "text": "第二阶段实施"
     }
    ],
    "outlook": "2022-12-01、2023-03-31 两阶段强制实施"
   }
  },
  {
   "id": "in-repm",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "minerals",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "稀土永磁体制造促进计划（重工业部）",
    "status": "adopted",
    "url": "https://www.tribuneindia.com/news/business/cabinet-approves-rs-7280-crore-rare-earth-permanent-magnets-scheme-to-enhance-self-reliance-promote-repm-ecosystem",
    "statusNote": "2026 年 3 月发布全球招标，投标截止多次推迟；授予结果尚未公布",
    "basis": "内阁 2025-11-26 批准，₹7,280 crore"
   },
   "nameZh": "印度稀土永磁体制造激励计划",
   "shortZh": "印度稀土永磁激励",
   "category": "in",
   "relevance": "core",
   "tags": [
    "稀土永磁",
    "关键矿产",
    "供应链安全"
   ],
   "summaryZh": "为减少对中国稀土永磁体的依赖，印度内阁 2025 年 11 月 26 日批准 ₹7,280 crore 的稀土永磁体制造计划，目标形成每年 6,000 吨的一体化产能（从氧化物到成品磁体），通过全球竞标选择最多 5 家企业，包括 ₹750 crore 资本补贴和 ₹6,450 crore 销售挂钩激励，周期 7 年（2 年建设、5 年激励）。重工业部 2026 年 3 月 20 日发布招标文件，投标截止日期多次推迟至 2026 年 8 月；授予结果尚未公布。",
   "impactZh": [
    "印度电机和电动车供应链将逐步引入本地磁体，减少对中国进口依赖",
    "受益企业可能需要海外分离和加工技术，但技术来源受中国出口管制限制"
   ],
   "batteryImpact": {
    "level": "none",
    "levelNote": "无直接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-11-26",
     "kind": "adopt",
     "label": "内阁批准 ₹7,280 crore 稀土永磁计划"
    },
    {
     "date": "2026-03-20",
     "kind": "info",
     "label": "重工业部发布全球招标文件"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.tribuneindia.com/news/business/cabinet-approves-rs-7280-crore-rare-earth-permanent-magnets-scheme-to-enhance-self-reliance-promote-repm-ecosystem",
    "items": [
     {
      "date": "2025-11-26",
      "lane": "in",
      "text": "内阁批准 ₹7,280 crore 稀土永磁计划"
     },
     {
      "date": "2026-03-20",
      "lane": "in",
      "text": "重工业部发布全球招标文件"
     }
    ],
    "outlook": "2026 年 3 月发布全球招标，投标截止多次推迟；授予结果尚未公布"
   }
  },
  {
   "id": "in-pli-auto",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "汽车和零部件 PLI 计划（PLI-Auto）",
    "status": "adopted",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287137",
    "statusNote": "截至 2026-03-31 已发放激励 ₹2,386 crore",
    "basis": "2021-09-23 批准，₹25,938 crore"
   },
   "nameZh": "印度汽车与零部件生产挂钩激励计划（PLI-Auto）",
   "shortZh": "印度 PLI-Auto",
   "category": "in",
   "relevance": "core",
   "tags": [
    "先进汽车技术",
    "生产激励",
    "本地增值 50%"
   ],
   "summaryZh": "印度 2021 年 9 月 23 日批准、预算 ₹25,938 crore 的汽车和零部件生产激励计划，面向“先进汽车技术”产品（包括电动车和电动车零部件），按销售额增量发放激励，前提是产品达到至少 50% 的国内增值。据重工业部 2026 年 7 月的议会答复，截至 2026 年 3 月 31 日，计划带动投资 ₹44,326 crore，已发放激励 ₹2,386 crore，涉及 225 个生产单元。",
   "impactZh": [
    "50% 国内增值门槛把电动车关键部件生产留在印度",
    "与 PM E-DRIVE 的 PMP 一起，构成印度电动车本地化的两大工具"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电池包等部件可计入激励产品",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2021-09-23",
     "kind": "adopt",
     "label": "内阁批准 PLI-Auto（₹25,938 crore）"
    },
    {
     "date": "2026-07-21",
     "kind": "info",
     "label": "议会答复：投资 ₹44,326 crore，发放 ₹2,386 crore"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "PIB / 印度政府",
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287137",
    "items": [
     {
      "date": "2021-09-23",
      "lane": "in",
      "text": "内阁批准 PLI-Auto（₹25,938 crore）"
     },
     {
      "date": "2026-07-21",
      "lane": "in",
      "text": "议会答复：投资 ₹44,326 crore，发放 ₹2,386 crore"
     }
    ],
    "outlook": "截至 2026-03-31 已发放激励 ₹2,386 crore"
   }
  },
  {
   "id": "id-tkdn-ev",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "总统条例 2019 年第 55 号（经 2023 年第 79 号修订）",
    "status": "adopted",
    "url": "https://jdih.kemenkeu.go.id/download/2426f667-7c15-4afb-8a52-4efc01da5e9b/2023perpres079.pdf",
    "statusNote": "四轮电动车本地含量 2027 年起须达 60%，2030 年起 80%",
    "basis": "关于加快电池电动车发展的总统条例"
   },
   "nameZh": "印尼电动车本地含量（TKDN）要求",
   "shortZh": "印尼电动车 TKDN",
   "category": "id",
   "relevance": "core",
   "tags": [
    "本地含量",
    "TKDN",
    "电动车",
    "电池"
   ],
   "summaryZh": "印尼要求电动车及其零部件制造商优先使用本地成分，并按车型设定最低本地含量（TKDN）：四轮及以上电池电动车 2022–2026 年 40%，2027–2029 年 60%，2030 年起 80%；两轮和三轮电动车 2026 年前 40%，2027–2029 年 60%，2030 年起 80%。达到 TKDN 门槛是享受增值税、奢侈品销售税等财政激励的前提。电池在整车本地含量中占比高，使用印尼产电池是车企提高 TKDN 的主要途径。",
   "impactZh": [
    "2027 年门槛升到 60%，仅本地组装难以达标，电池和电驱须本地化",
    "印尼镍资源和在建电池项目使“在印尼生产电池”成为满足 TKDN 的核心路径"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "电池是提高整车 TKDN 的关键",
    "segments": [],
    "compliance": [],
    "access": [
     "进口电池包会拉低整车 TKDN，2027 年后难以满足 60%"
    ],
    "support": [
     "在印尼生产电芯、电池包可获车企长期订单"
    ],
    "actions": [
     "评估在印尼设立电池包或电芯工厂的时间表（2027 年前）"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2023-12-08",
     "kind": "amend",
     "label": "总统条例 2023 年第 79 号修订 TKDN 时间表"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "四轮电动车最低 TKDN 提高到 60%"
    },
    {
     "date": "2030-01-01",
     "kind": "apply",
     "label": "最低 TKDN 提高到 80%"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://jdih.kemenkeu.go.id/download/2426f667-7c15-4afb-8a52-4efc01da5e9b/2023perpres079.pdf",
    "items": [
     {
      "date": "2023-12-08",
      "lane": "id",
      "text": "总统条例 2023 年第 79 号修订 TKDN 时间表"
     }
    ],
    "outlook": "四轮电动车本地含量 2027 年起须达 60%，2030 年起 80%"
   }
  },
  {
   "id": "id-cbu",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "总统条例 2023 年第 79 号第 19A 条及投资部实施条例",
    "status": "adopted",
    "url": "https://en.antaranews.com/news/379465/indonesia-to-end-incentives-for-imported-cbu-bevs-in-2026",
    "statusNote": "整车进口激励 2025-12-31 结束；2026–2027 年须按进口数量 1:1 本地生产；比亚迪苏邦工厂 2026-09 投产",
    "basis": "整车进口激励须以本地生产承诺和保函为条件"
   },
   "nameZh": "印尼电动车整车进口激励与 1:1 本地生产承诺",
   "shortZh": "印尼整车进口 1:1 承诺",
   "category": "id",
   "relevance": "core",
   "tags": [
    "整车进口",
    "生产承诺",
    "保函"
   ],
   "summaryZh": "根据总统条例 2023 年第 79 号第 19A 条，承诺在印尼生产电动车的企业可在过渡期内免关税、免奢侈品销售税进口整车（CBU），条件是承诺在规定时间内按 TKDN 要求生产一定数量，并提交与激励金额相当的保函；未履约须按未完成比例退还激励。该激励于 2025 年 12 月 31 日结束，享受激励的 6 家企业（包括比亚迪、吉利、VinFast 等）须在 2026 年 1 月 1 日至 2027 年 12 月 31 日期间在印尼生产与进口配额相同数量的电动车。2026 年起进口整车恢复正常关税和税负。",
   "impactZh": [
    "已享受激励的中国车企须在 2027 年底前完成同等数量本地生产，否则保函被没收",
    "新进入者无法再以免税整车进口试水市场"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "本地生产要求带动电池本地配套",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-31",
     "kind": "deadline",
     "label": "电动车整车进口激励结束"
    },
    {
     "date": "2026-09-03",
     "kind": "info",
     "label": "比亚迪苏邦工厂投产（年产能 15 万辆）"
    },
    {
     "date": "2027-12-31",
     "kind": "deadline",
     "label": "1:1 本地生产承诺履约期限"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://en.antaranews.com/news/379465/indonesia-to-end-incentives-for-imported-cbu-bevs-in-2026",
    "items": [
     {
      "date": "2025-12-31",
      "lane": "id",
      "text": "电动车整车进口激励结束"
     },
     {
      "date": "2026-09-03",
      "lane": "id",
      "text": "比亚迪苏邦工厂投产（年产能 15 万辆）"
     }
    ],
    "outlook": "整车进口激励 2025-12-31 结束；2026–2027 年须按进口数量 1:1 本地生产；比亚迪苏邦工厂 2026-09 投产"
   }
  },
  {
   "id": "id-ev-tax",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "财政部条例（增值税政府承担 PPN DTP）",
    "status": "draft",
    "url": "https://indonesiabusinesspost.com/6597/energy-and-resources/indonesia-prepares-new-ev-tax-incentives-and-motorcycle-subsidies-starting-june-2026",
    "statusNote": "2025 年激励已到期；2026 年新方案截至 2026 年 9 月仍未发布",
    "basis": "与 TKDN 挂钩的电动车增值税激励"
   },
   "nameZh": "印尼电动车增值税激励（与本地含量挂钩）",
   "shortZh": "印尼电动车增值税激励",
   "category": "id",
   "relevance": "core",
   "tags": [
    "增值税",
    "TKDN",
    "镍基电池"
   ],
   "summaryZh": "印尼此前对本地生产、TKDN 达到 40% 的纯电动车给予部分增值税由政府承担（PPN DTP）的优惠，2025 年的优惠已到期。政府讨论的新方案按电池类型和本地含量给予 40%–100% 的增值税减免，镍基电池最高；8 月另有方案提出全额免除奢侈品销售税并给予 40% 增值税减免。方案原定 2026 年中实施，多次推迟，据报道截至 2026 年 9 月 22 日实施条例仍未发布。",
   "impactZh": [
    "新方案把税收优惠与镍基电池挂钩，对磷酸铁锂车型不利",
    "实施时间不确定，影响印尼电动车定价和销量"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "镍基电池可能获得最高档优惠，影响电池路线选择",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "跟踪财政部条例，评估磷酸铁锂与三元在印尼的成本差"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-31",
     "kind": "deadline",
     "label": "2025 年电动车增值税优惠到期"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://indonesiabusinesspost.com/6597/energy-and-resources/indonesia-prepares-new-ev-tax-incentives-and-motorcycle-subsidies-starting-june-2026",
    "items": [
     {
      "date": "2025-12-31",
      "lane": "id",
      "text": "2025 年电动车增值税优惠到期"
     }
    ],
    "outlook": "2025 年激励已到期；2026 年新方案截至 2026 年 9 月仍未发布"
   }
  },
  {
   "id": "id-nickel-ban",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "minerals",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "能矿部条例 2019 年第 11 号；《矿产和煤炭法》（2020 年第 3 号）",
    "status": "adopted",
    "url": "https://www.esdm.go.id/",
    "statusNote": "2020-01-01 起禁止镍原矿出口，仍在执行",
    "basis": "原矿出口禁令与国内冶炼义务"
   },
   "nameZh": "印尼镍矿出口禁令（下游化政策）",
   "shortZh": "印尼镍矿出口禁令",
   "category": "id",
   "relevance": "core",
   "tags": [
    "镍",
    "出口禁令",
    "下游化",
    "冶炼"
   ],
   "summaryZh": "印尼自 2020 年 1 月 1 日起禁止出口镍原矿，要求镍矿在国内冶炼加工后才能出口，这是印尼“下游化”政策的核心。禁令吸引了大量中国资本在苏拉威西、北马鲁古等地建设镍铁（NPI）、高冰镍和湿法冶炼（HPAL）项目，使印尼成为全球最大的镍供应国和电池级镍中间品基地。政府表示将把同样做法扩展到铝土矿等其他矿产。",
   "impactZh": [
    "镍资源只能在印尼就地加工，中国电池材料企业须在印尼布局冶炼",
    "印尼对镍产业链的政策调整（配额、特许权使用费、出口收汇）直接影响全球镍价"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "三元电池原料成本受印尼政策影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2020-01-01",
     "kind": "apply",
     "label": "镍原矿出口禁令生效"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://www.esdm.go.id/",
    "items": [
     {
      "date": "2020-01-01",
      "lane": "id",
      "text": "镍原矿出口禁令生效"
     }
    ],
    "outlook": "2020-01-01 起禁止镍原矿出口，仍在执行"
   }
  },
  {
   "id": "id-rkab",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "minerals",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "采矿工作计划与预算（RKAB）审批",
    "status": "adopted",
    "url": "https://www.argusmedia.com/en/news-and-insights/latest-market-news/2787275-indonesia-to-cut-nickel-mining-quota-in-2026",
    "statusNote": "2026 年配额 10 月上调至约 2.9–3 亿湿吨；2027 年计划降至 2.25–2.5 亿湿吨",
    "basis": "能矿部对矿山年度产量的审批制度"
   },
   "nameZh": "印尼镍矿开采配额（RKAB）收紧",
   "shortZh": "印尼镍矿配额 RKAB",
   "category": "id",
   "relevance": "core",
   "tags": [
    "镍",
    "开采配额",
    "供应收紧"
   ],
   "summaryZh": "印尼通过 RKAB 审批控制矿山年度产量。2026 年政府最初把镍矿配额设定在约 2.6–2.7 亿湿吨，比 2025 年的 3.79 亿湿吨减少约三成，并把 RKAB 从三年一批改为一年一批。配额低于冶炼厂需求，部分冶炼厂开工率下降、转而进口菲律宾矿石；10 月 29 日政府把 2026 年配额上调至约 2.9–3 亿湿吨。能矿部 12 月 1 日表示 2027 年配额计划为 2.25–2.5 亿湿吨。9 月 15 日起镍矿基准价（HPM）新公式（部长决定 363.K）生效。",
   "impactZh": [
    "镍矿供应收紧推高在印尼冶炼企业的原料成本",
    "配额审批改为一年一批，项目原料保障的不确定性上升"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响三元材料成本",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "2026 年 RKAB 配额（约 2.6–2.7 亿湿吨）执行，改为年度审批"
    },
    {
     "date": "2026-09-15",
     "kind": "apply",
     "label": "镍矿基准价新公式（部长决定 363.K）生效"
    },
    {
     "date": "2026-10-29",
     "kind": "adopt",
     "label": "2026 年配额上调至约 2.9–3 亿湿吨"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "2027 年配额（计划 2.25–2.5 亿湿吨）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://www.argusmedia.com/en/news-and-insights/latest-market-news/2787275-indonesia-to-cut-nickel-mining-quota-in-2026",
    "items": [
     {
      "date": "2026-01-01",
      "lane": "id",
      "text": "2026 年 RKAB 配额（约 2.6–2.7 亿湿吨）执行，改为年度审批"
     },
     {
      "date": "2026-09-15",
      "lane": "id",
      "text": "镍矿基准价新公式（部长决定 363.K）生效"
     },
     {
      "date": "2026-10-29",
      "lane": "id",
      "text": "2026 年配额上调至约 2.9–3 亿湿吨"
     }
    ],
    "outlook": "2026 年配额 10 月上调至约 2.9–3 亿湿吨；2027 年计划降至 2.25–2.5 亿湿吨"
   }
  },
  {
   "id": "id-royalty",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "minerals",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "政府条例 2025 年第 19 号",
    "status": "adopted",
    "url": "https://research.bcasekuritas.co.id/bca-vista/indonesia-finalized-new-royalty-tariffs-for-minerba-under-pp-no-182025-192025",
    "statusNote": "2025-04-26 起镍矿 14%–19% 累进；2026 年再上调方案已于 5 月推迟",
    "basis": "矿产非税收入（特许权使用费）费率"
   },
   "nameZh": "印尼镍矿特许权使用费上调（累进费率）",
   "shortZh": "印尼镍特许权使用费",
   "category": "id",
   "relevance": "core",
   "tags": [
    "镍",
    "特许权使用费",
    "税费"
   ],
   "summaryZh": "政府条例 2025 年第 19 号于 2025 年 4 月 26 日生效，把镍矿特许权使用费由固定 10% 改为随镍参考价格（HMA）浮动的累进费率，约 14%–19%；镍铁、镍生铁等加工产品上调至约 4%–7%。2026 年政府就修订条例征求意见，拟把 19% 最高档的触发价格由每吨 3.1 万美元降至 2.6 万美元；5 月 11 日政府宣布推迟上调、重新评估公式。",
   "impactZh": [
    "矿石和中间品成本上升，压缩在印尼冶炼项目利润",
    "税费随镍价浮动，项目收益对价格更敏感"
   ],
   "batteryImpact": {
    "level": "none",
    "levelNote": "无直接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-04-26",
     "kind": "apply",
     "label": "政府条例 2025 年第 19 号生效（镍矿 14%–19%）"
    },
    {
     "date": "2026-05-08",
     "kind": "consult",
     "label": "修订条例公众咨询（拟降低最高档触发价）"
    },
    {
     "date": "2026-05-11",
     "kind": "info",
     "label": "政府推迟上调计划"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://www.thejakartapost.com/business/2026/05/11/govt-postpones-mining-royalty-hike",
    "items": [
     {
      "date": "2025-04-26",
      "lane": "id",
      "text": "政府条例 2025 年第 19 号生效（镍矿 14%–19%）"
     },
     {
      "date": "2026-05-08",
      "lane": "id",
      "text": "修订条例公众咨询（拟降低最高档触发价）"
     },
     {
      "date": "2026-05-11",
      "lane": "id",
      "text": "政府推迟上调计划"
     }
    ],
    "outlook": "2025-04-26 起镍矿 14%–19% 累进；2026 年再上调方案已于 5 月推迟"
   }
  },
  {
   "id": "id-dhe",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "invest",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "政府条例 2025 年第 8 号及 2026 年第 21 号",
    "status": "adopted",
    "url": "https://www.legal500.com/intelligence/indonesia/international-law/new-implementation-of-foreign-export-proceeds-government-regulation-no-21-of-2026-on-the-third-amendment-to-government-regulation-no-36-of-2023-on-foreign-exchange-from-export-proceeds-from-natural-resources-business-management-andor-processing-activities",
    "statusNote": "2025-03-01 起非油气自然资源出口收汇 100% 境内留存 12 个月；政府条例 2026 年第 21 号自 2026-06-01 起：须存国有银行，油气 30%、3 个月，双边贸易安排下的矿产出口可降至 30%、3 个月",
    "basis": "自然资源出口外汇收入留存制度"
   },
   "nameZh": "印尼自然资源出口收汇 100% 境内留存",
   "shortZh": "印尼出口收汇留存",
   "category": "id",
   "relevance": "core",
   "tags": [
    "外汇管制",
    "出口收汇",
    "镍产品"
   ],
   "summaryZh": "政府条例 2025 年第 8 号要求矿产（含镍加工产品）、种植园、林业和渔业的出口企业自 2025 年 3 月 1 日起，把 100% 的出口外汇收入存入印尼境内专户至少 12 个月（此前为 30%、3 个月）。2026 年政府两次修订：政府条例 2026 年第 2 号把存放限于国有银行，并限制换汇比例；政府条例 2026 年第 21 号自 2026 年 6 月 1 日起适用，要求非油气出口收汇 100% 存入国有银行 12 个月，油气为 30%、3 个月，并对符合条件的双边贸易安排下的矿产出口给予 30%、3 个月的例外。",
   "impactZh": [
    "在印尼的镍冶炼和材料项目大部分出口收入被锁定一年，营运资金压力上升",
    "项目融资和分红安排须重新设计"
   ],
   "batteryImpact": {
    "level": "none",
    "levelNote": "无直接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-03-01",
     "kind": "apply",
     "label": "100% 出口收汇留存 12 个月开始适用"
    },
    {
     "date": "2026-06-01",
     "kind": "amend",
     "label": "政府条例 2026 年第 21 号适用（双边安排市场 30% 例外）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://www.legal500.com/intelligence/indonesia/international-law/new-implementation-of-foreign-export-proceeds-government-regulation-no-21-of-2026-on-the-third-amendment-to-government-regulation-no-36-of-2023-on-foreign-exchange-from-export-proceeds-from-natural-resources-business-management-andor-processing-activities",
    "items": [
     {
      "date": "2025-03-01",
      "lane": "id",
      "text": "100% 出口收汇留存 12 个月开始适用"
     },
     {
      "date": "2026-06-01",
      "lane": "id",
      "text": "政府条例 2026 年第 21 号适用（双边安排市场 30% 例外）"
     }
    ],
    "outlook": "2025-03-01 起非油气自然资源出口收汇 100% 境内留存 12 个月；政府条例 2026 年第 21 号自 2026-06-01 起：须存国有银行，油气 30%、3 个月，双边贸易安排下的矿产出口可降至 30%、3 个月"
   }
  },
  {
   "id": "id-eu-cepa",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-trade",
    "ref": "印尼—欧盟全面经济伙伴关系协定（IEU-CEPA）",
    "status": "draft",
    "url": "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/indonesia_en",
    "statusNote": "2026-11-21 签署；欧洲议会 2026 年 12 月全会已表决同意，临时适用日期尚未公布，全面生效还需理事会缔结和印尼国内批准",
    "basis": "双边自由贸易协定"
   },
   "nameZh": "印尼—欧盟全面经济伙伴关系协定（IEU-CEPA）",
   "shortZh": "印尼—欧盟 CEPA",
   "category": "id",
   "relevance": "core",
   "tags": [
    "自贸协定",
    "原产地规则",
    "镍",
    "电动车"
   ],
   "summaryZh": "印尼与欧盟 2025 年 9 月结束全面经济伙伴关系协定谈判，理事会 2026 年 11 月 18 日授权签署，双方 11 月 21 日在布鲁塞尔签署协定和投资保护协定。协定将取消约 98.5% 的关税细目，并涉及原材料贸易和投资。对欧盟而言，获得印尼镍等关键原材料是重要目标；对在印尼投资的企业而言，满足原产地规则的电池材料、电池和电动车出口欧盟可享受关税优惠。欧洲议会已在 2026 年 12 月全会表决同意，下一步是理事会正式缔结和印尼国内批准，生效日期尚未确定。",
   "impactZh": [
    "在印尼生产、满足原产地规则的电池材料和电池出口欧盟可能享受关税优惠",
    "原产地规则对中国原料和中间品的容忍度决定实际受益程度"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "印尼产电池出口欧盟的关税条件可能改善",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-11-18",
     "kind": "adopt",
     "label": "理事会授权签署和临时适用"
    },
    {
     "date": "2026-11-21",
     "kind": "adopt",
     "label": "协定在布鲁塞尔签署"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://euronews.com/2026/11/21/european-union-and-indonesia-sign-free-trade-deal-after-decade-of-talks",
    "items": [
     {
      "date": "2026-11-18",
      "lane": "id",
      "text": "理事会授权签署和临时适用"
     },
     {
      "date": "2026-11-21",
      "lane": "id",
      "text": "协定在布鲁塞尔签署"
     }
    ],
    "outlook": "2026-11-21 签署；欧洲议会 2026 年 12 月全会已表决同意，临时适用日期尚未公布，全面生效还需理事会缔结和印尼国内批准"
   }
  },
  {
   "id": "id-solar-100gw",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "100 GW 光伏计划总统条例（草案）",
    "status": "draft",
    "url": "https://ecobiz.asia/indonesia-finalizes-draft-presidential-regulation-for-100-gwp-solar-power-programme/",
    "statusNote": "据媒体报道能矿部长已于 2026 年 12 月签署条例草案，待总统签发（具体签署日期待核实）",
    "basis": "政府村级光伏加储能计划"
   },
   "nameZh": "印尼 100 GW 光伏计划（含村级光储）",
   "shortZh": "印尼 100 GW 光伏计划",
   "category": "id",
   "relevance": "core",
   "tags": [
    "光伏",
    "储能",
    "村级合作社",
    "电网"
   ],
   "summaryZh": "印尼政府计划到 2029 年前后建设约 100 GW 光伏：约 80 GW 为配套电池储能的分布式村级光伏（由“红白合作社”运营，据报道配套约 320 GWh 电池），约 20 GW 为集中式光伏。据媒体报道，能矿部长已于 2026 年 12 月签署计划的总统条例草案，待总统签发。独立储能的监管框架仍不完善。",
   "impactZh": [
    "若落地，将是东南亚规模最大的光储需求之一",
    "资金来源、本地含量要求和招标方式尚不明确"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "潜在储能电芯需求巨大",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "印尼政府（JDIH / ESDM）",
    "url": "https://ecobiz.asia/indonesia-finalizes-draft-presidential-regulation-for-100-gwp-solar-power-programme/",
    "items": [],
    "outlook": "据媒体报道能矿部长已于 2026 年 12 月签署条例草案，待总统签发（具体签署日期待核实）"
   }
  },
  {
   "id": "vn-auto-parts",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "政府第 26/2023/NĐ-CP 号议定（汽车零部件优惠关税）",
    "status": "adopted",
    "url": "https://thuvienphapluat.vn/van-ban/EN/Xuat-nhap-khau/Decree-26-2023-ND-CP-Schedule-of-Preferential-Export-Import-Tariffs/570099/tieng-anh.aspx",
    "statusNote": "对达到产量条件的本地汽车制造商零部件进口 0% 关税，适用至 2027-12-31；2025-07-08 起按实际产量退税；拟延至 2032 年",
    "basis": "进出口税则及汽车零部件 0% 关税计划"
   },
   "nameZh": "越南汽车零部件进口 0% 关税计划（本地生产条件）",
   "shortZh": "越南汽车零部件 0% 关税",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "进口关税",
    "本地组装",
    "零部件"
   ],
   "summaryZh": "越南对在本国生产、组装汽车的企业进口国内尚不能生产的零部件给予 0% 进口关税（税目 98.49），条件是企业达到规定的最低产量等要求，该计划适用至 2027 年 12 月 31 日。财政部已起草修订，拟延长至 2032 年，尚未通过。整车进口关税较高，越南以零部件关税优惠鼓励本地组装（CKD）。",
   "impactZh": [
    "在越组装电动车可降低零部件进口成本，但须满足产量门槛",
    "2027 年后是否延长影响在越组装项目的长期成本"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "电池包作为零部件进口的税负受此影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-08",
     "kind": "amend",
     "label": "第 199/2025/NĐ-CP 号议定生效：按实际产量退税"
    },
    {
     "date": "2027-12-31",
     "kind": "deadline",
     "label": "汽车零部件 0% 关税计划到期（拟延至 2032 年，未定）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://thuvienphapluat.vn/van-ban/EN/Xuat-nhap-khau/Decree-26-2023-ND-CP-Schedule-of-Preferential-Export-Import-Tariffs/570099/tieng-anh.aspx",
    "items": [
     {
      "date": "2025-07-08",
      "lane": "id",
      "text": "第 199/2025/NĐ-CP 号议定生效：按实际产量退税"
     }
    ],
    "outlook": "对达到产量条件的本地汽车制造商零部件进口 0% 关税，适用至 2027-12-31；2025-07-08 起按实际产量退税；拟延至 2032 年"
   }
  },
  {
   "id": "vn-reg-fee",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "incentive",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "政府第 51/2025/NĐ-CP、第 202/2026/NĐ-CP 号议定",
    "status": "adopted",
    "url": "https://english.luatvietnam.vn/legal-updates/first-time-registration-fee-for-evs-remains-at-0-through-2030-892-109466-article.html",
    "statusNote": "纯电动汽车首次登记费 0% 延长至 2030-12-31",
    "basis": "车辆首次登记费（前置费）"
   },
   "nameZh": "越南纯电动汽车首次登记费减免",
   "shortZh": "越南电动车登记费减免",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "登记费",
    "购车激励",
    "纯电动"
   ],
   "summaryZh": "越南对纯电动汽车首次登记免收登记费（燃油车一般为车价的 10%–12%）。第 51/2025/NĐ-CP 号议定把 0% 费率延长至 2027 年 2 月 28 日；2026 年 6 月 8 日发布的第 202/2026/NĐ-CP 号议定于 2027 年 3 月 1 日生效，继续实行 0% 至 2030 年 12 月 31 日。该优惠不区分进口和本地生产。",
   "impactZh": [
    "2030 年前电动车在越南的购置成本优势持续",
    "不区分进口与本地生产，对中国品牌进口车型同样适用"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接带动动力电池需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2027-03-01",
     "kind": "apply",
     "label": "第 202/2026 号议定生效"
    },
    {
     "date": "2030-12-31",
     "kind": "deadline",
     "label": "电动车 0% 登记费到期"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://english.luatvietnam.vn/legal-updates/first-time-registration-fee-for-evs-remains-at-0-through-2030-892-109466-article.html",
    "items": [],
    "outlook": "纯电动汽车首次登记费 0% 延长至 2030-12-31"
   }
  },
  {
   "id": "vn-sct",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "incentive",
   "local": false,
   "act": {
    "kind": "nat-act",
    "ref": "《特别消费税法》（经第 03/2022/QH15 号、第 09/2026/QH16 号法律修订）",
    "status": "adopted",
    "url": "https://vnexpress.net/thue-tieu-thu-dac-biet-voi-xe-dien-duy-tri-3-den-het-2030-5066578.html",
    "statusNote": "第 09/2026/QH16 号法律已把 9 座及以下电动车 3% 延长至 2030-12-31，2031 年起 11%",
    "basis": "对电动汽车按座位数设定较低特别消费税率"
   },
   "nameZh": "越南电动汽车特别消费税",
   "shortZh": "越南电动车消费税",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "特别消费税",
    "电动车",
    "税率延长"
   ],
   "summaryZh": "越南对 9 座及以下纯电动汽车征收 3% 的特别消费税（燃油车按排量为 35%–150%），国会 2026 年 4 月 24 日通过第 09/2026/QH16 号法律，把低税率从原定的 2027 年 2 月底延长到 2030 年 12 月 31 日，2031 年 1 月 1 日起升至 11%（10 座至 16 座以下由 2% 升至 7%）。",
   "impactZh": [
    "原定 2027 年 3 月的涨税取消，3% 低税率维持到 2030 年底",
    "与燃油车相比电动车仍有明显税负优势"
   ],
   "batteryImpact": {
    "level": "none",
    "levelNote": "无直接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2031-01-01",
     "kind": "apply",
     "label": "9 座及以下电动车特别消费税由 3% 提高到 11%"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "越南国会第 09/2026/QH16 号法律（VnExpress 报道）",
    "url": "https://vnexpress.net/thue-tieu-thu-dac-biet-voi-xe-dien-duy-tri-3-den-het-2030-5066578.html",
    "items": [],
    "outlook": "9 座及以下电动车 3% 至 2030-12-31，2031 年起 11%"
   }
  },
  {
   "id": "vn-hanoi",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "env",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "政府总理第 20/CT-TTg 号指示",
    "status": "adopted",
    "url": "https://marketresearchvietnam.com/insights/articles/hanois-2026-petrol-motorbike-ban-inside-the-vietnam-electric-motorbike-transition",
    "statusNote": "2026-07-01 起在一环内部分街区试点分时段限行，未实行全面禁行",
    "basis": "治理城市空气污染的紧急措施"
   },
   "nameZh": "越南河内燃油摩托车限行（第 20/CT-TTg 号指示）",
   "shortZh": "河内燃油摩托限行",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "电动两轮车",
    "城市限行",
    "空气污染"
   ],
   "summaryZh": "越南政府总理 2025 年 7 月发布第 20/CT-TTg 号指示，要求河内自 2026 年 7 月 1 日起禁止燃油摩托车进入一环，2028 年扩大到二环并限制燃油汽车，2030 年扩大到三环。考虑到民生影响，河内 2025 年 12 月改为分阶段试点低排放区：2026 年 7 月 1 日起在一环内部分街区按时段限制燃油摩托车，并配套一环内免费公交和换车补贴。越南是全球摩托车保有量最大的国家之一，限行将持续带动电动两轮车和换电需求。",
   "impactZh": [
    "电动两轮车和小型动力电池需求有望快速增长",
    "换电和充电基础设施需求增加"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "带动两轮车电池需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-07-01",
     "kind": "apply",
     "label": "河内一环内部分街区试点分时段限行燃油摩托车"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://en.baochinhphu.vn/ha-noi-begins-restricting-fossil-fuel-vehicles-in-low-emission-zones-111260701094757196.htm",
    "items": [
     {
      "date": "2026-07-01",
      "lane": "vn",
      "text": "河内一环内部分街区试点分时段限行燃油摩托车"
     }
    ],
    "outlook": "2026-07-01 起在一环内部分街区试点分时段限行，未实行全面禁行"
   }
  },
  {
   "id": "vn-pdp8",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "政府总理第 768/QĐ-TTg 号决定（修订版第八个电力规划）",
    "status": "adopted",
    "url": "https://www.energy-storage.news/vietnams-path-from-zero-bess-deployments-to-meeting-ambitious-2030-energy-storage-targets/",
    "statusNote": "2030 年储能目标 10–16.3 GW；集中式光伏须配 10%、2 小时储能",
    "basis": "国家电力发展规划"
   },
   "nameZh": "越南修订版第八个电力规划（储能目标）",
   "shortZh": "越南电力规划 PDP8",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "储能",
    "电力规划",
    "光伏配储"
   ],
   "summaryZh": "越南 2025 年 4 月以第 768/QĐ-TTg 号决定批准修订版第八个电力规划，把 2030 年电池储能目标从原规划的 300 MW 提高到 10,000–16,300 MW，并要求集中式光伏项目配套不低于装机 10%、时长至少 2 小时的储能。截至 2025 年初越南已投运储能不足 100 MW，多个项目进展缓慢。",
   "impactZh": [
    "2030 年前越南储能需求可达十几吉瓦",
    "光伏配储要求带来稳定的储能系统需求"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "储能电芯需求增长",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-04-15",
     "kind": "adopt",
     "label": "第 768/QĐ-TTg 号决定批准修订版 PDP8"
    },
    {
     "date": "2030-12-31",
     "kind": "deadline",
     "label": "储能装机目标 10–16.3 GW"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://www.energy-storage.news/vietnams-path-from-zero-bess-deployments-to-meeting-ambitious-2030-energy-storage-targets/",
    "items": [
     {
      "date": "2025-04-15",
      "lane": "vn",
      "text": "第 768/QĐ-TTg 号决定批准修订版 PDP8"
     }
    ],
    "outlook": "2030 年储能目标 10–16.3 GW；集中式光伏须配 10%、2 小时储能"
   }
  },
  {
   "id": "vn-bess-tariff",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "工贸部第 62/2025/TT-BCT 号通知",
    "status": "adopted",
    "url": "https://arcusenergyasia.com/resources/regulations/circular-62",
    "statusNote": "2026-01-26 生效，独立储能实行容量加电量两部制电价",
    "basis": "独立储能电站电价确定方法"
   },
   "nameZh": "越南独立储能两部制电价（第 62/2025 号通知）",
   "shortZh": "越南储能两部制电价",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "独立储能",
    "两部制电价",
    "收益机制"
   ],
   "summaryZh": "工贸部第 62/2025/TT-BCT 号通知于 2026 年 1 月 26 日生效，规定接入 110 kV 及以上电网、10 MW 以上独立电池储能电站的电价方法，采用容量电价加电量电价的两部制结构，使越南成为东盟中较早为独立储能建立正式收益机制的国家。电价每年审批，调度和辅助服务机制仍不完善。",
   "impactZh": [
    "独立储能有了可测算的收益来源，项目融资可行性提高",
    "电价每年审批带来不确定性"
   ],
   "batteryImpact": {
    "level": "none",
    "levelNote": "无直接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-01-26",
     "kind": "apply",
     "label": "第 62/2025/TT-BCT 号通知生效"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://arcusenergyasia.com/resources/regulations/circular-62",
    "items": [
     {
      "date": "2026-01-26",
      "lane": "vn",
      "text": "第 62/2025/TT-BCT 号通知生效"
     }
    ],
    "outlook": "2026-01-26 生效，独立储能实行容量加电量两部制电价"
   }
  },
  {
   "id": "vn-dppa",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "政府第 57/2025/NĐ-CP、58/2025/NĐ-CP 号议定",
    "status": "adopted",
    "url": "https://www.vietnam-briefing.com/news/vietnam-renewable-energy-decree-57.html/",
    "statusNote": "2026-06-26 第 243/2026 号议定生效：屋顶光伏余电上网上限提高到 50%，直购电价可协商",
    "basis": "直购电（DPPA）和屋顶光伏自发自用机制"
   },
   "nameZh": "越南直购电与屋顶光伏自用机制",
   "shortZh": "越南直购电 DPPA",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "直购电",
    "屋顶光伏",
    "工商业储能"
   ],
   "summaryZh": "第 57/2025/NĐ-CP 号议定（2025 年 3 月 3 日）建立直购电机制，允许可再生能源发电企业通过专线或国家电网直接向大用户售电；第 58/2025/NĐ-CP 号议定规范屋顶光伏自发自用，余电上网上限 20%。2026 年 6 月 26 日的第 243/2026/NĐ-CP 号议定即日生效，把余电上网上限提高到实际发电量的 50%，允许光伏充电的储能放电计入余电，并放开直购电价由买卖双方协商。机制有利于工业园区光伏加储能项目。",
   "impactZh": [
    "工业园区外资工厂（含中国企业）可直接采购绿电",
    "屋顶光伏配储需求增加"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "在越工厂可用绿电降低碳足迹",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-03-03",
     "kind": "adopt",
     "label": "第 57/2025/NĐ-CP 号议定发布"
    },
    {
     "date": "2026-06-26",
     "kind": "amend",
     "label": "第 243/2026/NĐ-CP 号议定生效（余电上网 50%）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://www.vietnam-briefing.com/news/vietnam-renewable-energy-decree-57.html/",
    "items": [
     {
      "date": "2025-03-03",
      "lane": "vn",
      "text": "第 57/2025/NĐ-CP 号议定发布"
     },
     {
      "date": "2026-06-26",
      "lane": "id",
      "text": "第 243/2026/NĐ-CP 号议定生效（余电上网 50%）"
     }
    ],
    "outlook": "2026-06-26 第 243/2026 号议定生效：屋顶光伏余电上网上限提高到 50%，直购电价可协商"
   }
  },
  {
   "id": "vn-epr",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "env",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "《环境保护法（2020）》及政府第 110/2026/NĐ-CP 号议定",
    "status": "adopted",
    "url": "https://en.vneconomy.vn/vietnam-sets-mandatory-recycling-rates-for-products-and-packaging.htm",
    "statusNote": "第 110/2026 号议定 2026-05-25 施行：其他充电电池回收率 8%，车用锂电池暂为 0%",
    "basis": "《环境保护法（2020）》生产者责任延伸"
   },
   "nameZh": "越南生产者责任延伸（含电池回收义务）",
   "shortZh": "越南电池 EPR",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "生产者责任延伸",
    "电池回收",
    "进口商义务"
   ],
   "summaryZh": "根据《环境保护法（2020）》，在越南生产或进口电池等产品的企业须按法定回收率组织回收，或向越南环境保护基金缴纳回收资助，电池类义务自 2024 年起适用。2026 年 4 月 1 日发布、5 月 25 日施行的第 110/2026/NĐ-CP 号议定整合生产者责任延伸规定，确定强制回收率：铅酸电池 12%，其他蓄电池和充电电池 8%，车用锂电池和镍氢电池暂为 0%。年度相关产品收入低于 300 亿越南盾的企业可豁免。",
   "impactZh": [
    "向越南出口电池和含电池产品须由进口商履行回收义务",
    "在越生产电池的企业须建立回收或缴费安排"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电池进口和生产须履行 EPR",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-01-01",
     "kind": "apply",
     "label": "电池类产品回收义务开始适用"
    },
    {
     "date": "2025-01-06",
     "kind": "amend",
     "label": "第 05/2025/NĐ-CP 号议定修订"
    },
    {
     "date": "2026-05-25",
     "kind": "apply",
     "label": "第 110/2026/NĐ-CP 号议定施行，确定各类回收率"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://en.vneconomy.vn/vietnam-sets-mandatory-recycling-rates-for-products-and-packaging.htm",
    "items": [
     {
      "date": "2024-01-01",
      "lane": "vn",
      "text": "电池类产品回收义务开始适用"
     },
     {
      "date": "2025-01-06",
      "lane": "vn",
      "text": "第 05/2025/NĐ-CP 号议定修订"
     },
     {
      "date": "2026-05-25",
      "lane": "id",
      "text": "第 110/2026/NĐ-CP 号议定施行，确定各类回收率"
     }
    ],
    "outlook": "第 110/2026 号议定 2026-05-25 施行：其他充电电池回收率 8%，车用锂电池暂为 0%"
   }
  },
  {
   "id": "vn-rare-earth",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "minerals",
   "local": true,
   "act": {
    "kind": "nat-act",
    "ref": "《地质与矿产法》修订（2025 年 12 月通过）",
    "status": "adopted",
    "url": "https://e.vnexpress.net/news/news/environment/vietnam-bans-raw-rare-earth-export-in-new-mineral-law-4992790.html",
    "statusNote": "2026-01-01 起禁止原矿出口；允许深加工产品出口的议定草案已公布纯度标准，尚未发布",
    "basis": "稀土列为国家严格管控的战略矿产"
   },
   "nameZh": "越南禁止稀土原矿出口",
   "shortZh": "越南稀土原矿出口禁令",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "稀土",
    "出口禁令",
    "下游加工"
   ],
   "summaryZh": "越南国会 2025 年 12 月 11 日通过《地质与矿产法》修订，2026 年 1 月 1 日起禁止出口稀土原矿，并把稀土置于国家严格管控之下。工贸部起草的配套议定拟只允许出口分离氧化物、金属、合金、合金粉末和永磁体；2026 年 11 月公布的草案要求分离氧化物稀土总量一般不低于 99%（氧化铈 98%），矿石、精矿和中间产品仍禁止出口。议定尚未正式发布。越南目前缺乏可规模化生产高纯氧化物的工厂。",
   "impactZh": [
    "从越南采购稀土原料须转向采购加工产品或在越投资分离",
    "越南可能成为稀土加工的新竞争者"
   ],
   "batteryImpact": {
    "level": "none",
    "levelNote": "无直接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-11",
     "kind": "adopt",
     "label": "国会通过《地质与矿产法》修订"
    },
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "稀土原矿出口禁令生效"
    },
    {
     "date": "2026-11-18",
     "kind": "consult",
     "label": "稀土出口议定草案公布纯度标准"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://e.vnexpress.net/news/news/environment/vietnam-bans-raw-rare-earth-export-in-new-mineral-law-4992790.html",
    "items": [
     {
      "date": "2025-12-11",
      "lane": "vn",
      "text": "国会通过《地质与矿产法》修订"
     },
     {
      "date": "2026-01-01",
      "lane": "vn",
      "text": "稀土原矿出口禁令生效"
     },
     {
      "date": "2026-11-18",
      "lane": "id",
      "text": "稀土出口议定草案公布纯度标准"
     }
    ],
    "outlook": "2026-01-01 起禁止原矿出口；允许深加工产品出口的议定草案已公布纯度标准，尚未发布"
   }
  },
  {
   "id": "vn-isf",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "invest",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "政府第 182/2024/NĐ-CP 号议定（投资支持基金）",
    "status": "adopted",
    "url": "https://investmentpolicy.unctad.org/investment-policy-monitor/measures/4900/viet-nam-enacts-decree-establishing-investment-support-fund-for-high-tech-enterprises-products",
    "statusNote": "高科技项目资本 ≥12 万亿越南盾或年收入 ≥20 万亿越南盾可申请",
    "basis": "全球最低税实施后的投资补贴工具"
   },
   "nameZh": "越南投资支持基金（高科技项目现金补贴）",
   "shortZh": "越南投资支持基金",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "投资补贴",
    "高科技",
    "全球最低税"
   ],
   "summaryZh": "越南实施全球最低税后，于 2024 年 12 月 31 日以第 182/2024/NĐ-CP 号议定设立投资支持基金，以现金形式补贴符合条件的高科技企业和项目的研发、人才、固定资产等支出。门槛较高：高科技项目一般须资本不低于 12 万亿越南盾（约 4.7 亿美元）或年收入不低于 20 万亿越南盾（约 7.9 亿美元）。目前公开资料主要针对半导体和人工智能，电池项目是否适用须个案确认。",
   "impactZh": [
    "大型电池或材料项目可争取现金补贴，部分抵消全球最低税影响",
    "门槛高，主要适合大型投资"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "大型电芯项目可评估申请",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-12-31",
     "kind": "adopt",
     "label": "第 182/2024/NĐ-CP 号议定发布"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "越南政府（chinhphu.vn）",
    "url": "https://investmentpolicy.unctad.org/investment-policy-monitor/measures/4900/viet-nam-enacts-decree-establishing-investment-support-fund-for-high-tech-enterprises-products",
    "items": [
     {
      "date": "2024-12-31",
      "lane": "vn",
      "text": "第 182/2024/NĐ-CP 号议定发布"
     }
    ],
    "outlook": "高科技项目资本 ≥12 万亿越南盾或年收入 ≥20 万亿越南盾可申请"
   }
  },
  {
   "id": "th-ev35",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "EV 3.5 电动车促进措施（国家电动车政策委员会）",
    "status": "adopted",
    "url": "https://www.boi.go.th/upload/content/PR168_2568EN.pdf",
    "statusNote": "2026 年起须按进口量 2 倍本地生产，2027 年 3 倍；出口车按 1.5 辆计",
    "basis": "2024–2027 年电动车补贴、减税与本地生产义务"
   },
   "nameZh": "泰国 EV 3.5 电动车补贴与本地生产义务",
   "shortZh": "泰国 EV 3.5",
   "category": "th",
   "relevance": "core",
   "tags": [
    "购车补贴",
    "本地生产义务",
    "消费税",
    "进口配额"
   ],
   "summaryZh": "EV 3.5 是泰国 2024–2027 年的电动车促进措施：对符合条件的纯电动车给予购车补贴、2% 消费税和整车进口关税减免（2024–2025 年最高减 40%），条件是车企在泰国本地生产电动车以“补偿”进口：2026 年须本地生产进口量的 2 倍，2027 年 3 倍。2025 年 11 月政策委员会调整：EV 3.5 本地生产车辆登记期限延至 2028 年 1 月；补贴发放与本地生产进度挂钩，产量不足将暂停发放；出口车辆按 1.5 辆计入本地生产义务；允许与其他企业合作完成义务。",
   "impactZh": [
    "中国车企（比亚迪、长城、上汽、广汽埃安、长安等）已在泰设厂，须按 2 倍、3 倍完成本地生产",
    "出口按 1.5 倍计，推动泰国成为面向东盟、澳洲等市场的出口基地",
    "补贴与产量挂钩，产能过剩时价格战压力加大"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "本地整车生产带动电池本地化（见电芯计入规则）",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-01-01",
     "kind": "apply",
     "label": "EV 3.5 开始实施"
    },
    {
     "date": "2025-11-25",
     "kind": "amend",
     "label": "政策委员会调整 EV 3/3.5（出口按 1.5 倍、补贴与产量挂钩）"
    },
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "本地生产须达进口量 2 倍"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "本地生产须达进口量 3 倍"
    },
    {
     "date": "2028-01-31",
     "kind": "deadline",
     "label": "EV 3.5 本地生产车辆登记截止"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "泰国 BOI / 政府",
    "url": "https://www.boi.go.th/upload/content/PR168_2568EN.pdf",
    "items": [
     {
      "date": "2024-01-01",
      "lane": "th",
      "text": "EV 3.5 开始实施"
     },
     {
      "date": "2025-11-25",
      "lane": "th",
      "text": "政策委员会调整 EV 3/3.5（出口按 1.5 倍、补贴与产量挂钩）"
     },
     {
      "date": "2026-01-01",
      "lane": "th",
      "text": "本地生产须达进口量 2 倍"
     }
    ],
    "outlook": "2026 年起须按进口量 2 倍本地生产，2027 年 3 倍；出口车按 1.5 辆计"
   }
  },
  {
   "id": "th-cells",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "国家电动车政策委员会关于进口电芯计入本地含量的决议",
    "status": "adopted",
    "url": "https://www.boi.go.th/upload/content/PR168_2568EN.pdf",
    "statusNote": "进口电芯计入本地含量的过渡期已于 2026-06-30 结束，未见再次延长",
    "basis": "EV 3 / EV 3.5 本地含量要求的配套规则"
   },
   "nameZh": "泰国进口电芯计入本地含量的过渡规则",
   "shortZh": "泰国电芯本地化规则",
   "category": "th",
   "relevance": "core",
   "tags": [
    "电芯",
    "本地含量",
    "过渡期"
   ],
   "summaryZh": "泰国电动车补贴要求车辆满足本地含量，此前允许把进口电芯计入本地含量作为过渡。2025 年 11 月 25 日政策委员会决定把这一安排延长 6 个月至 2026 年 6 月 30 日，但自 2026 年 1 月 1 日起可计入的进口电芯价值上限从车辆出厂价的 15% 降至 10%，申请企业须提交明确的本地采购计划。过渡期结束后，车企须使用泰国本地生产的电芯才能满足相关要求，后续安排以政策委员会和消费税厅的正式文件为准。",
   "impactZh": [
    "2026 年下半年起在泰车企对本地电芯的需求明显上升",
    "已在泰投资电芯的中国电池企业（如欣旺达）获得优势"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "直接决定在泰电芯需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [
     "BOI 统计电池电芯和电池包投资占电动车产业链获批投资最大份额（26.4 亿美元）"
    ],
    "actions": [
     "评估在泰电芯产能能否覆盖车企 2026 年后的需求"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "可计入的进口电芯价值上限降至出厂价 10%"
    },
    {
     "date": "2026-06-30",
     "kind": "deadline",
     "label": "进口电芯计入本地含量的过渡期结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "泰国 BOI / 政府",
    "url": "https://www.boi.go.th/upload/content/PR168_2568EN.pdf",
    "items": [
     {
      "date": "2026-01-01",
      "lane": "th",
      "text": "可计入的进口电芯价值上限降至出厂价 10%"
     },
     {
      "date": "2026-06-30",
      "lane": "th",
      "text": "进口电芯计入本地含量的过渡期结束"
     }
    ],
    "outlook": "进口电芯计入本地含量的过渡期已于 2026-06-30 结束，未见再次延长"
   }
  },
  {
   "id": "th-excise",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-policy",
    "ref": "车辆消费税结构调整（原则同意）",
    "status": "draft",
    "url": "https://www.boi.go.th/upload/content/PR153_2569EN.pdf",
    "statusNote": "内阁 2026-11-03 批准：无本地生产的进口纯电/增程车消费税 2027-01-01 起升至 35%；分档细则待定",
    "basis": "国家电动车政策委员会 2026-09-10 会议"
   },
   "nameZh": "泰国车辆消费税按本地增值分档改革",
   "shortZh": "泰国消费税分档改革",
   "category": "th",
   "relevance": "core",
   "tags": [
    "消费税",
    "本地增值",
    "进口车"
   ],
   "summaryZh": "2026 年 1–7 月纯电、混动和插混车型占泰国新车销量的 55%。2026 年 9 月 10 日，国家电动车政策委员会原则同意按车企在泰国创造的经济价值分档征收车辆消费税。11 月 3 日内阁批准第一步：2027 年 1 月 1 日起，在泰国没有生产、不使用本地零部件的进口纯电动车消费税由 10% 升至 35%，增程式电动车由 15% 升至 35%；在泰国生产的电动车维持 2%。已有泰国工厂的车企进口车型的配额安排和其余档位税率尚未最终确定。",
   "impactZh": [
    "没有泰国工厂的品牌进口成本将上升",
    "关键电子部件（电池、电驱、电控）本地化程度决定最低税率",
    "混动和插混同样纳入，体现泰国“多技术路线”定位"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电池本地化有助车企进入最低税档",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-09-10",
     "kind": "adopt",
     "label": "国家电动车政策委员会原则同意消费税分档改革"
    },
    {
     "date": "2026-11-03",
     "kind": "adopt",
     "label": "内阁批准进口电动车消费税升至 35%"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "无本地生产的进口电动车 35% 消费税生效"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "泰国 BOI / 政府",
    "url": "https://www.nationthailand.com/business/automobile/40073054",
    "items": [
     {
      "date": "2026-09-10",
      "lane": "th",
      "text": "国家电动车政策委员会原则同意消费税分档改革"
     },
     {
      "date": "2026-11-03",
      "lane": "id",
      "text": "内阁批准进口电动车消费税升至 35%"
     }
    ],
    "outlook": "内阁 2026-11-03 批准：无本地生产的进口纯电/增程车消费税 2027-01-01 起升至 35%；分档细则待定"
   }
  },
  {
   "id": "th-boi",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "invest",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "BOI 电池及电动车产业链投资促进",
    "status": "adopted",
    "url": "https://www.boi.go.th/upload/content/PR153_2569EN.pdf",
    "statusNote": "截至 2026-08-31 电动车产业链获批 189 个项目、45.9 亿美元，电池电芯和电池包占 26.4 亿美元",
    "basis": "《投资促进法》下的税收优惠和非税优惠"
   },
   "nameZh": "泰国 BOI 电池与电动车产业链投资优惠",
   "shortZh": "泰国 BOI 电池投资优惠",
   "category": "th",
   "relevance": "core",
   "tags": [
    "投资优惠",
    "企业所得税减免",
    "电芯",
    "储能"
   ],
   "summaryZh": "泰国投资促进委员会（BOI）对电池、电动车及关键零部件项目给予企业所得税减免、机器和原料进口关税减免以及外籍人员、土地等非税优惠；电芯等高附加值环节可获最高档优惠（据报道企业所得税最长免征 8 年，待核实）。据 BOI 2026 年 9 月发布的数据，截至 2026 年 8 月 31 日电动车产业链累计获批 189 个项目、45.9 亿美元，其中电池电芯和电池包 26.4 亿美元，纯电动车组装 11.7 亿美元，核心零部件 3.8 亿美元。",
   "impactZh": [
    "泰国对中国电池和整车投资持开放态度，审批相对透明",
    "电芯和电池包已成为 BOI 获批投资最大的环节"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "在泰电芯、电池包投资可获最高档优惠",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "结合 EV 3.5 电芯规则评估在泰电芯项目"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-08-31",
     "kind": "info",
     "label": "BOI 统计：电动车产业链获批 45.9 亿美元"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "泰国 BOI / 政府",
    "url": "https://www.boi.go.th/upload/content/PR153_2569EN.pdf",
    "items": [
     {
      "date": "2026-08-31",
      "lane": "th",
      "text": "BOI 统计：电动车产业链获批 45.9 亿美元"
     }
    ],
    "outlook": "截至 2026-08-31 电动车产业链获批 189 个项目、45.9 亿美元，电池电芯和电池包占 26.4 亿美元"
   }
  },
  {
   "id": "th-acfta",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-trade",
    "ref": "中国—东盟自由贸易协定（ACFTA）",
    "status": "adopted",
    "url": "https://asean.org/our-communities/economic-community/integration-with-global-markets/asean-china-economic-relation/",
    "statusNote": "满足原产地规则的中国产电动车进口泰国适用零关税",
    "basis": "区域自由贸易协定，原产地证书 Form E"
   },
   "nameZh": "中国—东盟自贸协定下电动车进口泰国零关税",
   "shortZh": "中国—东盟自贸协定（泰国）",
   "category": "th",
   "relevance": "core",
   "tags": [
    "自贸协定",
    "零关税",
    "原产地规则"
   ],
   "summaryZh": "根据中国—东盟自由贸易协定，满足原产地规则（区域价值成分一般不低于 40%）并持 Form E 原产地证书的中国产纯电动车进口泰国可适用零关税，这是中国品牌电动车迅速进入泰国市场的基础。泰国在此基础上用 EV 3.0/3.5 的本地生产义务和即将调整的消费税结构，引导车企从进口转向本地生产。",
   "impactZh": [
    "关税本身不是障碍，进入泰国的约束主要来自本地生产义务和消费税",
    "泰国产电动车出口其他东盟国家也可享受区域内零关税"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "电池进口同样可适用优惠关税",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2010-01-01",
     "kind": "apply",
     "label": "中国—东盟自贸区全面建成，大部分商品零关税"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "泰国 BOI / 政府",
    "url": "https://asean.org/our-communities/economic-community/integration-with-global-markets/asean-china-economic-relation/",
    "items": [
     {
      "date": "2010-01-01",
      "lane": "th",
      "text": "中国—东盟自贸区全面建成，大部分商品零关税"
     }
    ],
    "outlook": "满足原产地规则的中国产电动车进口泰国适用零关税"
   }
  },
  {
   "id": "th-pdp",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "泰国电力发展规划（PDP 2026）草案",
    "status": "draft",
    "url": "https://www.eppo.go.th/",
    "statusNote": "PDP 2026 草案 2026-09 公众咨询，2037 年前规划电池储能 14.5 GW；尚未获最终批准",
    "basis": "能源政策与规划办公室编制的长期电力规划"
   },
   "nameZh": "泰国电力发展规划草案（储能目标）",
   "shortZh": "泰国电力规划 PDP",
   "category": "th",
   "relevance": "core",
   "tags": [
    "储能",
    "电力规划",
    "可再生能源"
   ],
   "summaryZh": "泰国新一轮电力发展规划草案（PDP 2026，覆盖 2026–2050 年）于 2026 年 9 月 8 日起公众咨询，第一阶段（2026–2037 年）规划新增约 50.9 GW 电源，其中电池储能 14,500 MW，高于此前 PDP 2024 草案的 10,485 MW/26,010 MWh。规划尚待国家能源政策委员会和内阁批准。泰国目前尚无完整的独立储能监管框架，储能项目主要通过泰国发电局招标或可再生能源配储购电协议实施。",
   "impactZh": [
    "规划获批后将带来十吉瓦级储能需求",
    "收益机制不完善，近期需求集中在光伏配储项目"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-09-08",
     "kind": "consult",
     "label": "PDP 2026 草案公众咨询"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "泰国 BOI / 政府",
    "url": "https://www.nationthailand.com/business/banking-finance/40070547",
    "items": [
     {
      "date": "2026-09-08",
      "lane": "id",
      "text": "PDP 2026 草案公众咨询"
     }
    ],
    "outlook": "PDP 2026 草案 2026-09 公众咨询，2037 年前规划电池储能 14.5 GW；尚未获最终批准"
   }
  },
  {
   "id": "th-dppa",
   "oeil": "",
   "jurisdiction": "th",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "直接购电（Direct PPA）扩大试点",
    "status": "draft",
    "url": "https://www.nationthailand.com/news/policy/40070398",
    "statusNote": "2026-07-15 原则同意从数据中心扩大到其他需要绿电的行业，实施细则待定",
    "basis": "国家能源政策委员会决议，经第三方电网接入"
   },
   "nameZh": "泰国直接购电（Direct PPA）扩大",
   "shortZh": "泰国直购电",
   "category": "th",
   "relevance": "core",
   "tags": [
    "直购电",
    "绿电",
    "工业用户"
   ],
   "summaryZh": "泰国国家能源政策委员会 2026 年 7 月 15 日原则同意，把经第三方电网接入的直接购电机制从最初的数据中心扩大到其他需要清洁电力的行业。实施仍取决于监管和电网接入规则的完善。对在泰出口型制造企业而言，直购绿电有助于降低产品碳足迹，满足欧盟电池法等碳足迹要求。",
   "impactZh": [
    "在泰电池和整车工厂可更方便采购绿电",
    "有助于满足欧盟碳足迹声明等出口要求"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "降低在泰电池生产碳足迹",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-07-15",
     "kind": "adopt",
     "label": "国家能源政策委员会原则同意扩大直购电"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "泰国 BOI / 政府",
    "url": "https://www.nationthailand.com/news/policy/40070398",
    "items": [
     {
      "date": "2026-07-15",
      "lane": "th",
      "text": "国家能源政策委员会原则同意扩大直购电"
     }
    ],
    "outlook": "2026-07-15 原则同意从数据中心扩大到其他需要绿电的行业，实施细则待定"
   }
  },
  /* ================= 美国 ================= */
  {
   "id": "us-feoc-45x",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-act",
    "ref": "《国内税收法》第 45X 条（经 2025 年《大而美法案》修订）",
    "status": "adopted",
    "url": "https://www.whitecase.com/insight-alert/notice-2026-15-guidance-regarding-prohibited-foreign-entity-rules",
    "statusNote": "IRS 第 2026-15 号通知（2026-02-12）给出材料协助成本比例算法；正式条例尚未发布",
    "basis": "先进制造生产税收抵免；2025 年 7 月 4 日法案增加“受禁外国实体”限制"
   },
   "nameZh": "美国 45X 先进制造税收抵免的受禁外国实体（FEOC）限制",
   "shortZh": "美国 45X 与 FEOC 限制",
   "category": "us",
   "relevance": "core",
   "tags": [
    "税收抵免",
    "受禁外国实体",
    "电池组件",
    "材料协助"
   ],
   "summaryZh": "45X 按产量给在美国生产的电芯（35 美元/kWh）、电池模组（10 美元/kWh）和电极活性材料（成本的 10%）等发放税收抵免。2025 年《大而美法案》规定：自 2026 纳税年度起，“特定外国实体”（含中国政府控制或列入相关清单的企业）不得申领；“受外国影响实体”（含被中国实体有效控制、或向其支付许可费并让渡关键控制权的企业）也不得申领；电池组件中来自受禁外国实体的材料成本占比须低于门槛，即“材料协助成本比例”2026 年不低于 60%，此后逐年提高，2030 年起不低于 85%（中间年份以法条为准）。IRS 第 2026-15 号通知给出了计算方法和临时安全港。",
   "impactZh": [
    "中国电池企业在美独资或控股工厂基本无法申领 45X",
    "技术许可模式（如中企授权美国车企生产 LFP 电芯）须满足“有效控制”测试，条款设计决定能否拿到抵免",
    "美国电池厂采购中国正负极材料会拉低材料协助成本比例，压缩中国材料企业的对美供应"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "直接决定在美电池工厂能否获得每 kWh 35 美元的抵免",
    "segments": [
     "电芯",
     "模组",
     "电极材料"
    ],
    "compliance": [
     "许可合同须避免让渡供应、技术或运营的“有效控制”",
     "按 IRS 第 2026-15 号通知计算并留存材料协助成本比例"
    ],
    "access": [
     "中国企业控股的美国工厂不能申领",
     "中国材料占比高的组件不能申领"
    ],
    "support": [],
    "actions": [
     "评估在美合作项目的股权和许可结构",
     "跟踪 FEOC 正式条例"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-04",
     "kind": "adopt",
     "label": "《大而美法案》签署，45X 增加受禁外国实体限制"
    },
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "受禁外国实体限制和材料协助门槛开始适用（电池组件 60%）"
    },
    {
     "date": "2026-02-12",
     "kind": "secondary",
     "label": "IRS 发布第 2026-15 号通知：材料协助成本比例算法和安全港"
    },
    {
     "date": "2030-01-01",
     "kind": "deadline",
     "label": "电池组件材料协助成本比例门槛升至 85%"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.whitecase.com/insight-alert/notice-2026-15-guidance-regarding-prohibited-foreign-entity-rules",
    "items": [
     {
      "date": "2025-07-04",
      "lane": "us",
      "text": "《大而美法案》签署，45X 增加受禁外国实体限制"
     },
     {
      "date": "2026-01-01",
      "lane": "us",
      "text": "受禁外国实体限制和材料协助门槛开始适用（电池组件 60%）"
     },
     {
      "date": "2026-02-12",
      "lane": "us",
      "text": "IRS 发布第 2026-15 号通知：材料协助成本比例算法和安全港"
     }
    ],
    "outlook": "IRS 第 2026-15 号通知（2026-02-12）给出材料协助成本比例算法；正式条例尚未发布"
   }
  },
  {
   "id": "us-48e-storage",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "energy",
   "local": true,
   "act": {
    "kind": "nat-act",
    "ref": "《国内税收法》第 48E 条（清洁电力投资抵免，含储能）",
    "status": "adopted",
    "url": "https://www.mayerbrown.com/en/insights/publications/2026/02/irs-issues-interim-guidance-on-material-assistance-from-a-prohibited-foreign-entity",
    "statusNote": "2026 年开工的储能项目材料协助成本比例不低于 55%，此后每年提高 5 个百分点至 75%",
    "basis": "储能投资抵免保留至 2033 年后逐步退出，但增加受禁外国实体和材料协助要求"
   },
   "nameZh": "美国储能投资税收抵免（48E）的中国供应链限制",
   "shortZh": "美国 48E 储能抵免",
   "category": "us",
   "relevance": "core",
   "tags": [
    "储能",
    "投资抵免",
    "材料协助"
   ],
   "summaryZh": "2025 年《大而美法案》取消了风电和光伏的大部分抵免，但保留了储能的 48E 投资抵免（基础 30%，2033 年后逐步退出）。代价是供应链限制：2026 年起开工的储能项目，来自受禁外国实体的设备成本占比须足够低，“材料协助成本比例”2026 年不低于 55%，之后每年提高 5 个百分点，2030 年起不低于 75%；项目业主本身也不能是受禁外国实体。IRS 第 2026-15 号通知规定了计算方法，正式条例尚未发布。",
   "impactZh": [
    "使用中国电芯和系统的美国储能项目越来越难拿到 30% 抵免",
    "中国储能企业对美直接出口的价格优势被抵免差额抵消",
    "在美国或第三国组装、使用非中国电芯成为美国储能项目的主流方案"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "储能电芯是材料协助成本比例中占比最大的部分",
    "segments": [
     "储能电芯"
    ],
    "compliance": [],
    "access": [
     "中国电芯装入美国储能项目会显著拉低比例"
    ],
    "support": [],
    "actions": [
     "评估在美国以外、非受禁实体控股的产能供美方案"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-04",
     "kind": "adopt",
     "label": "《大而美法案》签署，48E 增加受禁外国实体限制"
    },
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "2026 年开工的储能项目须满足 55% 门槛"
    },
    {
     "date": "2026-02-12",
     "kind": "secondary",
     "label": "IRS 第 2026-15 号通知"
    },
    {
     "date": "2030-01-01",
     "kind": "deadline",
     "label": "储能门槛升至 75%"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.mayerbrown.com/en/insights/publications/2026/02/irs-issues-interim-guidance-on-material-assistance-from-a-prohibited-foreign-entity",
    "items": [
     {
      "date": "2025-07-04",
      "lane": "us",
      "text": "《大而美法案》签署，48E 增加受禁外国实体限制"
     },
     {
      "date": "2026-01-01",
      "lane": "us",
      "text": "2026 年开工的储能项目须满足 55% 门槛"
     },
     {
      "date": "2026-02-12",
      "lane": "us",
      "text": "IRS 第 2026-15 号通知"
     }
    ],
    "outlook": "2026 年开工的储能项目材料协助成本比例不低于 55%，此后每年提高 5 个百分点至 75%"
   }
  },
  {
   "id": "us-30d-end",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "incentive",
   "local": false,
   "act": {
    "kind": "nat-act",
    "ref": "《国内税收法》第 30D 条（已终止）",
    "status": "adopted",
    "url": "https://www.irs.gov/credits-deductions/credits-for-new-clean-vehicles-purchased-in-2023-or-after",
    "statusNote": "2025-09-30 后购买的车辆不再享受抵免",
    "basis": "清洁汽车购车抵免"
   },
   "nameZh": "美国电动车购车税收抵免（30D）终止",
   "shortZh": "美国 30D 购车抵免终止",
   "category": "us",
   "relevance": "core",
   "tags": [
    "购车补贴",
    "电动车需求"
   ],
   "summaryZh": "30D 曾为在北美组装、满足关键矿物和电池组件要求的新电动车提供最高 7,500 美元抵免，并排除含“受关注外国实体”电池组件和矿物的车型。2025 年《大而美法案》将其提前终止：2025 年 9 月 30 日之后购买的车辆不再享受。二手车（25E）和商用车（45W）抵免同日终止。",
   "impactZh": [
    "美国电动车需求增速放缓，车企放缓电池采购和工厂投资",
    "对中国电池企业的 FEOC 排除随 30D 一起失效，但 45X 的限制仍在"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "美国动力电池需求预期下调",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "下调北美动力电池需求预测"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-04",
     "kind": "adopt",
     "label": "《大而美法案》提前终止 30D"
    },
    {
     "date": "2025-09-30",
     "kind": "deadline",
     "label": "最后购车日期"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.irs.gov/credits-deductions/credits-for-new-clean-vehicles-purchased-in-2023-or-after",
    "items": [
     {
      "date": "2025-07-04",
      "lane": "us",
      "text": "《大而美法案》提前终止 30D"
     },
     {
      "date": "2025-09-30",
      "lane": "us",
      "text": "最后购车日期"
     }
    ],
    "outlook": "2025-09-30 后购买的车辆不再享受抵免"
   }
  },
  {
   "id": "us-301-china",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-trade",
    "ref": "《1974 年贸易法》第 301 条对华关税（2018 年起，2024 年四年期复审提高）",
    "status": "adopted",
    "url": "https://ustr.gov/about-us/policy-offices/press-office/press-releases/2024/september/ustr-finalizes-action-china-tariffs-following-statutory-four-year-review",
    "statusNote": "2026-01-01 起非电动车锂电池和天然石墨税率升至 25%；2026-05-06 启动第二次四年期复审，2026-10-07 决定继续实施 2018 年措施",
    "basis": "美国贸易代表办公室（USTR）对华 301 措施"
   },
   "nameZh": "美国对华 301 关税：电动车、电池、石墨和关键矿产",
   "shortZh": "美国对华 301 关税",
   "category": "us",
   "relevance": "core",
   "tags": [
    "关税",
    "电动车",
    "锂电池",
    "石墨"
   ],
   "summaryZh": "2024 年四年期复审后，对华 301 关税：电动车 100%（2024 年起），电动车用锂电池 25%（2024 年起），电池部件 25%（2024 年起），非电动车用锂电池（含储能）由 7.5% 提高到 25%（2026 年 1 月 1 日起），天然石墨和永磁体 25%（2026 年起），其他关键矿产 25%（2024 年起）。这些关税叠加在原有 301 关税和其他措施之上；2026 年 7 月起还叠加 12.5% 的强迫劳动 301 关税（见“美国新一轮 301 关税”）。2026 年 5 月 6 日启动第二次四年期复审（联邦公报 2026-08806），10 月 7 日决定继续实施 2018 年措施（2026-20510）。",
   "impactZh": [
    "中国储能电池对美出口成本 2026 年起明显上升",
    "中国电动车实际无法进入美国市场",
    "天然石墨和关键矿产关税推高美国电池厂从中国采购的成本"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "电芯和电池部件对美出口税负大幅提高",
    "segments": [
     "电芯",
     "电池包",
     "储能系统"
    ],
    "compliance": [],
    "access": [
     "储能电池 2026 年起 25%，叠加其他关税"
    ],
    "support": [],
    "actions": [
     "测算对美出口综合税负",
     "评估东南亚、墨西哥等第三国产能（注意原产地和反规避）"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-09-27",
     "kind": "adopt",
     "label": "USTR 公布四年期复审最终决定"
    },
    {
     "date": "2024-09-27",
     "kind": "apply",
     "label": "电动车 100%、电动车锂电池 25% 生效"
    },
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "非电动车锂电池、天然石墨、永磁体升至 25%"
    },
    {
     "date": "2026-05-06",
     "kind": "review",
     "label": "第二次四年期复审启动"
    },
    {
     "date": "2026-10-07",
     "kind": "adopt",
     "label": "决定继续实施 2018 年对华 301 措施"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://ustr.gov/about-us/policy-offices/press-office/press-releases/2024/september/ustr-finalizes-action-china-tariffs-following-statutory-four-year-review",
    "items": [
     {
      "date": "2024-09-27",
      "lane": "us",
      "text": "USTR 公布四年期复审最终决定"
     },
     {
      "date": "2024-09-27",
      "lane": "us",
      "text": "电动车 100%、电动车锂电池 25% 生效"
     },
     {
      "date": "2026-01-01",
      "lane": "us",
      "text": "非电动车锂电池、天然石墨、永磁体升至 25%"
     },
     {
      "date": "2026-05-06",
      "lane": "us",
      "text": "第二次四年期复审启动"
     },
     {
      "date": "2026-10-07",
      "lane": "us",
      "text": "决定继续实施 2018 年对华 301 措施"
     }
    ],
    "outlook": "2026-01-01 起非电动车锂电池和天然石墨税率升至 25%；2026-05-06 启动第二次四年期复审，2026-10-07 决定继续实施 2018 年措施"
   }
  },
  {
   "id": "us-301-global",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-trade",
    "ref": "强迫劳动 301 关税（2026-07-24 起）与产能过剩 301 调查（2026-12-03 拟议措施）",
    "status": "adopted",
    "url": "https://www.federalregister.gov/documents/2026/12/03/2026-24549/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301",
    "statusNote": "对华产能过剩 301 拟议加征最高 20%（另一方案最高 40%），叠加在现有对华 301 关税之上；书面意见和听证申请截止 2027-01-05，听证会 2027-01-25 起",
    "basis": "最高法院 2026-02-20 裁定 IEEPA 不授权征收关税后，美国改用第 122 条和第 301 条"
   },
   "nameZh": "美国新一轮 301 关税：强迫劳动与“结构性产能过剩”",
   "shortZh": "美国新一轮 301 关税",
   "category": "us",
   "relevance": "core",
   "tags": [
    "关税",
    "产能过剩",
    "强迫劳动",
    "IEEPA"
   ],
   "summaryZh": "美国最高法院 2026 年 2 月 20 日裁定《国际紧急经济权力法》（IEEPA）不授权征收关税，“对等关税”和芬太尼关税失效。政府随即依据第 122 条征收临时进口附加税（2026 年 2 月 24 日起，150 天后于 7 月到期），并启动两组 301 调查：一是对 60 个经济体的强迫劳动调查，2026 年 7 月 24 日起加征 10% 或 12.5%，中国适用 12.5%；二是对 14 个经济体的“结构性产能过剩”调查，2026 年 12 月 3 日公布对华拟议措施：对大部分中国产品加征最高 20%（扣除强迫劳动关税后计算），附件 A 产品最高 10%，附件 B 豁免；如认定与中国的磋商不充分，可提高到最高 40%。新税率叠加在现有对华 301 关税之上（美国贸易代表办公室 11 月 25 日宣布，12 月 3 日刊登联邦公报 2026-24549），书面意见截止 2027 年 1 月 5 日，听证会 1 月 25 日起举行。墨西哥的产能过剩调查已于 12 月 11 日作出认定。",
   "impactZh": [
    "中国电池和储能产品对美综合税负可能在现有 301 关税之上再增加 12.5%–40%",
    "墨西哥、越南、泰国等第三国也在产能过剩调查范围内，“第三国转口”空间收窄",
    "2027 年 1 月的听证和最终决定是关键节点"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "对华电池产品可能再叠加最高 40% 关税",
    "segments": [
     "电芯",
     "储能系统"
    ],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "在 2027-01-05 前评估是否通过行业协会或客户提交意见",
     "测算不同税率情景下的对美出口成本"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-02-20",
     "kind": "info",
     "label": "最高法院裁定 IEEPA 不授权征收关税"
    },
    {
     "date": "2026-02-24",
     "kind": "apply",
     "label": "第 122 条临时进口附加税生效"
    },
    {
     "date": "2026-07-24",
     "kind": "apply",
     "label": "强迫劳动 301 关税生效（中国 12.5%）"
    },
    {
     "date": "2026-12-03",
     "kind": "consult",
     "label": "公布对华产能过剩 301 拟议措施"
    },
    {
     "date": "2027-01-05",
     "kind": "deadline",
     "label": "书面意见和听证申请截止"
    },
    {
     "date": "2027-01-25",
     "kind": "consult",
     "label": "产能过剩 301 听证会开始"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.federalregister.gov/documents/2026/12/03/2026-24549/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301",
    "items": [
     {
      "date": "2026-02-20",
      "lane": "us",
      "text": "最高法院裁定 IEEPA 不授权征收关税"
     },
     {
      "date": "2026-02-24",
      "lane": "us",
      "text": "第 122 条临时进口附加税生效"
     },
     {
      "date": "2026-07-24",
      "lane": "us",
      "text": "强迫劳动 301 关税生效（中国 12.5%）"
     },
     {
      "date": "2026-12-03",
      "lane": "us",
      "text": "公布对华产能过剩 301 拟议措施"
     }
    ],
    "outlook": "对华产能过剩 301 拟议加征最高 20%（另一方案最高 40%），叠加在现有对华 301 关税之上；书面意见和听证申请截止 2027-01-05，听证会 2027-01-25 起"
   }
  },
  {
   "id": "us-232-battery",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-trade",
    "ref": "第 232 条国家安全调查：进口电池及其衍生产品（联邦公报 2026-25552，案卷 BIS-2026-0199）",
    "status": "draft",
    "url": "https://www.federalregister.gov/documents/2026/12/16/2026-25552/notice-of-request-for-public-comments-on-section-232-national-security-investigation-of-imports-of",
    "statusNote": "商务部 2026-11-03 立案，2026-12-11 公布，2026-12-16 在联邦公报发布并征求意见，书面意见截止 2027-01-06；商务部报告最迟 2027-07-31 提交总统，可能建议加征关税或实施配额",
    "basis": "1962 年《贸易扩展法》第 232 条（国家安全）"
   },
   "nameZh": "美国对进口电池和储能的 232 国家安全调查",
   "shortZh": "美国电池 232 调查",
   "category": "us",
   "relevance": "core",
   "tags": [
    "232 调查",
    "关税",
    "储能",
    "逆变器"
   ],
   "summaryZh": "美国商务部依据 1962 年《贸易扩展法》第 232 条，对进口电池及其衍生产品是否威胁国家安全展开调查：2026 年 11 月 3 日立案，12 月 11 日公布，12 月 16 日在联邦公报发布征求意见。范围覆盖整条电池产业链：正极、负极、电解液等材料，电芯和电池成品，储能系统，以及逆变器、变流器、电池管理系统等并网设备，用途涵盖电网、电动车和国防。调查结论可能导致加征关税、实施配额或其他进口限制；目前尚未加征任何新关税。232 措施通常不区分原产国，与只针对中国的 301 关税不同。",
   "impactZh": [
    "若采取措施，将叠加在现有对华 301 关税（锂电池 2026 年起 25%）和新一轮 301 拟议关税之上",
    "232 措施通常适用于所有来源国，在东南亚、墨西哥等地生产再出口美国的路径也可能受影响",
    "调查覆盖逆变器、变流器和电池管理系统，储能系统整体都在范围内",
    "书面意见 2027-01-06 截止，是企业和行业协会表达意见的唯一正式窗口"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "覆盖电芯、材料和储能系统，可能对所有来源国加征关税或配额",
    "segments": [
     "电芯",
     "正负极材料",
     "储能系统"
    ],
    "compliance": [],
    "access": [
     "若加征关税或配额，对美出口电池和储能系统的成本上升、数量受限"
    ],
    "support": [],
    "actions": [
     "在 2027-01-06 前评估是否通过美国客户、子公司或行业协会提交意见",
     "按不同关税和配额情景测算对美出口成本",
     "评估美国本地组装或采购的可行性"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-11-03",
     "kind": "info",
     "label": "商务部启动 232 调查"
    },
    {
     "date": "2026-12-16",
     "kind": "consult",
     "label": "联邦公报发布并征求意见"
    },
    {
     "date": "2027-01-06",
     "kind": "deadline",
     "label": "书面意见截止"
    },
    {
     "date": "2027-07-31",
     "kind": "deadline",
     "label": "商务部向总统提交报告的法定最晚日期（立案后 270 天）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-21",
    "source": "美国联邦公报 / 商务部工业与安全局",
    "url": "https://www.federalregister.gov/documents/2026/12/16/2026-25552/notice-of-request-for-public-comments-on-section-232-national-security-investigation-of-imports-of",
    "items": [
     {
      "date": "2026-11-03",
      "lane": "us",
      "text": "商务部启动对进口电池及其衍生产品的 232 调查"
     },
     {
      "date": "2026-12-11",
      "lane": "us",
      "text": "调查对外公布"
     },
     {
      "date": "2026-12-16",
      "lane": "us",
      "text": "联邦公报发布征求意见通知（意见截止 2027-01-06）"
     }
    ],
    "outlook": "关注商务部报告和总统决定；近年 232 案件常早于 270 天法定期限完成"
   }
  },
  {
   "id": "us-icts-cv",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "商务部工业与安全局（BIS）网联车规则（15 CFR 791 Subpart D）",
    "status": "adopted",
    "url": "https://www.federalregister.gov/documents/2025/01/16/2025-00592/securing-the-information-and-communications-technology-and-services-supply-chain-connected-vehicles",
    "statusNote": "软件禁令自 2027 车型年起，硬件禁令自 2030 车型年起；商用车规则尚未发布",
    "basis": "信息和通信技术与服务供应链安全"
   },
   "nameZh": "美国网联车规则：禁止中国和俄罗斯的车联网与自动驾驶软硬件",
   "shortZh": "美国网联车禁令",
   "category": "us",
   "relevance": "core",
   "tags": [
    "网联车",
    "数据安全",
    "自动驾驶"
   ],
   "summaryZh": "2025 年 1 月 16 日发布的最终规则禁止在美国进口和销售含有与中国或俄罗斯有关联的车联网系统（VCS）或自动驾驶系统（ADS）软件的网联乘用车，自 2027 车型年起适用；VCS 硬件禁令自 2030 车型年起（无车型年的部件自 2029 年 1 月 1 日起）。受中国或俄罗斯控制的车企不得在美国销售含 VCS 或 ADS 的网联车（2027 车型年起）。规则目前只覆盖 10,001 磅以下的乘用车，BIS 表示将另行制定商用车规则。",
   "impactZh": [
    "中国车企实际无法在美国销售网联车",
    "为美国车企供货的中国车联网模组、软件须在 2027 车型年前替换",
    "电池管理系统（BMS）不在定义范围内，但带远程通信功能的部件需逐项评估"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "电池本身不在范围内，带通信功能的电池管理部件需评估",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "核查供美电池产品是否含远程通信模块"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-01-16",
     "kind": "adopt",
     "label": "BIS 发布网联车最终规则"
    },
    {
     "date": "2025-03-17",
     "kind": "force",
     "label": "规则生效"
    },
    {
     "date": "2026-10-01",
     "kind": "apply",
     "label": "2027 车型年软件禁令开始适用（预计）",
     "verified": false
    },
    {
     "date": "2029-01-01",
     "kind": "apply",
     "label": "无车型年硬件禁令适用"
    },
    {
     "date": "2029-10-01",
     "kind": "apply",
     "label": "2030 车型年硬件禁令适用（预计）",
     "verified": false
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.federalregister.gov/documents/2025/01/16/2025-00592/securing-the-information-and-communications-technology-and-services-supply-chain-connected-vehicles",
    "items": [
     {
      "date": "2025-01-16",
      "lane": "us",
      "text": "BIS 发布网联车最终规则"
     },
     {
      "date": "2025-03-17",
      "lane": "us",
      "text": "规则生效"
     },
     {
      "date": "2026-10-01",
      "lane": "us",
      "text": "2027 车型年软件禁令开始适用（预计）",
      "verified": false
     }
    ],
    "outlook": "软件禁令自 2027 车型年起，硬件禁令自 2030 车型年起；商用车规则尚未发布"
   }
  },
  {
   "id": "us-uflpa",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-act",
    "ref": "《维吾尔强迫劳动预防法》（UFLPA）及实体清单",
    "status": "adopted",
    "url": "https://www.dhs.gov/uflpa-entity-list",
    "statusNote": "2026 年三次扩充清单，锂和铝被列为高优先级行业",
    "basis": "推定新疆相关产品使用强迫劳动，禁止进口"
   },
   "nameZh": "美国《维吾尔强迫劳动预防法》（UFLPA）与电池供应链",
   "shortZh": "美国 UFLPA",
   "category": "us",
   "relevance": "core",
   "tags": [
    "强迫劳动",
    "进口扣留",
    "供应链追溯"
   ],
   "summaryZh": "UFLPA 自 2022 年 6 月 21 日起推定全部或部分在新疆生产、或由清单实体生产的产品使用强迫劳动，海关可扣留，进口商须以“清晰且令人信服的证据”反驳。2026 年 1 月清单增加 37 家（达 144 家），8 月 3 日增加 43 家（达 187 家），其中包括电池铝箔和锂盐生产企业，10 月又增加 3 家。国土安全部已将锂列为高优先级执法行业。",
   "impactZh": [
    "电池和储能产品须证明锂、铝、石墨等原料不来自新疆或清单企业",
    "上游材料供应商被列入清单会导致整条供应链的对美出口受阻",
    "欧盟《强迫劳动条例》2027 年 12 月适用，合规体系可以共用"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "电芯原料溯源决定能否对美出口",
    "segments": [
     "电芯",
     "材料"
    ],
    "compliance": [
     "建立锂、铝箔、石墨、铜箔的原产地追溯"
    ],
    "access": [],
    "support": [],
    "actions": [
     "定期筛查供应商是否列入 UFLPA 清单"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2022-06-21",
     "kind": "force",
     "label": "UFLPA 生效"
    },
    {
     "date": "2026-01-15",
     "kind": "amend",
     "label": "实体清单增加 37 家（达 144 家）",
     "verified": false
    },
    {
     "date": "2026-08-03",
     "kind": "amend",
     "label": "实体清单增加 43 家（达 187 家），含锂盐和电池铝箔企业"
    },
    {
     "date": "2026-10-29",
     "kind": "amend",
     "label": "实体清单再增加 3 家"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.dhs.gov/uflpa-entity-list",
    "items": [
     {
      "date": "2022-06-21",
      "lane": "us",
      "text": "UFLPA 生效"
     },
     {
      "date": "2026-01-15",
      "lane": "us",
      "text": "实体清单增加 37 家（达 144 家）",
      "verified": false
     },
     {
      "date": "2026-08-03",
      "lane": "us",
      "text": "实体清单增加 43 家（达 187 家），含锂盐和电池铝箔企业"
     },
     {
      "date": "2026-10-29",
      "lane": "us",
      "text": "实体清单再增加 3 家"
     }
    ],
    "outlook": "2026 年三次扩充清单，锂和铝被列为高优先级行业"
   }
  },
  {
   "id": "us-bps-eo",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "第 14421 号行政令：宣布国家紧急状态以保护美国大电网",
    "status": "adopted",
    "url": "https://www.whitehouse.gov/presidential-actions/2026/08/declaring-a-national-emergency-to-secure-the-united-states-bulk-power-system/",
    "statusNote": "能源部 2026-09-09 发布信息征询（RIN 1901-AB79）；截至 12 月 18 日未见最终实施规则，法定期限为 2026-12-24",
    "basis": "依据 IEEPA 授权能源部禁止或附条件批准涉及“受管辖外国实体”的电网设备交易"
   },
   "nameZh": "美国大电网设备安全行政令：限制中国储能和逆变器",
   "shortZh": "美国电网设备行政令",
   "category": "us",
   "relevance": "core",
   "tags": [
    "储能",
    "逆变器",
    "电网安全"
   ],
   "summaryZh": "2026 年 8 月 26 日签署的第 14421 号行政令宣布电网设备国家紧急状态，禁止在美国采购、进口、转让或安装由“受管辖外国实体”（受美国武器禁运或制裁的国家，含中国）设计、制造或供应、且被能源部认定存在不当风险的大电网设备。设备范围明确包括电池储能系统和并网逆变器，以及变压器、控制系统等；能源部还可要求对行政令之前已安装的设备进行隔离、监控、断开或更换，并可设立“预审合格”供应商名单。能源部须在 12 月 24 日前发布实施规则；能源部已于 9 月 9 日在联邦公报发布信息征询（2026-18370），截至 12 月 18 日尚未发布最终规则。",
   "impactZh": [
    "中国储能系统和逆变器进入美国电网侧项目可能被直接禁止",
    "已安装的中国储能设备可能被要求加装监控或更换",
    "能源部规则和预审合格名单决定实际影响范围"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "储能电芯随系统受影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "跟踪能源部规则对电芯层级的要求"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-08-26",
     "kind": "adopt",
     "label": "第 14421 号行政令签署"
    },
    {
     "date": "2026-08-31",
     "kind": "info",
     "label": "行政令刊登联邦公报（91 FR 55995）"
    },
    {
     "date": "2026-12-24",
     "kind": "deadline",
     "label": "能源部实施规则截止日期"
    },
    {
     "date": "2026-09-09",
     "kind": "consult",
     "label": "能源部发布信息征询（RIN 1901-AB79）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.whitehouse.gov/presidential-actions/2026/08/declaring-a-national-emergency-to-secure-the-united-states-bulk-power-system/",
    "items": [
     {
      "date": "2026-08-26",
      "lane": "us",
      "text": "第 14421 号行政令签署"
     },
     {
      "date": "2026-08-31",
      "lane": "us",
      "text": "行政令刊登联邦公报（91 FR 55995）"
     },
     {
      "date": "2026-09-09",
      "lane": "us",
      "text": "能源部发布信息征询（RIN 1901-AB79）"
     }
    ],
    "outlook": "能源部 2026-09-09 发布信息征询（RIN 1901-AB79）；截至 12 月 18 日未见最终实施规则，法定期限为 2026-12-24"
   }
  },
  {
   "id": "us-ndaa-battery",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-act",
    "ref": "《2024 财年国防授权法》第 154 条",
    "status": "adopted",
    "url": "https://www.congress.gov/bill/118th-congress/house-bill/2670",
    "statusNote": "2027-10-01 起国防部不得采购宁德时代、比亚迪、远景、亿纬锂能、国轩高科、海辰储能的电池",
    "basis": "国防部采购限制"
   },
   "nameZh": "美国国防部禁止采购六家中国企业的电池",
   "shortZh": "美国国防部电池采购禁令",
   "category": "us",
   "relevance": "core",
   "tags": [
    "政府采购",
    "国防",
    "点名企业"
   ],
   "summaryZh": "2024 财年《国防授权法》第 154 条规定，自 2027 年 10 月 1 日起，国防部不得使用资金采购宁德时代、比亚迪、远景、亿纬锂能、国轩高科、海辰储能生产的电池，以及这些企业的关联企业产品。这是美国首次在法律中点名禁止中国电池企业。宁德时代还于 2025 年 1 月被列入国防部“中国军事企业”（1260H）清单。",
   "impactZh": [
    "点名企业将失去美国国防及相关采购市场",
    "合作伙伴和客户可能因声誉和合规风险减少与点名企业的合作"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "点名企业直接受影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "评估点名对其他市场客户的连带影响"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2023-12-22",
     "kind": "adopt",
     "label": "《2024 财年国防授权法》签署"
    },
    {
     "date": "2027-10-01",
     "kind": "apply",
     "label": "国防部电池采购禁令生效"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.congress.gov/bill/118th-congress/house-bill/2670",
    "items": [
     {
      "date": "2023-12-22",
      "lane": "us",
      "text": "《2024 财年国防授权法》签署"
     }
    ],
    "outlook": "2027-10-01 起国防部不得采购宁德时代、比亚迪、远景、亿纬锂能、国轩高科、海辰储能的电池"
   }
  },
  {
   "id": "us-epa-ghg",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "环保署撤销“危害认定”及机动车温室气体排放标准",
    "status": "adopted",
    "url": "https://www.federalregister.gov/documents/2026/02/18/2026-03157/rescission-of-the-greenhouse-gas-endangerment-finding-and-motor-vehicle-greenhouse-gas-emission-standards-under-the-clean-air-act",
    "statusNote": "2026-02-18 发布，撤销轻型、中型和重型车辆全部温室气体标准；预计面临诉讼",
    "basis": "《清洁空气法》第 202(a)(1) 条"
   },
   "nameZh": "美国撤销机动车温室气体排放标准",
   "shortZh": "美国撤销车辆排放标准",
   "category": "us",
   "relevance": "core",
   "tags": [
    "排放标准",
    "电动车需求"
   ],
   "summaryZh": "美国环保署 2026 年 2 月 18 日发布最终规则，撤销 2009 年的温室气体“危害认定”，并废除轻型、中型、重型车辆和发动机的全部温室气体排放标准。此前推动车企提高电动车比例的联邦法规压力随之消失，加州等州的零排放车规定也已被国会 2025 年以《国会审查法》决议推翻。",
   "impactZh": [
    "美国电动车渗透率提升主要依靠市场而非法规",
    "北美动力电池需求预期进一步下调，储能成为电池需求的主要增长点"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "北美动力电池需求下调",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "将北美产能规划向储能倾斜"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-02-18",
     "kind": "adopt",
     "label": "环保署发布撤销规则"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.federalregister.gov/documents/2026/02/18/2026-03157/rescission-of-the-greenhouse-gas-endangerment-finding-and-motor-vehicle-greenhouse-gas-emission-standards-under-the-clean-air-act",
    "items": [
     {
      "date": "2026-02-18",
      "lane": "us",
      "text": "环保署发布撤销规则"
     }
    ],
    "outlook": "2026-02-18 发布，撤销轻型、中型和重型车辆全部温室气体标准；预计面临诉讼"
   }
  },
  {
   "id": "us-states-storage",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "各州储能采购目标与市场机制",
    "status": "adopted",
    "url": "https://www.morganlewis.com/pubs/2026/03/state-energy-storage-policy-trends-for-2026",
    "statusNote": "13 个州设有储能采购目标；伊利诺伊、弗吉尼亚 2026 年新设或提高目标",
    "basis": "州立法和公用事业委员会命令"
   },
   "nameZh": "美国各州储能目标与采购政策",
   "shortZh": "美国各州储能政策",
   "category": "us",
   "relevance": "core",
   "tags": [
    "储能",
    "州政策",
    "采购目标"
   ],
   "summaryZh": "联邦层面储能抵免收紧的同时，州政策仍是美国储能需求的主要驱动。加州 2010 年率先设立储能采购目标，装机已超过 21 GW；纽约州公用事业委员会 2024 年把目标提高到 2030 年 6 GW；伊利诺伊州 2026 年 1 月通过《清洁可靠电网可负担性法》，要求 2030 年前建成 3 GW 公用事业级储能；弗吉尼亚 2026 年把 2040 年短时储能目标提高到约 16.8 GW。得克萨斯虽无目标，但依靠电力现货市场成为装机增长最快的州。共 13 个州设有储能采购目标。",
   "impactZh": [
    "州目标为储能需求提供底部支撑，但联邦 FEOC 规则和行政令决定中国产品能否参与",
    "部分州的公用事业采购可能援引国防部点名名单或电网设备行政令排除中国供应商"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "美国储能电芯需求主要来自州目标",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "以合规供应链参与州采购项目"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-06-20",
     "kind": "adopt",
     "label": "纽约州把 2030 年储能目标提高到 6 GW"
    },
    {
     "date": "2026-01-15",
     "kind": "adopt",
     "label": "伊利诺伊州通过《清洁可靠电网可负担性法》（3 GW 储能）",
     "verified": false
    },
    {
     "date": "2030-12-31",
     "kind": "deadline",
     "label": "纽约 6 GW、伊利诺伊 3 GW 目标年"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "美国联邦公报 / 白宫 / USTR",
    "url": "https://www.morganlewis.com/pubs/2026/03/state-energy-storage-policy-trends-for-2026",
    "items": [
     {
      "date": "2024-06-20",
      "lane": "us",
      "text": "纽约州把 2030 年储能目标提高到 6 GW"
     },
     {
      "date": "2026-01-15",
      "lane": "us",
      "text": "伊利诺伊州通过《清洁可靠电网可负担性法》（3 GW 储能）",
      "verified": false
     }
    ],
    "outlook": "13 个州设有储能采购目标；伊利诺伊、弗吉尼亚 2026 年新设或提高目标"
   }
  },
  /* ================= 土耳其 · 巴西 · 墨西哥 · 加拿大 ================= */
  {
   "id": "tr-ev-duty",
   "oeil": "",
   "jurisdiction": "tr",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "对中国产电动车加征的额外关税及进口许可要求",
    "status": "adopted",
    "url": "https://turkishminute.com/2026/09/15/wto-panel-finds-turkeys-taxes-import-curbs-on-chinese-evs-violate-trade-rules/",
    "statusNote": "WTO 专家组报告 2026-07-28 发布，认定措施违规；双方 2026-09-14 商定报告通过时间表，报告是否已通过或被上诉待确认",
    "basis": "总统关税决定；WTO 争端 DS629"
   },
   "nameZh": "土耳其对中国电动车的额外关税与进口许可",
   "shortZh": "土耳其对华电动车关税",
   "category": "tr",
   "relevance": "core",
   "tags": [
    "关税",
    "电动车",
    "WTO 争端"
   ],
   "summaryZh": "土耳其 2024 年起对中国产电动车在 10% 普通关税之上加征 40% 额外关税，并对进口电动车设置售后服务网络等进口许可条件；燃油车和混动车额外关税 2025 年 1 月起由 40% 提高到 50%。据报道，2025 年 9 月额外关税改为针对欧盟和自贸伙伴以外来源的乘用车，按完税价格 30% 或每辆最低 8,500 美元征收（待核实）。中国诉诸 WTO（DS629），专家组 2026 年 7 月 28 日发布报告，认定额外关税超出土耳其约束税率、进口许可对中国车构成歧视；2026 年 9 月 14 日双方就报告通过的时间表达成一致，报告是否已通过或被上诉尚待确认。",
   "impactZh": [
    "中国品牌电动车在土耳其的价格优势大幅缩小，2025–2026 年销量明显下滑",
    "WTO 报告通过后，土耳其须调整措施，可能带来关税下调，需跟踪",
    "土耳其通过“投资换豁免”引导中国车企在当地设厂"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响中国车载电池需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-06-08",
     "kind": "apply",
     "label": "对中国产车辆加征 40% 额外关税（据报道）",
     "verified": false
    },
    {
     "date": "2025-01-01",
     "kind": "amend",
     "label": "燃油车和混动车额外关税提高到 50%"
    },
    {
     "date": "2026-07-28",
     "kind": "info",
     "label": "WTO 专家组报告认定措施违规（DS629）"
    },
    {
     "date": "2026-09-14",
     "kind": "info",
     "label": "中土商定专家组报告通过时间表（WTO）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "土耳其官方公报 / 贸易部",
    "url": "https://turkishminute.com/2026/09/15/wto-panel-finds-turkeys-taxes-import-curbs-on-chinese-evs-violate-trade-rules/",
    "items": [
     {
      "date": "2024-06-08",
      "lane": "tr",
      "text": "对中国产车辆加征 40% 额外关税（据报道）",
      "verified": false
     },
     {
      "date": "2025-01-01",
      "lane": "tr",
      "text": "燃油车和混动车额外关税提高到 50%"
     },
     {
      "date": "2026-07-28",
      "lane": "tr",
      "text": "WTO 专家组报告认定措施违规（DS629）"
     },
     {
      "date": "2026-09-14",
      "lane": "tr",
      "text": "中土商定专家组报告通过时间表（WTO）"
     }
    ],
    "outlook": "WTO 专家组报告 2026-07-28 发布，认定措施违规；双方 2026-09-14 商定报告通过时间表，报告是否已通过或被上诉待确认"
   }
  },
  {
   "id": "tr-invest-exempt",
   "oeil": "",
   "jurisdiction": "tr",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "投资激励证书与进口关税豁免（比亚迪马尼萨项目）",
    "status": "adopted",
    "url": "https://www.turkishminute.com/2026/06/11/turkey-suspends-byd-tax-exemptions-over-stalled-1-billion-factory-plan-report/",
    "statusNote": "2026 年初因工厂停滞暂停对比亚迪的关税豁免，并警告可能追回",
    "basis": "投资换关税豁免"
   },
   "nameZh": "土耳其以投资换关税豁免：比亚迪马尼萨工厂案例",
   "shortZh": "土耳其投资换豁免",
   "category": "tr",
   "relevance": "core",
   "tags": [
    "本地生产",
    "投资激励",
    "关税豁免"
   ],
   "summaryZh": "2024 年 7 月比亚迪与土耳其签约在马尼萨投资约 10 亿美元建设年产 15 万辆的工厂，作为交换获得额外关税和相关进口税费豁免。2026 年比亚迪表示搁置该项目、优先建设匈牙利塞格德工厂，土耳其据报道自 2026 年初暂停对其关税豁免，并警告若不履行投资须退还已享受的优惠。这一案例说明“投资换豁免”的承诺具有约束力。",
   "impactZh": [
    "在土耳其以投资承诺换取关税豁免，须按期履约，否则面临追缴",
    "其他中国车企若考虑在土耳其设厂，可参照比亚迪条款评估风险"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "当地电池配套需求取决于整车厂落地",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-07-08",
     "kind": "adopt",
     "label": "比亚迪与土耳其签署马尼萨工厂投资协议"
    },
    {
     "date": "2026-01-01",
     "kind": "amend",
     "label": "据报道暂停对比亚迪的关税豁免",
     "verified": false
    },
    {
     "date": "2026-06-10",
     "kind": "info",
     "label": "比亚迪表示搁置土耳其工厂，优先匈牙利"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "土耳其官方公报 / 贸易部",
    "url": "https://www.turkishminute.com/2026/06/11/turkey-suspends-byd-tax-exemptions-over-stalled-1-billion-factory-plan-report/",
    "items": [
     {
      "date": "2024-07-08",
      "lane": "tr",
      "text": "比亚迪与土耳其签署马尼萨工厂投资协议"
     },
     {
      "date": "2026-01-01",
      "lane": "tr",
      "text": "据报道暂停对比亚迪的关税豁免",
      "verified": false
     },
     {
      "date": "2026-06-10",
      "lane": "tr",
      "text": "比亚迪表示搁置土耳其工厂，优先匈牙利"
     }
    ],
    "outlook": "2026 年初因工厂停滞暂停对比亚迪的关税豁免，并警告可能追回"
   }
  },
  {
   "id": "br-ev-tariff",
   "oeil": "",
   "jurisdiction": "br",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "外贸委员会（Gecex）电动车和混动车进口关税逐步恢复决议",
    "status": "adopted",
    "url": "https://eixos.com.br/politica/governo-renova-cota-de-importacao-de-veiculos-eletricos-e-anfavea-promete-ir-a-justica/",
    "statusNote": "整车 2026 年 7 月起 35%；CKD 散件 2026 年底前 14%，2027 年 1 月起 35%；零关税散件配额延至 2026 年底",
    "basis": "2024 年起逐年提高，鼓励本地组装"
   },
   "nameZh": "巴西电动车进口关税逐年恢复与散件配额",
   "shortZh": "巴西电动车进口关税",
   "category": "br",
   "relevance": "core",
   "tags": [
    "关税",
    "本地组装",
    "CKD/SKD"
   ],
   "summaryZh": "巴西 2024 年 1 月起恢复电动车进口关税，纯电动车税率由 10% 逐年提高，2026 年 7 月 1 日起整车达到 35% 上限，混动车同步提高。为鼓励本地组装，CKD 散件税率 2026 年底前保持 14%，2027 年 1 月起升至 35%。外贸委员会 2026 年 6 月 23 日决定，自 7 月 1 日起再给予 6 个月、总额 4.63 亿美元的 CKD/SKD 零关税配额，主要惠及在卡马萨里建厂的比亚迪；巴西汽车制造商协会（Anfavea）表示将诉诸法院。",
   "impactZh": [
    "整车出口巴西的税负已达 35%，本地组装成为主流",
    "2027 年起散件税率也将升至 35%，须加快零部件本地化",
    "配额政策反复，需跟踪 2027 年是否再延长"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "本地组装带动电池包在巴西组装需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "评估在巴西组装电池包"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-01-01",
     "kind": "apply",
     "label": "电动车进口关税恢复征收（纯电 10%）"
    },
    {
     "date": "2026-06-23",
     "kind": "adopt",
     "label": "Gecex 续期 4.63 亿美元散件零关税配额（7–12 月）"
    },
    {
     "date": "2026-07-01",
     "kind": "apply",
     "label": "整车进口关税达到 35%"
    },
    {
     "date": "2027-01-01",
     "kind": "apply",
     "label": "CKD 散件关税升至 35%"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "巴西外贸委员会（Gecex）/ 发展工贸部",
    "url": "https://eixos.com.br/politica/governo-renova-cota-de-importacao-de-veiculos-eletricos-e-anfavea-promete-ir-a-justica/",
    "items": [
     {
      "date": "2024-01-01",
      "lane": "br",
      "text": "电动车进口关税恢复征收（纯电 10%）"
     },
     {
      "date": "2026-06-23",
      "lane": "br",
      "text": "Gecex 续期 4.63 亿美元散件零关税配额（7–12 月）"
     },
     {
      "date": "2026-07-01",
      "lane": "br",
      "text": "整车进口关税达到 35%"
     }
    ],
    "outlook": "整车 2026 年 7 月起 35%；CKD 散件 2026 年底前 14%，2027 年 1 月起 35%；零关税散件配额延至 2026 年底"
   }
  },
  {
   "id": "br-mover",
   "oeil": "",
   "jurisdiction": "br",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-act",
    "ref": "第 14.902/2024 号法律（绿色出行与创新计划，Mover）",
    "status": "adopted",
    "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14902.htm",
    "statusNote": "2024–2028 年激励总额约 193 亿雷亚尔，2026 年上限 39 亿",
    "basis": "汽车产业政策：研发和生产激励、按能效差别征收工业产品税（IPI）"
   },
   "nameZh": "巴西 Mover 计划：汽车研发激励与“绿色 IPI”",
   "shortZh": "巴西 Mover 计划",
   "category": "br",
   "relevance": "core",
   "tags": [
    "研发激励",
    "能效",
    "工业产品税"
   ],
   "summaryZh": "2024 年 6 月 27 日生效的第 14.902/2024 号法律设立 Mover 计划，取代 Rota 2030：获资格的车企在巴西的研发和生产投入可换取财政抵扣，2024–2028 年总额约 193 亿雷亚尔（2026 年上限 39 亿）；工业产品税（IPI）按能效、排放、可回收性等指标差别征收（“绿色 IPI”），并对新车设置强制能效、碳排放和安全要求。",
   "impactZh": [
    "在巴西设厂和研发的车企可获财政抵扣，进口车无此待遇",
    "电动车和高能效车型的 IPI 税率较低"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接带动本地电池配套",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-06-27",
     "kind": "force",
     "label": "第 14.902/2024 号法律生效"
    },
    {
     "date": "2028-12-31",
     "kind": "deadline",
     "label": "当前激励期结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "巴西外贸委员会（Gecex）/ 发展工贸部",
    "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14902.htm",
    "items": [
     {
      "date": "2024-06-27",
      "lane": "br",
      "text": "第 14.902/2024 号法律生效"
     }
    ],
    "outlook": "2024–2028 年激励总额约 193 亿雷亚尔，2026 年上限 39 亿"
   }
  },
  {
   "id": "mx-tariff-2026",
   "oeil": "",
   "jurisdiction": "mx",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-act",
    "ref": "《进出口一般税法》修订（1,463 个税目，2026-01-01 生效）",
    "status": "adopted",
    "url": "https://mexiconewsdaily.com/news/congress-approves-tariffs-goods-china/",
    "statusNote": "轻型车 50%；零部件按税目 5%–50% 不等；2026-10-14 起 11 家在墨车企组装用零部件（税目 9803.00.01）免征 10% 关税 5 年",
    "basis": "对无自贸协定国家（含中国）提高关税"
   },
   "nameZh": "墨西哥对中国等非自贸伙伴提高关税（整车 50%）",
   "shortZh": "墨西哥 2026 年关税上调",
   "category": "mx",
   "relevance": "core",
   "tags": [
    "关税",
    "整车",
    "零部件"
   ],
   "summaryZh": "墨西哥参议院 2025 年 12 月 10 日通过关税法修订，涉及 1,463 个税目，2026 年 1 月 1 日起对来自无自贸协定国家（含中国）的轻型车征收 50% 关税，汽车零部件按税目 5%–50% 不等，钢铁、纺织等也大幅提高。2026 年 10 月 13 日的总统令（10 月 14 日生效）对 11 家在墨既有车企组装用零部件（税目 9803.00.01）免征 10% 关税 5 年，新进入者不适用。墨西哥曾是中国品牌汽车增长最快的海外市场之一。美国同时对墨西哥开展“产能过剩”301 调查，并在《美墨加协定》复审中要求排除含中国核心部件的产品。",
   "impactZh": [
    "中国整车出口墨西哥的成本大幅提高",
    "在墨西哥组装再出口美国的路径同时受墨西哥关税和美国原产地审查双重限制"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电池和零部件进口税率提高",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "核对电池和储能产品所属税目的新税率"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-10",
     "kind": "adopt",
     "label": "参议院通过关税法修订"
    },
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "新关税生效（轻型车 50%）"
    },
    {
     "date": "2026-12-11",
     "kind": "info",
     "label": "美国认定墨西哥“结构性产能过剩”可诉（301 条款）"
    },
    {
     "date": "2026-10-14",
     "kind": "amend",
     "label": "11 家既有车企组装零部件免征 10% 关税 5 年"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "墨西哥联邦官方公报 / 经济部",
    "url": "https://mexiconewsdaily.com/news/congress-approves-tariffs-goods-china/",
    "items": [
     {
      "date": "2025-12-10",
      "lane": "mx",
      "text": "参议院通过关税法修订"
     },
     {
      "date": "2026-01-01",
      "lane": "mx",
      "text": "新关税生效（轻型车 50%）"
     },
     {
      "date": "2026-12-11",
      "lane": "mx",
      "text": "美国认定墨西哥“结构性产能过剩”可诉（301 条款）"
     },
     {
      "date": "2026-10-14",
      "lane": "mx",
      "text": "11 家既有车企组装零部件免征 10% 关税 5 年"
     }
    ],
    "outlook": "轻型车 50%；零部件按税目 5%–50% 不等；2026-10-14 起 11 家在墨车企组装用零部件（税目 9803.00.01）免征 10% 关税 5 年"
   }
  },
  {
   "id": "mx-usmca",
   "oeil": "",
   "jurisdiction": "mx",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-trade",
    "ref": "《美墨加协定》（USMCA）汽车原产地规则及 2026 年联合复审",
    "status": "adopted",
    "url": "https://www.bcg.com/publications/2026/usmca-2-0-a-turning-point-for-north-americas-autos",
    "statusNote": "2026 年 7 月联合复审未就延长 16 年达成一致，此后每年复审；截至 2026 年 12 月汽车原产地规则未变（区域价值成分 75%），美方排除中国成分的提议未被采纳",
    "basis": "区域价值成分 75%、核心零部件（含先进电池）原产、劳动价值成分 40%–45%"
   },
   "nameZh": "《美墨加协定》汽车原产地规则与 2026 年复审",
   "shortZh": "美墨加协定原产地规则",
   "category": "mx",
   "relevance": "core",
   "tags": [
    "原产地规则",
    "北美",
    "动力电池"
   ],
   "summaryZh": "《美墨加协定》要求乘用车区域价值成分达到 75%，发动机、变速箱和先进电池等核心零部件须为原产，40%–45% 的价值由时薪不低于 16 美元的工人生产，整车厂采购的钢铝 70% 须为北美原产。协定 2026 年 7 月 1 日开始联合复审，美方提出取消以中国核心部件为基础的成品的优惠待遇，汽车原产地规则是焦点之一。复审未就延长 16 年达成一致，协定转入每年复审；截至 2026 年 12 月，原产地规则未作修改，美方排除中国成分的提议未被采纳。",
   "impactZh": [
    "在墨西哥用中国电芯组装的电池包难以满足先进电池原产要求",
    "复审可能进一步收紧对中国零部件的限制"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "先进电池须为北美原产才能享受优惠",
    "segments": [],
    "compliance": [],
    "access": [
     "中国电芯在北美供应链中的份额受限"
    ],
    "support": [],
    "actions": [
     "跟踪复审对电池原产地规则的修改"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2020-07-01",
     "kind": "force",
     "label": "《美墨加协定》生效"
    },
    {
     "date": "2026-07-01",
     "kind": "review",
     "label": "联合复审启动"
    },
    {
     "date": "2027-07-01",
     "kind": "deadline",
     "label": "美国国际贸易委员会原产地规则调查报告截止"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "墨西哥联邦官方公报 / 经济部",
    "url": "https://www.bcg.com/publications/2026/usmca-2-0-a-turning-point-for-north-americas-autos",
    "items": [
     {
      "date": "2020-07-01",
      "lane": "mx",
      "text": "《美墨加协定》生效"
     },
     {
      "date": "2026-07-01",
      "lane": "mx",
      "text": "联合复审启动"
     }
    ],
    "outlook": "2026 年 7 月联合复审未就延长 16 年达成一致，此后每年复审；截至 2026 年 12 月汽车原产地规则未变（区域价值成分 75%），美方排除中国成分的提议未被采纳"
   }
  },
  {
   "id": "ca-ev-quota",
   "oeil": "",
   "jurisdiction": "ca",
   "ptype": "trade",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "《进口管制清单修订令（2026-1）》SOR/2026-32 及《对华附加税令（2024）》修订",
    "status": "adopted",
    "url": "https://www.gazette.gc.ca/rp-pr/p2/2026/2026-03-11/html/sor-dors32-eng.html",
    "statusNote": "2026-03-01 起配额内按 6.1% 征税，首年 4.9 万辆，5 年内增至 7 万辆，其中一半留给售价低于 3.5 万加元的车型；配额外仍征 100% 附加税",
    "basis": "中加 2026 年 1 月达成的电动车与油菜籽关税安排"
   },
   "nameZh": "加拿大对中国电动车：100% 附加税改为配额制",
   "shortZh": "加拿大中国电动车配额",
   "category": "ca",
   "relevance": "core",
   "tags": [
    "关税配额",
    "电动车",
    "中加关系"
   ],
   "summaryZh": "加拿大 2024 年 10 月 1 日起对中国产电动车加征 100% 附加税。2026 年 1 月中加达成安排：加方以配额代替附加税，中方下调加拿大油菜籽关税。SOR/2026-32 于 2026 年 3 月 1 日生效，配额内不再征收 100% 附加税，并将中国电动车纳入进口管制清单，首个配额年（2026 年 3 月至 2027 年 2 月）4.9 万辆按 6.1% 最惠国税率进口，分两个半年期发放，5 年内逐步增至 7 万辆，其中一半留给售价低于 3.5 万加元的车型；超出配额的进口仍须缴纳 100% 附加税。全球事务部 2026 年 4 月就配额分配方式征求意见。",
   "impactZh": [
    "中国电动车重新进入加拿大，但数量受配额限制",
    "配额分配规则决定各品牌份额",
    "美国贸易代表批评该安排，可能影响《美墨加协定》复审"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接带动车载电池出口",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-10-01",
     "kind": "apply",
     "label": "对中国电动车加征 100% 附加税"
    },
    {
     "date": "2026-01-16",
     "kind": "adopt",
     "label": "中加宣布电动车与油菜籽关税安排"
    },
    {
     "date": "2026-03-01",
     "kind": "force",
     "label": "SOR/2026-32 生效，配额制取代附加税"
    },
    {
     "date": "2027-02-28",
     "kind": "deadline",
     "label": "首个配额年结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "加拿大政府公报 / 全球事务部",
    "url": "https://www.gazette.gc.ca/rp-pr/p2/2026/2026-03-11/html/sor-dors32-eng.html",
    "items": [
     {
      "date": "2024-10-01",
      "lane": "ca",
      "text": "对中国电动车加征 100% 附加税"
     },
     {
      "date": "2026-01-16",
      "lane": "ca",
      "text": "中加宣布电动车与油菜籽关税安排"
     },
     {
      "date": "2026-03-01",
      "lane": "ca",
      "text": "SOR/2026-32 生效，配额制取代附加税"
     }
    ],
    "outlook": "2026-03-01 起配额内按 6.1% 征税，首年 4.9 万辆，5 年内增至 7 万辆，其中一半留给售价低于 3.5 万加元的车型；配额外仍征 100% 附加税"
   }
  },
  {
   "id": "ca-evas",
   "oeil": "",
   "jurisdiction": "ca",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "《电动车可得性标准》（EVAS）废止提案与新排放标准",
    "status": "draft",
    "url": "https://www.mccarthy.ca/en/insights/blogs/canadian-era-perspectives/changing-lanes-canada-proposes-to-replace-its-zev-sales-mandate-with-technology-neutral-emission-standards",
    "statusNote": "2026-08-15 公布废止 EVAS 的修订草案，改为技术中性的排放标准（2035 年电动车占比约 75%、2040 年 90%）",
    "basis": "《乘用车和轻型卡车温室气体排放条例》修订"
   },
   "nameZh": "加拿大放弃电动车销售强制令，改为技术中性排放标准",
   "shortZh": "加拿大电动车强制令调整",
   "category": "ca",
   "relevance": "core",
   "tags": [
    "零排放车",
    "排放标准"
   ],
   "summaryZh": "加拿大原定 2026 车型年新车 20% 须为零排放车（EVAS）。2025 年 9 月政府暂停 2026 年目标，2026 年 2 月的汽车产业战略提出改为技术中性的温室气体排放标准，2026 年 8 月 15 日公布废止 EVAS 的修订草案，长期目标约为 2035 年电动车销量占比 75%、2040 年 90%。",
   "impactZh": [
    "短期电动车需求压力下降",
    "长期目标仍保留，电池需求预期放缓而非取消"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "加拿大动力电池需求预期放缓",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-09-05",
     "kind": "amend",
     "label": "暂停 2026 年零排放车目标"
    },
    {
     "date": "2026-08-15",
     "kind": "consult",
     "label": "公布废止 EVAS 的修订草案"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "加拿大政府公报 / 全球事务部",
    "url": "https://www.mccarthy.ca/en/insights/blogs/canadian-era-perspectives/changing-lanes-canada-proposes-to-replace-its-zev-sales-mandate-with-technology-neutral-emission-standards",
    "items": [
     {
      "date": "2025-09-05",
      "lane": "ca",
      "text": "暂停 2026 年零排放车目标"
     },
     {
      "date": "2026-08-15",
      "lane": "ca",
      "text": "公布废止 EVAS 的修订草案"
     }
    ],
    "outlook": "2026-08-15 公布废止 EVAS 的修订草案，改为技术中性的排放标准（2035 年电动车占比约 75%、2040 年 90%）"
   }
  },
  {
   "id": "ca-ica-minerals",
   "oeil": "",
   "jurisdiction": "ca",
   "ptype": "invest",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "《加拿大投资法》关键矿产领域国有企业投资政策（2022）",
    "status": "adopted",
    "url": "https://www.canada.ca/en/innovation-science-economic-development/news/2022/10/canada-strengthens-guidelines-to-protect-critical-minerals-sectors-from-foreign-state-owned-enterprises.html",
    "statusNote": "外国国有或受国家影响企业对关键矿产的投资仅在特殊情况下获批",
    "basis": "国家安全审查"
   },
   "nameZh": "加拿大限制外国国有企业投资关键矿产",
   "shortZh": "加拿大关键矿产投资审查",
   "category": "ca",
   "relevance": "core",
   "tags": [
    "外资审查",
    "关键矿产",
    "锂"
   ],
   "summaryZh": "加拿大 2022 年 10 月 28 日发布政策：外国国有企业或受国家影响的投资者对加拿大关键矿产（含锂、镍、钴、石墨）的收购和投资，仅在“特殊情况下”获得批准，且国家安全审查适用于任何规模的交易。政府随后于 2022 年 11 月命令三家中国企业剥离在加锂矿公司的持股。",
   "impactZh": [
    "中国企业基本无法投资加拿大锂、镍等关键矿产",
    "以承购协议代替股权投资也可能受到审查"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响电池原料来源",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2022-10-28",
     "kind": "adopt",
     "label": "发布关键矿产国有企业投资政策"
    },
    {
     "date": "2022-11-02",
     "kind": "info",
     "label": "命令三家中国企业剥离锂矿持股"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "加拿大政府公报 / 全球事务部",
    "url": "https://www.canada.ca/en/innovation-science-economic-development/news/2022/10/canada-strengthens-guidelines-to-protect-critical-minerals-sectors-from-foreign-state-owned-enterprises.html",
    "items": [
     {
      "date": "2022-10-28",
      "lane": "ca",
      "text": "发布关键矿产国有企业投资政策"
     },
     {
      "date": "2022-11-02",
      "lane": "ca",
      "text": "命令三家中国企业剥离锂矿持股"
     }
    ],
    "outlook": "外国国有或受国家影响企业对关键矿产的投资仅在特殊情况下获批"
   }
  },
  /* ================= 日本 · 韩国 · 澳大利亚 · 沙特阿拉伯 · 阿联酋 · 摩洛哥 · 马来西亚 · 南非 · 智利 · 阿根廷 ================= */
  {
   "id": "jp-cev",
   "oeil": "",
   "jurisdiction": "jp",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "清洁能源汽车（CEV）购车补贴（2026 年 4 月修订）",
    "status": "adopted",
    "url": "https://asia.nikkei.com/business/automobiles/electric-vehicles/byd-says-it-can-t-compete-in-japan-with-ev-subsidy-gap",
    "statusNote": "2026 年 4 月起约一半评分与经济安全相关，比亚迪车型每辆约 15 万日元；经济产业省 2026-10-21 宣布 2027 年起整体下调补贴额",
    "basis": "经济产业省补贴，评分纳入《经济安全保障推进法》下的电池供应链稳定性"
   },
   "nameZh": "日本 CEV 购车补贴：按经济安全和电池来源评分",
   "shortZh": "日本 CEV 补贴",
   "category": "jp",
   "relevance": "core",
   "tags": [
    "购车补贴",
    "经济安全",
    "电池来源"
   ],
   "summaryZh": "日本 CEV 补贴自 2024 年起按充电网络、售后、网络安全等指标评分；2026 年 4 月的修订把约一半评分与经济安全挂钩，包括是否从获认定的电池企业采购。2026 财年比亚迪车型每辆补贴约 15 万日元，丰田 bZ4X 为 130 万日元。经济产业省 2026 年 10 月 21 日宣布，2027 年起各车型补贴额整体下调（如 bZ4X 由 130 万日元降至 78 万日元）。",
   "impactZh": [
    "中国品牌电动车在日本的价格竞争力下降",
    "日本车企采购中国电池会影响其车型补贴，电池供应链“去中国化”压力上升"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "电池来源直接影响整车补贴",
    "segments": [],
    "compliance": [],
    "access": [
     "为日本车企供货的中国电池可能拉低其补贴"
    ],
    "support": [],
    "actions": [
     "关注“认定电池企业”名单和评分细则"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-04-01",
     "kind": "apply",
     "label": "修订后的 CEV 补贴评分开始适用"
    },
    {
     "date": "2026-10-21",
     "kind": "amend",
     "label": "经济产业省宣布 2027 年起下调补贴额"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "日本经济产业省（METI）",
    "url": "https://asia.nikkei.com/business/automobiles/electric-vehicles/byd-says-it-can-t-compete-in-japan-with-ev-subsidy-gap",
    "items": [
     {
      "date": "2026-04-01",
      "lane": "jp",
      "text": "修订后的 CEV 补贴评分开始适用"
     }
    ],
    "outlook": "2026 年 4 月起约一半评分与经济安全相关，比亚迪车型每辆约 15 万日元；经济产业省 2026-10-21 宣布 2027 年起整体下调补贴额"
   }
  },
  {
   "id": "jp-storage-sec",
   "oeil": "",
   "jurisdiction": "jp",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "并网储能网络安全要求与储能补贴（经济产业省）",
    "status": "adopted",
    "url": "https://www.orrick.com/zh-CN/Insights/2026/05/Japan-Renewables-Alert-72",
    "statusNote": "据报道 2027 年 4 月起新并网的光伏和储能须满足电网规范网络安全要求",
    "basis": "电网规范与补贴条件"
   },
   "nameZh": "日本储能并网网络安全要求与补贴",
   "shortZh": "日本储能网络安全要求",
   "category": "jp",
   "relevance": "core",
   "tags": [
    "储能",
    "网络安全",
    "补贴"
   ],
   "summaryZh": "日本通过长期脱碳电源拍卖和经济产业省、东京都等补贴支持电网侧储能。据报道，经济产业省决定 2027 年 4 月起新并网的光伏和储能系统须满足电网规范的网络安全要求（低压并网 2027 年 10 月起，待核实），并在 2026 年 6 月修订的电池产业战略中强调区分国产和海外电池。具体是否限制中国电芯尚无官方明确规定。",
   "impactZh": [
    "中国储能系统进入日本须满足网络安全认证",
    "补贴和拍卖可能倾向国产或友好国家电池"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "储能电芯来源可能影响补贴资格",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2027-04-01",
     "kind": "apply",
     "label": "新并网储能须满足网络安全要求（据报道）",
     "verified": false
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "日本经济产业省（METI）",
    "url": "https://www.orrick.com/zh-CN/Insights/2026/05/Japan-Renewables-Alert-72",
    "items": [],
    "outlook": "据报道 2027 年 4 月起新并网的光伏和储能须满足电网规范网络安全要求"
   }
  },
  {
   "id": "kr-ev-subsidy",
   "oeil": "",
   "jurisdiction": "kr",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "2026 年电动车购车补贴方案",
    "status": "adopted",
    "url": "https://www.electrive.com/2026/04/16/south-korea-to-restrict-subsidies-for-foreign-electric-vehicles/",
    "statusNote": "乘用车已引入供应链贡献评分，比亚迪乘用车未获补贴资格；2027 年全额补贴价格上限降至 5,000 万韩元，产业贡献权重拟进一步提高",
    "basis": "按能量密度、产业贡献等评分发放"
   },
   "nameZh": "韩国电动车补贴：能量密度与产业贡献评分",
   "shortZh": "韩国电动车补贴",
   "category": "kr",
   "relevance": "core",
   "tags": [
    "购车补贴",
    "磷酸铁锂",
    "电动大巴"
   ],
   "summaryZh": "韩国电动车补贴长期按续航、能效、电池能量密度和可回收性区分，对磷酸铁锂电池车型不利。2026 年电动大巴补贴引入能量密度系数，低能量密度车型不再获得全额补贴，中国品牌大巴补贴据估算减半以上。乘用车补贴已按技术能力、供应链贡献、环境政策、售后和安全五类评分，比亚迪乘用车因供应链贡献不足未获补贴资格；政府计划 2027 年上半年进一步提高产业贡献权重，全额补贴价格上限由 5,300 万韩元降至 5,000 万韩元；2026 年 7 月起车企须提供电动车火灾专项保险证明才能获得补贴。",
   "impactZh": [
    "使用磷酸铁锂电池的中国大巴和乘用车补贴明显减少",
    "在韩采购和技术合作将影响补贴额"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "磷酸铁锂电池在补贴中处于劣势",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "评估高能量密度产品在韩国的适配"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-01-01",
     "kind": "apply",
     "label": "2026 年补贴方案实施（电动大巴能量密度系数）"
    },
    {
     "date": "2026-07-01",
     "kind": "apply",
     "label": "须提供电动车火灾保险证明"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "韩国气候能源环境部 / 产业部",
    "url": "https://www.electrive.com/2026/04/16/south-korea-to-restrict-subsidies-for-foreign-electric-vehicles/",
    "items": [
     {
      "date": "2026-01-01",
      "lane": "kr",
      "text": "2026 年补贴方案实施（电动大巴能量密度系数）"
     },
     {
      "date": "2026-07-01",
      "lane": "kr",
      "text": "须提供电动车火灾保险证明"
     }
    ],
    "outlook": "乘用车已引入供应链贡献评分，比亚迪乘用车未获补贴资格；2027 年全额补贴价格上限降至 5,000 万韩元，产业贡献权重拟进一步提高"
   }
  },
  {
   "id": "kr-ess-ccm",
   "oeil": "",
   "jurisdiction": "kr",
   "ptype": "energy",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "储能中央合同市场（韩国电力交易所 15 年合同）",
    "status": "adopted",
    "url": "https://en.sedaily.com/finance/2026/01/18/koreas-big-3-battery-makers-battle-for-700m-ess-contract",
    "statusNote": "价格与非价格评分 50:50；第三轮（1,194 MW）2026 年 11 月公布：三星 SDI 中标 62.9%（751 MW），SK On 37.1%，LG 新能源未投标",
    "basis": "政府集中招标储能容量"
   },
   "nameZh": "韩国储能中央合同市场：非价格评分偏向国内产业",
   "shortZh": "韩国储能招标",
   "category": "kr",
   "relevance": "core",
   "tags": [
    "储能",
    "招标",
    "本地化"
   ],
   "summaryZh": "韩国通过电力交易所集中招标储能容量，中标项目获 15 年合同。第二轮把价格与非价格评分比例由 60:40 调为 50:50，国内产业贡献（含电池国产化）成为决定性因素，三星 SDI、LG 新能源、SK On 争夺订单；2026 年 11 月公布的第三轮结果（1,194 MW）中，三星 SDI 获 62.9%（751 MW），SK On 获 37.1%，LG 新能源未参与投标。",
   "impactZh": [
    "中国储能电池难以直接中标",
    "韩国电池企业磷酸铁锂储能产品的正极材料仍主要来自中国"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "国内电池企业优先",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-01-18",
     "kind": "info",
     "label": "第二轮招标评分改为价格与非价格 50:50"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "韩国气候能源环境部 / 产业部",
    "url": "https://en.sedaily.com/finance/2026/01/18/koreas-big-3-battery-makers-battle-for-700m-ess-contract",
    "items": [
     {
      "date": "2026-01-18",
      "lane": "kr",
      "text": "第二轮招标评分改为价格与非价格 50:50"
     }
    ],
    "outlook": "价格与非价格评分 50:50；第三轮（1,194 MW）2026 年 11 月公布：三星 SDI 中标 62.9%（751 MW），SK On 37.1%，LG 新能源未投标"
   }
  },
  {
   "id": "au-chbp",
   "oeil": "",
   "jurisdiction": "au",
   "ptype": "energy",
   "local": false,
   "act": {
    "kind": "nat-scheme",
    "ref": "户用电池补贴计划（Cheaper Home Batteries Program）",
    "status": "adopted",
    "url": "http://www.pv-magazine-australia.com/2026/12/11/myefo-shaves-3-2-billion-from-cheaper-home-batteries-program/",
    "statusNote": "2026 年 12 月年中预算削减 32 亿澳元：2027-04-01 起折扣下调（10 kWh 电池约由 2,516 澳元降至 1,850 澳元），计划提前一年于 2029 年底结束",
    "basis": "通过小规模技术证书（STC）为户用和小企业电池提供约 30% 折扣"
   },
   "nameZh": "澳大利亚户用电池补贴计划",
   "shortZh": "澳大利亚户用电池补贴",
   "category": "au",
   "relevance": "core",
   "tags": [
    "户用储能",
    "补贴",
    "STC"
   ],
   "summaryZh": "2025 年 7 月 1 日起，澳大利亚通过小规模技术证书为户用和小企业电池提供约 30% 的安装折扣。2025 年 12 月预算由 23 亿澳元扩大到 72 亿澳元，目标 2030 年前支持 200 万套以上；2026 年 5 月 1 日起 STC 系数降至 6.8，并按电池容量分档，14 kWh 以上逐步减少。2026 年 12 月年中经济和财政展望（MYEFO）削减 32 亿澳元：2027 年 4 月 1 日起折扣下调（10 kWh 电池约由 2,516 澳元降至 1,850 澳元），计划提前一年于 2029 年底结束。计划对电池原产地没有限制。",
   "impactZh": [
    "澳大利亚户用储能是中国户储产品的重要市场，补贴退坡将放缓需求",
    "补贴没有原产地限制，中国产品可以平等参与"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "户储电芯需求受补贴节奏影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-07-01",
     "kind": "apply",
     "label": "计划启动"
    },
    {
     "date": "2026-05-01",
     "kind": "amend",
     "label": "STC 系数降至 6.8，按容量分档"
    },
    {
     "date": "2026-12-11",
     "kind": "amend",
     "label": "年中预算削减 32 亿澳元"
    },
    {
     "date": "2027-04-01",
     "kind": "apply",
     "label": "折扣下调（10 kWh 约 2,516→1,850 澳元）"
    },
    {
     "date": "2029-12-31",
     "kind": "deadline",
     "label": "计划提前结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "澳大利亚气候变化能源环境水务部",
    "url": "http://www.pv-magazine-australia.com/2026/12/11/myefo-shaves-3-2-billion-from-cheaper-home-batteries-program/",
    "items": [
     {
      "date": "2025-07-01",
      "lane": "au",
      "text": "计划启动"
     },
     {
      "date": "2026-05-01",
      "lane": "au",
      "text": "STC 系数降至 6.8，按容量分档"
     },
     {
      "date": "2026-12-11",
      "lane": "au",
      "text": "年中预算削减 32 亿澳元"
     }
    ],
    "outlook": "2026 年 12 月年中预算削减 32 亿澳元：2027-04-01 起折扣下调（10 kWh 电池约由 2,516 澳元降至 1,850 澳元），计划提前一年于 2029 年底结束"
   }
  },
  {
   "id": "au-cmpti",
   "oeil": "",
   "jurisdiction": "au",
   "ptype": "minerals",
   "local": true,
   "act": {
    "kind": "nat-act",
    "ref": "关键矿产生产税收激励（“澳大利亚未来制造”）",
    "status": "adopted",
    "url": "https://www.dcceew.gov.au/",
    "statusNote": "适用于 2027–28 至 2039–40 财年",
    "basis": "对在澳加工和精炼关键矿产的成本给予 10% 可退还税收抵免"
   },
   "nameZh": "澳大利亚关键矿产加工税收激励",
   "shortZh": "澳大利亚关键矿产激励",
   "category": "au",
   "relevance": "core",
   "tags": [
    "关键矿产",
    "锂",
    "加工"
   ],
   "summaryZh": "“澳大利亚未来制造”计划下的关键矿产生产税收激励，对在澳大利亚加工和精炼锂、镍、稀土等 31 种关键矿产的合格成本给予 10% 可退还税收抵免，适用于 2027–28 至 2039–40 财年，每个项目最长 10 年。目的是把锂辉石等原料的加工环节留在澳大利亚，减少对中国精炼的依赖。",
   "impactZh": [
    "澳大利亚锂辉石出口中国的格局可能逐步改变",
    "中国企业参与澳大利亚加工项目须经外资审查"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响电池原料来源",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2027-07-01",
     "kind": "apply",
     "label": "激励开始适用（2027–28 财年）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "澳大利亚气候变化能源环境水务部",
    "url": "https://www.dcceew.gov.au/",
    "items": [],
    "outlook": "适用于 2027–28 至 2039–40 财年"
   }
  },
  {
   "id": "sa-localisation",
   "oeil": "",
   "jurisdiction": "sa",
   "ptype": "invest",
   "local": true,
   "act": {
    "kind": "nat-policy",
    "ref": "政府采购本地含量要求与电动车、储能本地化",
    "status": "adopted",
    "url": "https://en.wikipedia.org/wiki/Ceer_Motors",
    "statusNote": "未见地方含量与政府采购局公布电动车、储能行业统一的 2030 年本地含量比例；已知 LCGPA 与 Ceer 的协议设定 45% 本地含量目标（分析人士称目标年为 2034 年）",
    "basis": "《沙特 2030 愿景》；地方含量与政府采购局（LCGPA）"
   },
   "nameZh": "沙特本地含量要求与电动车、储能本地化",
   "shortZh": "沙特本地化要求",
   "category": "sa",
   "relevance": "core",
   "tags": [
    "本地含量",
    "政府采购",
    "储能"
   ],
   "summaryZh": "沙特通过地方含量与政府采购局在政府和国企采购中设定本地含量要求，并以主权基金项目推动电动车和储能本地化：国家电动车品牌 Ceer 签署 55 亿里亚尔供应协议，其中 80% 给沙特企业；Lucid 在当地设厂。地方含量与政府采购局与 Ceer 的协议设定 45% 本地含量目标（分析人士称目标年为 2034 年）；未见电动车、储能行业统一的法定比例。储能方面，沙特电力公司等大规模招标主要由中国企业供货，2026 年起已有中国储能企业与本地伙伴合资建设储能系统工厂。本地含量按在沙特境内创造的价值计算，而非电芯产地。",
   "impactZh": [
    "在沙特设立系统集成或组装工厂有助于满足本地含量要求",
    "中国储能企业是沙特大型储能项目的主要供应商"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "本地电芯产能尚未形成",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-02-01",
     "kind": "info",
     "label": "Ceer 签署约 9.86 亿美元本地化供应协议（据报道）",
     "verified": false
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "沙特地方含量与政府采购局（LCGPA）等",
    "url": "https://en.wikipedia.org/wiki/Ceer_Motors",
    "items": [
     {
      "date": "2026-02-01",
      "lane": "sa",
      "text": "Ceer 签署约 9.86 亿美元本地化供应协议（据报道）",
      "verified": false
     }
    ],
    "outlook": "未见地方含量与政府采购局公布电动车、储能行业统一的 2030 年本地含量比例；已知 LCGPA 与 Ceer 的协议设定 45% 本地含量目标（分析人士称目标年为 2034 年）"
   }
  },
  {
   "id": "ae-icv",
   "oeil": "",
   "jurisdiction": "ae",
   "ptype": "invest",
   "local": true,
   "act": {
    "kind": "nat-scheme",
    "ref": "国家“国内价值”（ICV）计划（2021 年内阁第 72 号决议；2026 年更新待核实）",
    "status": "adopted",
    "url": "https://moiat.gov.ae/en/icv",
    "statusNote": "据报道 2026 年内阁新决议更新国家 ICV 计划、加强约束力；未能在官方来源核实决议编号和内容（待核实）",
    "basis": "政府和国企采购按国内价值评分"
   },
   "nameZh": "阿联酋“国内价值”（ICV）采购计划",
   "shortZh": "阿联酋 ICV 计划",
   "category": "ae",
   "relevance": "core",
   "tags": [
    "本地化",
    "政府采购",
    "储能"
   ],
   "summaryZh": "阿联酋 ICV 计划按供应商在国内的支出、雇佣、投资等计算“国内价值”分数，用于政府和国企（如 ADNOC）采购评标；ADNOC 计划 2030 年前采购 900 亿迪拉姆本地制造产品。现行框架为 2021 年内阁第 72 号决议；据报道 2026 年内阁通过新决议更新计划、加强约束力，但决议编号和内容未能在官方来源核实。储能方面，马斯达尔的全天候光储项目（5.2 GW 光伏加 19 GWh 储能）由比亚迪、阳光电源等中国企业供货。",
   "impactZh": [
    "在阿联酋设立本地实体和产能有助于提高 ICV 分数",
    "中国储能企业已是阿联酋大型项目的主要供应商"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-04-01",
     "kind": "adopt",
     "label": "据报道内阁通过新的国家 ICV 计划决议（编号和日期待核实）",
     "verified": false
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "阿联酋工业和先进技术部（MoIAT）",
    "url": "https://moiat.gov.ae/en/icv",
    "items": [
     {
      "date": "2026-04-01",
      "lane": "ae",
      "text": "据报道内阁通过新的国家 ICV 计划决议（编号和日期待核实）",
      "verified": false
     }
    ],
    "outlook": "据报道 2026 年内阁新决议更新国家 ICV 计划、加强约束力；未能在官方来源核实决议编号和内容（待核实）"
   }
  },
  {
   "id": "ma-battery-hub",
   "oeil": "",
   "jurisdiction": "ma",
   "ptype": "incentive",
   "local": false,
   "act": {
    "kind": "nat-policy",
    "ref": "《投资宪章》（2022）与电池产业园区激励",
    "status": "adopted",
    "url": "https://www.pv-magazine.com/2026/08/03/morocco-hosts-africas-first-battery-manufacturing-plant/",
    "statusNote": "非洲开发银行 2026-07-24 批准 1 亿欧元贷款；国轩一期产能 10 GWh，原定 2026 年三季度投产已推迟，暂无新日期",
    "basis": "投资补贴、工业加速区税收优惠"
   },
   "nameZh": "摩洛哥电池产业投资激励与中国企业布局",
   "shortZh": "摩洛哥电池产业激励",
   "category": "ma",
   "relevance": "core",
   "tags": [
    "投资激励",
    "电池工厂",
    "对欧出口"
   ],
   "summaryZh": "摩洛哥以 2022 年《投资宪章》补贴、工业加速区五年企业所得税减免和自贸区优惠吸引电池项目，并在乔尔夫拉斯法尔设立 283 公顷电池专属园区。国轩高科在盖尼特拉建设非洲首座电池超级工厂，一期产能 10 GWh（2024 年协议为 20 GWh），原定 2026 年三季度投产已推迟、暂无新日期，非洲开发银行 2026 年 7 月 24 日批准 1 亿欧元贷款；贝特瑞、中伟股份等中国企业布局负极、正极前驱体和回收项目。摩洛哥与欧盟、美国均有自贸协定，但美国 FEOC 规则限制中国控股工厂的产品享受美国税收抵免。",
   "impactZh": [
    "摩洛哥是中国电池产业链对欧出口的重要基地",
    "对美出口难以利用美摩自贸协定，因受 FEOC 和 301 规则限制"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "中国电池企业在摩洛哥设厂服务欧洲",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "核算对欧出口的原产地和碳足迹"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-07-24",
     "kind": "info",
     "label": "非洲开发银行批准 1 亿欧元贷款支持国轩项目"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "摩洛哥投资部 / AMDIE",
    "url": "https://www.pv-magazine.com/2026/08/03/morocco-hosts-africas-first-battery-manufacturing-plant/",
    "items": [
     {
      "date": "2026-07-24",
      "lane": "ma",
      "text": "非洲开发银行批准 1 亿欧元贷款支持国轩项目"
     }
    ],
    "outlook": "非洲开发银行 2026-07-24 批准 1 亿欧元贷款；国轩一期产能 10 GWh，原定 2026 年三季度投产已推迟，暂无新日期"
   }
  },
  {
   "id": "my-ev-duty",
   "oeil": "",
   "jurisdiction": "my",
   "ptype": "trade",
   "local": true,
   "act": {
    "kind": "nat-rule",
    "ref": "电动车整车（CBU）进口免税期结束与散件（CKD）免税延续",
    "status": "adopted",
    "url": "https://www.lowyat.net/2026/398651/miti-no-plans-to-reverse-cbu-ev-policy/",
    "statusNote": "CBU 免税 2025-12-31 结束；2026-07-01 起进口 CBU 电动车须到岸价 ≥20 万林吉特并满足功率门槛；CKD 免税至 2027-12-31",
    "basis": "投资贸易工业部电动车激励政策"
   },
   "nameZh": "马来西亚电动车进口免税调整：整车收紧、散件延续",
   "shortZh": "马来西亚电动车关税",
   "category": "my",
   "relevance": "core",
   "tags": [
    "关税",
    "本地组装",
    "CKD"
   ],
   "summaryZh": "马来西亚对整车进口电动车的全额免税于 2025 年 12 月 31 日结束，中国产整车依《中国—东盟自贸协定》适用较低进口税，另加消费税和销售税。投资贸易工业部 2026 年 1 月起要求新进口整车电动车车型售价高于 25 万林吉特、功率不低于 200 kW；7 月 1 日起改为申报到岸价不低于 20 万林吉特并设最低功率要求。本地组装（CKD）电动车继续免除进口税、消费税和销售税至 2027 年 12 月 31 日。投资贸易工业部表示无意撤回新政策。",
   "impactZh": [
    "中国品牌转向在马来西亚本地组装",
    "2027 年底前是 CKD 免税窗口期"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "本地组装带动电池包需求",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2025-12-31",
     "kind": "deadline",
     "label": "CBU 电动车免税结束"
    },
    {
     "date": "2026-01-21",
     "kind": "adopt",
     "label": "投资贸易工业部规定新进口整车电动车售价 >25 万林吉特"
    },
    {
     "date": "2026-07-01",
     "kind": "apply",
     "label": "改为到岸价 ≥20 万林吉特并设功率门槛"
    },
    {
     "date": "2027-12-31",
     "kind": "deadline",
     "label": "CKD 电动车免税结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "马来西亚投资贸易工业部（MITI）",
    "url": "https://paultan.org/2026/05/06/miti-confirms-changes-to-cbu-ev-policy-minimum-cif-value-of-rm200k-at-least-245-ps-effective-july-1-2026/",
    "items": [
     {
      "date": "2025-12-31",
      "lane": "my",
      "text": "CBU 电动车免税结束"
     },
     {
      "date": "2026-01-21",
      "lane": "id",
      "text": "投资贸易工业部规定新进口整车电动车售价 >25 万林吉特"
     },
     {
      "date": "2026-07-01",
      "lane": "id",
      "text": "改为到岸价 ≥20 万林吉特并设功率门槛"
     }
    ],
    "outlook": "CBU 免税 2025-12-31 结束；2026-07-01 起进口 CBU 电动车须到岸价 ≥20 万林吉特并满足功率门槛；CKD 免税至 2027-12-31"
   }
  },
  {
   "id": "za-12v",
   "oeil": "",
   "jurisdiction": "za",
   "ptype": "incentive",
   "local": true,
   "act": {
    "kind": "nat-act",
    "ref": "《所得税法》第 12V 条：电动车和氢能车生产投资 150% 扣除",
    "status": "adopted",
    "url": "https://investmentpolicy.unctad.org/investment-policy-monitor/measures/4902/south-africa-introduces-an-investment-allowance-for-new-investments-in-production-of-electric-vehicles",
    "statusNote": "2026-03-01 起适用；汽车生产与发展计划（APDP）正在复审",
    "basis": "对生产纯电动车、氢能车及其零部件（含电池）的新投资给予 150% 税前扣除"
   },
   "nameZh": "南非电动车生产投资 150% 税收扣除",
   "shortZh": "南非电动车投资激励",
   "category": "za",
   "relevance": "core",
   "tags": [
    "投资激励",
    "电动车生产",
    "电池"
   ],
   "summaryZh": "南非 2023 年预算宣布、2025 年立法的第 12V 条自 2026 年 3 月 1 日起允许车企对生产纯电动车、氢能车及其电池等零部件的新厂房和设备投资按 150% 税前扣除。南非汽车产业以对欧出口为主，激励旨在应对欧洲电动化后的出口风险。截至 2026 年 9 月尚无车企宣布据此投资；进口电动车关税（据报道 25%）高于燃油车，政府讨论是否调整对中国车的关税。",
   "impactZh": [
    "在南非生产电动车和电池可获税收优惠，但市场规模有限",
    "对中国整车关税可能调整"
   ],
   "batteryImpact": {
    "level": "medium",
    "levelNote": "电池生产投资同样适用",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": [
     "评估为南非出口型车企配套电池包"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-03-01",
     "kind": "apply",
     "label": "第 12V 条投资扣除开始适用"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "南非税务局 / 贸工部",
    "url": "https://investmentpolicy.unctad.org/investment-policy-monitor/measures/4902/south-africa-introduces-an-investment-allowance-for-new-investments-in-production-of-electric-vehicles",
    "items": [
     {
      "date": "2026-03-01",
      "lane": "za",
      "text": "第 12V 条投资扣除开始适用"
     }
    ],
    "outlook": "2026-03-01 起适用；汽车生产与发展计划（APDP）正在复审"
   }
  },
  {
   "id": "cl-lithium",
   "oeil": "",
   "jurisdiction": "cl",
   "ptype": "minerals",
   "local": true,
   "act": {
    "kind": "nat-policy",
    "ref": "国家锂战略（2023）与 CORFO 优惠价锂供应机制",
    "status": "adopted",
    "url": "https://www.mining.com/?p=1178292",
    "statusNote": "Codelco 与 SQM 合资企业 NovaAndino 2025 年 12 月底完成组建，新条款 2031 年起适用，天齐锂业诉讼仍在进行；比亚迪、青山退出智利锂加工项目",
    "basis": "国家主导锂资源开发；向在智利增值加工的企业提供优惠价碳酸锂"
   },
   "nameZh": "智利国家锂战略与增值加工要求",
   "shortZh": "智利锂政策",
   "category": "cl",
   "relevance": "core",
   "tags": [
    "锂",
    "国家控股",
    "优惠价供应"
   ],
   "summaryZh": "智利 2023 年 4 月公布国家锂战略，由国家主导锂资源开发：Codelco 与 SQM 组建的合资企业（NovaAndino）已于 2025 年 12 月底完成组建，Codelco 控股 2031 年起的阿塔卡马盐湖开发；天齐锂业的相关诉讼仍在进行。CORFO 要求锂生产商以优惠价向在智利投资正极、电池等增值项目的“专业生产商”供应碳酸锂；比亚迪和青山（永青科技）曾获资格，但因锂价下跌等原因退出，CORFO 于 2026 年 1 月取消比亚迪资格，并准备新一轮招标。卡斯特政府 2026 年 3 月就任后基本延续现有框架。",
   "impactZh": [
    "在智利获取锂资源须与国家企业合作",
    "优惠价锂附带在智利增值加工的义务，中国企业已有退出案例"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响锂原料",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2023-04-20",
     "kind": "adopt",
     "label": "公布国家锂战略"
    },
    {
     "date": "2026-01-27",
     "kind": "info",
     "label": "CORFO 取消比亚迪“专业生产商”资格（日期待核实）",
     "verified": false
    },
    {
     "date": "2026-03-11",
     "kind": "info",
     "label": "卡斯特政府就任"
    },
    {
     "date": "2025-12-27",
     "kind": "info",
     "label": "Codelco 与 SQM 合资企业 NovaAndino 完成组建"
    }
   ],
   "tracking": {
    "asOf": "2026-12-18",
    "source": "智利生产促进局（CORFO）/ 政府",
    "url": "https://www.mining.com/?p=1178292",
    "items": [
     {
      "date": "2023-04-20",
      "lane": "cl",
      "text": "公布国家锂战略"
     },
     {
      "date": "2026-01-27",
      "lane": "cl",
      "text": "CORFO 取消比亚迪“专业生产商”资格（日期待核实）",
      "verified": false
     },
     {
      "date": "2026-03-11",
      "lane": "cl",
      "text": "卡斯特政府就任"
     },
     {
      "date": "2025-12-27",
      "lane": "cl",
      "text": "Codelco 与 SQM 合资企业 NovaAndino 完成组建"
     }
    ],
    "outlook": "Codelco 与 SQM 合资企业 NovaAndino 2025 年 12 月底完成组建，新条款 2031 年起适用，天齐锂业诉讼仍在进行；比亚迪、青山退出智利锂加工项目"
   }
  },
  {
   "id": "ar-rigi",
   "oeil": "",
   "jurisdiction": "ar",
   "ptype": "invest",
   "local": false,
   "act": {
    "kind": "nat-act",
    "ref": "大型投资激励制度（RIGI，第 27.742 号法律）",
    "status": "adopted",
    "url": "https://www.miningweekly.com/article/lithium-argentina-secures-rigi-approval-for-its-cauchari-olaroz-expansion-2026-05-15",
    "statusNote": "锂项目可免资本品进口关税，获批三年后免出口关税；赣锋参与的考查里-奥拉罗斯二期 2026 年 5 月获批",
    "basis": "对大型投资提供税收、关税、外汇和法律稳定性保障"
   },
   "nameZh": "阿根廷大型投资激励制度（RIGI）与锂项目",
   "shortZh": "阿根廷 RIGI",
   "category": "ar",
   "relevance": "core",
   "tags": [
    "锂",
    "投资激励",
    "出口关税"
   ],
   "summaryZh": "阿根廷 2024 年通过第 27.742 号法律设立 RIGI，为大型投资提供降低企业所得税、资本品免进口关税、获批三年后免出口关税、外汇自由和 30 年法律稳定性等保障。锂资源归各省所有，项目仍须缴纳省级权益金。赣锋锂业与美洲锂业合作的考查里-奥拉罗斯二期于 2026 年 5 月获批，截至当时共 16 个项目获批；赣锋控股的萨尔塔省 PPG 项目已提交申请。",
   "impactZh": [
    "中国锂企在阿根廷扩产可获长期税收和法律稳定性保障",
    "阿根廷是中国锂企海外资源布局最集中的国家之一"
   ],
   "batteryImpact": {
    "level": "low",
    "levelNote": "间接影响锂原料",
    "segments": [],
    "compliance": [],
    "access": [],
    "support": [],
    "actions": []
   },
   "council": [],
   "milestones": [
    {
     "date": "2024-07-08",
     "kind": "adopt",
     "label": "第 27.742 号法律公布（含 RIGI）"
    },
    {
     "date": "2026-05-15",
     "kind": "info",
     "label": "考查里-奥拉罗斯二期获 RIGI 批准"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "阿根廷经济部",
    "url": "https://www.miningweekly.com/article/lithium-argentina-secures-rigi-approval-for-its-cauchari-olaroz-expansion-2026-05-15",
    "items": [
     {
      "date": "2024-07-08",
      "lane": "ar",
      "text": "第 27.742 号法律公布（含 RIGI）"
     },
     {
      "date": "2026-05-15",
      "lane": "ar",
      "text": "考查里-奥拉罗斯二期获 RIGI 批准"
     }
    ],
    "outlook": "锂项目可免资本品进口关税，获批三年后免出口关税；赣锋参与的考查里-奥拉罗斯二期 2026 年 5 月获批"
   }
  },
  {
   "id": "in-bis-crs",
   "oeil": "",
   "jurisdiction": "in",
   "ptype": "product",
   "local": false,
   "act": {
    "kind": "nat-rule",
    "ref": "《电子和 IT 产品（强制注册要求）令》（2021）及 IS 16046 锂电池标准",
    "status": "adopted",
    "url": "https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/",
    "statusNote": "2027-05-01 起新申请证书须附额定容量核查报告",
    "basis": "BIS 强制注册制度（CRS）"
   },
   "nameZh": "印度锂电池 BIS 强制注册与容量核查",
   "shortZh": "印度 BIS 锂电池认证",
   "category": "in",
   "relevance": "core",
   "tags": [
    "认证",
    "BIS",
    "锂电池"
   ],
   "summaryZh": "在印度销售或进口的便携式密封锂电芯和电池须按 IS 16046（第 2 部分）完成 BIS 强制注册，进口产品同样适用，海关凭注册放行。由于发现额定容量虚标，电子信息技术部 2026 年 2 月 3 日下令把额定容量核查纳入检测，BIS 随后发布指南：2027 年 5 月 1 日起新申请证书的检测报告须包含容量核查，现有证书到期前有效。动力电池和储能电池不适用这一制度，分别适用 AIS-156 等标准。BIS 注册审核周期较长，是中国电池企业进入印度市场的主要合规门槛之一。",
   "impactZh": [
    "对印出口锂电芯和电池须提前完成 BIS 注册和容量测试",
    "注册周期影响新产品上市节奏"
   ],
   "batteryImpact": {
    "level": "high",
    "levelNote": "对印出口电芯和电池的准入前提",
    "segments": [],
    "compliance": [
     "完成 IS 16046 注册和额定容量核查测试"
    ],
    "access": [],
    "support": [],
    "actions": [
     "预留注册和测试周期"
    ]
   },
   "council": [],
   "milestones": [
    {
     "date": "2026-02-03",
     "kind": "amend",
     "label": "电子信息技术部下令强制核查额定容量"
    },
    {
     "date": "2027-05-01",
     "kind": "apply",
     "label": "新申请 BIS 证书须附额定容量核查报告"
    }
   ],
   "tracking": {
    "asOf": "2026-12-17",
    "source": "印度电子信息技术部 / BIS",
    "url": "https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/",
    "items": [
     {
      "date": "2026-02-03",
      "lane": "in",
      "text": "电子信息技术部下令强制核查额定容量"
     }
    ],
    "outlook": "2027-05-01 起新申请证书须附额定容量核查（过渡期至 4 月 30 日）；现有证书到期前有效"
   }
  },
  {
   "id": "us-adcvd-sea4",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "solarOnly": true,
   "act": {
    "kind": "nat-trade",
    "ref": "美国对柬埔寨、马来西亚、泰国、越南晶体硅光伏电池（含组件）的反倾销和反补贴令",
    "status": "adopted",
    "url": "https://www.federalregister.gov/documents/2025/06/24/2025-11589",
    "statusNote": "商务部 2025 年 4 月终裁，国际贸易委员会 2025 年 6 月 9 日作出损害终裁，征税令 2025 年 6 月 24 日在联邦公报发布",
    "basis": "1930 年《关税法》第 701 条、第 731 条（反补贴、反倾销）"
   },
   "nameZh": "美国对东南亚四国光伏电池和组件的双反关税",
   "shortZh": "美国东南亚四国光伏双反",
   "category": "us",
   "relevance": "core",
   "tags": [
    "双反",
    "光伏组件",
    "东南亚"
   ],
   "summaryZh": "美国对柬埔寨、马来西亚、泰国、越南产晶体硅光伏电池（含组装成组件的产品）征收反倾销税和反补贴税。2025 年 4 月商务部终裁、6 月征税令生效，部分柬埔寨企业合并税率超过 3,500%。这四国曾是中国光伏企业对美出口的主要生产基地。",
   "impactZh": [
    "中资企业在东南亚四国的电池片和组件产能对美出口基本受阻，多数企业已减产或转移",
    "税率按生产商和出口商组合确定，同一国家内企业间差异很大",
    "产能转向印度尼西亚、老挝、中东等地后，美国又对印度、印尼、老挝发起新一轮双反"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2025-04-25",
     "kind": "info",
     "label": "商务部终裁在联邦公报发布"
    },
    {
     "date": "2025-06-09",
     "kind": "info",
     "label": "国际贸易委员会作出损害终裁"
    },
    {
     "date": "2025-06-24",
     "kind": "apply",
     "label": "反倾销和反补贴征税令发布"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "美国联邦公报 / 商务部国际贸易管理局",
    "url": "https://www.federalregister.gov/documents/2025/06/24/2025-11589",
    "items": [
     {
      "date": "2025-04-25",
      "lane": "us",
      "text": "商务部公布终裁税率"
     },
     {
      "date": "2025-06-09",
      "lane": "us",
      "text": "国际贸易委员会损害终裁"
     },
     {
      "date": "2025-06-24",
      "lane": "us",
      "text": "征税令发布，部分税率因计算错误被修正"
     }
    ],
    "outlook": "征税令生效满一年后可申请年度复审，实际税率可能调整；关注规避调查"
   }
  },
  {
   "id": "us-adcvd-iil",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "solarOnly": true,
   "act": {
    "kind": "nat-trade",
    "ref": "美国对印度、印度尼西亚、老挝晶体硅光伏电池（含组件）的反倾销和反补贴令",
    "status": "adopted",
    "url": "https://www.federalregister.gov/documents/2026/11/09/2026-22825/crystalline-silicon-photovoltaic-cells-whether-or-not-assembled-into-modules-from-the-lao-peoples",
    "statusNote": "商务部 2026 年 9 月终裁，国际贸易委员会 2026 年 10 月 14 日表决认定损害，征税令 2026 年 11 月 9 日发布",
    "basis": "1930 年《关税法》第 701 条、第 731 条"
   },
   "nameZh": "美国对印度、印尼、老挝光伏电池和组件的双反关税",
   "shortZh": "美国印度、印尼、老挝光伏双反",
   "category": "us",
   "relevance": "core",
   "tags": [
    "双反",
    "光伏组件",
    "印尼"
   ],
   "summaryZh": "东南亚四国双反生效后，美国对印度、印度尼西亚和老挝产光伏电池和组件发起新一轮双反。商务部 2026 年 9 月终裁：印度反倾销幅度 123.04%、反补贴 126.09%（据报道合并最高约 249%），印尼反倾销 94.36%、反补贴 73.20%–173.70%，老挝反倾销约 65%；国际贸易委员会 10 月 14 日认定损害，征税令 11 月 9 日发布。",
   "impactZh": [
    "中资企业在印尼、老挝的新建电池片和组件产能对美出口受阻",
    "印度组件对美出口同样受限，印度企业转向本国市场",
    "美国光伏进口来源进一步转向中东、非洲等未被调查的地区，以及美国本土产能"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2026-09-16",
     "kind": "info",
     "label": "商务部终裁在联邦公报发布"
    },
    {
     "date": "2026-10-14",
     "kind": "info",
     "label": "国际贸易委员会表决认定损害"
    },
    {
     "date": "2026-11-09",
     "kind": "apply",
     "label": "反倾销和反补贴征税令发布"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "美国联邦公报",
    "url": "https://www.federalregister.gov/documents/2026/11/09/2026-22825/crystalline-silicon-photovoltaic-cells-whether-or-not-assembled-into-modules-from-the-lao-peoples",
    "items": [
     {
      "date": "2026-09-16",
      "lane": "us",
      "text": "商务部终裁公布"
     },
     {
      "date": "2026-10-14",
      "lane": "us",
      "text": "国际贸易委员会表决认定损害"
     },
     {
      "date": "2026-11-09",
      "lane": "us",
      "text": "征税令发布"
     }
    ],
    "outlook": "关注年度复审和对其他国家的新一轮调查"
   }
  },
  {
   "id": "us-232-poly",
   "oeil": "",
   "jurisdiction": "us",
   "ptype": "trade",
   "local": false,
   "solarOnly": true,
   "act": {
    "kind": "nat-trade",
    "ref": "第 11052 号总统公告：调整多晶硅及其衍生产品进口（232 条款）",
    "status": "adopted",
    "url": "https://www.presidency.ucsb.edu/documents/proclamation-11052-adjusting-imports-polysilicon-and-its-derivatives-into-the-united",
    "statusNote": "2026 年 8 月 6 日签署，2026 年 12 月 4 日起实施；取代 2026 年 2 月到期的 201 保障措施",
    "basis": "1962 年《贸易扩展法》第 232 条（国家安全）"
   },
   "nameZh": "美国多晶硅及衍生产品 232 措施：最低进口价格加 15% 关税",
   "shortZh": "美国多晶硅 232 措施",
   "category": "us",
   "relevance": "core",
   "tags": [
    "232 调查",
    "多晶硅",
    "最低进口价格"
   ],
   "summaryZh": "2026 年 8 月 6 日第 11052 号总统公告对多晶硅及其衍生产品实行最低进口价格并加征 15% 关税，12 月 4 日起实施：多晶硅 21 美元/千克、硅锭和硅片 100 美元/千克、电池片 0.22 美元/瓦、组件 0.38 美元/瓦；硅锭、硅片、电池片和组件另加 15% 关税（欧盟、日本、韩国等与普通关税合计 15%，英国 10%）。措施取代 2026 年 2 月到期的 201 保障措施。",
   "impactZh": [
    "适用所有来源国，东南亚、中东、印度等地产品同样受最低价格约束",
    "进口商须证明在美首次正常交易价格不低于最低进口价格",
    "在美投资多晶硅、硅锭、硅片和电池片产能的企业可申请豁免"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2026-02-06",
     "kind": "info",
     "label": "201 光伏保障措施到期"
    },
    {
     "date": "2026-08-06",
     "kind": "info",
     "label": "总统签署第 11052 号公告"
    },
    {
     "date": "2026-12-04",
     "kind": "apply",
     "label": "最低进口价格和 15% 关税开始实施"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "总统公告 / 美国海关",
    "url": "https://www.presidency.ucsb.edu/documents/proclamation-11052-adjusting-imports-polysilicon-and-its-derivatives-into-the-united",
    "items": [
     {
      "date": "2026-08-06",
      "lane": "us",
      "text": "签署第 11052 号公告"
     },
     {
      "date": "2026-12-03",
      "lane": "us",
      "text": "美国海关发布申报指引 CSMS #70580692"
     },
     {
      "date": "2026-12-04",
      "lane": "us",
      "text": "措施开始实施"
     }
    ],
    "outlook": "关注豁免计划细则和与 301、双反关税的叠加规则"
   }
  },
  {
   "id": "eu-inverter-security",
   "oeil": "",
   "solarOnly": true,
   "act": {
    "kind": "guideline",
    "ref": "欧委会关于限制欧盟资金支持使用高风险供应商逆变器项目的临时指引（2026 年 4 月）",
    "status": "adopted",
    "url": "https://www.solarpowereurope.org/press-releases/statement-seeking-clarity-on-the-european-commission-s-funding-restrictions",
    "statusNote": "2026 年 4 月通过，据报道已扩展到储能变流器；全文未公开，细节来自欧委会发言人和媒体报道",
    "basis": "欧盟经济安全战略；欧盟资金使用条件"
   },
   "nameZh": "欧盟对高风险光伏逆变器的限制措施",
   "shortZh": "欧盟逆变器安全限制",
   "category": "digital",
   "relevance": "core",
   "tags": [
    "逆变器",
    "网络安全",
    "高风险供应商"
   ],
   "summaryZh": "欧盟正从多条路径限制高风险供应商的光伏逆变器：2026 年 4 月欧委会临时指引禁止欧盟资金（含欧洲投资银行、欧洲复兴开发银行融资）支持使用高风险国家逆变器的项目；《网络安全法案》修订提案（COM(2026) 11）拟授权欧委会认定高风险供应商；2026 年 10 月专家组建议把逆变器列为《网络韧性法案》二类重要产品。立陶宛 2024 年已立法禁止高风险国家远程访问 100 kW 以上的光伏、风电和储能设施。",
   "impactZh": [
    "使用中国逆变器的项目难以获得欧盟资金和开发性金融支持",
    "《网络安全法案》修订和成员国措施可能把限制扩大到非公共资金项目",
    "储能变流器同样受影响"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2024-11-12",
     "kind": "info",
     "label": "立陶宛议会通过限制高风险国家远程访问能源设施的法律"
    },
    {
     "date": "2026-01-20",
     "kind": "info",
     "label": "欧委会提出《网络安全法案》修订提案 COM(2026) 11"
    },
    {
     "date": "2026-04-23",
     "kind": "info",
     "label": "欧委会临时指引限制欧盟资金支持使用高风险逆变器的项目（据媒体报道）"
    },
    {
     "date": "2026-11-01",
     "kind": "deadline",
     "label": "在建项目按原框架提交决定的截止日（据报道）"
    },
    {
     "date": "2027-04-15",
     "kind": "deadline",
     "label": "欧盟境外和非并网项目的过渡期结束（据报道）"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "欧委会发言人 / 行业协会 / 媒体报道",
    "url": "https://www.solarpowereurope.org/press-releases/statement-seeking-clarity-on-the-european-commission-s-funding-restrictions",
    "items": [
     {
      "date": "2025-12-16",
      "lane": "commission",
      "text": "欧盟经济安全文件把光伏逆变器列为高风险依赖"
     },
     {
      "date": "2026-04-23",
      "lane": "commission",
      "text": "欧委会临时指引出台"
     },
     {
      "date": "2026-10-08",
      "lane": "commission",
      "text": "智慧能源专家组建议限制高风险供应商"
     }
    ],
    "outlook": "关注欧委会光伏网络安全风险评估、《网络安全法案》修订谈判和更多成员国措施"
   }
  },
  {
   "id": "eu-pv-ecodesign",
   "oeil": "",
   "solarOnly": true,
   "act": {
    "kind": "planned",
    "ref": "光伏组件和逆变器生态设计条例、能效标签授权条例（筹备中）",
    "status": "planned",
    "url": "https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/12820-Energy-labelling-European-Commission-to-examine-need-for-new-rules-on-environmental-impact-of-photovoltaics_en",
    "statusNote": "欧委会征求意见平台显示计划 2026 年第二季度通过能效标签授权条例，截至 2026 年 12 月未见通过",
    "basis": "《生态设计指令》2009/125/EC、《能效标签框架条例》(EU) 2017/1369"
   },
   "nameZh": "欧盟光伏组件和逆变器生态设计与能效标签（筹备中）",
   "shortZh": "欧盟光伏生态设计与能效标签",
   "category": "renewable",
   "relevance": "core",
   "tags": [
    "生态设计",
    "能效标签",
    "碳足迹"
   ],
   "summaryZh": "欧委会自 2019 年起研究对光伏组件和逆变器实施生态设计和能效标签要求，2022 年工作草案涉及能效、性能衰减、耐久性、可维修性和信息要求等（草案未获欧委会通过）。欧委会计划 2026 年第二季度通过能效标签授权条例，截至 2026 年 12 月尚未通过。在过渡安排下，《生态设计和可持续产品条例》（ESPR）的一般框架在 2026 年底前不适用于光伏产品。",
   "impactZh": [
    "通过后，组件和逆变器在欧盟销售须满足最低性能要求并加贴能效标签",
    "若引入碳足迹要求，高碳电力生产的硅料和组件可能处于劣势",
    "欧洲光伏制造商支持强制要求，部分企业反对给组件加能效标签"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2026-06-30",
     "kind": "deadline",
     "label": "能效标签授权条例计划通过时间（第二季度，未按期通过）"
    },
    {
     "date": "2026-12-31",
     "kind": "deadline",
     "label": "ESPR 一般框架对光伏产品的过渡安排结束"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "欧委会征求意见平台",
    "url": "https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/12820-Energy-labelling-European-Commission-to-examine-need-for-new-rules-on-environmental-impact-of-photovoltaics_en",
    "items": [
     {
      "date": "2026-06-30",
      "lane": "commission",
      "text": "能效标签授权条例计划第二季度通过，未按期通过"
     }
    ],
    "outlook": "关注草案正式发布、WTO 通报和是否转入 ESPR 框架"
   }
  },
  {
   "id": "id-tkdn-solar",
   "oeil": "",
   "jurisdiction": "id",
   "ptype": "local",
   "local": true,
   "solarOnly": true,
   "act": {
    "kind": "nat-rule",
    "ref": "能矿部条例 2024 年第 11 号（电力基础设施使用国产商品）、工业部条例 2024 年第 34 号（光伏组件 TKDN 计算）",
    "status": "adopted",
    "url": "https://www.esdm.go.id/en/media-center/news-archives/beri-relaksasi-tkdn-plts-ini-batas-waktunya",
    "statusNote": "过渡放宽已到期；组件门槛是否下调未见正式文件，待官方确认",
    "basis": "印尼本地含量（TKDN）制度"
   },
   "nameZh": "印尼光伏电站和组件本地含量（TKDN）要求",
   "shortZh": "印尼光伏 TKDN",
   "category": "id",
   "relevance": "core",
   "tags": [
    "本地含量",
    "光伏组件"
   ],
   "summaryZh": "印尼要求电力基础设施项目（含光伏电站）使用达到 TKDN 本地含量门槛的国产商品。2024 年第 11 号能矿部条例把执行权从工业部移交能矿部，工业部继续认定单个产品的 TKDN 值。据国际能源署政策库，组件最低 TKDN 自 2025 年 1 月起为 60%，能矿部曾提议降至 40%，未见正式通过。对光伏电站的临时放宽（进口组件至 2025 年 6 月 30 日）已到期。",
   "impactZh": [
    "政府、国家电力公司（PLN）项目须使用满足 TKDN 的组件，进口组件基本无法参与",
    "据报道印尼国产组件 TKDN 多在 33%–59% 之间，满足 60% 门槛难度大",
    "在印尼设厂的中资组件企业可借 TKDN 进入本地市场，但对美出口受双反限制"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2025-01-01",
     "kind": "apply",
     "label": "组件 TKDN 最低 60% 开始适用（据国际能源署）"
    },
    {
     "date": "2025-06-30",
     "kind": "deadline",
     "label": "光伏电站使用进口组件的临时放宽到期"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "印尼能矿部 / 国际能源署政策库",
    "url": "https://www.iea.org/policies/20264-under-discussion-2025-local-content-requirements-for-electricity-infrastructure-projects",
    "items": [
     {
      "date": "2025-06-30",
      "lane": "id",
      "text": "临时放宽到期"
     }
    ],
    "outlook": "关注组件 TKDN 门槛是否下调以及 100 GW 光伏计划的采购规则"
   }
  },
  {
   "id": "vn-rooftop-solar",
   "oeil": "",
   "jurisdiction": "vn",
   "ptype": "energy",
   "local": false,
   "solarOnly": true,
   "act": {
    "kind": "nat-rule",
    "ref": "第 58/2025/ND-CP 号法令（屋顶光伏自发自用），经第 243/2026/ND-CP 号法令修订",
    "status": "adopted",
    "url": "https://www.bakermckenzie.com/en/insight/publications/2026/06/vietnam-decree-no-243-2026-nd-cp-enhanced-renewable-energy-dppa-framework",
    "statusNote": "第 58/2025 号法令 2025 年 3 月生效，取代第 135/2024 号法令；第 243/2026 号法令 2026 年 6 月 26 日发布并立即生效，余电上网比例由 20% 提高到 50%",
    "basis": "2024 年《电力法》"
   },
   "nameZh": "越南屋顶光伏自发自用规则",
   "shortZh": "越南屋顶光伏规则",
   "category": "vn",
   "relevance": "core",
   "tags": [
    "屋顶光伏",
    "自发自用"
   ],
   "summaryZh": "越南第 58/2025 号法令规定屋顶光伏自发自用机制，可选择并网或不并网。2026 年 6 月 26 日第 243/2026 号法令同时修订第 57/2025 号（直购电）和第 58/2025 号法令，把余电上网比例从发电量的 20% 提高到 50%，电网条件允许时 2030 年底前可超过 50%，并扩大余电可售对象。",
   "impactZh": [
    "工业园区和出口制造企业的屋顶光伏需求上升，带动组件和逆变器销售",
    "余电比例提高改善项目经济性",
    "越南在美双反之后仍有较大本土光伏产能，本地市场竞争加剧"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2025-03-03",
     "kind": "info",
     "label": "第 58/2025 号法令发布（2025 年 3 月）"
    },
    {
     "date": "2026-06-26",
     "kind": "apply",
     "label": "第 243/2026 号法令发布并生效，余电上网比例提高到 50%"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "律所解读（Baker McKenzie、VTN Partners 等）",
    "url": "https://vtn-partners.com/news/vietnam-overhauls-the-dppa-and-self-generation-self-consumption-regimes-decree-243-2026-nd-cp.html",
    "items": [
     {
      "date": "2026-06-26",
      "lane": "vn",
      "text": "第 243/2026 号法令发布"
     }
    ],
    "outlook": "关注越南电力集团（EVN）余电收购执行细则"
   }
  },
  {
   "id": "my-lss6",
   "oeil": "",
   "jurisdiction": "my",
   "ptype": "energy",
   "local": true,
   "solarOnly": true,
   "act": {
    "kind": "nat-rule",
    "ref": "马来西亚第六轮大型光伏招标（LSS6）",
    "status": "draft",
    "url": "https://solarquarter.com/2026/07/24/malaysia-launches-lss6-tender-for-2650-mw-solar-and-1250-mw-6000-mwh-battery-storage-projects/",
    "statusNote": "2026 年 7 月启动，招标文件 7 月 27 日至 8 月 28 日发售；截至 2026 年 12 月中旬未公布中标结果，预计 2027 年第一季度",
    "basis": "马来西亚能源委员会招标"
   },
   "nameZh": "马来西亚第六轮大型光伏招标（LSS6）",
   "shortZh": "马来西亚 LSS6 招标",
   "category": "my",
   "relevance": "core",
   "tags": [
    "招标",
    "光伏加储能",
    "本地组件"
   ],
   "summaryZh": "马来西亚能源委员会 2026 年 7 月启动第六轮大型光伏招标，总规模 2,650 MW，配套 1,250 MW 电池储能（储能容量各来源为 5,000 或 6,000 MWh）。据报道评标优先考虑使用马来西亚本地制造组件的投标，投标方须为马来西亚注册且本地股权不低于 51% 的企业或联合体成员。",
   "impactZh": [
    "本地组件优先和本地股权要求，有利于在马来西亚设厂并与本地企业合作的组件企业",
    "储能首次成为主要标包的必选项，带动储能系统需求",
    "马来西亚光伏产能受美国双反影响后，本地市场重要性上升"
   ],
   "batteryImpact": null,
   "council": [],
   "milestones": [
    {
     "date": "2026-07-27",
     "kind": "info",
     "label": "招标文件开始发售"
    },
    {
     "date": "2026-08-28",
     "kind": "deadline",
     "label": "招标文件发售截止"
    }
   ],
   "tracking": {
    "asOf": "2026-12-24",
    "source": "马来西亚能源委员会 / 行业媒体",
    "url": "https://solarquarter.com/2026/07/24/malaysia-launches-lss6-tender-for-2650-mw-solar-and-1250-mw-6000-mwh-battery-storage-projects/",
    "items": [
     {
      "date": "2026-07-24",
      "lane": "my",
      "text": "LSS6 招标启动"
     }
    ],
    "outlook": "预计 2027 年第一季度公布入围和中标名单"
   }
  }
];

window.CATEGORIES = {
  battery:   { zh: "电池与关键原材料",   color: "battery" },
  circular:  { zh: "循环经济",           color: "circular" },
  industry:  { zh: "产业政策与投资",     color: "industry" },
  supply:    { zh: "供应链与企业责任",   color: "supply" },
  safety:    { zh: "产品安全与化学品",   color: "safety" },
  power:     { zh: "电力市场与电网",     color: "power" },
  renewable: { zh: "可再生能源与能效",   color: "renewable" },
  transport: { zh: "交通与充电",         color: "transport" },
  carbon:    { zh: "碳定价与贸易",       color: "carbon" },
  digital:   { zh: "网络安全与人工智能", color: "digital" },
  uk:        { zh: "英国",               color: "uk" },
  in:        { zh: "印度", color: "in" },
  id:        { zh: "印度尼西亚", color: "id" },
  vn:        { zh: "越南", color: "vn" },
  th:        { zh: "泰国", color: "th" },
  us:        { zh: "美国", color: "us" },
  tr:        { zh: "土耳其", color: "tr" },
  br:        { zh: "巴西", color: "br" },
  mx:        { zh: "墨西哥", color: "mx" },
  ca:        { zh: "加拿大", color: "ca" },
  jp:        { zh: "日本", color: "jp" },
  kr:        { zh: "韩国", color: "kr" },
  au:        { zh: "澳大利亚", color: "au" },
  sa:        { zh: "沙特阿拉伯", color: "sa" },
  ae:        { zh: "阿联酋", color: "ae" },
  ma:        { zh: "摩洛哥", color: "ma" },
  my:        { zh: "马来西亚", color: "my" },
  za:        { zh: "南非", color: "za" },
  cl:        { zh: "智利", color: "cl" },
  ar:        { zh: "阿根廷", color: "ar" }
};
