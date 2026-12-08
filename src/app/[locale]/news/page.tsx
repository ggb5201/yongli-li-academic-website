import { PageTitle } from "@/components/site-shell";
import { news, newsCategories } from "@/data/news";
import type { Locale } from "@/data/types";

export default async function NewsPage({ params }: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  const l = locale as Locale;

  return (
    <div className="content-page">
      <PageTitle locale={l} eyebrow="NEWS" title={l === "zh" ? "动态与报道" : "News & Updates"} />
      <div className="news-list full">
        {news.map((item) => (
          <article key={item.date + item.url}>
            <time dateTime={item.date}>{item.date}</time>
            <div>
              <p className="category">{newsCategories[item.category][l]} · {item.source[l]}</p>
              <h2><a href={item.url} target="_blank" rel="noreferrer">{item.title[l]} <span aria-hidden>↗</span></a></h2>
              <p>{item.summary[l]}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
