import { describe, expect, it } from "vitest";
import { resumeData } from "../data/resume";
import { buildPersonJsonLd } from "./person-jsonld";

describe("Feature: Person structured data for the homepage", () => {
  describe("Scenario: Google reads the profile", () => {
    it("should describe Quan Vo, link GitHub and LinkedIn, and expose no phone or email", () => {
      // When the profile is built
      const person = buildPersonJsonLd();

      // Then it identifies Quan Vo's personal site
      expect(person["@context"]).toBe("https://schema.org");
      expect(person["@type"]).toBe("Person");
      expect(person.name).toBe("Quan Vo");
      expect(person.url).toBe("https://quanvo.dev");
      expect(person.jobTitle).toBe("Senior Product Engineer");

      // And links his GitHub and LinkedIn profiles with full addresses
      expect(person.sameAs).toEqual([
        "https://github.com/votrungquan1999",
        "https://linkedin.com/in/quanvotr",
      ]);

      // And exposes neither phone nor email anywhere
      expect(person).not.toHaveProperty("telephone");
      expect(person).not.toHaveProperty("email");
      const serialized = JSON.stringify(person);
      expect(serialized).not.toContain(resumeData.contact.email);
      expect(serialized).not.toContain(resumeData.contact.phone);
    });
  });
});
