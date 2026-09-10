export type PublicationFilter = { year: string; area: string; type: string };

export const primaryNavigation = [
  { slug: "", en: "Home", zh: "首页" },
  { slug: "research", en: "Research", zh: "研究" },
  { slug: "publications", en: "Publications", zh: "论文" },
  { slug: "projects", en: "Projects", zh: "项目" },
  { slug: "teaching", en: "Teaching", zh: "教学" },
  { slug: "news", en: "News", zh: "动态" },
  { slug: "about", en: "About", zh: "关于" },
  { slug: "contact", en: "Contact", zh: "联系" },
] as const;

export const heroVisualLabels = [
  "Complex Networks", "FinTech", "Social Network Analysis", "Risk Management", "Data Mining", "Intelligent Decision",
] as const;

export const staticLinkProps = { prefetch: false } as const;

export function alternateLocalePath(pathname: string, locale: "zh" | "en") {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length || !["zh", "en"].includes(parts[0])) return `/${locale}`;
  return `/${locale}${parts.length > 1 ? `/${parts.slice(1).join("/")}` : ""}`;
}

export function filterPublications<T extends { year: number; researchArea: string; type: string }>(
  items: T[],
  filter: PublicationFilter,
) {
  return items.filter(
    (item) =>
      (filter.year === "all" || item.year === Number(filter.year)) &&
      (filter.area === "all" || item.researchArea === filter.area) &&
      (filter.type === "all" || item.type === filter.type),
  );
}

export function prioritizeHomepageNews<T extends { category: string }>(items: T[]) {
  return [...items].sort((a, b) => Number(b.category === "Publication") - Number(a.category === "Publication"));
}
