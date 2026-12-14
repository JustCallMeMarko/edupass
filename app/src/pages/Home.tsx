import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Cpu,
  Fingerprint,
  Grid3X3,
  LockKeyhole,
  Menu,
  Smartphone,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import logo from "../assets/Logo.svg";
import device from "../assets/device.png";

export default function Home() {
  return (
    <div className="home-page w-full bg-white text-black">
      <HomeHero />
      <HomeNavigation />
      <main className="flex w-full flex-col">
        <RoleOverview />
        <ClassroomFeatures />
        <SecurityAndIntegrity />
      </main>
      <EdupassFooter />
    </div>
  );
}

function HomeHero() {
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-labelledby="home-heading"
      className="flex min-h-svh flex-col items-center px-4 pt-10 pb-44 sm:pt-20 sm:pb-70"
    >
      <img src={logo} alt="" className="aspect-square w-24 sm:w-38" />
      <h1
        id="home-heading"
        className="mt-4 text-[clamp(2.75rem,9vw,4rem)] leading-tight font-bold tracking-tight"
      >
        EduPass
      </h1>
      <p className="w-full max-w-90 text-center text-base font-medium sm:text-xl">
        Reinventing Classroom Dynamics, One Tap at a Time
      </p>
    </section>
  );
}

const sectionLinks = [
  { href: "#how", label: "Overview" },
  { href: "#feature", label: "Features" },
  { href: "#security", label: "Security" },
  { href: "#download", label: "Download" },
];

const stickyTopOffset = 16;
const compactNavigationHeight = 56;
const maxNavigationWidth = 608;
const navigationSideInset = 6;
const transitionLeadDistance = 112;
const maxDirectScrollStep = 0.08;
const scrollSmoothingMs = 24;

function useHomeNavigation() {
  const navigationAnchor = useRef<HTMLDivElement>(null);
  const navigationBar = useRef<HTMLDivElement>(null);
  const navigationRow = useRef<HTMLDivElement>(null);
  const [showSectionLinks, setShowSectionLinks] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  function toggleMobileMenu() {
    setIsMobileMenuOpen((isOpen) => !isOpen);
  }

  useLayoutEffect(() => {
    const anchor = navigationAnchor.current;
    const bar = navigationBar.current;
    const row = navigationRow.current;
    if (!anchor || !bar || !row) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopLayout = window.matchMedia("(min-width: 48rem)");
    const supportsSizeAttributes = CSS.supports("width", "attr(data-width px)");
    let animationFrame = 0;
    let lastFrameTime = 0;
    let displayedProgress = 0;
    let targetProgress = 0;
    let expandedWidth = 0;
    let expandedHeight = 0;

    // Keep per-frame sizing out of React. Only switch the interactive links at the midpoint.
    const drawNavigation = (progress: number) => {
      const linksWereVisible = displayedProgress > 0.5;
      const linksAreVisible = progress > 0.5;
      if (linksAreVisible !== linksWereVisible) {
        setShowSectionLinks(linksAreVisible);
        if (!linksAreVisible) closeMobileMenu();
      }
      displayedProgress = progress;

      if (!supportsSizeAttributes) return;
      const compactWidth = Math.min(expandedWidth - 2 * navigationSideInset, maxNavigationWidth);
      const width = expandedWidth + (compactWidth - expandedWidth) * progress;
      const height = expandedHeight + (compactNavigationHeight - expandedHeight) * progress;
      bar.dataset.width = String(width);
      bar.dataset.radius = String(height / 2);
      row.dataset.height = String(height - 2); // Account for the bar's top and bottom borders.
    };

    function animateNavigation(timestamp: number) {
      const elapsed = lastFrameTime ? timestamp - lastFrameTime : 1000 / 60;
      const distance = targetProgress - displayedProgress;
      const remaining = distance * Math.exp(-elapsed / scrollSmoothingMs);
      if (Math.abs(remaining) < 0.002) {
        drawNavigation(targetProgress);
        animationFrame = 0;
        return;
      }

      drawNavigation(targetProgress - remaining);
      lastFrameTime = timestamp;
      animationFrame = requestAnimationFrame(animateNavigation);
    }

    const readScrollProgress = () => {
      const distanceUntilSticky = anchor.getBoundingClientRect().top - stickyTopOffset;
      if (reducedMotion.matches || !supportsSizeAttributes) return Number(distanceUntilSticky <= 0);

      const transitionDistance = expandedHeight + transitionLeadDistance;
      const progress = Math.max(0, Math.min(1, 1 - distanceUntilSticky / transitionDistance));
      // Ease into both end sizes without restarting a CSS transition on every scroll event.
      return progress * progress * (3 - 2 * progress);
    };

    function handleScroll() {
      targetProgress = readScrollProgress();
      if (animationFrame || targetProgress === displayedProgress) return;

      // Track small scroll steps exactly. Smooth out larger jumps from a mouse wheel.
      const step = Math.abs(targetProgress - displayedProgress);
      if (step <= maxDirectScrollStep || reducedMotion.matches || !supportsSizeAttributes) {
        drawNavigation(targetProgress);
        return;
      }
      lastFrameTime = 0;
      animationFrame = requestAnimationFrame(animateNavigation);
    }

    const syncNavigationSize = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      expandedWidth = anchor.clientWidth;
      expandedHeight = anchor.clientHeight;
      targetProgress = readScrollProgress();
      drawNavigation(targetProgress);
    };

    syncNavigationSize();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncNavigationSize);
    reducedMotion.addEventListener("change", syncNavigationSize);
    desktopLayout.addEventListener("change", closeMobileMenu);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncNavigationSize);
      reducedMotion.removeEventListener("change", syncNavigationSize);
      desktopLayout.removeEventListener("change", closeMobileMenu);
    };
  }, []);

  return {
    navigationAnchor,
    navigationBar,
    navigationRow,
    showSectionLinks,
    isMobileMenuOpen,
    closeMobileMenu,
    toggleMobileMenu,
  };
}

function HomeNavigation() {
  const {
    navigationAnchor,
    navigationBar,
    navigationRow,
    showSectionLinks,
    isMobileMenuOpen,
    closeMobileMenu,
    toggleMobileMenu,
  } = useHomeNavigation();
  const menuButton = useRef<HTMLButtonElement>(null);
  const MenuIcon = isMobileMenuOpen ? X : Menu;

  const navigationSize = showSectionLinks
    ? "w-[min(100%-12px,608px)] rounded-[28px]"
    : "w-full rounded-[3rem] sm:rounded-[5rem]";
  const navigationRowHeight = showSectionLinks
    ? "h-[54px]"
    : "h-[calc(6rem-2px)] sm:h-[calc(10rem-2px)]";
  const contentFade =
    "inert:pointer-events-none inert:opacity-0 motion-safe:transition-opacity motion-safe:duration-75 motion-safe:delay-50 motion-safe:inert:delay-0";

  return (
    <div
      ref={navigationAnchor}
      className="pointer-events-none sticky top-4 z-50 mx-auto -mt-34 mb-10 h-24 w-[calc(100%-2rem)] max-w-170 sm:-mt-60 sm:mb-20 sm:h-40"
    >
      <div
        ref={navigationBar}
        data-section-nav={showSectionLinks}
        className={`home-navigation pointer-events-auto relative mx-auto border border-white/20 bg-black text-white shadow-lg data-[width]:w-[attr(data-width_px)] data-[radius]:rounded-[attr(data-radius_px)] motion-safe:transition-[width,border-radius] motion-safe:duration-150 data-[width]:transition-none ${navigationSize}`}
      >
        <Link
          to="/register"
          inert={showSectionLinks}
          className={`absolute inset-0 z-10 flex items-center justify-center rounded-full text-[clamp(1.75rem,8vw,4rem)] font-bold ${contentFade} hover:text-gray-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black`}
        >
          Get Started
        </Link>
        <nav
          aria-label="Home page sections"
          inert={!showSectionLinks}
          onKeyDown={(event) => {
            if (event.key === "Escape" && isMobileMenuOpen) {
              closeMobileMenu();
              menuButton.current?.focus();
            }
          }}
          className={contentFade}
        >
          <div
            ref={navigationRow}
            className={`flex items-center gap-1 px-[7px] sm:gap-2 data-[height]:h-[attr(data-height_px)] motion-safe:transition-[height] motion-safe:duration-150 data-[height]:transition-none ${navigationRowHeight}`}
          >
            <a
              href="#hero"
              aria-label="EduPass home"
              onClick={closeMobileMenu}
              className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
            >
              <img src={logo} alt="" className="size-8 object-contain invert" />
            </a>
            <div className="hidden min-w-0 flex-1 items-center justify-center gap-x-1 md:flex">
              {sectionLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                >
                  {label}
                </a>
              ))}
            </div>
            <Link
              to="/register"
              className="ml-auto hidden h-10 shrink-0 items-center rounded-full bg-white px-4 text-sm font-semibold whitespace-nowrap text-black transition-colors hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-flex"
            >
              Get Started
            </Link>
            <button
              ref={menuButton}
              type="button"
              aria-label={isMobileMenuOpen ? "Close section menu" : "Open section menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-section-menu"
              onClick={toggleMobileMenu}
              className="ml-auto grid size-10 place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white md:hidden"
            >
              <MenuIcon aria-hidden="true" size={22} />
            </button>
          </div>
          <div
            id="mobile-section-menu"
            inert={!isMobileMenuOpen}
            className="grid grid-rows-[1fr] inert:grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden"
          >
            <div className="min-h-0 overflow-hidden">
              <div className="max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain p-2 text-left inert:-translate-y-2 inert:opacity-0 motion-safe:transition-[opacity,translate] motion-safe:duration-200">
                {sectionLinks.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    onClick={closeMobileMenu}
                    className="block rounded-xl px-4 py-3 font-semibold hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {label}
                  </a>
                ))}
                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="mt-2 flex w-full justify-center rounded-[19px] bg-white px-4 py-2.5 font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-black text-black"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

const previewRoles = ["Student", "Professor", "Admin"] as const;

function RoleOverview() {
  const [selectedRole, setSelectedRole] = useState<(typeof previewRoles)[number]>("Student");

  return (
    <section
      id="how"
      aria-labelledby="overview-heading"
      tabIndex={-1}
      className="flex w-full scroll-mt-20 flex-col items-center px-4 pt-8 pb-6 sm:scroll-mt-24 sm:px-8 sm:py-20"
    >
      <div className="mb-4 w-full max-w-280 text-left sm:mb-8 sm:text-center">
        <h2
          id="overview-heading"
          className="text-[min(8vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.055em]"
        >
          Overview
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-lg leading-relaxed text-black/65">
          Explore EduPass from the student, professor, or administrator view.
        </p>
      </div>
      <div
        id="role-preview"
        tabIndex={-1}
        className="scroll-mt-24 aspect-[4/5] w-full max-w-[min(32rem,calc((100svh-10rem)*0.8))] rounded-3xl bg-black sm:aspect-video sm:max-w-[min(70rem,calc((100svh-10rem)*16/9))] sm:rounded-[clamp(1.5rem,6vw,4.375rem)]"
      />
      <div
        role="group"
        aria-label="Preview role"
        className="mt-4 grid w-full max-w-lg grid-cols-3 gap-2 sm:flex sm:max-w-280 sm:flex-wrap sm:justify-center sm:gap-4"
      >
        {previewRoles.map((role) => (
          <button
            key={role}
            type="button"
            aria-pressed={selectedRole === role}
            onClick={() => setSelectedRole(role)}
            className="min-h-12 cursor-pointer rounded-full bg-black/20 px-2 text-sm font-bold text-black/40 transition-colors ease-in-out hover:bg-black/30 hover:text-black/50 aria-pressed:bg-black aria-pressed:text-white aria-pressed:hover:opacity-60 sm:px-4 sm:text-xl"
          >
            {role}
          </button>
        ))}
      </div>
    </section>
  );
}

const classroomFeatures = [
  {
    title: "Anti-Cheating",
    icon: Grid3X3,
    description:
      "Assign and lock exam seats, space students when room capacity allows, and distribute exam variants across the room.",
  },
  {
    title: "Stratified Teams",
    icon: Users,
    description:
      "Build balanced teams using student skill profiles, quiz scores and completion. Review assignments and swap members before publishing.",
  },
  {
    title: "AI Learning",
    icon: Sparkles,
    description:
      "Draft quiz questions from teaching material and generate team explanations with optional AI assistance. Professors review every draft before publishing.",
  },
  {
    title: "IoT Integration",
    icon: Cpu,
    description:
      "Record classroom check-ins with an ESP8266 and RFID reader. Professors can follow attendance, correct entries and export saved rolls.",
  },
];

function ClassroomFeatures() {
  return (
    <section
      id="feature"
      aria-labelledby="features-heading"
      tabIndex={-1}
      className="mx-auto flex w-full max-w-7xl scroll-mt-24 flex-col items-center gap-8 px-4 py-12 sm:px-8 sm:py-20"
    >
      <div className="w-full text-left sm:text-center">
        <h2
          id="features-heading"
          className="text-[min(8vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.055em]"
        >
          Features
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-black/65">
          Record attendance with RFID, assign exam seats, build balanced teams, and support students
          with AI-assisted learning.
        </p>
      </div>
      <div className="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
        <img
          src={device}
          alt="EduPass RFID attendance device"
          width="450"
          height="559"
          loading="lazy"
          decoding="async"
          className="h-auto max-h-96 w-full max-w-96 object-contain lg:sticky lg:top-24 lg:max-h-[min(35rem,calc(100svh-7rem))] lg:w-[45%] lg:max-w-none"
        />
        <div className="grid w-full min-w-0 max-w-140 gap-3 sm:max-w-2xl sm:grid-cols-2 lg:max-w-140 lg:grid-cols-1 lg:gap-5">
          {classroomFeatures.map(({ title, description, icon: FeatureIcon }) => (
            <article
              key={title}
              className="flex min-h-58 flex-col justify-center rounded-3xl border border-black/10 bg-[#f3f3f3] p-6 lg:min-h-80 lg:p-8"
            >
              <FeatureIcon
                aria-hidden="true"
                className="mb-4 size-8 rounded-lg bg-black/10 p-1.5"
              />
              <h3 className="text-3xl leading-tight font-bold lg:text-4xl">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-black/85 lg:text-lg">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const examSeatRows = ["A-B-A-", "-B-A-B", "B-A-B-", "-A-B-A"];

function ExamSeatingExample() {
  return (
    <figure className="w-full max-w-72 self-center rounded-2xl border border-black/10 bg-white p-3 sm:p-4">
      <div aria-hidden="true" className="grid grid-cols-6 gap-1.5 sm:gap-2">
        {examSeatRows.map((row) =>
          row.split("").map((examVersion, column) => (
            <span
              key={`${row}-${column}`}
              className="grid aspect-square place-items-center rounded-md bg-black text-sm font-semibold text-white empty:border empty:border-dashed empty:border-black/25 empty:bg-transparent"
            >
              {examVersion === "-" ? null : examVersion}
            </span>
          )),
        )}
      </div>
      <figcaption className="mt-3 text-sm font-medium text-black/65">
        Example seating with exam versions A and B and an empty seat between students.
      </figcaption>
    </figure>
  );
}

const securityCardClasses =
  "flex flex-col items-start justify-center rounded-[2rem] border border-black/20 bg-[#f3f3f3] p-6 text-left shadow-[0_12px_32px_rgba(39,34,31,0.06)] sm:items-center sm:p-8 sm:text-center";

const securityPolicies = [
  {
    category: "02 / Assessments",
    icon: LockKeyhole,
    title: "Zero-tolerance tab lockout",
    description: "Planned instant freeze when a monitored exam window loses focus.",
  },
  {
    category: "03 / Student data",
    icon: Fingerprint,
    title: "Hashed RFID UIDs & PostgreSQL RLS",
    description:
      "Planned student data isolation through hashed identifiers and row-level security, with RA 10173 in mind.",
  },
];

function SecurityAndIntegrity() {
  return (
    <section
      id="security"
      tabIndex={-1}
      aria-labelledby="security-heading"
      className="w-full scroll-mt-24 bg-white px-4 py-12 text-black sm:px-10 sm:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-290">
        <div className="mx-auto mb-10 max-w-5xl text-left sm:text-center sm:mb-14">
          <h2
            id="security-heading"
            className="text-[min(8vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.055em] text-balance"
          >
            Security &amp; Integrity
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-black/65">
            A classroom experience designed to protect assessments and student data at every step.
          </p>
        </div>

        <div className="grid gap-4 lg:auto-rows-fr lg:grid-cols-2 lg:gap-6">
          <article className={`${securityCardClasses} min-w-0 gap-6 lg:row-span-2`}>
            <div>
              <div className="mb-6 flex flex-col items-start gap-4 sm:items-center">
                <Grid3X3 aria-hidden="true" className="h-7 w-7 text-black/75" />
                <span className="text-sm font-semibold text-black/50">01 / Seating</span>
              </div>
              <h3 className="mx-auto max-w-lg text-3xl leading-tight text-balance font-bold tracking-tight sm:text-4xl">
                Anti-Cheating Seating Arrangement
              </h3>
              <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-black/65">
                Students pick seats for lessons. Exams use randomized, locked seating.
              </p>
            </div>

            <ExamSeatingExample />
          </article>
          {securityPolicies.map(({ category, icon: SecurityIcon, title, description }) => (
            <article key={category} className={`${securityCardClasses} min-h-72`}>
              <div className="flex flex-col items-start gap-4 sm:items-center">
                <SecurityIcon aria-hidden="true" className="size-7 text-black/75" />
                <span className="text-sm font-semibold text-black/50">{category}</span>
              </div>
              <div>
                <h3 className="mt-6 text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-black/65">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const downloadLinkClasses =
  "group relative flex min-h-14 cursor-pointer items-center justify-center rounded-full border px-10 py-3 text-center text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:min-h-24 sm:justify-between sm:px-9 sm:text-2xl";

const legalLinks = [
  { path: "/terms", label: "Terms & Conditions" },
  { path: "/privacy", label: "Privacy Policy" },
];

function EdupassFooter() {
  return (
    <footer
      id="download"
      tabIndex={-1}
      className="flex min-h-svh scroll-mt-24 bg-white px-4 pt-8 pb-3 text-black sm:px-10 sm:pt-10 lg:px-20 lg:pt-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-10">
        <div className="flex w-full flex-1 flex-col items-center justify-center gap-10 sm:gap-14">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <img src={logo} alt="" className="size-10 sm:size-16" />
              <span className="text-2xl font-bold tracking-tight sm:text-4xl">EduPass</span>
            </div>

            <div className="max-w-5xl text-center">
              <h2 className="text-[clamp(2.25rem,10vw,4.5rem)] leading-[1.06] text-balance font-bold tracking-[-0.055em]">
                Ready to level up your learning?
              </h2>
            </div>
          </div>

          <div className="grid w-full max-w-5xl gap-3 sm:grid-cols-2 lg:gap-5">
            <Link
              to="/register"
              className={`${downloadLinkClasses} border-transparent bg-black text-white hover:bg-black/85`}
            >
              <span>Launch Web App</span>
              <ArrowUpRight
                aria-hidden="true"
                className="absolute right-5 size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:static sm:size-8"
              />
            </Link>
            <a
              href="https://github.com"
              className={`${downloadLinkClasses} border-black/20 bg-white text-black hover:bg-black/5`}
            >
              <span>Download for Android</span>
              <Smartphone
                aria-hidden="true"
                className="absolute right-5 size-5 shrink-0 transition-transform group-hover:-translate-y-1 sm:static sm:size-8"
              />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-xs text-black/65 sm:text-sm">
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-medium"
          >
            {legalLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className="transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="whitespace-nowrap font-medium">&copy; 2026 EduPass</p>
        </div>
      </div>
    </footer>
  );
}
