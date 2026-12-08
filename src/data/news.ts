import type { Localized } from "./types";

export const newsCategories = {
  Publication: { zh: "论文发表", en: "Publication" },
  "Academic Talk": { zh: "学术活动", en: "Academic Talk" },
  Award: { zh: "获奖", en: "Award" },
} satisfies Record<string, Localized>;

export type NewsItem = { date: string; title: Localized; category: keyof typeof newsCategories; summary: Localized; source: Localized; url: string };

export const dualCarbonAward: NewsItem = {
  date: "2026-12-02",
  category: "Award",
  title: {
    zh: "指导研究生团队获全国“双碳”创新与创意大赛一等奖",
    en: "Supervised team wins national first prize in the graduate Dual Carbon competition",
  },
  summary: {
    zh: "辽宁工程技术大学报道，李永立指导的工商管理学院研究生团队凭借企业 ESG 漂绿识别与风险预警项目，在第五届中国研究生“双碳”创新与创意大赛中获得国家一等奖。",
    en: "Liaoning Technical University reported that the graduate team supervised by Yongli Li won a national first prize at the fifth China Graduate Dual Carbon Innovation and Creativity Competition for its project on detecting corporate ESG greenwashing and assessing related risks.",
  },
  source: { zh: "辽宁工程技术大学", en: "Liaoning Technical University" },
  url: "https://www.lntu.edu.cn/info/1027/82811.htm",
};

export const news: NewsItem[] = [
  dualCarbonAward,
  {
    date: "2026-11-07",
    category: "Publication",
    title: {
      zh: "股票隔夜开盘缺口预测研究在线发表",
      en: "Study on forecasting overnight stock-price gaps published online",
    },
    summary: {
      zh: "研究以股票间关联网络作为正则化信息，检验其对中国 A 股隔夜开盘缺口预测的作用。论文在 Expert Systems with Applications 在线发表，编入 2027 年第 336 卷。",
      en: "The study tests whether cross-stock networks improve forecasts of overnight opening gaps in Chinese A-shares. It appeared online in Expert Systems with Applications and is assigned to volume 336 (2027).",
    },
    source: { zh: "Elsevier", en: "Elsevier" },
    url: "https://doi.org/10.1016/j.eswa.2026.135023",
  },
  {
    date: "2026-10-16",
    category: "Publication",
    title: {
      zh: "可持续发展绩效与企业 ESG 漂绿研究发表于 Journal of Cleaner Production",
      en: "Study on sustainability performance and ESG greenwashing in Journal of Cleaner Production",
    },
    summary: {
      zh: "学院报道，李永立为论文通讯作者之一。研究用文本分析考察企业可持续发展绩效低于目标时，是否更倾向于在 ESG 披露中强调未来承诺。",
      en: "The school reported that Yongli Li was a corresponding author. The study uses text analysis to examine whether companies that fall short of their sustainability targets place greater emphasis on future commitments in ESG disclosures.",
    },
    source: { zh: "辽宁工程技术大学工商管理学院", en: "School of Business Administration, Liaoning Technical University" },
    url: "https://gsxy.lntu.edu.cn/nry.jsp?urltype=news.NewsContentUrl&wbnewsid=44332&wbtreeid=1011",
  },
  {
    date: "2026-04-08",
    category: "Academic Talk",
    title: {
      zh: "主持经管论坛实证论文写作专题讲座",
      en: "Chaired a seminar on writing empirical research papers",
    },
    summary: {
      zh: "李永立主持东北林业大学张少鹏副教授主讲的专题讲座。讲座围绕实证研究的选题、数据质量、计量分析和论文写作展开。",
      en: "Yongli Li chaired a seminar by Associate Professor Shaopeng Zhang of Northeast Forestry University on research questions, data quality, econometric analysis and writing.",
    },
    source: { zh: "辽宁工程技术大学工商管理学院", en: "School of Business Administration, Liaoning Technical University" },
    url: "https://gsxy.lntu.edu.cn/nry.jsp?urltype=news.NewsContentUrl&wbnewsid=41132&wbtreeid=1011",
  },
  { date: "2026-04", category: "Publication", title: { zh: "分析师报告与金融困境预测研究发表于 International Journal of Finance & Economics", en: "Two studies on analyst reports and financial distress appear in International Journal of Finance & Economics" }, summary: { zh: "两篇经 DOI 与出版社页面核验的成果，分别聚焦分析师报告收益能力与 ESG 驱动的财务困境预测。", en: "Two DOI- and publisher-verified articles examine analyst-report return power and ESG-driven financial-distress prediction." }, source: { zh: "Wiley Online Library", en: "Wiley Online Library" }, url: "https://doi.org/10.1002/ijfe.70018" },
  { date: "2025-12", category: "Publication", title: { zh: "基础设施协同创新关系的动态网络研究发表于 Technovation", en: "Dynamic-network study of infrastructure collaborative innovation published in Technovation" }, summary: { zh: "研究以社会网络分析与长期专利数据考察协同创新关系的演化机制。", en: "The study uses social-network analysis and longitudinal patent data to examine collaborative-innovation relations." }, source: { zh: "ScienceDirect", en: "ScienceDirect" }, url: "https://doi.org/10.1016/j.technovation.2025.103345" },
  { date: "2024-06-04", category: "Academic Talk", title: { zh: "受邀参加辽宁工程技术大学金融学专业建设研讨会", en: "Invited to a finance-program development seminar at Liaoning Technical University" }, summary: { zh: "学校新闻网报道了围绕金融专业发展趋势、大数据分析与量化能力培养的交流。", en: "The university news report covered an exchange on finance education, data analytics, and quantitative training." }, source: { zh: "辽宁工程技术大学新闻网", en: "Liaoning Technical University News" }, url: "https://news.lntu.edu.cn/info/1005/61964.htm" },
];
