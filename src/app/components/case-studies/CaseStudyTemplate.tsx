import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CaseStudyFooter } from '../CaseStudyFooter';

// One layout for every case study: header, Context, What we did,
// Results and Why it mattered to me. Each case study file supplies its
// own text and images as data.

export interface CaseStudyFigure {
  /** Show the figure after this move (0-based). Use -1 for after Context. */
  after: number;
  src?: string;
  alt?: string;
  caption?: string;
  /** "body" matches the text column; "wide" spans more of the page. */
  width?: 'body' | 'wide';
  /** Draw a 1px hairline around the image, for screenshots on a white page. */
  bordered?: boolean;
  /** A short silent clip in place of an image: plays muted on a loop (only
      when reduce motion is off), with controls so it can be paused. */
  video?: { src: string; poster: string };
  /** A row of screenshots that scrolls sideways. */
  gallery?: { src: string; alt: string }[];
  /** Taller gallery images, for slides with small text. */
  galleryTall?: boolean;
}

export interface CaseStudyMove {
  title: string;
  paragraphs: string[];
}

export interface CaseStudyData {
  id: string;
  hero: { src: string; alt: string; position?: string };
  tag: string;
  years: string;
  title: string;
  subtitle: string;
  role: string;
  partners: string;
  /** One sentence a reader can stop at: what you did and the main result. */
  glance?: string;
  extra?: { label: string; value: string }[];
  context: string[];
  movesHeading?: string;
  moves: CaseStudyMove[];
  figures?: CaseStudyFigure[];
  results: string[];
  resultsFigure?: { src: string; alt: string };
  why: string[];
  /** Embedded videos shown at the end of the case study. */
  videos?: { src: string; title: string; caption?: string }[];
}


// A row of screenshots you can scroll sideways. Arrow buttons move one image
// at a time, and each one fades out when there is nothing more that way.
const Gallery: React.FC<{ images: { src: string; alt: string }[]; caption?: string; tall?: boolean }> = ({ images, caption, tall }) => {
  const row = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // When every image fits, center the row and hide the arrows; when it
  // doesn't, it scrolls sideways as a carousel.
  const [fits, setFits] = useState(false);
  const update = () => {
    const el = row.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    setFits(el.scrollWidth <= el.clientWidth + 1);
  };
  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const step = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const first = el.querySelector('img');
    const by = first ? first.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * by, behavior: smooth ? 'smooth' : 'auto' });
  };
  const arrow = (dir: 1 | -1, hidden: boolean) => (
    <button
      type="button"
      onClick={() => step(dir)}
      aria-label={dir === 1 ? 'Next screenshot' : 'Previous screenshot'}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
      className={`absolute top-1/2 -translate-y-1/2 ${dir === 1 ? 'right-2' : 'left-2'} w-11 h-11 flex items-center justify-center bg-white border border-border text-primary hover:border-primary transition-[opacity,border-color] duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {dir === 1 ? <ChevronRight size={20} aria-hidden="true" /> : <ChevronLeft size={20} aria-hidden="true" />}
    </button>
  );
  return (
    <figure className="cell-full m-0 px-5 py-8">
      <div className="relative">
        <div
          ref={row}
          onScroll={update}
          className={`flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory touch-manipulation ${fits ? 'justify-center' : ''}`}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={caption || 'Screenshots'}
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${images.length}`}
              className="snap-start shrink-0"
            >
              <img
                src={img.src}
                alt={img.alt}
                onLoad={update}
                className={`${tall ? 'h-56 sm:h-[26rem]' : 'h-64 sm:h-80'} w-auto`}
              />
            </div>
          ))}
        </div>
        {arrow(-1, fits || atStart)}
        {arrow(1, fits || atEnd)}
      </div>
      {caption && (
        <figcaption className={`font-body text-muted-foreground mt-2 text-small ${fits ? 'text-center' : ''}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

const Figure: React.FC<{ figure: CaseStudyFigure }> = ({ figure }) => {
  if (figure.gallery) {
    return <Gallery images={figure.gallery} caption={figure.caption} tall={figure.galleryTall} />;
  }
  const wide = figure.width === 'wide';
  if (figure.video) {
    const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return (
      <figure className="cell-full m-0 px-5 py-8">
        <video
          src={figure.video.src}
          poster={figure.video.poster}
          aria-label={figure.alt}
          className="mx-auto block h-auto w-full max-w-[360px]"
          muted
          loop
          playsInline
          autoPlay={!still}
          controls
          preload="metadata"
        />
        {figure.caption && (
          <figcaption className="font-body text-muted-foreground mt-3 text-small text-center">{figure.caption}</figcaption>
        )}
      </figure>
    );
  }
  // Images sit in a full-width cell with no outline of their own.
  return (
    <figure className="cell-full m-0 px-5 py-8">
      <img
        src={figure.src}
        alt={figure.alt}
        className={`block h-auto mx-auto w-full ${wide ? 'max-w-[65rem]' : 'max-w-[48rem]'}`}
      />
      {figure.caption && (
        <figcaption className={`font-body text-muted-foreground mt-3 text-small mx-auto ${wide ? 'max-w-[65rem]' : 'max-w-[48rem]'}`}>
          {figure.caption}
        </figcaption>
      )}
    </figure>
  );
};

const sectionTitle = 'm-0 font-heading font-medium text-[1.875rem] leading-tight';
const para = 'm-0 font-body text-foreground text-[1.0625rem] leading-relaxed max-w-[62ch]';

export const CaseStudyTemplate: React.FC<{
  data: CaseStudyData;
  onNavigate?: (caseStudyId: string) => void;
}> = ({ data, onNavigate }) => {
  const figuresAfter = (i: number) =>
    (data.figures || []).filter((f) => f.after === i).map((f, k) => <Figure key={`${i}-${k}`} figure={f} />);

  // Same order as before: hero, title, Role and partners, At a glance,
  // Context, What we did, Results, Why it mattered to me. The header sits
  // on the green ground; the body from Context down sits on white.
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      <div className="shell pt-6 pb-12">
        <div className="cells-flex">
          <div className="cell-full">
            <img
              src={data.hero.src}
              alt={data.hero.alt}
              className={`block w-full h-64 md:h-[460px] object-cover ${data.hero.position || ''}`}
            />
          </div>
          <div className="cell-main !py-10">
            <div className="flex items-center gap-4 mb-5">
              <span className="pill">{data.tag}</span>
              <span className="text-label text-muted-foreground">{data.years}</span>
            </div>
            <h1 className="m-0 mb-4 font-heading font-medium" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.02 }}>
              {data.title}
            </h1>
            <p className="m-0 text-muted-foreground" style={{ fontSize: 'clamp(1.125rem, 1.6vw, 1.375rem)', lineHeight: 1.4 }}>
              {data.subtitle}
            </p>
          </div>
          <dl className="cell-side m-0 flex flex-col gap-5 text-small leading-relaxed">
            {[{ label: 'Role', value: data.role }, { label: 'Work Partners', value: data.partners }, ...(data.extra || [])].map(
              (row) => (
                <div key={row.label}>
                  <dt className="cell-label">{row.label}</dt>
                  <dd className="m-0 mt-1">{row.value}</dd>
                </div>
              ),
            )}
          </dl>
          {data.glance && (
            <div className="cell-full bg-secondary px-5 pt-6 pb-7">
              <p className="m-0 cell-label">At a glance</p>
              <p className="m-0 mt-2 max-w-[60ch]" style={{ fontSize: 'clamp(1.1875rem, 1.7vw, 1.4375rem)', lineHeight: 1.45 }}>{data.glance}</p>
            </div>
          )}
        </div>
      </div>

      <div className="band-white">
        <div className="shell pt-12 pb-16">
          <section aria-labelledby="context-heading" className="cells-flex">
            <div className="cell-side">
              <h2 id="context-heading" className={sectionTitle}>Context</h2>
            </div>
            <div className="cell-main flex flex-col gap-4">
              {data.context.map((p, i) => (
                <p key={i} className={para}>{p}</p>
              ))}
            </div>
            {figuresAfter(-1)}
          </section>

          <section aria-labelledby="moves-heading" className="cells-flex mt-12">
            <div className="cell-full px-5 py-6">
              <h2 id="moves-heading" className={sectionTitle}>{data.movesHeading || 'What we did'}</h2>
            </div>
            {data.moves.map((move, i) => (
              <React.Fragment key={move.title}>
                <div className="cell-side">
                  <div className="font-heading text-[0.9375rem] text-primary mb-1.5">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="m-0 font-heading font-medium text-[1.375rem] leading-snug">{move.title}</h3>
                </div>
                <div className="cell-main flex flex-col gap-4">
                  {move.paragraphs.map((p, k) => (
                    <p key={k} className={para}>{p}</p>
                  ))}
                </div>
                {figuresAfter(i)}
              </React.Fragment>
            ))}
          </section>

          <section aria-labelledby="results-heading" className="cells-flex mt-12">
            <div className="cell-side">
              <h2 id="results-heading" className={sectionTitle}>Results</h2>
              {data.resultsFigure && (
                <img src={data.resultsFigure.src} alt={data.resultsFigure.alt} className="block h-auto w-full max-w-[200px] mt-6" />
              )}
            </div>
            <ol className="cell-main !pt-2.5 m-0 list-none">
              {data.results.map((r, i) => (
                <li key={i} className={`flex gap-4 py-3.5 ${i ? 'border-t border-border' : ''}`}>
                  <span className="font-heading text-primary min-w-6" aria-hidden="true">{i + 1}</span>
                  <p className={para}>{r}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="why-heading" className="on-dark band-olive cells-flex mt-12">
            <div className="cell-side !py-7">
              <h2 id="why-heading" className="m-0 font-body font-normal text-label uppercase tracking-[0.08em]">Why it mattered to me</h2>
            </div>
            <div className="cell-main !pt-7 !pb-9 flex flex-col gap-3">
              {data.why.map((p, i) => (
                <p key={i} className="m-0 font-heading max-w-[40ch]" style={{ fontSize: 'clamp(1.375rem, 2.1vw, 1.875rem)', lineHeight: 1.35 }}>{p}</p>
              ))}
            </div>
          </section>

          {data.videos && data.videos.length > 0 && (
            <div className="cells-flex mt-12">
              {data.videos.map((v) => (
                <figure key={v.src} className="cell-full m-0 px-5 py-8">
                  <div className="relative w-full max-w-[65rem] mx-auto aspect-video overflow-hidden bg-black">
                    <iframe
                      src={v.src}
                      title={v.title}
                      className="absolute inset-0 w-full h-full"
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                    />
                  </div>
                  {v.caption && (
                    <figcaption className="font-body text-muted-foreground mt-3 text-small max-w-[65rem] mx-auto">{v.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          <CaseStudyFooter currentProjectId={data.id} onNavigate={onNavigate} />
        </div>
      </div>
    </motion.div>
  );
};
