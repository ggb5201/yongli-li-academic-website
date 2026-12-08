import { PageTitle } from "@/components/site-shell";
import { PublicationList } from "@/components/publication-list";
import { publications } from "@/data/publications";
import type { Locale } from "@/data/types";
export default async function PublicationsPage({ params }: PageProps<"/[locale]/publications">) { const { locale } = await params; const l = locale as Locale; return <div className="content-page"><PageTitle locale={l} eyebrow="PUBLICATIONS" title={l === "zh" ? "学术论文" : "Publications"} lead={l === "zh" ? "按书目年份、研究方向和文献类型筛选。星号标注通讯作者。" : "Filter by bibliographic year, research area, and document type. Asterisks mark corresponding authors."} /><PublicationList publications={publications} locale={l} /></div> }
