import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FolderSearch,
  Github,
  HardDrive,
  Image as ImageIcon,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { APK_CONFIG, LINKS, SCREENSHOTS } from './config/app';
import { GlassMark, PhoneFrame } from './components/GlassMark';
import { ScreenshotShowcase } from './components/ScreenshotShowcase';

type Theme = 'light' | 'dark';
type NavSection = 'features' | 'preview' | 'about' | null;

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
  }
  return 'light';
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('glassvault-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#000000' : '#E9ECF2');
    }
  }, [theme]);

  // One-shot IntersectionObserver for minimalist scroll reveals
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.gv-reveal');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll-aware navbar (auto-hide on downward scroll + active section dot + progress hairline)
  useEffect(() => {
    const sections: Array<Exclude<NavSection, null>> = ['features', 'preview', 'about'];
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      setIsScrolled(y > 24);
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      if (y > 140 && delta > 8) {
        setNavHidden(true);
      } else if (delta < -6 || y < 80) {
        setNavHidden(false);
      }
      lastScrollY.current = y;

      let current: NavSection = null;
      const probe = y + window.innerHeight * 0.35;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const homeLight = SCREENSHOTS[0];
  const homeDark = SCREENSHOTS[1];
  const storageBin = SCREENSHOTS[2];

  const primaryShot = theme === 'light' ? homeLight : homeDark;
  const secondaryShot = theme === 'light' ? homeDark : homeLight;

  const navLinks: Array<{ id: Exclude<NavSection, null>; label: string }> = [
    { id: 'features', label: 'Features' },
    { id: 'preview', label: 'Preview' },
    { id: 'about', label: 'About' },
  ];

  return (
    <div className="min-h-screen overflow-x-clip">
      {/* Subtle monochrome top scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left"
        style={{
          backgroundColor: 'var(--text-primary)',
          opacity: isScrolled ? 0.55 : 0,
          transform: `scaleX(${scrollProgress})`,
          transition: 'opacity 280ms ease',
        }}
      />

      {/* 1. Sticky Liquid Glass Navbar */}
      <header
        className={`glass-nav-wrap sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 ${
          navHidden ? 'is-hidden' : ''
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`glass-nav mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-5 ${
            isScrolled ? 'is-scrolled' : ''
          }`}
        >
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-2 text-base font-bold tracking-[-0.03em] sm:text-lg"
          >
            <GlassMark className="h-7 w-7 shrink-0" />
            <span>GlassVault.</span>
          </a>

          <div
            className="hidden items-center gap-7 text-sm font-medium md:flex"
            style={{ color: 'var(--text-secondary)' }}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="relative py-1 transition-colors duration-300 hover:text-[var(--text-primary)]"
                  style={{ color: isActive ? 'var(--text-primary)' : undefined }}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="nav-link-dot absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{
                      backgroundColor: 'var(--text-primary)',
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateX(-50%) scale(1)' : 'translateX(-50%) scale(0.4)',
                    }}
                  />
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'Monochromatic Dark' : 'Grey Light'} theme`}
              title={theme === 'light' ? 'Switch to Monochromatic Dark' : 'Switch to Grey Light'}
              className="glass-pill-secondary flex h-10 w-10 items-center justify-center rounded-full"
            >
              {theme === 'light' ? (
                <Moon key="moon" className="gv-theme-icon h-4 w-4" />
              ) : (
                <Sun key="sun" className="gv-theme-icon h-4 w-4" />
              )}
            </button>

            <a
              href={APK_CONFIG.downloadUrl}
              className="glass-pill-primary group inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold whitespace-nowrap"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span className="sm:hidden">Download</span>
              <span className="hidden sm:inline">Download APK</span>
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* 2. Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-18">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <div
                className="gv-enter glass-pill-secondary mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
                style={{ color: 'var(--text-tertiary)', ['--d' as string]: '40ms' }}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Free · Ad-Free · Offline-First for Android</span>
              </div>

              <h1 className="text-[clamp(2.35rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em]">
                <span className="gv-word-mask">
                  <span className="gv-word-inner" style={{ ['--d' as string]: '90ms' }}>
                    Your Storage.
                  </span>
                </span>
                <br />
                <span className="gv-word-mask" style={{ color: 'var(--text-secondary)' }}>
                  <span className="gv-word-inner" style={{ ['--d' as string]: '180ms' }}>
                    Reimagined in Liquid Glass.
                  </span>
                </span>
              </h1>

              <p
                className="gv-enter mt-5 max-w-lg text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed"
                style={{ color: 'var(--text-secondary)', ['--d' as string]: '250ms' }}
              >
                A calm, ultra-fast local storage and file manager for Android.
                Built with native Kotlin, Jetpack Compose, and iOS-inspired
                fluid motion—zero ads, zero tracking, zero cloud bloat.
              </p>

              <div
                className="gv-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                style={{ ['--d' as string]: '330ms' }}
              >
                <a
                  href={APK_CONFIG.downloadUrl}
                  className="glass-pill-primary glass-pill-sheen group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
                  <span>Download APK</span>
                  <span className="font-normal opacity-70">
                    {APK_CONFIG.minAndroid} • {APK_CONFIG.sizeLabel}
                  </span>
                </a>

                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill-secondary group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold sm:w-auto"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div
                className="gv-enter mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs"
                style={{ color: 'var(--text-secondary)', ['--d' as string]: '400ms' }}
              >
                <span>
                  {APK_CONFIG.fileName} · Updated {APK_CONFIG.lastModified}
                </span>
                <a
                  href={APK_CONFIG.driveFolderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
                >
                  Trouble downloading? Open in Google Drive
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Hero Phone Mockups (enter scale/rise + subtle ambient float) */}
            <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
              {/* Mobile single clean phone mockup matching active theme */}
              <div className="gv-phone-in w-[74vw] max-w-[290px] sm:hidden" style={{ ['--d' as string]: '200ms' }}>
                <div className="gv-float">
                  <PhoneFrame
                    src={primaryShot.src}
                    alt={primaryShot.alt}
                    loading="eager"
                  />
                </div>
              </div>

              {/* Tablet / Desktop paired floating phones */}
              <div className="relative hidden w-full max-w-[540px] items-center justify-center sm:flex">
                <div
                  className="gv-phone-in relative z-10 w-[56%] max-w-[285px]"
                  style={{ ['--d' as string]: '180ms' }}
                >
                  <div className="gv-float">
                    <div
                      className="-rotate-2 transition-transform duration-500 hover:rotate-0 hover:-translate-y-1"
                      style={{ transitionTimingFunction: 'var(--ease-glass)' }}
                    >
                      <PhoneFrame
                        src={primaryShot.src}
                        alt={primaryShot.alt}
                        loading="eager"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="gv-phone-in -ml-14 mt-14 w-[48%] max-w-[245px]"
                  style={{ ['--d' as string]: '300ms' }}
                >
                  <div className="gv-float-delayed">
                    <div
                      className="rotate-3 opacity-88 transition-all duration-500 hover:rotate-0 hover:-translate-y-1 hover:opacity-100"
                      style={{ transitionTimingFunction: 'var(--ease-glass)' }}
                    >
                      <PhoneFrame
                        src={secondaryShot.src}
                        alt={secondaryShot.alt}
                        loading="eager"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Key Features (Bento Grid) */}
        <section
          id="features"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="gv-reveal mb-10 max-w-2xl">
            <p
              className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Built Different
            </p>
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08]">
              Everything you need. Nothing that slows you down.
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-6">
            {/* Large Card 1: 3D Glass Storage Bin */}
            <article
              className="gv-reveal glass-panel glass-panel-interactive flex flex-col justify-between gap-6 rounded-[2rem] p-6 sm:p-8 md:col-span-4 md:flex-row md:items-center"
              style={{ ['--d' as string]: '40ms' }}
            >
              <div className="max-w-md">
                <div className="glass-pill-secondary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                  <HardDrive className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  Interactive 3D Glass Storage Bin
                </h3>
                <p
                  className="mt-2.5 text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Fluid water dynamics visualize Photos, Videos, Documents,
                  Audio, and Cache inside a sculpted glass vessel. Drag up to
                  morph into a Ring Chart and clear cache in a single tap.
                </p>

                {/* Animated Storage Bin category bar matching real app accents */}
                <div className="mt-6">
                  <div
                    className="flex h-2.5 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--bin-track)' }}
                    aria-hidden="true"
                  >
                    <span className="gv-bar-seg h-full w-[30%] bg-[#389BFF]" style={{ ['--bar-d' as string]: '180ms' }} />
                    <span className="gv-bar-seg h-full w-[6%] bg-[#7B61FF]" style={{ ['--bar-d' as string]: '250ms' }} />
                    <span className="gv-bar-seg h-full w-[26%] bg-[#C04EFF]" style={{ ['--bar-d' as string]: '320ms' }} />
                    <span className="gv-bar-seg h-full w-[7%] bg-[#FF4D6A]" style={{ ['--bar-d' as string]: '390ms' }} />
                    <span className="gv-bar-seg h-full w-[8%] bg-[#FF9248]" style={{ ['--bar-d' as string]: '460ms' }} />
                  </div>
                  <div
                    className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#389BFF]" />
                      Photos
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#C04EFF]" />
                      Videos
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF4D6A]" />
                      Docs
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#7B61FF]" />
                      Audio
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF9248]" />
                      Cache
                    </span>
                  </div>
                </div>
              </div>

              <div className="mx-auto w-[170px] shrink-0 sm:w-[190px] md:mx-0">
                <PhoneFrame src={storageBin.src} alt={storageBin.alt} />
              </div>
            </article>

            {/* Card 2: Dual Theme & Fonts */}
            <article
              className="gv-reveal glass-panel glass-panel-interactive flex flex-col justify-between rounded-[2rem] p-6 sm:p-8 md:col-span-2"
              style={{ ['--d' as string]: '120ms' }}
            >
              <div>
                <div className="glass-pill-secondary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold">
                  Grey &amp; Monochromatic Liquid Glass UI
                </h3>
                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Instant Grey or OLED Dark switching, a &ldquo;With Colors /
                  Without Colors&rdquo; accent toggle, and 6 built-in app fonts
                  featuring SF Pro Text.
                </p>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="glass-pill-secondary mt-6 inline-flex min-h-[44px] w-full items-center justify-between rounded-full px-4 text-xs font-semibold"
              >
                <span>
                  Active: {theme === 'light' ? 'Grey (Light)' : 'Mono (Dark)'}
                </span>
                <span className="inline-flex items-center gap-1 opacity-80">
                  Switch
                  {theme === 'light' ? (
                    <Moon className="h-3.5 w-3.5" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </article>

            {/* Card 3: Built-In Media Viewers */}
            <article
              className="gv-reveal glass-panel glass-panel-interactive rounded-[2rem] p-6 sm:p-8 md:col-span-2"
              style={{ ['--d' as string]: '60ms' }}
            >
              <div className="glass-pill-secondary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                <ImageIcon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">
                Built-In Media Viewers &amp; Smart Open
              </h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Pinch-to-zoom Photo Viewer with 1:1 drag-to-dismiss, built-in
                ExoPlayer Video Player, and native Android &ldquo;Open With&rdquo;
                chooser for Docs and PDFs.
              </p>
            </article>

            {/* Card 4: Effortless File Control */}
            <article
              className="gv-reveal glass-panel glass-panel-interactive rounded-[2rem] p-6 sm:p-8 md:col-span-2"
              style={{ ['--d' as string]: '140ms' }}
            >
              <div className="glass-pill-secondary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                <FolderSearch className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">Effortless File Control</h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Long-press multi-select and batch delete, live search with
                collapsible scroll headers, clear breadcrumbs, and a floating
                Liquid Glass dock.
              </p>
            </article>

            {/* Card 5: 100% Local, Ad-Free & Lightweight */}
            <article
              className="gv-reveal glass-panel glass-panel-interactive rounded-[2rem] p-6 sm:p-8 md:col-span-2"
              style={{ ['--d' as string]: '220ms' }}
            >
              <div className="glass-pill-secondary mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold">
                100% Local, Ad-Free &amp; Lightweight
              </h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Zero ads, zero telemetry, zero accounts. Crafted purely in
                native Kotlin + Jetpack Compose with support down to Android
                5.0+.
              </p>
            </article>
          </div>
        </section>

        {/* 4. App Preview / Screenshots Showcase */}
        <ScreenshotShowcase />

        {/* 5. About Section */}
        <section
          id="about"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="gv-reveal glass-panel rounded-[2.25rem] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p
                  className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  About GlassVault
                </p>
                <h2 className="text-[clamp(1.65rem,3.2vw,2.5rem)] font-bold leading-[1.1]">
                  Made to replace bloated, ad-filled file managers.
                </h2>
                <p
                  className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Most Android file managers bury basic folders beneath banner
                  ads, fake booster popups, and cloud upsells. GlassVault was
                  built from scratch to feel quiet, tactile, and private—your
                  files stay on your device, rendered through clean Liquid Glass
                  surfaces that respond naturally to every touch.
                </p>
              </div>

              <div
                className="flex flex-col gap-4 border-t pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
                style={{ borderColor: 'var(--divider)' }}
              >
                <div>
                  <p
                    className="text-xs font-medium uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Developed by
                  </p>
                  <p className="mt-1 text-xl font-bold tracking-[-0.02em]">
                    Tarun Kumar
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <a
                    href={LINKS.githubRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill-secondary group inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full px-5 text-sm font-medium"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      GlassVault Repository
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={LINKS.githubProfile}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill-secondary group inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full px-5 text-sm font-medium"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      @Tarunbuilds0151
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Minimal Footer */}
      <footer
        className="gv-reveal mx-auto max-w-7xl border-t px-4 py-10 sm:px-6 lg:px-8"
        style={{ borderColor: 'var(--divider)' }}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-base font-bold tracking-[-0.03em]"
            >
              <GlassMark className="h-6 w-6" />
              <span>GlassVault.</span>
            </a>
            <p
              className="mt-1.5 text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              Free, ad-free, offline-first Liquid Glass storage manager for Android.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a
              href={APK_CONFIG.downloadUrl}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Download APK
            </a>
            <a
              href={LINKS.githubRepo}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              GitHub Repo
            </a>
            <a
              href={LINKS.githubProfile}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Developed by Tarun Kumar
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
