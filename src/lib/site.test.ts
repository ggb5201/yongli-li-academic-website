import { describe, expect, it } from "vitest";
import { alternateLocalePath, filterPublications, heroVisualLabels, primaryNavigation, selectHomepageNews, staticLinkProps } from "./site";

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

describe("selectHomepageNews", () => {
  it("shows the two latest papers before the latest academic update", () => {
    const oldTalk = { category: "Academic Talk", date: "2026-04-08" };
    const olderPaper = { category: "Publication", date: "2026-04" };
    const recentPaper = { category: "Publication", date: "2026-10-16" };
    const latestPaper = { category: "Publication", date: "2026-11-07" };
    const award = { category: "Award", date: "2026-12-02" };

    expect(selectHomepageNews([oldTalk, recentPaper, award, olderPaper, latestPaper]))
      .toEqual([latestPaper, recentPaper, award]);
  });

  it("returns the available papers when there are no other updates", () => {
    const paper = { category: "Publication", date: "2026-11-07" };
    expect(selectHomepageNews([paper])).toEqual([paper]);
  });
});

describe("staticLinkProps", () => {
  it("disables eager route prefetching for the static academic website", () => {
    expect(staticLinkProps).toEqual({ prefetch: false });
  });
});
