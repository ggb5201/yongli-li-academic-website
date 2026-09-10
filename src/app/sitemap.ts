import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const pages = ["", "/research", "/publications", "/projects", "/teaching", "/news", "/about", "/contact"];
export default function sitemap(): MetadataRoute.Sitemap { return ["zh", "en"].flatMap((locale) => pages.map((page) => ({ url: `https://yonglili.example.com/${locale}${page}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: page ? 0.7 : 1 }))); }
