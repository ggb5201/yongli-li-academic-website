import Link from "next/link";
import { ArrowLink, NetworkField, ResearchOrb } from "@/components/site-shell";
import { profile, awards } from "@/data/profile";
import { researchThemes } from "@/data/research";
import { news } from "@/data/news";
import { teaching } from "@/data/teaching";
import type { Locale } from "@/data/types";
import { prioritizeHomepageNews, staticLinkProps } from "@/lib/site";

const copy = {
  zh: { label: "个人学术主页", intro: "研究复杂关系结构中的信息、决策与市场行为，面向管理与金融中的真实问题。", research: "研究方向", publications: "近期论文", teaching: "教学与学生", highlights: "学术与育人", viewResearch: "查看研究", profile: "学术简介", cv: "下载简历", allPapers: "浏览全部论文", researchTitle: "从网络结构到管理洞察", teachingTitle: "以研究训练连接学生成长", highlightsTitle: "研究与育人并行", contact: "学术合作", contactTitle: "欢迎围绕网络科学、金融科技与智能决策开展学术交流。", contactLink: "联系与合作" },
  en: { label: "Academic Personal Website", intro: "Research on information, decisions, and market behavior in complex relational systems, with applications in management and finance.", research: "Research", publications: "Recent Publications", teaching: "Teaching & Students", highlights: "Academic Profile", viewResearch: "View Research", profile: "Academic Profile", cv: "Download CV", allPapers: "Browse Publications", researchTitle: "From network structure to management insight", teachingTitle: "Research-led student development", highlightsTitle: "Research and mentorship", contact: "Collaboration", contactTitle: "Open to academic conversations on network science, FinTech, and intelligent decision-making.", contactLink: "Contact & collaborate" },
} as const;

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const l = locale as Locale;
  const zh = l === "zh";
  const tx = copy[l];
  const homepageNews = prioritizeHomepageNews(news);

  return <>
    <section className="hero hero-editorial">
      <NetworkField />
      <div className="hero-copy">
        <p className="eyebrow hero-page-label">{tx.label}</p>
        <h1>{profile.name.en}<span>{profile.name.zh}</span></h1>
        <div className="hero-rule" />
        <p className="hero-role">{profile.title[l]}</p>
        <p className="hero-affiliation">{profile.affiliation[l]}</p>
        <p className="hero-intro">{tx.intro}</p>
        <p className="hero-keywords">{profile.keywords.join("  /  ")}</p>
        <div className="hero-actions">
          <Link {...staticLinkProps} className="button primary" href={`/${l}/research`}>{tx.viewResearch} <span aria-hidden>→</span></Link>
          <Link {...staticLinkProps} className="text-button" href={`/${l}/about`}>{tx.profile}</Link>
          <a className="text-button" href="/cv/yongli-li-cv-2025.pdf" download>{tx.cv} <span aria-hidden>↓</span></a>
        </div>
        <p className="hero-motto">KNOWLEDGE CONNECTS A COMPLEX WORLD</p>
      </div>
      <ResearchOrb />
    </section>

    <section className="section publication-led" aria-labelledby="recent-publications">
      <div className="section-heading">
        <p className="eyebrow">{tx.publications}</p>
        <h2 id="recent-publications">{zh ? "已核验的近期研究发表" : "Verified recent research publications"}</h2>
      </div>
      <div className="news-list">
        {homepageNews.map((item) => <article className={item.category === "Publication" ? "featured-news" : ""} key={item.date + item.url}>
          <time>{item.date}</time>
          <div>
            <p className="category">{item.category === "Publication" ? (zh ? "论文发表" : "Publication") : (zh ? "学术活动" : "Academic activity")}</p>
            <h3><a href={item.url} target="_blank" rel="noreferrer">{item.title[l]} <span aria-hidden>↗</span></a></h3>
            <p>{item.summary[l]}</p>
          </div>
        </article>)}
      </div>
      <ArrowLink href={`/${l}/publications`}>{tx.allPapers}</ArrowLink>
    </section>

    <section className="section research-index" aria-labelledby="research-focus">
      <div className="section-heading">
        <p className="eyebrow">{tx.research}</p>
        <h2 id="research-focus">{tx.researchTitle}</h2>
      </div>
      <div className="theme-grid">
        {researchThemes.map((theme) => <Link {...staticLinkProps} href={`/${l}/research#${theme.id}`} key={theme.id} className="theme-card">
          <span>{theme.index}</span>
          <h3>{theme.name[l]}</h3>
          <p>{theme.description[l]}</p>
          <b aria-hidden>↗</b>
        </Link>)}
      </div>
      <ArrowLink href={`/${l}/research`}>{zh ? "探索全部研究" : "Explore all research"}</ArrowLink>
    </section>

    <section className="section academic-path">
      <div>
        <p className="eyebrow">{tx.teaching}</p>
        <h2>{tx.teachingTitle}</h2>
        <div className="teaching-home">
          {teaching.graduate.map((item) => <article key={item.en}>
            <p className="eyebrow">GRADUATE SUPERVISION</p>
            <h3>{item[l]}</h3>
          </article>)}
        </div>
        <p className="teaching-summary">{teaching.sections[0].text[l]}</p>
        <ArrowLink href={`/${l}/teaching`}>{tx.teaching}</ArrowLink>
      </div>
      <div className="academic-highlights">
        <p className="eyebrow">{tx.highlights}</p>
        <h2>{tx.highlightsTitle}</h2>
        <div className="award-list">
          {awards.map((award) => <p key={award.year + award.en}><strong>{award.year}</strong>{award[l]}</p>)}
        </div>
        <p className="profile-summary">{profile.bio[l]}</p>
        <ArrowLink href={`/${l}/about`}>{zh ? "了解更多" : "Learn more"}</ArrowLink>
      </div>
    </section>

    <section className="contact-band">
      <p className="eyebrow">{tx.contact}</p>
      <h2>{tx.contactTitle}</h2>
      <ArrowLink href={`/${l}/contact`}>{tx.contactLink}</ArrowLink>
    </section>
  </>;
}
