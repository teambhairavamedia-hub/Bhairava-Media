import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CaseStudyGrid } from "@/components/work/CaseStudyGrid";
import { siteConfig } from "@/lib/site";

const title = "Case Studies";
const description =
  "Selected brand strategy, employer branding, ad production and digital growth work by Bhairava Media for enterprise, technology and consumer brands.";

/* Rendered as "Case Studies | Bhairava Media" by the root layout's title template */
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

export default function WorkPage() {
  return (
    <main
      data-section-theme="light"
      className="section-light min-h-screen pb-16 pt-28 md:pb-24 md:pt-32 xl:pt-40 [&_:is(h1,h2,h3)]:[overflow-wrap:break-word]"
    >
      <Container>
        <header className="mb-12 max-w-3xl md:mb-16">
          <p className="bm-eyebrow" style={{ marginBottom: "1.25rem" }}>Selected Work</p>
          <h1
            className="text-balance text-[clamp(2rem,4.8vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0a0a0a]"
            style={{ fontFamily: "var(--font-syne), sans-serif" }}
          >
            Work organised by
            <span className="block text-[#800000]">who we build for</span>
          </h1>
          <p className="mt-6 max-w-2xl border-l-2 border-[#800000]/55 pl-5 text-base leading-[1.8] text-[#0a0a0a]/75 md:text-lg">
            Explore brand strategy, employer branding, ad production and digital growth projects structured by buyer
            type — from enterprise institutions and technology innovators to consumer brands and entertainment.
          </p>
        </header>
        <CaseStudyGrid />
      </Container>
    </main>
  );
}
