export type Locale = "zh" | "en";
export type Localized = { zh: string; en: string };
export type ResearchArea = "networks" | "financial-risk" | "analytics-ai" | "decision-optimization" | "other";

export type Publication = {
  id: string; year: number; authors: string; title: string; journal: string; volume?: string; issue?: string;
  pages?: string; articleNumber?: string; onlineDate?: string; doi?: string; url?: string; pdf?: string;
  type: "journal" | "policy"; selected?: boolean;
  correspondingAuthor?: boolean; researchArea: ResearchArea;
};

export type Project = {
  period: string; title: Localized; fundingAgency: string; type: string; role: Localized; researchArea: ResearchArea;
};
