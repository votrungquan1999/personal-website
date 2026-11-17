import { describe, expect, it } from "vitest";
import { metadata as home } from "./page";
import { metadata as portfolio } from "./portfolio/page";
import { metadata as projects } from "./projects/page";

const OG_IMAGE = "https://quanvo.dev/personal_website_og.png";

describe("Feature: page metadata", () => {
  describe("Scenario: home, Side Projects and Portfolio", () => {
    it("should give each page its own title, description and self canonical address", () => {
      // Given the three pages' exported metadata
      const pages = [
        {
          metadata: home,
          title: { absolute: "Quan Vo - Senior Product Engineer" },
          url: "https://quanvo.dev",
        },
        {
          metadata: projects,
          title: "Side Projects",
          url: "https://quanvo.dev/projects",
        },
        {
          metadata: portfolio,
          title: "Portfolio",
          url: "https://quanvo.dev/portfolio",
        },
      ];

      for (const { metadata, title, url } of pages) {
        // Then each has its own title and canonical address
        expect(metadata.title).toEqual(title);
        expect(metadata.alternates?.canonical).toBe(url);

        // And a description
        expect(metadata.description?.length).toBeGreaterThan(0);

        // And shared links point at the same address with the social image
        expect(metadata.openGraph?.url).toBe(url);
        expect(metadata.openGraph?.images).toEqual([
          expect.objectContaining({ url: OG_IMAGE }),
        ]);
        expect(metadata.twitter?.title).toBeTruthy();
        expect(metadata.twitter?.description).toBeTruthy();
        expect(metadata.twitter?.images).toEqual([OG_IMAGE]);
      }

      // And Side Projects and Portfolio have their own short descriptions
      for (const { description } of [projects, portfolio]) {
        expect(description?.length).toBeLessThanOrEqual(160);
      }
      expect(projects.description).not.toBe(portfolio.description);
    });
  });
});
