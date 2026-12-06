import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Download,
  Mail,
  MapPin,
  Award,
  Users,
  TrendingUp,
  Globe,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { LinkedinFilled } from "./components/LinkedinFilled";
import { Footer } from "./components/Footer";
import { CaseStudyNav } from "./components/CaseStudyNav";
import {
  CASE_STUDIES,
  caseStudyPath,
  isPlainClick,
  parsePath,
  pathFor,
} from "./data/caseStudies";
import { ImpactPageContent } from "./components/ImpactPageNew";
import { WorkPageContent } from "./components/WorkPageNew";
import {
  LeadershipPageContent,
  LEADERSHIP_SECTIONS,
} from "./components/LeadershipPageNew";
import { EthicalAI } from "./components/case-studies/EthicalAI";
import { RAZRFoldable } from "./components/case-studies/RAZRFoldable";
import { OnePlatform } from "./components/case-studies/OnePlatform";
import { AILibrary } from "./components/case-studies/AILibrary";
import { GrubhubDirect } from "./components/case-studies/GrubhubDirect";
import { EcosystemInfrastructure } from "./components/case-studies/EcosystemInfrastructure";
import { MotoApp } from "./components/case-studies/MotoApp";
import { MobileParity } from "./components/case-studies/MobileParity";
import { CameraRedesign } from "./components/case-studies/CameraRedesign";
import heroImage from "figma:asset/6d077c109b68cf2442c73aa8e6bea3bec069e4df.webp";
import researchCardImage from "../assets/jstor-research-card.jpg";
import onePlatformImage from "figma:asset/40bf45078ad84575a1178136d73d285002fdf9bc.webp";
import razrHeroImage from "figma:asset/a9d3a2304cfdb51608b897fa52985cf480028150.png";
import grubhubImage from "figma:asset/e1e956d921c735f672569fc508b766a5bbeb7877.webp";
import portraitImage from "../assets/elisa-portrait.jpg";

const PortfolioWireframes = () => {
  // The 404.html fallback sends unknown paths here as "/?/path".
  // Restore the real path before reading it.
  if (window.location.search.startsWith("?/")) {
    const restored =
      "/" +
      window.location.search
        .slice(2)
        .split("&")[0]
        .replace(/~and~/g, "&");
    window.history.replaceState(null, "", restored + window.location.hash);
  }
  const initialRoute = parsePath(window.location.pathname);
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workFilter, setWorkFilter] = useState("company");
  const [activeCaseStudy, setActiveCaseStudy] = useState<
    string | null
  >(initialRoute.caseStudy);
  // A link like /leadership#partners-say scrolls to that section once
  // the page has loaded.
  const [scrollTarget, setScrollTarget] = useState<string | null>(
    initialRoute.page === "leadership" && window.location.hash.length > 1
      ? decodeURIComponent(window.location.hash.slice(1))
      : null,
  );
  const [showHeaderTitle, setShowHeaderTitle] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const leadershipRef = useRef<HTMLDivElement>(null);
  const jstorSectionRef = useRef<HTMLDivElement>(null);
  const motorolaSectionRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const featuredProjectsRef = useRef<HTMLDivElement>(null);
  const globalOpsRef = useRef<HTMLDivElement>(null);
  const strategicDecisionRef = useRef<HTMLDivElement>(null);
  const crossFunctionalRef = useRef<HTMLDivElement>(null);
  const translatingLevelsRef = useRef<HTMLDivElement>(null);
  const developingLeadersRef = useRef<HTMLDivElement>(null);
  const operationalExcellenceRef = useRef<HTMLDivElement>(null);
  const empoweringAutonomyRef = useRef<HTMLDivElement>(null);
  const buildingTeamsRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);

  // Keep the address bar in step with the page, so every page and case
  // study has its own link and the browser Back button works.
  useEffect(() => {
    const path = pathFor(activePage, activeCaseStudy);
    if (path !== window.location.pathname) {
      window.history.pushState(null, "", path);
    }
    const study = CASE_STUDIES.find((c) => c.id === activeCaseStudy);
    const pageLabel =
      activePage === "home"
        ? null
        : activePage.charAt(0).toUpperCase() + activePage.slice(1);
    document.title = study
      ? `${study.title} | Elisa Vargas`
      : pageLabel
        ? `${pageLabel} | Elisa Vargas`
        : "Elisa Vargas | Product Design Leader";
  }, [activePage, activeCaseStudy]);

  useEffect(() => {
    const onPopState = () => {
      const route = parsePath(window.location.pathname);
      setActivePage(route.page);
      setActiveCaseStudy(route.caseStudy);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Scroll detection for header title visibility on home page
  useEffect(() => {
    const handleScroll = () => {
      // Only apply scroll detection on home page
      if (activePage !== "home" || !heroSectionRef.current) {
        setShowHeaderTitle(true);
        return;
      }

      // Get the hero section's bounding box
      const heroRect =
        heroSectionRef.current.getBoundingClientRect();
      // Check if the hero title area (top portion) has scrolled out of view
      // We consider it out of view when the top 150px of hero section is past the viewport
      const heroTitleScrolledOut = heroRect.top < -150;

      setShowHeaderTitle(heroTitleScrolledOut);
    };

    handleScroll(); // Check initial state
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [activePage]);

  // Smooth scroll to top when page changes
  useEffect(() => {
    if (activePage === "leadership" && leadershipRef.current) {
      // For leadership page, scroll to show space above the header
      const navHeight = 140; // Navigation height + padding to prevent title cutoff
      const element = leadershipRef.current;
      const elementPosition =
        element.getBoundingClientRect().top +
        window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    } else if (contentRef.current) {
      // For all other pages (work, impact, about), add offset to show H1 below sticky header
      const navHeight = 140; // Navigation height + padding to prevent title cutoff
      const element = contentRef.current;
      const elementPosition =
        element.getBoundingClientRect().top +
        window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, [activePage, activeCaseStudy]);

  // Handle scrolling to specific sections
  useEffect(() => {
    if (!scrollTarget) return;

    const scrollToSection = () => {
      let targetElement: HTMLElement | null = null;
      let targetRef: React.RefObject<HTMLDivElement> | null =
        null;

      // Check if it's a section on the leadership page (using IDs)
      if (activePage === "leadership") {
        targetElement = document.getElementById(scrollTarget);
      } else {
        // For other pages, use refs
        switch (scrollTarget) {
          case "jstor":
            targetRef = jstorSectionRef;
            break;
          case "motorola":
            targetRef = motorolaSectionRef;
            break;
          case "testimonials":
            targetRef = testimonialsRef;
            break;
          case "featured-projects":
            targetRef = featuredProjectsRef;
            break;
          case "empowering-autonomy":
            targetElement = document.getElementById(
              "developing-leaders",
            );
            break;
          case "strategic-decision":
            targetElement = document.getElementById(
              "strategic-decision",
            );
            break;
          case "building-teams":
            targetElement = document.getElementById(
              "global-operations",
            );
            break;
          case "cross-functional":
            targetElement = document.getElementById(
              "cross-functional",
            );
            break;
          case "translating-levels":
            targetElement =
              document.getElementById("translating");
            break;
          case "operational-excellence":
            targetElement = document.getElementById(
              "operational-excellence",
            );
            break;
          case "partners-say":
            targetElement =
              document.getElementById("partners-say");
            break;
        }
      }

      // Scroll to the element (either from ref or from getElementById)
      if (targetElement) {
        const navHeight = 100; // Navigation height + some padding
        const elementPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset;
        const offsetPosition = elementPosition - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        setScrollTarget(null);
      } else if (targetRef?.current) {
        const navHeight = 100; // Navigation height + some padding
        const element = targetRef.current;
        const elementPosition =
          element.getBoundingClientRect().top +
          window.pageYOffset;
        const offsetPosition = elementPosition - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        setScrollTarget(null);
      }
    };

    // The page fades in after the old one fades out, so the target may
    // not exist yet. Keep checking for up to 2 seconds.
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const attempt = () => {
      const ready =
        activePage === "leadership"
          ? document.getElementById(scrollTarget)
          : true;
      if (ready) {
        scrollToSection();
      } else if (tries++ < 20) {
        timer = setTimeout(attempt, 100);
      }
    };
    timer = setTimeout(attempt, 100);
    return () => clearTimeout(timer);
  }, [scrollTarget, activePage]);

  // Navigation handlers for footer links
  const navigateToJSTOR = () => {
    setActiveCaseStudy(null);
    setWorkFilter("company");
    setActivePage("work");
    setScrollTarget("jstor");
  };

  const navigateToMotorola = () => {
    setActiveCaseStudy(null);
    setWorkFilter("company");
    setActivePage("work");
    setScrollTarget("motorola");
  };

  const navigateToTestimonials = () => {
    setActivePage("leadership");
    setScrollTarget("partners-say");
  };

  const navigateToFeaturedProjects = () => {
    setActiveCaseStudy(null);
    setActivePage("work");
    setScrollTarget("featured-projects");
  };

  const navigateToLeadershipSection = (id: string) => {
    setActiveCaseStudy(null);
    setActivePage("leadership");
    setScrollTarget(id);
  };

  // Function to scroll to a section on the current page
  const scrollToSection = (
    ref: React.RefObject<HTMLDivElement>,
  ) => {
    if (ref?.current) {
      const navHeight = 140; // Navigation height + padding
      const element = ref.current;
      const elementPosition =
        element.getBoundingClientRect().top +
        window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Function to navigate to case study
  const handleCaseStudyClick = (caseStudyId: string) => {
    setActiveCaseStudy(caseStudyId);
    setActivePage("work");
  };

  // Function to go back from case study to work page
  const handleBackToWork = () => {
    setActiveCaseStudy(null);
  };

  // Page transition variants
  // Page changes cross-fade quickly, to show that the view changed.
  // Nothing else fades in: content is there when the page is.
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const pageTransition = {
    type: "tween",
    ease: "easeOut",
    duration: 0.15,
  };



  // Page links are real links: plain clicks stay in the app, while
  // middle-click or Cmd-click opens the page in a new tab.
  const goToPage = (e: React.MouseEvent, page: string) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    if (page === "work") setActiveCaseStudy(null);
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  const pages = [
    { id: "home", label: "Home" },
    { id: "work", label: "Work" },
    { id: "leadership", label: "Leadership" },
    { id: "impact", label: "Impact" },
  ];

  const Navigation = () => (
    <header
      id="site-nav"
      className="border-b border-border bg-background sticky top-0 z-50"
    >
      <div className="shell py-4">
        <div className="flex items-center justify-between">
          <div className="min-w-[200px]">
            <motion.div
              initial={false}
              animate={{
                opacity: showHeaderTitle ? 1 : 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              style={{
                pointerEvents: showHeaderTitle
                  ? "auto"
                  : "none",
              }}
            >
              <div className="font-heading font-medium text-foreground text-title">
                Elisa Vargas
              </div>
              <div className="font-body font-medium text-muted-foreground text-small">
                Director, Product Design
              </div>
            </motion.div>
          </div>

          {/* Desktop Nav */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {pages.map((page) => (
              <a
                key={page.id}
                href={pathFor(page.id, null)}
                aria-current={activePage === page.id ? "page" : undefined}
                onClick={(e) => goToPage(e, page.id)}
                className={`relative font-body text-label uppercase tracking-[0.08em] font-medium transition-colors duration-150 ${
                  activePage === page.id
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {page.label}
                {/* The underline slides to the page you just opened. */}
                {activePage === page.id && (
                  <motion.span
                    layoutId="nav-underline"
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1.5 h-0.5 bg-[var(--signal)]"
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center ml-auto">
            <a
              href="https://linkedin.com/in/elisavargas/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 font-body font-medium border border-border hover:bg-secondary transition-colors text-small"
            >
              <LinkedinFilled size={16} />
              LinkedIn
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2.5 -mr-2.5"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav id="mobile-menu" aria-label="Main" className="md:hidden mt-4 pb-4 space-y-3">
            {pages.map((page) => (
              <a
                key={page.id}
                href={pathFor(page.id, null)}
                aria-current={activePage === page.id ? "page" : undefined}
                onClick={(e) => goToPage(e, page.id)}
                className={`block w-full text-left px-3 py-2 rounded-[2px] ${
                  activePage === page.id
                    ? "bg-secondary text-primary"
                    : "text-foreground"
                }`}
              >
                {page.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <a
                href="https://linkedin.com/in/elisavargas/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm border border-border rounded-[2px]"
              >
                <LinkedinFilled size={16} />
                LinkedIn
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );

  const handleFooterNavigation = (page: string) => {
    setActivePage(page);
    setActiveCaseStudy(null);
  };

  // Plain clicks stay in the app; modified clicks open a new tab as usual.
  const caseLink = (id: string) => ({
    href: caseStudyPath(id),
    onClick: (e: React.MouseEvent) => {
      if (!isPlainClick(e)) return;
      e.preventDefault();
      handleCaseStudyClick(id);
    },
  });
  const pageLink = (page: string) => ({
    href: pathFor(page, null),
    onClick: (e: React.MouseEvent) => goToPage(e, page),
  });
  const leadershipLink = (id: string) => ({
    href: `/leadership#${id}`,
    onClick: (e: React.MouseEvent) => {
      if (!isPlainClick(e)) return;
      e.preventDefault();
      navigateToLeadershipSection(id);
    },
  });

  // Inline links in the intro: olive text that darkens on hover and focus, no underline.
  const heroLink = "text-primary no-underline hover:text-[#7a2f00] focus-visible:text-[#7a2f00] transition-colors";

  // The name is set letter by letter in a 6 x 2 grid. The sixth cell holds
  // the portrait; one letter sits on olive and two are italic for rhythm.
  const nameCells: { ch?: string; italic?: boolean; olive?: boolean }[] = [
    { ch: "E" }, { ch: "L" }, { ch: "I", italic: true }, { ch: "S" }, { ch: "A" }, {},
    { ch: "V" }, { ch: "A" }, { ch: "R", italic: true }, { ch: "G", olive: true }, { ch: "A" }, { ch: "S" },
  ];

  const HomePage = () => (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="shell pb-16 pt-6">
        {/* Hero: the modular name */}
        <div ref={heroSectionRef}>
          <h1 aria-label="Elisa Vargas" className="cells grid-cols-6 m-0 font-normal">
            {nameCells.map((c, i) =>
              c.ch ? (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`aspect-square flex items-center justify-center font-heading font-medium leading-none ${c.italic ? "italic" : ""} ${c.olive ? "bg-[var(--signal)] text-foreground" : ""}`}
                  style={{ fontSize: "clamp(2.5rem, 11vw, 10.5rem)" }}
                >
                  {c.ch}
                </span>
              ) : (
                <span key={i} aria-hidden="true" className="aspect-square relative overflow-hidden flex items-end p-[clamp(0.5rem,1.2vw,1.125rem)] bg-secondary">
                  <img src={portraitImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <span className="relative bg-background px-2 py-1 font-body uppercase max-[399px]:hidden leading-snug tracking-[0.08em]" style={{ fontSize: "clamp(0.5625rem, 0.9vw, 0.75rem)" }}>
                    Design<br />leader
                  </span>
                </span>
              ),
            )}
          </h1>

          <div className="cells grid-cols-1 md:grid-cols-3 border-t-0">
            <div className="md:col-span-2 px-5 py-6">
              <p className="m-0 max-w-[34ch] font-body" style={{ fontSize: "clamp(1.25rem, 1.9vw, 1.625rem)", lineHeight: 1.35 }}>
                Design leader for AI search and products people use in the real world. I{" "}
                <a {...caseLink("ethical-ai")} className={heroLink}>set direction from research</a>,{" "}
                <a {...caseLink("razr-foldable")} className={heroLink}>connect the people who need to agree</a>, and{" "}
                <a {...caseLink("ai-library")} className={heroLink}>get stalled work moving</a>.
              </p>
            </div>
            <div className="px-5 py-6 text-small leading-relaxed">
              Director, Product Design
              <br />
              JSTOR (ITHAKA)
              <br />
              <span className="text-muted-foreground">Previously Grubhub · Global UX Director, Motorola</span>
            </div>
          </div>

          {/* Four scope numbers, each with a plain line saying what it means */}
          <div className="cells grid-cols-2 lg:grid-cols-4 border-t-0">
            {[
              { value: "20+", label: "Years in design", detail: "Leading teams since 2006" },
              { value: "33", label: "Designers led", detail: "6 studios in the US, Brazil and China" },
              { value: "111M+", label: "People a year", detail: "Use the JSTOR products my team designs" },
              { value: "~1B", label: "Devices my work touched", detail: "Motorola, 2002–2020, from research to design leadership" },
            ].map((stat) => (
              <div key={stat.label} className="p-5">
                <div className="font-heading text-stat">{stat.value}</div>
                <div className="text-small font-medium mt-2">{stat.label}</div>
                <div className="text-label text-muted-foreground mt-1">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured work: image cards in the same grid */}
        <div className="cells grid-cols-1 md:grid-cols-3 border-t-0">
          {[
            { id: "ethical-ai", company: "JSTOR", years: "2023–26", title: "AI That Shows Its Sources", image: researchCardImage, position: "object-center", bg: "" },
            { id: "grubhub-direct", company: "Grubhub", years: "2020–21", title: "Restaurants Own Their Orders", image: grubhubImage, position: "object-top", bg: "bg-surface-variant" },
            { id: "razr-foldable", company: "Motorola", years: "2016–20", title: "Bringing Back the RAZR", image: razrHeroImage, position: "object-center", bg: "" },
          ].map((p) => (
            <a key={p.id} {...caseLink(p.id)} className="group flex flex-col gap-4 p-5 no-underline text-foreground hover:bg-secondary transition-colors">
              <img src={p.image} alt="" className={`w-full aspect-[16/10] object-cover ${p.position} ${p.bg}`} />
              <span className="cell-label">{p.company} · {p.years}</span>
              <span className="font-heading group-hover:text-primary" style={{ fontSize: "clamp(1.375rem, 2vw, 1.875rem)", lineHeight: 1.15 }}>{p.title}</span>
            </a>
          ))}
        </div>

        <div className="cells grid-cols-1 md:grid-cols-2 border-t-0">
          <a {...pageLink("work")} className="cell-link">View case studies<span aria-hidden="true">→</span></a>
          <a {...pageLink("leadership")} className="cell-link">Leadership approach<span aria-hidden="true">→</span></a>
        </div>

        {/* Results on the olive band */}
        <section aria-labelledby="results-heading" className="on-dark band-ink cells grid-cols-1 md:grid-cols-3 mt-12">
          <h2 id="results-heading" className="col-span-full m-0 px-5 pt-10 pb-3 font-body font-normal text-label uppercase tracking-[0.08em]">Results</h2>
          {[
            { value: "52% vs 39%", label: "AI-assisted search", detail: "JSTOR Dynamic Search queries that led people to content, versus keyword search" },
            { value: "+80%", label: "Primary source use", detail: "Year over year, after my team moved JSTOR recommendations inline and above the fold" },
            { value: "Top 1%", label: "Accessibility", detail: "JSTOR in the WebAIM Million, with a 98% drop in accessibility errors" },
          ].map((r) => (
            <div key={r.label} className="px-5 pt-6 pb-8">
              <p className="m-0 font-heading text-stat text-[var(--signal)]">{r.value}</p>
              <p className="m-0 mt-3 text-body">{r.label}</p>
              <p className="m-0 mt-1 text-small text-[#cfcbc2]">{r.detail}</p>
            </div>
          ))}
          <a {...pageLink("impact")} className="cell-link col-span-full !text-background hover:!bg-[#2a2a2a]">View all results<span aria-hidden="true">→</span></a>
        </section>

        {/* Leadership teaser */}
        <section aria-labelledby="lead-heading" className="cells grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          <h2 id="lead-heading" className="col-span-full m-0 px-5 pt-10 pb-3 cell-label font-normal">How I lead</h2>
          <div className="col-span-full px-5 pt-5 pb-7">
            <p className="m-0 max-w-[40ch]" style={{ fontSize: "clamp(1.25rem, 1.9vw, 1.625rem)", lineHeight: 1.35 }}>
              How I hire, grow and run design teams, and what partners say about working with me.
            </p>
          </div>
          {LEADERSHIP_SECTIONS.map((section) => (
            <a key={section.id} {...leadershipLink(section.id)} className="cell-link">
              {section.label}<span aria-hidden="true">→</span>
            </a>
          ))}
          <a {...pageLink("leadership")} className="cell-link col-span-full !text-primary">Read full leadership philosophy<span aria-hidden="true">→</span></a>
        </section>

        {/* What I'm looking for */}
        <section aria-labelledby="looking-heading" className="cells mt-12">
          <h2 id="looking-heading" className="m-0 px-5 pt-10 pb-3 cell-label font-normal">What I&rsquo;m looking for</h2>
          <div className="px-5 pt-5 pb-8">
            <p className="m-0 max-w-[56ch]" style={{ fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)", lineHeight: 1.45 }}>
              Director and Senior Director design leadership roles in AI, search and consumer platforms, where grounded AI, recommendations and assistive experiences help people find what matters and act on it, online and in the real world.
            </p>
          </div>
        </section>

        {/* Testimonials: one Strategic and one Catalyst quote; Leadership shows all five. */}
        <section aria-labelledby="partners-heading" className="cells grid-cols-1 md:grid-cols-2 mt-12">
          <h2 id="partners-heading" className="col-span-full m-0 px-5 pt-10 pb-3 cell-label font-normal">What partners say</h2>
          {[
            { pill: "Strategic", text: "Her knowledge and ability to balance business and customer needs are impressive. Her rational and decision-making process is clear, there is no guesswork with her.", who: "Product/Engineering Partner, Linkage Institute, Advancing Women Leaders 360 Assessment, 2019" },
            { pill: "Catalyst", text: "Elisa’s super power is her ability to move ideas forward and help teams hone in on the best solution when we get stuck. She does this working iteratively and collaboratively.", who: "Peer/Partner, Leadership Circle Profile assessment, 2024" },
          ].map((q) => (
            <figure key={q.pill} className="m-0 flex flex-col gap-5 px-5 pt-6 pb-7">
              <span className="pill">{q.pill}</span>
              <blockquote className="m-0 font-heading italic text-quote-lg">&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption className="text-small text-muted-foreground">{q.who}</figcaption>
            </figure>
          ))}
          <a {...leadershipLink("partners-say")} className="cell-link col-span-full !text-primary">Read all testimonials<span aria-hidden="true">→</span></a>
        </section>
      </div>
    </motion.div>
  );
  const WorkPage = () => {
    // Render case study if one is selected
    let caseStudyComponent = null;

    if (activeCaseStudy) {
      const caseStudyComponents: {
        [key: string]: React.ComponentType<{
          onBack: () => void;
          onNavigate?: (caseStudyId: string) => void;
        }>;
      } = {
        "ethical-ai": EthicalAI,
        "razr-foldable": RAZRFoldable,
        "one-platform": OnePlatform,
        "ai-library": AILibrary,
        "grubhub-direct": GrubhubDirect,
        "ecosystem-infrastructure": EcosystemInfrastructure,
        "moto-app": MotoApp,
        "mobile-parity": MobileParity,
        "camera-redesign": CameraRedesign,
      };

      const CaseStudyComponent =
        caseStudyComponents[activeCaseStudy];
      if (CaseStudyComponent) {
        caseStudyComponent = (
          <>
            <CaseStudyNav
              currentProjectId={activeCaseStudy}
              onNavigate={handleCaseStudyClick}
            />
            <CaseStudyComponent
              key={activeCaseStudy}
              onBack={handleBackToWork}
              onNavigate={handleCaseStudyClick}
            />
          </>
        );
      }
    }

    return (
      <WorkPageContent
        pageVariants={pageVariants}
        pageTransition={pageTransition}
        activeCaseStudy={activeCaseStudy}
        onCaseStudyClick={handleCaseStudyClick}
        caseStudyComponent={caseStudyComponent}
      />
    );
  };

  const LeadershipPage = () => (
    <motion.div
      ref={leadershipRef}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      <LeadershipPageContent />
    </motion.div>
  );

  const ImpactPage = () => (
    <ImpactPageContent
      pageVariants={pageVariants}
      pageTransition={pageTransition}
    />
  );

  return (
    <div
      className="min-h-screen bg-background"
      style={{ scrollBehavior: "smooth" }}
    >
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      {/* Called as functions, not <Components />, so a re-render (for
          example on scroll) keeps the same DOM and keyboard focus. */}
      {Navigation()}

      <main id="main" tabIndex={-1} ref={contentRef} className="w-full outline-none">
        <AnimatePresence mode="wait">
          {activePage === "home" && React.cloneElement(HomePage(), { key: "home" })}
          {activePage === "work" && React.cloneElement(WorkPage(), { key: "work" })}
          {activePage === "leadership" && (
            React.cloneElement(LeadershipPage(), { key: "leadership" })
          )}
          {activePage === "impact" && (
            React.cloneElement(ImpactPage(), { key: "impact" })
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleFooterNavigation} />
    </div>
  );
};

export default PortfolioWireframes;