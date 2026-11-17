import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("Feature: sitemap", () => {
  describe("Scenario: Google reads the sitemap", () => {
    it("should list only canonical pages, with Core Strengths as the only résumé layout", () => {
      // When the sitemap is generated
      const urls = sitemap()
        .map((entry) => entry.url)
        .sort();

      // Then it holds the home, portfolio, projects and main résumé pages only
      expect(urls).toEqual([
        "https://quanvo.dev",
        "https://quanvo.dev/portfolio",
        "https://quanvo.dev/projects",
        "https://quanvo.dev/strength-first",
      ]);
    });
  });
});
