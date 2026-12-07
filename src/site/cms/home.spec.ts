import { beforeEach, describe, expect, it, vi } from "vitest";
import * as fallback from "~/site/content/home";
import { cms } from "./client";
import { loadHome } from "./home";

vi.mock("./client", () => ({
  cms: {
    homeProfile: vi.fn(),
    caseStudies: vi.fn(),
    projects: vi.fn(),
    testimonials: vi.fn(),
    profile: vi.fn(),
    essays: vi.fn(),
  },
}));

describe("loadHome", () => {
  beforeEach(() => {
    vi.mocked(cms.homeProfile).mockResolvedValue(null);
    vi.mocked(cms.caseStudies).mockResolvedValue([]);
    vi.mocked(cms.projects).mockResolvedValue([]);
    vi.mocked(cms.testimonials).mockResolvedValue([]);
    vi.mocked(cms.profile).mockResolvedValue(null);
    vi.mocked(cms.essays).mockResolvedValue([]);
  });

  it("uses the approved copy while nothing is published", async () => {
    const home = await loadHome();
    expect(home.hero.title).toBe(fallback.hero.title);
    expect(home.stats).toEqual(fallback.stats);
    expect(home.clientWork.map((card) => card.title)).toEqual(
      fallback.clientWork.map((card) => card.title),
    );
    expect(home.clientWork.every((card) => card.href === undefined)).toBe(true);
    // Testimonials need Ryan's approval, so there is no fallback.
    expect(home.testimonials).toEqual([]);
  });

  it("uses published content and links each card to its page", async () => {
    vi.mocked(cms.homeProfile).mockResolvedValue({
      headline: "New headline",
      leadership: [
        {
          _type: "block",
          _key: "a",
          children: [{ _type: "span", _key: "b", text: "Led things." }],
        },
      ],
    });
    vi.mocked(cms.caseStudies).mockResolvedValue([
      { slug: "asdlc", title: "Agentic SDLC", tag: "Agentic systems" },
    ]);
    const home = await loadHome();
    expect(home.hero.title).toBe("New headline");
    expect(home.hero.lede).toBe(fallback.hero.lede);
    expect(home.leadership.paragraphs).toEqual(["Led things."]);
    expect(home.clientWork).toEqual([
      {
        slug: "asdlc",
        tag: "Agentic systems",
        title: "Agentic SDLC",
        summary: "",
        featured: undefined,
        href: "/work/asdlc",
      },
    ]);
  });
});
