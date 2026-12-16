import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { siteConfig } from "@/lib/site";

const title = "About Us";
const description =
  "Learn how Bhairava Media connects brand strategy, creative and digital growth to help businesses clarify their value and connect with the people who choose them.";

/* Rendered as "About Us | Bhairava Media" by the root layout's title template */
export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary",
    title: `${title} | ${siteConfig.name}`,
    description,
  },
};

export default function AboutPage() {
  return <AboutPageView />;
}
