import type { Metadata } from "next";

export const SITE_URL = "https://quanvo.dev";
export const OG_IMAGE_URL = `${SITE_URL}/personal_website_og.png`;

export const OG_IMAGE_ALT = "Quan Vo - Senior Product Engineer Portfolio";
export const SITE_NAME = "Quan Vo - Portfolio";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  // Address Google should treat as the main copy; defaults to `path`.
  canonicalPath?: string;
  // Title already names the site: skip the " | Quan Vo" suffix in <title> and share cards.
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  canonicalPath = path,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonical =
    canonicalPath === "/" ? SITE_URL : `${SITE_URL}${canonicalPath}`;

  const shareTitle = absoluteTitle ? title : `${title} | Quan Vo`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: canonical,
      title: shareTitle,
      description,
      images: [
        { url: OG_IMAGE_URL, width: 1200, height: 630, alt: OG_IMAGE_ALT },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}
