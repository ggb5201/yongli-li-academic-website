"use client";
import { useMemo, useState } from "react";
import { filterPublications } from "@/lib/site";
import type { Locale, Publication, ResearchArea } from "@/data/types";

const areaLabels: Record<ResearchArea, { zh: string; en: string }> = { networks: { zh: "复杂与社会网络", en: "Complex & Social Networks" }, "financial-risk": { zh: "金融科技与风险", en: "FinTech & Risk" }, "analytics-ai": { zh: "数据分析与智能方法", en: "Analytics & AI" }, "decision-optimization": { zh: "智能决策与优化", en: "Decision & Optimization" }, other: { zh: "其他", en: "Other" } };

export function PublicationList({ publications, locale }: { publications: Publication[]; locale: Locale }) {
  const [year, setYear] = useState("all"); const [area, setArea] = useState("all"); const [type, setType] = useState("all");
  const items = useMemo(() => filterPublications(publications, { year, area, type }), [publications, year, area, type]);
  const text = locale === "zh" ? { all: "全部", year: "年份", area: "方向", type: "类型", journal: "期刊论文", policy: "智库专报", result: "篇" } : { all: "All", year: "Year", area: "Area", type: "Type", journal: "Journal article", policy: "Policy report", result: "items" };
  const years = [...new Set(publications.map((p) => p.year))].sort((a,b) => b-a);
  return (
    <div>
      <div className="publication-filters" aria-label={locale === "zh" ? "论文筛选" : "Publication filters"}>
        <label>
          {text.year}
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="all">{text.all}</option>
            {years.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          {text.area}
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="all">{text.all}</option>
            {Object.entries(areaLabels).filter(([key]) => key !== "other").map(([key, value]) => (
              <option value={key} key={key}>{value[locale]}</option>
            ))}
          </select>
        </label>
        <label>
          {text.type}
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">{text.all}</option>
            <option value="journal">{text.journal}</option>
            <option value="policy">{text.policy}</option>
          </select>
        </label>
        <span className="results">{items.length} {text.result}</span>
      </div>
      <ol className="publication-list">
        {items.map((publication) => (
          <li key={publication.id}>
            <span className="pub-year">{publication.year}</span>
            <div>
              <p className="authors">{publication.authors}</p>
              <h3>{publication.title}</h3>
              <p className="citation">
                <em>{publication.journal}</em>
                {publication.volume && `, ${publication.volume}`}
                {publication.issue && `(${publication.issue})`}
                {publication.pages && `, ${publication.pages}`}
                {publication.articleNumber && (locale === "zh" ? `，文章编号 ${publication.articleNumber}` : `, article ${publication.articleNumber}`)}
                {publication.onlineDate && (
                  <> · {locale === "zh" ? "在线发表于" : "Published online"} <time dateTime={publication.onlineDate}>{publication.onlineDate}</time></>
                )}
              </p>
              <div className="pub-meta">
                <span>{areaLabels[publication.researchArea][locale]}</span>
                {publication.doi && <a href={publication.url} target="_blank" rel="noreferrer">DOI: {publication.doi}</a>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
