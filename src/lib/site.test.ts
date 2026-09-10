import { describe, expect, it } from "vitest";
import { alternateLocalePath, filterPublications, heroVisualLabels, primaryNavigation, prioritizeHomepageNews, staticLinkProps } from "./site";
import { news } from "../data/news";

describe("alternateLocalePath", () => {
  it("keeps the route when changing from Chinese to English", () => {
    expect(alternateLocalePath("/zh/publications", "en")).toBe("/en/publications");
  });

  it("falls back to the language home for an unsupported path", () => {
    expect(alternateLocalePath("/about", "zh")).toBe("/zh");
  });
});

describe("filterPublications", () => {
  const items = [
    { year: 2026, researchArea: "financial-risk", type: "journal" },
    { year: 2024, researchArea: "networks", type: "journal" },
  ];

  it("applies year, area, and type filters together", () => {
    expect(filterPublications(items, { year: "2026", area: "financial-risk", type: "journal" })).toEqual([
      items[0],
    ]);
  });
});

describe("primaryNavigation", () => {
  it("keeps publications visible for an academic personal website", () => {
    expect(primaryNavigation.map((item) => item.slug)).toEqual([
      "", "research", "publications", "projects", "teaching", "news", "about", "contact",
    ]);
  });
});

describe("heroVisualLabels", () => {
  it("renders the six verified research keywords in the hero research map", () => {
    expect(heroVisualLabels).toEqual([
      "Complex Networks", "FinTech", "Social Network Analysis", "Risk Management", "Data Mining", "Intelligent Decision",
    ]);
  });
});

describe("prioritizeHomepageNews", () => {
  it("places verified publications before other academic updates", () => {
    const reordered = prioritizeHomepageNews([news[2], news[1], news[0]]);
    expect(reordered.map((item) => item.category)).toEqual([
      "Publication", "Publication", "Academic Talk",
    ]);
  });
});

describe("staticLinkProps", () => {
  it("disables eager route prefetching for the static academic website", () => {
    expect(staticLinkProps).toEqual({ prefetch: false });
  });
});
