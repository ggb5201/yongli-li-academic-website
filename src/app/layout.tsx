import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL("https://yonglili.example.com"), title: "Yongli Li | 李永立", description: "Academic website of Professor Yongli Li, Liaoning Technical University.", icons: { icon: "/favicon.ico" } };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="zh-CN"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Yongli Li", alternateName: "李永立", affiliation: { "@type": "CollegeOrUniversity", name: "Liaoning Technical University" }, email: "liyongli@lntu.edu.cn", sameAs: ["https://orcid.org/0000-0002-1979-9057"] }) }} /></body></html>; }
