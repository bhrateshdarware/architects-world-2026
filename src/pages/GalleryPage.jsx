import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { GALLERY_BANNER, GALLERY_SPACES } from '../data/catalog';

const BANNER_TITLE = 'PRODUCT APPLICATIONS';

export default function GalleryPage({ onRequestQuote }) {
  const [lightbox, setLightbox] = useState(null); // { space, photoIndex }
  const [isPaused, setIsPaused] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);

  const heroRef = useRef(null);
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const scrollPosRef = useRef(null);
  const pendingShiftRef = useRef(0);
  const pausedRef = useRef(false);

  // Smoothly track scroll over the sticky banner so the bottom section overlaps & hides it cleanly
  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const heroH = heroRef.current?.offsetHeight || 500;
      const p = Math.max(0, Math.min(1, window.scrollY / heroH));
      setHeroProgress(p);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  // Continuous silky-smooth Left-to-Right auto-scroll + eased Prev/Next button glide
  useEffect(() => {
    let rafId = null;
    let lastTime = null;
    const speedPxPerSec = 52;

    const tick = (time) => {
      const el = trackRef.current;
      if (el) {
        const halfWidth = el.scrollWidth / 2;
        if (scrollPosRef.current === null && halfWidth > 0) {
          scrollPosRef.current = halfWidth;
          el.scrollLeft = halfWidth;
        }

        if (lastTime !== null && !dragRef.current.active && halfWidth > 0) {
          const dt = Math.min((time - lastTime) / 1000, 0.05);

          // Ease any button-triggered shift smoothly
          if (Math.abs(pendingShiftRef.current) > 0.2) {
            const delta = pendingShiftRef.current * Math.min(1, dt * 10);
            scrollPosRef.current += delta;
            pendingShiftRef.current -= delta;
          } else if (!pausedRef.current) {
            // Decrementing scrollLeft moves cards visually from Left to Right
            scrollPosRef.current -= speedPxPerSec * dt;
          }

          if (scrollPosRef.current <= 0) {
            scrollPosRef.current += halfWidth;
          } else if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      }
      lastTime = time;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollCarousel = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(380, el.clientWidth * 0.72);
    pendingShiftRef.current += dir * step;
  };

  const handlePointerDown = (e) => {
    if (!trackRef.current) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 5) dragRef.current.moved = true;
    const next = dragRef.current.scrollLeft - dx;
    trackRef.current.scrollLeft = next;
    scrollPosRef.current = next;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  // Keyboard navigation for optional Lightbox preview
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = prev.space.photos.length;
          return { ...prev, photoIndex: (prev.photoIndex + 1) % total };
        });
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = prev.space.photos.length;
          return { ...prev, photoIndex: (prev.photoIndex - 1 + total) % total };
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const loopedSpaces = [...GALLERY_SPACES, ...GALLERY_SPACES];

  return (
    <div className="relative bg-[#3B2A1F]">
      {/* 1. Sticky Architectural Header Banner */}
      <section
        ref={heroRef}
        className="sticky top-0 z-0 h-[58vh] sm:h-[66vh] min-h-[400px] max-h-[620px] w-full overflow-hidden bg-[#3B2A1F] flex items-center justify-center"
      >
        <div
          style={{
            transform: `scale(${(1 + heroProgress * 0.06).toFixed(4)})`,
            opacity: Math.max(0.15, 1 - heroProgress * 0.85),
          }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={GALLERY_BANNER}
            alt="Architects World Surface Applications Gallery Banner"
            fetchpriority="high"
            decoding="sync"
            style={{ filter: 'brightness(68%)' }}
            className="ep-banner-zoom w-full h-full object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/65"
        />

        <div
          style={{
            transform: `translateY(${Math.round(-heroProgress * 36)}px)`,
            opacity: Math.max(0, 1 - heroProgress * 1.25),
          }}
          className="relative z-10 max-w-[1200px] mx-auto px-4 text-center pt-14 will-change-transform"
        >
          <h1
            aria-label={BANNER_TITLE}
            className="text-2xl sm:text-5xl lg:text-[60px] font-light tracking-[0.14em] text-white uppercase leading-tight"
          >
            {BANNER_TITLE.split('').map((ch, idx) => (
              <span
                key={idx}
                className="ep-letter"
                style={{ animationDelay: `${idx * 32}ms` }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.26em] text-white/75">
            Interior • Exterior • Architectural Surfaces
          </p>
        </div>
      </section>

      {/* 2. Overlapping Solid White Content Sheet + Left-to-Right Carousel */}
      <section className="relative z-10 bg-white rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_60px_rgba(61,43,31,0.28)] py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.02em] leading-[1.15] text-[#3D2B1F]">
            Surfaces Crafted to{' '}
            <span className="text-[#6B5140] font-semibold">Enhance Every Space</span>
          </h2>

          <p className="text-sm sm:text-base text-[#6B5140]/85 leading-relaxed">
            Elegance isn’t just a choice; it defines every space. Beauty and function blend
            seamlessly, crafting perfection in every detail. From serene fluted bedrooms and
            seamless Corian kitchens to weather-proof WPC terraces and commercial facades, explore
            how Architects World materials transform every corner across India.
          </p>
        </div>

        {/* Continuous Left-to-Right Sliding Space Cards Carousel */}
        <div className="relative mt-10 sm:mt-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-end mb-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll spaces left"
                className="w-9 h-9 rounded-full border border-[#6B5140]/25 bg-gradient-to-br from-[#FAF6F0] to-[#F5EEDB] flex items-center justify-center text-[#6B5140] hover:border-[#6B5140] hover:text-[#3D2B1F] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll spaces right"
                className="w-9 h-9 rounded-full border border-[#6B5140]/25 bg-gradient-to-br from-[#FAF6F0] to-[#F5EEDB] flex items-center justify-center text-[#6B5140] hover:border-[#6B5140] hover:text-[#3D2B1F] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              handlePointerUp();
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="flex gap-4 sm:gap-5 overflow-x-auto px-4 sm:px-6 pb-4 cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none' }}
          >
            {loopedSpaces.map((space, idx) => (
              <button
                key={`${space.id}-${idx}`}
                type="button"
                onClick={() => {
                  if (dragRef.current.moved) return;
                  setLightbox({ space, photoIndex: 0 });
                }}
                className="group relative shrink-0 w-[260px] sm:w-[320px] lg:w-[360px] h-[360px] sm:h-[420px] rounded-[16px] overflow-hidden text-left border border-[#6B5140]/20 shadow-[0_12px_30px_rgba(61,43,31,0.12)] hover:shadow-[0_22px_50px_rgba(107,81,64,0.24)] transition-all duration-300"
              >
                <img
                  src={space.cover}
                  alt={space.label}
                  draggable={false}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                />

                {/* Bottom Label & Tagline matching Euro Pratik cards */}
                <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1">
                  <span className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                    {space.label}
                  </span>
                  <span className="text-xs sm:text-sm text-white/75">{space.tagline}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal when clicking any Space Card */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-[20px] overflow-hidden bg-gradient-to-br from-[#4A3629] to-[#2B1E16] border border-[#F5EEDB]/20 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[55vh] sm:h-[68vh] bg-black flex items-center justify-center">
              <img
                src={lightbox.space.photos[lightbox.photoIndex].src}
                alt={lightbox.space.photos[lightbox.photoIndex].title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) => ({
                    ...prev,
                    photoIndex:
                      (prev.photoIndex - 1 + prev.space.photos.length) %
                      prev.space.photos.length,
                  }))
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) => ({
                    ...prev,
                    photoIndex: (prev.photoIndex + 1) % prev.space.photos.length,
                  }))
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">
                  {lightbox.space.label} • {lightbox.space.photos[lightbox.photoIndex].material}
                </div>
                <div className="text-lg font-semibold mt-0.5">
                  {lightbox.space.photos[lightbox.photoIndex].title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = lightbox.space.photos[lightbox.photoIndex];
                  setLightbox(null);
                  onRequestQuote?.(`${chosen.title} (${chosen.material})`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-gradient-to-r from-[#F1EAE0] to-[#F5EEDB] text-[#3D2B1F] text-sm font-semibold hover:from-[#FAF6F0] hover:to-[#F1EAE0] shrink-0"
              >
                <span>Enquire for This Look</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
