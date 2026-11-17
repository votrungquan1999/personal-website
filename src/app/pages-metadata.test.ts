import { describe, expect, it } from "vitest";
import { metadata as impactDashboard } from "./impact-dashboard/page";
import { metadata as home } from "./page";
import { metadata as portfolio } from "./portfolio/page";
import { metadata as projects } from "./projects/page";
import { metadata as statementDriven } from "./statement-driven/page";
import { metadata as storyLed } from "./story-led/page";
import { metadata as strengthFirst } from "./strength-first/page";

const OG_IMAGE = "https://quanvo.dev/personal_website_og.png";
const OG_ALT = "Quan Vo - Senior Product Engineer Portfolio";
const MAIN_RESUME = "https://quanvo.dev/strength-first";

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

  describe("Scenario: share-card titles and image alt", () => {
    it("should suffix every page's share titles with the site owner except home, and keep one image alt", () => {
      // Given pages' exported metadata and the title their share cards should carry
      const pages = [
        { metadata: home, shared: "Quan Vo - Senior Product Engineer" },
        { metadata: projects, shared: "Side Projects | Quan Vo" },
        { metadata: portfolio, shared: "Portfolio | Quan Vo" },
        { metadata: strengthFirst, shared: "Core Strengths | Quan Vo" },
        { metadata: statementDriven, shared: "Impact & Proof | Quan Vo" },
        { metadata: storyLed, shared: "Problem-Solving | Quan Vo" },
        { metadata: impactDashboard, shared: "Metrics & Results | Quan Vo" },
      ];

      for (const { metadata, shared } of pages) {
        // Then Open Graph and Twitter share the same full title
        expect(metadata.openGraph?.title).toBe(shared);
        expect(metadata.twitter?.title).toBe(shared);

        // And the image alt is the fixed site-wide text
        expect(metadata.openGraph?.images).toEqual([
          expect.objectContaining({ alt: OG_ALT }),
        ]);
      }
    });
  });

  describe("Scenario: the four résumé layouts", () => {
    it("should point every layout at Core Strengths while keeping its own title", () => {
      // Given the four layouts' exported metadata
      const layouts = [
        { metadata: strengthFirst, title: "Core Strengths" },
        { metadata: statementDriven, title: "Impact & Proof" },
        { metadata: storyLed, title: "Problem-Solving" },
        { metadata: impactDashboard, title: "Metrics & Results" },
      ];

      for (const { metadata, title } of layouts) {
        // Then each keeps its own title and a description
        expect(metadata.title).toBe(title);
        expect(metadata.description?.length).toBeGreaterThan(0);

        // And Google and shared links point at the main résumé page
        expect(metadata.alternates?.canonical).toBe(MAIN_RESUME);
        expect(metadata.openGraph?.url).toBe(MAIN_RESUME);
        expect(metadata.openGraph?.images).toEqual([
          expect.objectContaining({ url: OG_IMAGE }),
        ]);
        expect(metadata.twitter?.images).toEqual([OG_IMAGE]);

        // And none is hidden from search
        expect(metadata.robots).toBeUndefined();
      }
    });
  });
});
