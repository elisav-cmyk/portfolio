import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';

// Leadership and About combined. Each story appears once.
// Section ids are used by the "How I Lead" links on the Home page.
export const LEADERSHIP_SECTIONS = [
  { id: 'career', label: 'Career at a Glance' },
  { id: 'working-with-google', label: 'Working with Google' },
  { id: 'building-teams', label: 'Building Teams and Systems' },
  { id: 'partners-say', label: 'What Partners Say' },
];

const card = "p-6 md:p-8";
const body = "font-body text-foreground text-body max-w-[68ch]";
const cardTitle = "m-0 font-heading font-medium text-foreground mb-3 text-[1.375rem] leading-snug";
// Card content sits in one reading column, centered in the card, so headings,
// paragraphs and links share the same left and right edges.
const cardInner = "max-w-[68ch]";

const Section: React.FC<{ id: string; title: string; intro?: string; last?: boolean; children: React.ReactNode }> = ({
  id,
  title,
  intro,
  last,
  children,
}) => (
  // A title row (title cell beside the intro cell), then the section's own cells.
  <section id={id} className={`scroll-mt-24 ${last ? '' : 'mb-12'}`}>
    <div className="cells-flex">
      <div className="cell-side">
        <h2 className="m-0 font-heading font-medium text-[1.875rem] leading-tight">{title}</h2>
      </div>
      <div className="cell-main">{intro && <p className={`${body} m-0`}>{intro}</p>}</div>
    </div>
    <div className="[&>*]:border-t-0">{children}</div>
  </section>
);

const Card: React.FC<{ title?: string; className?: string; children: React.ReactNode }> = ({
  title,
  className = '',
  children,
}) => (
  <div className={`${card} ${className}`}>
    <div className={cardInner}>
      {title && <h3 className={cardTitle}>{title}</h3>}
      {children}
    </div>
  </div>
);

const career = [
  {
    org: 'JSTOR / ITHAKA',
    role: 'Director, Product Design',
    years: '2021–present',
    text: 'Report to the Senior VP of Product. Lead a team of four (two senior designers, a designer and a senior accessibility manager) across the AI research tool, Dynamic Search, platform integration and accessibility, used at institutions in 194 countries. Hired 5 people in five years.',
  },
  {
    org: 'Grubhub',
    role: 'Director, Product Design, Restaurant & Driver',
    years: '2020–2021',
    text: 'Led a team of 13 designing restaurant and driver products, including Grubhub Direct. Hired 5 people in one year (a design manager, 3 senior designers and a content strategist), 3 of them in new roles.',
  },
  {
    org: 'Motorola Mobility',
    role: 'Head of Global UX',
    years: '2018–2020',
    text: 'Led 33 designers across 6 studios in Chicago, São Paulo, Beijing, Shanghai, Shenzhen and Nanjing, for a 24-device portfolio. Had 7 direct reports across UI, UX and content strategy, including the UX senior manager and UI manager who ran the 4 China studios.',
  },
  {
    org: 'Motorola Mobility',
    role: 'Director, Americas UX',
    years: '2017–2018',
    text: 'Led UX for the Americas for about six months before taking global responsibility for all studios.',
  },
  {
    org: 'Motorola Mobility',
    role: 'Director, São Paulo Studio, Consumer Experience Design',
    years: '2016–2017',
    text: 'Moved to São Paulo in 2015 to manage the UX team, then became Director of the multidisciplinary studio of 13. Our shopper research led to HelloU (20M+ devices), and our AR kiosk let shoppers see a Moto Mod in 3D.',
  },
  {
    org: 'Motorola',
    role: 'Research to Senior Design Manager, UX',
    years: '2002–2015',
    text: 'Researched 22 mobile platforms, worked as a carrier liaison from 2005, and from 2006 managed design teams in UX, UI, and industrial design.',
  },
];

// Grouped by strength: Strategic, Connector, Catalyst. On the page, the first
// Catalyst quote leads as the pull quote.
const quotes = [
  {
    tag: 'Strategic',
    text: 'Her knowledge and ability to balance business and customer needs are impressive. Her rational and decision-making process is clear, there is no guesswork with her.',
    source: 'Product/Engineering Partner',
    detail: 'Linkage Institute, Advancing Women Leaders 360 Assessment, 2019',
  },
  {
    tag: 'Connector',
    text: "Elisa’s greatest leadership asset is her collaboration skills. She has the ability to work across various levels and departments. She is able to understand needs from the C-suite and translate them into actionable goals.",
    source: 'Senior Partner/Executive',
    detail: 'Leadership Circle Profile assessment, 2024',
  },
  {
    tag: 'Connector',
    text: "Elisa is so good at collaborating with customers and with the engineering team she is working with to achieve the best design that fulfills goals and is able to be implemented within the technical capabilities and the time constraints. She knows how to be firm when it matters and to give when it doesn’t matter.",
    source: 'Product/Engineering Partner',
    detail: 'Linkage Institute, Advancing Women Leaders 360 Assessment, 2019',
  },
  {
    tag: 'Catalyst',
    text: "Elisa’s super power is her ability to move ideas forward and help teams hone in on the best solution when we get stuck. She does this working iteratively and collaboratively.",
    source: 'Peer/Partner',
    detail: 'Leadership Circle Profile assessment, 2024',
  },
  {
    tag: 'Catalyst',
    text: "Elisa’s best asset is giving the people who report to her the space to take leadership over our work, while still being supportive. She guides when needed and gives autonomy when wanted.",
    source: 'Direct Report',
    detail: 'Leadership Circle Profile assessment, 2024',
  },
];

// Career timeline. As the reader scrolls through it, a green line draws down
// from the current role to the first one, and each dot fills when the line
// reaches it: the motion traces the career in reading order. The current
// role's dot is a little larger, so it stays marked once every dot is filled.
// With reduce motion on, the timeline is still: full line, current dot filled.
const CareerTimeline: React.FC = () => {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [dotTops, setDotTops] = useState<number[]>([]);
  const [reached, setReached] = useState(1);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 55%'] });
  const span = dotTops.length ? dotTops[dotTops.length - 1] - dotTops[0] : 0;
  const fill = useTransform(scrollYProgress, [0, 1], [0, span]);

  useLayoutEffect(() => {
    const measure = () => {
      const el = list.current;
      if (!el) return;
      const base = el.getBoundingClientRect().top;
      setDotTops(
        Array.from(el.querySelectorAll<HTMLElement>('[data-dot]')).map((d) => {
          const r = d.getBoundingClientRect();
          return r.top - base + r.height / 2;
        }),
      );
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useMotionValueEvent(fill, 'change', (h) => {
    const n = dotTops.filter((t) => t - dotTops[0] <= h + 1).length;
    if (n !== reached) setReached(n);
  });

  const still = reduce || !dotTops.length;
  return (
    <ol ref={list} className="relative max-w-[68ch]">
      {dotTops.length > 1 && (
        <>
          <span aria-hidden="true" className="absolute left-[5px] w-0.5 bg-primary/25" style={{ top: dotTops[0], height: span }} />
          <motion.span
            aria-hidden="true"
            className="absolute left-[5px] w-0.5 bg-primary"
            style={{ top: dotTops[0], height: still ? span : fill }}
          />
        </>
      )}
      {career.map((c, i) => {
        const current = i === 0;
        const filled = current || (!still && i < reached);
        return (
          <li key={c.role} className="relative pl-10 pb-10 last:pb-0">
            <span
              data-dot
              aria-hidden="true"
              className={`absolute rounded-full border-2 border-primary transition-colors duration-200 ease-out ${current ? 'left-[-2px] -top-[3px] size-4' : 'left-0 -top-px size-3'} ${filled ? 'bg-primary' : 'bg-white'}`}
            />
            <p className="font-body font-medium text-secondary-foreground text-label uppercase tracking-[0.08em] [text-box:trim-start_cap_alphabetic] mb-2">
              {c.years}
            </p>
            <h3 className="font-body font-medium text-foreground text-body mb-1">
              {c.role}, {c.org}
            </h3>
            <p className={body}>{c.text}</p>
          </li>
        );
      })}
    </ol>
  );
};

export const LeadershipPageContent = () => {
  return (
    <div className="w-full">
      {/* Intro on the green ground */}
      <div className="shell pt-6 pb-12">
        <div className="cells grid-cols-1">
          <div className="px-5 pt-10 pb-8">
            <h1 className="m-0 font-heading font-medium" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 1 }}>Leadership</h1>
          </div>
        </div>
        <div className="cells-flex border-t-0">
          <div className="cell-main flex flex-col gap-5">
            <p className={`${body} m-0`}>
              I build design teams and lead programs across hardware, platforms and AI: the Android RAZR foldable, which earned a
              Red Dot &quot;Best of the Best&quot;; an LLM research tool rolled out to about 11,400 institutions;
              and hybrid AI search for a platform that serves 111M+ people a year.
            </p>
            <p className={`${body} m-0`}>
              My job is to connect what customers need with what engineering can build, make the call clearly, and
              give senior leads room to do their best work. I run the system the team works in; designers lead execution
              in their own areas. I&apos;ve led teams on three continents, including two
              and a half years living in São Paulo and running studios in China across a 13-hour time difference.
            </p>
          </div>
          <nav aria-label="On this page" className="cell-side !p-0 flex flex-col">
            {LEADERSHIP_SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="cell-link border-b border-border last:border-b-0">
                {s.label}<span aria-hidden="true">↓</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="band-white">
      <div className="shell pt-12 pb-16">
      <Section id="career" title="Career at a Glance">
        <div className="cells">
          <div className="p-6 md:p-8">
            <CareerTimeline />
          </div>
        </div>
      </Section>

      <Section
        id="working-with-google"
        title="Working With Google"
        intro="My work with Android started before Android did. Over 18.5 years at Motorola, I worked with Google's platform teams as a partner and across a negotiating table."
      >
        {/* Bento from 1024px: the lead story takes the tall left tile, the two shorter cards stack on the right. */}
        <div className="cells grid-cols-1 lg:grid-cols-5">
          <div className="on-dark bg-foreground text-background p-8 lg:col-span-3 lg:row-span-2 lg:p-10 lg:flex lg:flex-col lg:justify-between lg:gap-10">
            <div aria-hidden="true" className="hidden lg:block font-body font-medium text-white/80 text-label uppercase tracking-caps">
              Android 10
            </div>
            <div className={`${cardInner} lg:mx-0`}>
              <h3 className="font-body font-medium text-white mb-3 text-body lg:font-heading lg:font-normal lg:text-h3 lg:mb-4">
                Retiring &quot;One Nav&quot; for Android 10 Gestures
              </h3>
              <p className="font-body text-white text-body lg:text-quote max-w-[68ch]">
                When Android 10 introduced native gestures that competed with our own navigation, I brought my lead
                designer into the negotiations with the Android team. We ran a trade-off analysis, retired our popular
                feature for ecosystem compatibility, moved the effort to the RAZR launch, and shared our gesture research
                with Google as it finalized Android 10.
              </p>
            </div>
          </div>

          <Card title="Foldables and the Android Framework" className="lg:col-span-2">
            <p className={body}>
              I directed the UX + UI for the Android RAZR foldable and negotiated Google&apos;s approval to ship its
              external display on Android 9. The concepts we shared with the Android team, built on the Wear OS
              navigation model, informed the small-screen guidance it released with Android 10.
            </p>
          </Card>

          <Card title="Platform Foundations" className="lg:col-span-2">
            <p className={body}>
              From 2002 to 2005, I was part of the teams that built Motorola&apos;s own mobile platforms. I later led
              the team whose work became the foundation for Motorola&apos;s first Android device, the CLIQ.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        id="building-teams"
        title="Building Teams and Systems"
        intro="I've led nearly every discipline a design organization needs, from UX, UI, motion and industrial design to research, content and accessibility, and hired 20+ designers and design leaders. I hire for the gap, then give people the space to lead. I've mentored graduate students at Northwestern University since 2018 and spoken to classes at IIT's Institute of Design, where I did my graduate work."
      >
        <div className="cells grid-cols-1 md:grid-cols-2">
          <Card title="Design strategy, year over year" className="md:col-span-2">
            <p className={body}>
              In 2023 I wrote a product story reviewed with the CEO and the head of product. In 2024 I led the story
              for Stewardship and championed building it into JSTOR&apos;s services instead of a standalone product,
              then presented the combined solution across the organization. In 2025 my team&apos;s Vision Types
              concepts went straight to product teams, which shipped &quot;how this item relates to your search&quot;
              and the JPASS subscription, tiers and price before login. Now I&apos;m leading a 2 to 3 year vision type
              for Stewardship and JSTOR, presented to the Senior VP of Product.
            </p>
          </Card>
          <Card title="A new team for the RAZR relaunch">
            <p className={body}>
              I gave the 2019 RAZR relaunch to a team new to this kind of work and managed them directly through
              launch. They earned a Red Dot &quot;Best of the Best,&quot; and two of them later became Design Managers.
            </p>
          </Card>
          <Card title="Hiring for accessibility">
            <p className={body}>
              I hired an accessibility lead in 2021 and gave him room to build testing into how teams work.
              Accessibility errors dropped 98%, and JSTOR ranks in the top 1% of the WebAIM Million.
            </p>
          </Card>
          <Card title="Design principles">
            <p className={body}>
              With the Director of Brand + Creative, I co-developed ITHAKA&apos;s five design principles, including
              &quot;Be the guide, not the hero.&quot; They later shaped how JSTOR&apos;s AI research tool works.
            </p>
          </Card>
          <Card title="Pharos design system">
            <p className={body}>
              As executive champion for Pharos, JSTOR&apos;s design system, I accepted a federated model instead of
              rebuilding a central team, and argued in exchange for clear owners, contribution paths, acceptance
              criteria and maintenance expectations. I held firm on system health and compromised on the structure.
            </p>
          </Card>
          <Card title="How I run the team">
            <p className={body}>
              A weekly Design Ops meeting and two Design Review slots a week, open to product, engineering and
              Insights partners. In critique, presenters name the problem, the user job, the intended change and
              their hypothesis before anyone debates the solution. The question I come back to: &quot;What are we
              trying to accomplish, why this approach, and what would tell us it worked?&quot;
            </p>
          </Card>
          <Card title="Preparing the team for AI">
            <p className={body}>
              In 2026 I recommended how ITHAKA&apos;s design team should change for AI: a skills rubric that rewards
              problem framing, process ownership and review of AI output, and two growth paths from senior
              designer, design strategy and design engineering, so not every designer has to code. The Senior VP of
              Product approved adding these expectations to our design job descriptions.
            </p>
          </Card>
        </div>
      </Section>

      <section id="partners-say" className="scroll-mt-24">
        <div>
          <div className="cells-flex">
            <div className="cell-side">
              <h2 className="m-0 font-heading font-medium text-[1.875rem] leading-tight">What Partners Say</h2>
            </div>
            <div className="cell-main">
              <p className="m-0 font-body text-foreground mb-1 text-body">
                What direct reports, peers and managers say when I don&apos;t know who&apos;s speaking.
              </p>
              <p className="m-0 font-body text-muted-foreground text-small">
                From anonymous 360 assessments by Leadership Circle (2024) and the Linkage Institute (2019).
              </p>
            </div>
          </div>
          <div className="[&>*]:border-t-0">
          {(() => {
            const [strategic, connectorA, connectorB, feature, catalystB] = quotes;
            const Caption = ({ q, dark }: { q: typeof quotes[number]; dark?: boolean }) => (
              <figcaption className={`font-body ${dark ? 'text-white/85' : 'text-muted-foreground'} text-small`}>
                <strong>{q.source}</strong>, {q.detail}
              </figcaption>
            );
            // A bento grid modeled on literal.club: three columns, rows of equal
            // height, and boxes one or two columns wide. Each box is a flat white
            // panel with generous padding; the quote sits at the top and the
            // credit at the bottom. On phones the boxes stack in reading order.
            const Box = ({ q, className, dark, lead }: { q: typeof quotes[number]; className: string; dark?: boolean; lead?: boolean }) => (
              <figure
                className={`${className} ${dark ? 'on-dark bg-foreground text-background' : ''} flex flex-col p-6 md:p-8 lg:p-10`}
              >
                <span className={`pill mb-6 ${dark ? 'pill-dark' : ''}`}>{q.tag}</span>
                <blockquote
                  className={`m-0 font-heading italic mb-6 flex-1 ${dark ? 'text-white' : 'text-foreground'} ${lead ? 'text-quote-lg max-w-[40ch]' : 'text-quote'}`}
                >
                  &ldquo;{q.text}&rdquo;
                </blockquote>
                <Caption q={q} dark={dark} />
              </figure>
            );
            // Phone: one column. Tablet: the lead quote across the full width,
            // the other four in a 2 x 2 grid. Desktop: three columns, with the
            // lead two columns wide beside one quote, then three below.
            return (
              <div className="cells grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <Box q={feature} lead dark className="md:col-span-2" />
                <Box q={catalystB} className="" />
                <Box q={strategic} className="" />
                <Box q={connectorA} className="" />
                <Box q={connectorB} className="" />
              </div>
            );
          })()}
          </div>
        </div>
      </section>
      </div>
      </div>
    </div>
  );
};
