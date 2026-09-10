import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import type { Locale } from "@/data/types";

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: "zh" }, { locale: "en" }]; }
export const metadata: Metadata = { title: { default: "Yongli Li | 李永立", template: "%s | Yongli Li" }, description: "Professor Yongli Li's academic website: complex networks, financial technology, data analytics, and intelligent decision-making.", keywords: ["Yongli Li", "李永立", "Liaoning Technical University", "Complex Networks", "Social Network Analysis", "FinTech", "Data Mining", "Risk Management", "Intelligent Decision"], alternates: { canonical: "./" }, openGraph: { type: "profile", title: "Yongli Li | 李永立", description: "Academic website of Professor Yongli Li." } };
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) { const { locale } = await params; if (locale !== "zh" && locale !== "en") notFound(); return <SiteShell locale={locale as Locale}>{children}</SiteShell>; }
