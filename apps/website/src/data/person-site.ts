export type NavKey = "methods" | "projects" | "products" | "contact";
export type Tone = "blue" | "green" | "orange" | "plum" | "red" | "amber";

export type IconName =
  | "calendar"
  | "check"
  | "chevron-down"
  | "code"
  | "file-text"
  | "flask-conical"
  | "lightbulb"
  | "mail"
  | "message-circle"
  | "message-square"
  | "repeat"
  | "rocket"
  | "sparkles"
  | "send"
  | "target"
  | "twitter"
  | "users"
  | "x"
  | "youtube";

export const toneStyles: Record<
  Tone,
  {
    badge: string;
    iconSurface: string;
  }
> = {
  blue: {
    badge: "bg-[#E8F4FD] text-[var(--accent-primary)]",
    iconSurface: "bg-[#E8F4FD] text-[var(--accent-primary)]",
  },
  green: {
    badge: "bg-[#E8F5E9] text-[#2f8a3a]",
    iconSurface: "bg-[#E8F5E9] text-[#2f8a3a]",
  },
  orange: {
    badge: "bg-[#FFF3E0] text-[#d97706]",
    iconSurface: "bg-[#FFF3E0] text-[#d97706]",
  },
  plum: {
    badge: "bg-[#F3E5F5] text-[#8E24AA]",
    iconSurface: "bg-[#F3E5F5] text-[#8E24AA]",
  },
  red: {
    badge: "bg-[#FEE2E2] text-[#DC2626]",
    iconSurface: "bg-[#FEE2E2] text-[#DC2626]",
  },
  amber: {
    badge: "bg-[#FEF3C7] text-[#D97706]",
    iconSurface: "bg-[#FEF3C7] text-[#D97706]",
  },
};

export const navItems = [
  { key: "methods" as const, label: "方法论", href: "/methods" },
  { key: "projects" as const, label: "项目", href: "/projects" },
  { key: "products" as const, label: "产品", href: "/products" },
  { key: "contact" as const, label: "联系", href: "/contact" },
];

export const homePage = {
  hero: {
    title: "一边快速验证 AI 项目，一边长期建设 AI 基建、工程化与生产力系统。",
    description:
      "分享产品判断、AI workflow、创业试错，以及如何把 AI 真正变成可落地、可复用、可持续的系统。",
    actions: [
      { label: "看我的方法与复盘", href: "/methods", variant: "primary" as const },
      { label: "看我正在做的项目", href: "/projects", variant: "secondary" as const },
      { label: "联系我 / 交流合作", href: "/contact", variant: "secondary" as const },
    ],
    eyebrow: "Builder Hub",
    avatarLabel: "AI Builder",
  },
  identity: {
    title: "我是谁 / 我在做什么",
    cards: [
      {
        title: "短周期：快速验证",
        items: ["小项目、小实验", "冷启动、产品验证", "用户反馈、找 PMF 信号"],
      },
      {
        title: "长周期：长期建设",
        items: ["AI 基建、工程化", "Workflow / Harness", "可复用系统、生产力提效"],
      },
      {
        title: "我分享什么",
        items: ["产品判断、工作流设计", "创业复盘、AI 工程化", "内容与转化闭环"],
      },
    ],
  },
  routing: {
    title: "你来这里可以看什么",
    cards: [
      {
        title: "看我怎么判断问题和方向",
        description: "适合想看我对 AI 产品、增长、工作流、验证方法的分析。",
        cta: "看文章与方法论",
        href: "/methods",
      },
      {
        title: "看我们做过什么、试过什么",
        description: "适合想了解真实项目、实验过程、失败复盘和调整逻辑的人。",
        cta: "看项目与复盘",
        href: "/projects",
      },
      {
        title: "看我现在在做的产品",
        description: "适合已经对你的方向有认知，想进一步了解产品或工具的人。",
        cta: "看产品",
        href: "/products",
      },
      {
        title: "想聊项目、合作或交流？",
        description: "适合想直接和你沟通的人。",
        cta: "联系我",
        href: "/contact",
      },
    ],
  },
  featured: {
    eyebrow: "精选内容",
    title: "从这里开始",
    description: "精选几篇最具代表性的内容，帮你快速理解我在做什么、怎么做。",
    cards: [
      {
        tone: "blue" as const,
        tag: "方法论",
        title: "如何判断一个 AI idea 值不值得做",
        description: "从问题真实性、用户意愿、技术可行性三个维度，快速过滤和评估 AI 产品方向。",
        cta: "阅读全文 →",
        href: "/methods",
      },
      {
        tone: "orange" as const,
        tag: "复盘",
        title: "为什么很多 AI 产品没有真正壁垒",
        description: "从技术护城河、数据飞轮、用户迁移成本等角度，分析 AI 产品的真实竞争力。",
        cta: "阅读全文 →",
        href: "/methods",
      },
      {
        tone: "green" as const,
        tag: "视频",
        title: "什么是 harness engineering",
        description: "用系统工程的思路驾驭 AI 能力，构建可控、可复用、可持续迭代的 AI 工作流。",
        cta: "观看视频 →",
        href: "/methods",
      },
      {
        tone: "plum" as const,
        tag: "项目",
        title: "我们如何做短周期验证和长周期建设",
        description: "两种节奏并行：用短周期快速验证市场信号，用长周期沉淀基建和系统能力。",
        cta: "查看项目 →",
        href: "/projects",
      },
    ],
  },
  social: {
    eyebrow: "社交平台",
    title: "在不同平台，看不同内容",
    description: "每个平台承载不同类型的输出，找到最适合你的入口。",
    platforms: [
      {
        title: "X (Twitter)",
        description: "实时判断 / build in public / 碎片洞察",
        icon: "x" as const,
        tone: "blue" as const,
      },
      {
        title: "YouTube",
        description: "系统讲解 / 长内容 / 深度分析",
        icon: "youtube" as const,
        tone: "red" as const,
      },
      {
        title: "知乎",
        description: "结构化分析 / 长文 / 问答",
        badgeText: "知",
        tone: "blue" as const,
      },
      {
        title: "小红书",
        description: "创业真实感 / 人话版洞察 / 日常",
        badgeText: "红",
        tone: "red" as const,
      },
      {
        title: "Reddit",
        description: "深度讨论 / 真实实践 / 社区互动",
        icon: "message-circle" as const,
        tone: "orange" as const,
      },
    ],
  },
  footerCta: {
    title: "如果你在做 AI 项目、工作流、工程化或增长验证，欢迎交流。",
    description: "无论你是想聊方向、看产品、还是探索合作，都可以直接联系我。",
    actions: [
      { label: "联系我", href: "/contact", variant: "primary" as const },
      { label: "查看产品", href: "/products", variant: "dark" as const },
      { label: "订阅更新", href: "/methods", variant: "dark" as const },
    ],
    links: [
      { label: "hello@example.com", href: "mailto:hello@example.com", icon: "mail" as const },
      { label: "Telegram", href: "/contact", icon: "send" as const },
      { label: "预约交流", href: "/contact", icon: "calendar" as const },
    ],
  },
};

export const methodsPage = {
  title: "文章与方法论",
  description:
    "关于 AI 产品判断、工作流设计、增长验证的系统思考与方法沉淀。包含方法论文章和思考记录。",
  filters: ["全部", "产品判断", "AI 工程化", "工作流设计", "增长验证", "创业方法论", "思考"],
  articles: [
    {
      tone: "blue" as const,
      tag: "产品判断",
      title: "如何判断一个 AI idea 值不值得做",
      description: "从问题真实性、用户意愿、技术可行性三个维度，快速过滤和评估方向。",
      meta: "2026-03-15 · 8 min",
    },
    {
      tone: "green" as const,
      tag: "AI 工程化",
      title: "什么是 harness engineering",
      description: "用系统工程的思路驾驭 AI 能力，构建可控、可复用的工作流。",
      meta: "2026-03-08 · 12 min",
    },
    {
      tone: "blue" as const,
      tag: "工作流设计",
      title: "AI Workflow 的五个设计原则",
      description: "从输入标准化到输出可验证，构建真正可落地的 AI 工作流。",
      meta: "2026-02-28 · 10 min",
    },
    {
      tone: "orange" as const,
      tag: "增长验证",
      title: "冷启动的三种低成本验证方法",
      description: "不花钱也能验证需求：landing page、社群测试、手动服务。",
      meta: "2026-02-20 · 6 min",
    },
    {
      tone: "blue" as const,
      tag: "产品判断",
      title: "为什么很多 AI 产品没有真正壁垒",
      description: "从技术护城河、数据飞轮、迁移成本分析 AI 产品竞争力。",
      meta: "2026-02-10 · 9 min",
    },
    {
      tone: "red" as const,
      tag: "创业方法论",
      title: "短周期验证 vs 长周期建设",
      description: "两种节奏如何并行：用短周期找信号，用长周期沉淀能力。",
      meta: "2026-01-25 · 11 min",
    },
    {
      tone: "amber" as const,
      tag: "思考",
      title: "为什么我选择同时做短周期验证和长周期建设",
      description:
        "短周期验证帮我找到市场信号和 PMF，长周期建设帮我积累可复用的系统能力。这不是分裂，而是一种有意识的节奏设计。",
      meta: "2026-03-28 · 15 min",
      cta: "阅读全文 →",
    },
    {
      tone: "amber" as const,
      tag: "思考",
      title: "关于「AI 原生产品」的一个反直觉判断",
      description:
        "大多数自称 AI 原生的产品，其实只是在传统产品上加了一层 AI 调用。真正的 AI 原生，应该是从任务拆解方式就和传统产品不同。",
      meta: "2026-03-25 · 8 min",
      cta: "阅读全文 →",
    },
  ],
};

export const projectsPage = {
  title: "项目与复盘",
  description: "真实项目的完整记录：从想法到验证，从失败到调整，不藏着掖着。",
  featured: {
    tone: "green" as const,
    status: "进行中",
    title: "智能工作流引擎 v2",
    description:
      "新一代 AI 工作流编排引擎，支持多模型协作、自动错误恢复和可视化调试，帮助团队构建可靠的 AI 自动化流程。",
    cta: "查看详情",
    stats: ["多模型协作", "自动错误恢复", "可视化调试"],
  },
  projects: [
    {
      tone: "blue" as const,
      status: "已完成",
      title: "AI 内容分发系统",
      description: "基于用户画像的多平台内容自动分发与优化系统",
      meta: "3个月 · 验证完成",
    },
    {
      tone: "orange" as const,
      status: "已暂停",
      title: "对话式数据分析工具",
      description: "让非技术人员用自然语言查询和分析业务数据",
      meta: "6周 · PMF 未达标",
    },
    {
      tone: "blue" as const,
      status: "已完成",
      title: "自动化客户反馈系统",
      description: "从多渠道收集、分类、优先级排序用户反馈",
      meta: "2个月 · 已交付",
    },
    {
      tone: "green" as const,
      status: "进行中",
      title: "Agent 协作平台",
      description: "多 Agent 协作完成复杂任务的编排与监控平台",
      meta: "进行中 · 早期验证",
    },
  ],
  insights: [
    {
      title: "先验证再建设",
      description: "用最小成本验证核心假设，避免在错误方向上过度投入工程资源。",
      icon: "lightbulb" as const,
      tone: "blue" as const,
    },
    {
      title: "快速迭代闭环",
      description: "每周复盘、每月调整方向，保持对市场信号的敏感度和响应速度。",
      icon: "repeat" as const,
      tone: "blue" as const,
    },
    {
      title: "聚焦真实问题",
      description: "技术酷不等于有价值，始终回到用户的真实痛点和使用场景。",
      icon: "target" as const,
      tone: "blue" as const,
    },
  ],
};

export const productsPage = {
  title: "产品与工具",
  description: "我正在构建的产品和工具，解决 AI 落地过程中的真实问题。",
  featured: {
    title: "FlowHarness",
    tagline: "让 AI 工作流可控、可复用、可持续迭代",
    description:
      "FlowHarness 是一款面向 AI 工程师和产品团队的工作流编排平台。它提供可视化的流程设计器、内置的版本控制和 A/B 测试能力，让团队能够快速迭代和优化 AI 工作流。",
    features: [
      "可视化工作流设计器，拖拽即可构建复杂流程",
      "内置版本控制和 A/B 测试，数据驱动优化",
      "多模型支持，一键切换和对比不同 AI 模型表现",
    ],
    actions: [
      { label: "了解更多", href: "/contact", variant: "primary" as const },
      { label: "申请试用", href: "/contact", variant: "outline" as const },
    ],
  },
  otherProducts: [
    {
      tone: "green" as const,
      icon: "file-text" as const,
      title: "PromptKit",
      description: "结构化 prompt 管理与版本控制工具",
      status: "公测中",
    },
    {
      tone: "blue" as const,
      icon: "flask-conical" as const,
      title: "ValidateQ",
      description: "快速验证产品假设的轻量级实验平台",
      status: "内测中",
    },
    {
      tone: "plum" as const,
      icon: "sparkles" as const,
      title: "InsightLoop",
      description: "用户反馈自动收集与洞察提炼系统",
      status: "规划中",
    },
  ],
  faqs: [
    {
      question: "FlowHarness 支持哪些 AI 模型？",
      answer:
        "目前兼容主流云端模型与兼容 OpenAI 接口的自部署模型，也支持在同一条工作流里混合调度。",
    },
    {
      question: "产品之间是否可以互相集成？",
      answer:
        "可以，产品会围绕统一的数据结构、事件流和 API 层打通，方便从验证阶段平滑进入工程化阶段。",
    },
    {
      question: "如何申请内测资格？",
      answer:
        "通过联系页留下团队背景、场景和目标，我们会按批次筛选最适合当前阶段的使用者进行邀请。",
    },
    {
      question: "是否提供免费试用或开源版本？",
      answer: "会提供有限试用方案；是否开源取决于模块类型和当前商业化阶段。",
    },
  ],
};

export const contactPage = {
  title: "想聊项目、合作或交流？",
  eyebrow: "联系与合作",
  description: "无论你是在做 AI 项目、探索工作流方案、还是想深入交流方法论，都欢迎联系我。",
  form: {
    title: "发送消息",
    description: "填写下方表单，我会尽快回复你。",
    subjects: ["产品咨询", "技术合作", "内容共创", "项目孵化"],
  },
  channels: [
    {
      tone: "blue" as const,
      icon: "mail" as const,
      title: "邮件联系",
      description: "最可靠的联系方式，通常 24 小时内回复。",
      linkLabel: "hello@example.com",
      href: "mailto:hello@example.com",
      iconBackground: "#E8F4FD",
      iconColor: "#4A9FD8",
      linkColor: "#4A9FD8",
    },
    {
      tone: "green" as const,
      icon: "calendar" as const,
      title: "预约交流",
      description: "如果你想进行 30 分钟的深度交流，可以直接预约时间。",
      linkLabel: "预约 30 分钟交流 →",
      iconBackground: "#E8F5E9",
      iconColor: "#43A047",
      linkColor: "#43A047",
    },
    {
      tone: "orange" as const,
      icon: "send" as const,
      title: "Telegram",
      description: "适合快速沟通和日常交流。",
      linkLabel: "@builderhub →",
      iconBackground: "#EDE7F6",
      iconColor: "#7C4DFF",
      linkColor: "#7C4DFF",
    },
    {
      tone: "plum" as const,
      icon: "twitter" as const,
      title: "X (Twitter) DM",
      description: "也可以在 X 上私信我，DM 开放。",
      linkLabel: "发送私信 →",
      iconBackground: "#E3F2FD",
      iconColor: "#1DA1F2",
      linkColor: "#1DA1F2",
    },
  ],
  cooperation: {
    title: "合作方式",
    description: "以下是目前开放的合作形式，如果你有其他想法也欢迎提出。",
    items: [
      {
        tone: "blue" as const,
        icon: "message-square" as const,
        title: "产品咨询",
        description: "AI 产品方向判断、\nPMF 验证策略交流",
      },
      {
        tone: "green" as const,
        icon: "code" as const,
        title: "技术合作",
        description: "AI 工程化、工作流开发、\n系统架构协作",
      },
      {
        tone: "orange" as const,
        icon: "users" as const,
        title: "内容共创",
        description: "联合输出、案例合作、\n跨平台内容联动",
      },
      {
        tone: "plum" as const,
        icon: "rocket" as const,
        title: "项目孵化",
        description: "从 idea 到 MVP 的\n联合验证与推进",
      },
    ],
  },
};

export const copyrightText = "© 2026 All rights reserved.";
