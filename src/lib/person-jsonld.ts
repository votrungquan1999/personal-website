import { resumeData } from "src/data/resume";
import { SITE_URL } from "src/lib/seo";

export interface PersonJsonLd {
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  url: string;
  jobTitle: string;
  sameAs: string[];
}

// Contact links are stored without a scheme.
function toAbsoluteUrl(link: string): string {
  return /^https?:\/\//.test(link) ? link : `https://${link}`;
}

// Picks fields one by one so phone and email never reach the output.
export function buildPersonJsonLd(): PersonJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: resumeData.name,
    url: SITE_URL,
    // `title` joins several roles with a bullet; the first is the current one.
    jobTitle: resumeData.title.split(" • ")[0],
    sameAs: [resumeData.contact.github, resumeData.contact.linkedin].map(
      toAbsoluteUrl,
    ),
  };
}
