import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "src/components/theme-provider";
import { OG_IMAGE_ALT, OG_IMAGE_URL, SITE_NAME, SITE_URL } from "src/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Quan Vo - Senior Product Engineer",
    template: "%s | Quan Vo",
  },
  description:
    "Product-driven full‑stack engineer who leads web-based solutions across logistics, fashion tech, and SaaS with a focus on accessibility and user experience.",
  keywords: [
    "Quan Vo",
    "Product Engineer",
    "Full Stack Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Go",
    "Node.js",
    "Accessibility",
    "Web Development",
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
  ],
  authors: [{ name: "Quan Vo", url: SITE_URL }],
  creator: "Quan Vo",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: "Quan Vo - Senior Product Engineer",
    description:
      "Product-driven full‑stack engineer who leads web-based solutions across logistics, fashion tech, and SaaS with a focus on accessibility and user experience.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quan Vo - Senior Product Engineer",
    description:
      "Product-driven full‑stack engineer who leads web-based solutions across logistics, fashion tech, and SaaS with a focus on accessibility and user experience.",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
