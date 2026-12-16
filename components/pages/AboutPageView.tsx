"use client";

import { type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ChartIcon, CompassIcon, LayersIcon, SparkIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/lib/site";

/* About page: layout and copy from the Little Giant Labs About page, with the company name changed to Bhairava Media
   and Bhairava's colours and fonts. */
const about = {
  header: {
    description: "We turn business value into brands people understand, remember and choose.",
    cta: { label: "Explore our case studies", href: "/work" },
  },
  story: {
    eyebrow: "Our story",
    title: "Great products deserve great stories. Great stories deserve to be heard.",
    /* In display order, each with its illustration; the founding statement is the highlighted "pivot" */
    steps: [
      {
        icon: "/media/about/idea.png",
        text: "Bhairava Media was born from a simple yet powerful realisation shared by its founders, Samir and Rajesh: there are countless great products and services out there that have the potential to make a real difference, yet many struggle to reach the people who need them. Often, the challenge isn't the quality of the offering, but how it is branded, positioned, communicated, and brought to the right audience.",
      },
      {
        icon: "/media/about/mentor.png",
        text: "Samir and Rajesh, the founders and guiding force behind Bhairava Media, bring over 50 years of combined corporate experience across startups and multinational corporations. Having evolved from hands-on engineering roles to leadership positions, they bring together a distinctive blend of technology expertise, business acumen, creative thinking, and strategic vision.",
      },
      {
        icon: "/media/about/foundation.png",
        pivot: true,
        text: "That realisation sparked the creation of Bhairava Media — a strategic brand, creative, and digital growth studio that helps businesses bring clarity to what they offer, communicate why it matters, and connect meaningfully with the people who value it.",
      },
      {
        icon: "/media/about/experience.png",
        text: "Samir and Rajesh's experience spans software engineering, enterprise product development and delivery, sales, presales, business development, branding, and marketing. They have worked across diverse industries, technologies, and business environments, delivering large-scale enterprise solutions while understanding what it takes to build, position, and grow successful businesses.",
      },
      {
        icon: "/media/about/puzzle.png",
        text: "This combination of technology, creativity, and business strategy shapes the way Bhairava Media works. We look beyond just creating brands or delivering marketing collateral. We focus on understanding the business, discovering what makes an offering valuable, crafting its story, and building meaningful connections with the audiences that matter.",
      },
      {
        icon: "/media/about/ecosystem.png",
        text: "Today, Bhairava Media works with B2B and technology businesses, from startups to established enterprises, to clarify what they offer, position it for the people who make buying decisions and communicate it with confidence.",
      },
    ],
  },
  purpose: {
    missionLabel: "Our mission",
    mission:
      "To help businesses clarify their value, build distinctive brands and turn meaningful stories into market impact.",
    beliefLabel: "Our belief",
    belief: "Great products deserve great stories, and great stories deserve to reach the right people.",
    philosophyLabel: "Our philosophy",
    philosophyTitle: "Business understanding first, then *strategy, creative and execution.*",
    philosophy:
      "We believe meaningful work begins with understanding the problem, not jumping to a solution. By connecting business strategy with creative thinking and purposeful execution, we shape every engagement around the challenge at hand—and focus on creating lasting value beyond the work we deliver.",
  },
  approach: {
    eyebrow: "How we work",
    title: "From business challenge to *purposeful execution.*",
    paragraph:
      "Every engagement starts with understanding what you need to achieve. We then shape the strategy, develop the creative and activate the work in a way that fits your goals.",
  },
  engagement: {
    eyebrow: "Engagement options",
    title: "The right expertise for *the stage you're at.*",
    description:
      "Whether you need strategic clarity, creative execution or support for a larger campaign, we shape our engagement around your objectives and requirements.",
    options: [
      {
        title: "For startups and emerging brands",
        description:
          "Establish your positioning, clarify your story and build the foundations for consistent brand communication.",
      },
      {
        title: "For growing businesses",
        description:
          "Strengthen your market differentiation, align your marketing activity and create a more coherent customer-facing brand.",
      },
      {
        title: "For established enterprises",
        description:
          "Support defined brand, campaign or communication initiatives with a focused strategy and coordinated execution.",
      },
    ],
  },
  cta: {
    title: "Let’s solve *the right problem first.*",
    paragraph:
      "Tell us what you’re trying to achieve. We’ll start with your business challenge and explore where strategy, creative and digital execution can make a difference.",
  },
};

const stageIcons = [SparkIcon, ChartIcon, LayersIcon];
const easeOut = [0.22, 1, 0.36, 1] as const;
const syne: CSSProperties = { fontFamily: "var(--font-syne), sans-serif" };

/* Headings never end in a full stop */
const stripStop = (text: string) => text.trim().replace(/\.(\*?)$/, "$1");

/* Two-tone heading: text in *…* (or, failing that, the second sentence) goes on its own line in maroon */
function accentTitle(raw: string): ReactNode {
  const title = stripStop(raw);
  const accent = (text: string) => <span className="block text-[#800000]">{stripStop(text)}</span>;
  const marked = /^([\s\S]*?)\*([\s\S]+?)\*([\s\S]*)$/.exec(title);
  if (marked) {
    return (
      <>
        {marked[1]}
        {accent(marked[2])}
        {marked[3]}
      </>
    );
  }
  const split = /\.\s/.exec(title);
  if (!split) return title;
  return (
    <>
      {title.slice(0, split.index)} {accent(title.slice(split.index + 2))}
    </>
  );
}

function SectionHeading({ eyebrow, title, align = "left" }: { eyebrow: string; title?: ReactNode; align?: "left" | "center" }) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto text-center" : ""}>
      <p className={`bm-eyebrow ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
      {title && (
        <h2
          className="mt-5 text-balance text-[clamp(1.875rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0a0a0a]"
          style={syne}
        >
          {title}
        </h2>
      )}
    </div>
  );
}

/* Faded line illustration behind the hero statement */
function AboutHeaderVisual() {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#0a0a0a" strokeOpacity="0.25" strokeWidth="1">
        <circle cx="160" cy="160" r="150" strokeDasharray="2 8" />
        <circle cx="160" cy="160" r="112" />
        <circle cx="160" cy="160" r="74" />
        <path d="M160,10 V48 M160,272 V310 M10,160 H48 M272,160 H310" />
      </g>
      <circle cx="160" cy="160" r="112" fill="none" stroke="#800000" strokeWidth="1.5" strokeDasharray="120 584" strokeLinecap="round" opacity=".8" />
      <path d="M104,196 L140,168 L166,182 L216,126" fill="none" stroke="#800000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M196,124 H218 V146" fill="none" stroke="#800000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#d4af37">
        <circle cx="104" cy="196" r="4" />
        <circle cx="140" cy="168" r="4" />
        <circle cx="166" cy="182" r="4" />
      </g>
      <circle cx="270" cy="62" r="5" fill="#800000" />
    </svg>
  );
}

export function AboutPageView() {
  const reduceMotion = useReducedMotion();
  const { header, story, purpose, approach, engagement, cta } = about;

  /* Scroll-reveal for content blocks; off for reduced-motion users */
  const reveal = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.7, delay, ease: easeOut },
        };

  return (
    <main className="[&_:is(h1,h2,h3)]:[overflow-wrap:break-word]">
      {/* ── Hero: centred statement over a faded growth illustration ── */}
      <Section theme="light" className="relative overflow-hidden border-b border-[#0a0a0a]/10 pt-28 md:pt-32 xl:pt-40">
        <Container className="relative pb-12 md:pb-18">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[clamp(280px,42vw,520px)] w-[clamp(280px,42vw,520px)] -translate-x-1/2 -translate-y-1/2 opacity-20"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ duration: 1, ease: easeOut }}
          >
            <AboutHeaderVisual />
          </motion.div>
          <motion.div
            className="relative mx-auto flex max-w-3xl flex-col items-center text-center"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span aria-hidden="true" className="h-0.5 w-16 rounded-full bg-gradient-to-r from-[#800000]/0 via-[#800000] to-[#800000]/0" />
            {/* Serif italic with a black → maroon sweep */}
            <h1
              className="mt-7 max-w-[20ch] text-balance bg-[linear-gradient(100deg,#0a0a0a_30%,#800000_100%)] bg-clip-text pb-1 pr-[0.08em] text-[1.875rem] font-normal italic leading-[1.2] tracking-[-0.015em] text-transparent [box-decoration-break:clone] sm:text-[2.375rem] md:text-[2.875rem] lg:text-[3.375rem]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {stripStop(header.description)}
            </h1>
            <Link href={header.cta.href} className="bm-cta mt-9">
              {header.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </Container>
      </Section>

      {/* ── Our story ── */}
      <Section theme="light" className="py-12 md:py-18">
        <Container>
          <div className="mx-auto max-w-4xl">
            <motion.div {...reveal()}>
              <SectionHeading eyebrow={story.eyebrow} title={accentTitle(story.title)} />
            </motion.div>
            <ol className="about-story mt-10 text-base leading-[1.85] text-[#0a0a0a]/75 md:mt-12 md:text-lg">
              {story.steps.map((step, position) => (
                <motion.li key={step.icon} {...reveal(0.05 + position * 0.05)} className="about-story-step group">
                  <span className="about-story-marker" aria-hidden="true">
                    <span className="about-story-icon">
                      {/* eslint-disable-next-line @next/next/no-img-element -- small static icon, already sized */}
                      <img src={step.icon} alt="" width={40} height={40} loading="lazy" decoding="async" />
                    </span>
                  </span>
                  <p className={step.pivot ? "about-story-text about-story-pivot-text" : "about-story-text"}>{step.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* ── Mission & belief, then philosophy ── */}
      <Section theme="light" className="py-12 md:py-18">
        <Container>
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            {[
              { label: purpose.missionLabel, text: purpose.mission, Icon: CompassIcon },
              { label: purpose.beliefLabel, text: purpose.belief, Icon: SparkIcon },
            ].map(({ label, text, Icon }, index) => (
              <motion.div key={label} {...reveal(index * 0.1)}>
                <Card className="group flex h-full flex-col p-8 transition-all duration-300 hover:border-[#800000]/40 motion-safe:hover:-translate-y-1 md:p-10">
                  <span className="bm-icon-badge h-12 w-12">
                    <Icon size={22} />
                  </span>
                  <p className="bm-eyebrow" style={{ marginTop: "1.75rem" }}>{label}</p>
                  <p className="mt-4 text-lg leading-[1.7] text-[#0a0a0a] md:text-xl">{text}</p>
                </Card>
              </motion.div>
            ))}
          </div>
          <motion.div {...reveal(0.15)} className="mx-auto mt-14 flex max-w-5xl flex-col items-center text-center md:mt-20">
            <SectionHeading eyebrow={purpose.philosophyLabel} title={accentTitle(purpose.philosophyTitle)} align="center" />
            <p className="mt-8 max-w-3xl text-lg leading-[1.7] text-[#0a0a0a] md:text-xl">{purpose.philosophy}</p>
          </motion.div>
        </Container>
      </Section>

      {/* ── How we work ── */}
      <Section theme="light" className="border-t border-[#0a0a0a]/10 py-12 md:py-18">
        <Container>
          <motion.div {...reveal()} className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <SectionHeading eyebrow={approach.eyebrow} title={accentTitle(approach.title)} align="center" />
            <p className="mt-8 text-lg leading-[1.7] text-[#0a0a0a] md:text-xl">{approach.paragraph}</p>
          </motion.div>
        </Container>
      </Section>

      {/* ── Engagement options ── */}
      <Section theme="light" className="border-y border-[#0a0a0a]/10 py-12 md:py-18" style={{ background: "#fafafa" }}>
        <Container>
          <motion.div
            {...reveal()}
            className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16"
          >
            <SectionHeading eyebrow={engagement.eyebrow} title={accentTitle(engagement.title)} />
            <p className="text-base leading-[1.8] text-[#0a0a0a]/75 md:text-lg">{engagement.description}</p>
          </motion.div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagement.options.map((option, index) => {
              const StageIcon = stageIcons[index % stageIcons.length];
              return (
                <motion.div key={option.title} {...reveal(index * 0.08)}>
                  <Card className="group relative flex h-full flex-col overflow-hidden p-8 transition-all duration-300 hover:border-[#800000]/40 motion-safe:hover:-translate-y-1">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#800000] via-[#800000]/40 to-[#800000]/0" />
                    <span className="bm-icon-badge h-11 w-11">
                      <StageIcon size={20} />
                    </span>
                    <h3 className="mt-6 text-lg font-bold tracking-tight text-[#0a0a0a]" style={syne}>
                      {option.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#0a0a0a]/70">{option.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ── Closing CTA ── */}
      <Section theme="light" className="py-12 md:py-18">
        <Container>
          <motion.div
            {...reveal()}
            className="bm-brand-card relative flex flex-col items-center overflow-hidden rounded-[2rem] border border-[#800000]/20 px-7 py-10 text-center md:px-14 md:py-14"
          >
            <h2
              className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[#0a0a0a] lg:whitespace-nowrap"
              style={syne}
            >
              {accentTitle(cta.title)}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-[1.8] text-[#0a0a0a]/75 md:text-lg">{cta.paragraph}</p>
            {/* Same pill as the header's "Book Strategy Call" button */}
            <Link
              href={siteConfig.cta.href}
              className="mt-8 inline-flex items-center rounded-full bg-[#800000] px-5 py-[0.55rem] text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white transition-opacity duration-300 hover:opacity-[0.82]"
              style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              {siteConfig.cta.label}
            </Link>
          </motion.div>
        </Container>
      </Section>
    </main>
  );
}
