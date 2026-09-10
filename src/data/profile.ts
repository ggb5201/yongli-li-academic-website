import type { Localized } from "./types";

export const profile = {
  name: { zh: "李永立", en: "Yongli Li" },
  title: { zh: "博士生导师", en: "Ph.D. Supervisor" },
  affiliation: { zh: "辽宁工程技术大学工商管理学院", en: "School of Business Administration, Liaoning Technical University" },
  email: "liyongli@lntu.edu.cn",
  location: { zh: "辽宁省葫芦岛市", en: "Huludao, Liaoning, China" },
  bio: {
    zh: "李永立教授从事社会网络分析、金融科技、风险管理与数据分析研究，关注复杂关系结构如何塑造信息、决策与市场行为。研究以可解释的网络模型与数据驱动方法为核心，面向管理与金融场景中的真实问题。",
    en: "Professor Yongli Li works on social network analysis, financial technology, risk management, and data analytics. His research examines how complex relational structures shape information, decisions, and market behavior through interpretable network models and data-driven methods.",
  } as Localized,
  keywords: ["Complex Networks", "Social Network Analysis", "FinTech", "Data Mining", "Risk Management", "Intelligent Decision"],
  profiles: [
    { label: "ORCID", url: "https://orcid.org/0000-0002-1979-9057" },
    { label: "Scopus Author ID", url: "https://www.scopus.com/authid/detail.uri?authorId=37075241600" },
    { label: "School Profile", url: "https://gsxy.lntu.edu.cn/nry.jsp?urltype=news.NewsContentUrl&wbnewsid=40112&wbtreeid=1541" },
  ],
};

export const education = [
  { period: "2013–2014", title: { zh: "意大利锡耶纳大学经济与统计学院 · 公派联合培养博士生", en: "University of Siena, School of Economics and Statistics · Visiting Ph.D. Student" } },
  { period: "2012–2015", title: { zh: "哈尔滨工业大学管理学院 · 管理科学与工程博士", en: "Harbin Institute of Technology · Ph.D. in Management Science and Engineering" } },
  { period: "2009–2012", title: { zh: "系统工程硕士（机构中文名称待本人确认）", en: "M.Eng. in Systems Engineering (institutional name pending confirmation)" } },
  { period: "2004–2009", title: { zh: "复旦大学经济学院 · 金融学学士", en: "Fudan University, School of Economics · B.A. in Finance" } },
];

export const appointments = [
  { period: "2024–present", title: { zh: "辽宁工程技术大学工商管理学院 · 博士生导师", en: "Liaoning Technical University · Ph.D. Supervisor" } },
  { period: "2019–2024", title: { zh: "哈尔滨工业大学经济与管理学院 · 教授、博士生导师", en: "Harbin Institute of Technology · Professor and Ph.D. Supervisor" } },
  { period: "2015–2019", title: { zh: "东北大学工商管理学院 · 副教授、博士生导师", en: "Northeastern University · Associate Professor and Ph.D. Supervisor" } },
];

export const awards = [
  { year: "2018", zh: "中国决策科学青年科技奖", en: "China Decision Sciences Young Scientist Award" },
  { year: "2018", zh: "中国系统工程学会优秀博士学位论文奖", en: "Outstanding Doctoral Dissertation Award, Systems Engineering Society of China" },
  { year: "2016", zh: "辽宁省自然科学优秀学术成果一等奖（排名第一）", en: "First Prize, Liaoning Natural Science Outstanding Academic Achievement Award (first-ranked)" },
];
