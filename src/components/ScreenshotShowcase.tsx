import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SCREENSHOTS } from '../config/app';
import { PhoneFrame } from './GlassMark';

export function ScreenshotShowcase() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    if (!slides.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDistance = Infinity;
    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(slideCenter - center);
      if (distance < minDistance) {
        minDistance = distance;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const scrollToSlide = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(SCREENSHOTS.length - 1, index));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      id="preview"
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p
            className="mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--text-secondary)' }}
          >
            App Preview
          </p>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08]">
            Real Android screens. Zero mockups.
          </h2>
        </div>
        <p
          className="max-w-sm text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          Every screenshot below is captured directly from GlassVault running on Android in Grey and Monochromatic themes.
        </p>
      </div>

      {/* Mobile: touch-swipeable snap-scroll carousel */}
      <div className="md:hidden">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="snap-carousel -mx-4 flex gap-4 overflow-x-auto px-[11vw] pb-4 pt-1"
          aria-label="GlassVault app screenshots"
        >
          {SCREENSHOTS.map((shot) => (
            <figure
              key={shot.id}
              className="snap-slide w-[78vw] max-w-[300px] shrink-0"
            >
              <PhoneFrame src={shot.src} alt={shot.alt} />
              <figcaption className="mt-4 px-1 text-center">
                <p className="text-sm font-semibold">{shot.title}</p>
                <p
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {shot.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous screenshot"
            className="glass-pill-secondary flex h-9 w-9 items-center justify-center rounded-full disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Screenshot pagination">
            {SCREENSHOTS.map((shot, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${shot.title}`}
                  onClick={() => scrollToSlide(idx)}
                  className="h-2 rounded-full transition-all duration-200"
                  style={{
                    width: isActive ? '22px' : '8px',
                    backgroundColor: isActive ? 'var(--dot-active)' : 'var(--dot-inactive)',
                  }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex === SCREENSHOTS.length - 1}
            aria-label="Next screenshot"
            className="glass-pill-secondary flex h-9 w-9 items-center justify-center rounded-full disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Desktop: clean 3-column gallery grid */}
      <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {SCREENSHOTS.map((shot) => (
          <figure
            key={shot.id}
            className="glass-panel glass-panel-interactive flex flex-col items-center rounded-[2rem] p-6"
          >
            <PhoneFrame
              src={shot.src}
              alt={shot.alt}
              className="w-full max-w-[260px]"
            />
            <figcaption className="mt-5 text-center">
              <div className="mb-1.5 inline-flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: shot.theme === 'light' ? '#9CA3AF' : '#FFFFFF',
                    boxShadow: shot.theme === 'dark' ? '0 0 0 1px rgba(255,255,255,0.25)' : 'none',
                  }}
                />
                <span
                  className="text-[11px] font-medium uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {shot.theme === 'light' ? 'Grey Glass' : 'Monochromatic'}
                </span>
              </div>
              <h3 className="text-base font-semibold">{shot.title}</h3>
              <p
                className="mt-1 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {shot.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
