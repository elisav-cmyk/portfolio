import React from "react";
import { motion } from "motion/react";

interface ImpactPageProps {
  pageVariants: any;
  pageTransition: any;
}

interface Stat {
  value: string;
  label: string;
  detail: string;
}

// "By the Numbers" is a bento grid: the most important number gets the
// largest tile, so the eye has somewhere to start. DOM order is reading
// order, so phones and screen readers get the same sequence.
interface Tile extends Stat {
  size: "lead" | "wide" | "small";
  kicker?: string;
  tint?: boolean;
}

const numbers: Tile[] = [
  { size: "lead", kicker: "Reach", tint: true, value: "111M+", label: "Annual Users", detail: "JSTOR, across 194 countries" },
  { size: "wide", kicker: "Teams", value: "33", label: "Designers Led", detail: "6 studios in the US, China and Brazil, for Motorola Mobility, a $9.78B business in 2017 (Lenovo financial reporting). Leading design teams since 2006." },
  { size: "small", value: "~11,400", label: "Institutions", detail: "Where JSTOR's AI research tool rolled out" },
  { size: "small", value: "14,000+", label: "Institutions", detail: "Subscribe to JSTOR worldwide" },
  { size: "wide", kicker: "Devices", tint: true, value: "~1B", label: "Devices", detail: "Motorola phones shipped with my work, 2002–2020, as a researcher, carrier negotiator, designer and design leader" },
  { size: "wide", value: "23M+", label: "Moto App Active Users", detail: "Motorola" },
  { size: "wide", value: "20+", label: "Designers Hired", detail: "Across my Director roles" },
  { size: "wide", value: "3", label: "Designers Who Moved Into Management", detail: "Two RAZR designers became Design Managers; a UX mentor I coached went on to manage the Chicago UX studio" },
];

const tileLayout = {
  lead: "col-span-2 md:row-span-2 min-h-[14rem]",
  wide: "col-span-2",
  small: "col-span-1",
};
const valueSize = { lead: "text-stat-lg", wide: "text-stat", small: "text-h2" };

const BentoTile: React.FC<Tile> = ({ size, kicker, tint, value, label, detail }) => (
  <div
    className={`${tileLayout[size]} ${tint ? "bg-secondary" : ""} p-5 flex flex-col justify-end gap-1`}
  >
    {kicker && (
      <div className="cell-label mb-auto pb-4">
        {kicker}
      </div>
    )}
    <div className={`font-heading text-foreground leading-none ${valueSize[size]}`}>{value}</div>
    <div className="font-body font-medium text-foreground text-body mt-1">{label}</div>
    <div className="font-body text-muted-foreground text-small">{detail}</div>
  </div>
);

const results: Stat[] = [
  {
    value: "52% vs 39%",
    label: "AI-Assisted Search",
    detail: "Share of Dynamic Search queries that led people to content, versus keyword search",
  },
  {
    value: "~20x",
    label: "Local Restaurant Orders",
    detail: "Grubhub Direct restaurants that listed their site on Google Business Profile received nearly 20x the orders in testing",
  },
  {
    value: "+38%",
    label: "JPASS Sales",
    detail: "Year over year, against a 25% goal. A senior designer on my team and I developed the subscription model; his changes drove the growth.",
  },
  {
    value: "40% → 63%",
    label: "Login Recovery",
    detail: "After a failed password attempt, the share of users who went on to sign in with OAuth, in an early before/after snapshot of clearer error messages (September 2023)",
  },
  {
    value: "~1,500",
    label: "Documents in Under 2 Hours",
    detail: "Initial metadata from JSTOR Seeklight, work that would take one full-time staff member 9 to 10 weeks. Archivists review and refine it.",
  },
  {
    value: "28% → 55%",
    label: "Publisher Admin Activation",
    detail: "2025 to 2026 so far (523 to 1,033 publishers), from a program where design rebuilt onboarding and the insights dashboard",
  },
  {
    value: "93%",
    label: "AI Alt Text Accepted",
    detail: "Of 942 AI-written image descriptions, accepted as is or with light edits in the first evaluation, against a 75% goal",
  },
];

const recognition = [
  {
    title: "Red Dot \"Best of the Best\"",
    text: "Android RAZR foldable, the top distinction in the Red Dot product design awards. I led the design team from concept through launch.",
  },
  {
    title: "Top 1% in the WebAIM Million",
    text: "Zero automated errors on the JSTOR homepage and a 98% improvement in accessibility errors, through a dedicated program of automated checks and manual audits.",
  },
  {
    title: "Source-Linked AI Answers",
    text: "Set the design principles for JSTOR's AI research tool: answers link to their source text, and the tool guides research rather than writing for the researcher.",
  },
  {
    title: "Android Platform Influence",
    text: "Shared Motorola's gesture research with Google and adopted the Android 10 standard. Negotiated Google's approval to ship the RAZR external display on Android 9; the concepts we shared informed Android 10's small-screen guidance.",
  },
];

// Each section opens with a title row in the grid: the title cell, then an empty cell.
const SectionHeading: React.FC<{ id: string; children: React.ReactNode }> = ({
  id,
  children,
}) => (
  <div className="cells grid-cols-1">
    <h2 id={id} className="m-0 px-5 pt-8 pb-5 font-heading font-medium text-[1.875rem] leading-tight scroll-mt-24">
      {children}
    </h2>
  </div>
);

const StatCard: React.FC<Stat & { large?: boolean }> = ({ value, label, detail }) => (
  <div className="px-5 pt-6 pb-7 flex flex-col gap-2">
    <div className="font-heading text-foreground text-stat">{value}</div>
    <div className="font-body text-foreground text-body font-medium">{label}</div>
    <div className="font-body text-muted-foreground text-small max-w-[48ch]">{detail}</div>
  </div>
);

export const ImpactPageContent: React.FC<ImpactPageProps> = ({
  pageVariants,
  pageTransition,
}) => (
  <motion.div
    initial="initial"
    animate="animate"
    exit="exit"
    variants={pageVariants}
    transition={pageTransition}
  >
    {/* Green header with the page title; the numbers sit on white below it. */}
    <div className="shell pt-6 pb-12">
      <div className="cells grid-cols-1 md:grid-cols-3">
        <div className="md:col-span-2 px-5 pt-10 pb-8">
          <h1 className="m-0 font-heading font-medium" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1 }}>
            Impact
          </h1>
        </div>
        <div className="px-5 pt-10 pb-8 flex items-end">
          <p className="m-0 font-body text-muted-foreground text-lead">
            Results from AI search, local commerce, mobile platforms and the teams behind them
          </p>
        </div>
      </div>
    </div>

    <div className="band-white">
      <div className="shell pt-12 pb-16">
        <section className="mb-12">
          <SectionHeading id="results">Business Results</SectionHeading>
          <div className="cells grid-cols-1 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 border-t-0">
            {results.map((s) => (
              <StatCard key={s.label} {...s} large />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <SectionHeading id="by-the-numbers">By the Numbers</SectionHeading>
          <div className="cells grid-cols-2 md:grid-cols-4 border-t-0">
            {numbers.map((s) => (
              <BentoTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading id="industry-recognition">Recognition</SectionHeading>
          <div className="cells grid-cols-1 md:grid-cols-2 border-t-0">
            {recognition.map((r) => (
              <div key={r.title} className="px-5 pt-6 pb-7">
                <h3 className="m-0 font-heading font-medium text-[1.375rem] leading-snug mb-2">
                  {r.title}
                </h3>
                <p className="m-0 font-body text-muted-foreground text-small max-w-[56ch]">
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </motion.div>
);
