import { PageTitle } from "@/components/site-shell";
import { dualCarbonAward } from "@/data/news";
import { teaching } from "@/data/teaching";
import type { Locale } from "@/data/types";

export default async function TeachingPage({ params }: PageProps<"/[locale]/teaching">) {
  const { locale } = await params;
  const l = locale as Locale;
  const zh = l === "zh";

  return (
    <div className="content-page">
      <PageTitle locale={l} eyebrow="TEACHING & STUDENTS" title={zh ? "教学与学生" : "Teaching & Students"} lead={zh ? "研究训练以真实问题、定量方法与清晰表达为共同基础。" : "Research training is grounded in real problems, quantitative methods, and clear communication."} />
      <section className="teaching-intro">
        <p className="eyebrow">GRADUATE SUPERVISION</p>
        <h2>{zh ? "招生与培养方向" : "Graduate Supervision"}</h2>
        <ul>{teaching.graduate.map((item) => <li key={item.en}>{item[l]}</li>)}</ul>
      </section>
      <section className="teaching-intro">
        <p className="eyebrow">{zh ? "学生成果" : "Student Achievements"} · <time dateTime={dualCarbonAward.date}>{dualCarbonAward.date}</time></p>
        <h2>{dualCarbonAward.title[l]}</h2>
        <p>{dualCarbonAward.summary[l]}</p>
        <a className="text-button" href={dualCarbonAward.url} target="_blank" rel="noreferrer">
          {zh ? "查看学校报道" : "Read the university report"} <span aria-hidden>↗</span>
        </a>
      </section>
      <div className="teaching-grid">
        {teaching.sections.map((section) => (
          <section key={section.title.en}>
            {zh && <p className="eyebrow">{section.title.en}</p>}
            <h2>{section.title[l]}</h2>
            <p>{section.text[l]}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
