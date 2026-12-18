import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, Compass, Layers, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, DESIGN_PILLARS, GALLERY_BANNER, MATERIAL_CATEGORIES } from '../data/catalog';
import logoImg from '../assets/logo.png';

const BANNER_TITLE = 'ABOUT US';
const PILLAR_ICONS = [Layers, Compass, Award, ShieldCheck];

function useInView(threshold = 0.18) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/**
 * Euro Pratik style animated heading: each character blurs in and slides up sequentially on scroll.
 */
function AnimatedHeading({ prefix, highlight, highlightClassName = '', className = '' }) {
  const [ref, visible] = useInView(0.2);
  let charIndex = 0;

  const renderChars = (text) =>
    text.split('').map((ch) => {
      const idx = charIndex++;
      return (
        <span
          key={idx}
          style={{
            display: 'inline-block',
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(5px)',
            transform: visible ? 'translateY(0px)' : 'translateY(10px)',
            transition: `opacity 0.55s cubic-bezier(0.22,1,0.36,1) ${idx * 22}ms, filter 0.55s cubic-bezier(0.22,1,0.36,1) ${idx * 22}ms, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${idx * 22}ms`,
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      );
    });

  return (
    <h2
      ref={ref}
      className={`text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.02em] leading-[1.15] text-[#3D2B1F] ${className}`}
    >
      <span>{renderChars(prefix)}</span>
      <span className={`text-[#6B5140] font-semibold ${highlightClassName}`}>
        {renderChars(highlight)}
      </span>
    </h2>
  );
}

function RevealParagraph({ children, delay = 0, className = '' }) {
  const [ref, visible] = useInView(0.15);
  return (
    <p
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(3px)',
        transform: visible ? 'translateY(0px)' : 'translateY(12px)',
        transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, filter 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
      className={`text-sm sm:text-base text-[#6B5140]/90 leading-relaxed ${className}`}
    >
      {children}
    </p>
  );
}

export default function AboutPage({ onNavigateToSection }) {
  const [heroProgress, setHeroProgress] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const heroH = heroRef.current?.offsetHeight || 500;
      const p = Math.max(0, Math.min(1, window.scrollY / heroH));
      setHeroProgress(p);
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateScroll);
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

  const visionImg = MATERIAL_CATEGORIES[3].image; // Book-matched veneers
  const missionImg = MATERIAL_CATEGORIES[7].image; // Acrylic laminates interior
  const valuesImg = MATERIAL_CATEGORIES[1].image; // WPC sustainable outdoor/interior

  return (
    <div className="relative bg-[#3B2A1F]">
      {/* 1. Full-Bleed Sticky Architectural Banner */}
      <section
        ref={heroRef}
        className="sticky top-0 z-0 h-[54vh] sm:h-[62vh] min-h-[380px] max-h-[580px] w-full overflow-hidden bg-[#3B2A1F] flex items-center justify-center"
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
            alt="About Architects World Banner"
            fetchpriority="high"
            decoding="sync"
            style={{ filter: 'brightness(66%)' }}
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
            className="text-3xl sm:text-5xl lg:text-[62px] font-light tracking-[0.16em] text-white uppercase leading-tight"
          >
            {BANNER_TITLE.split('').map((ch, idx) => (
              <span
                key={idx}
                className="ep-letter"
                style={{ animationDelay: `${idx * 38}ms` }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.26em] text-white/75">
            Interior • Exterior • Home Decoration Surfaces
          </p>
        </div>
      </section>

      {/* 2. Overlapping Solid White Editorial Content Sheet */}
      <div className="relative z-10 bg-white rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_60px_rgba(61,43,31,0.28)] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto space-y-20 sm:space-y-28">
          {/* Section A: Know About Architects World */}
          <section className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <AnimatedHeading prefix="Know About " highlight="Architects World" />

              <RevealParagraph delay={80} className="text-justify">
                <strong className="font-semibold text-[#3D2B1F]">{BUSINESS_INFO.brandName}</strong>{' '}
                is an {BUSINESS_INFO.tagline.toLowerCase()}, dedicated to delivering refined interior,
                exterior, and home decoration surfaces tailored for modern architecture.
              </RevealParagraph>

              <RevealParagraph delay={180} className="text-justify">
                {BUSINESS_INFO.serviceReach} From structural BWR and MR grade plywood, weather-proof
                WPC, and fluted HDHMR panels to exquisite natural veneers, high-pressure laminates,
                seamless Corian solid surfaces, charcoal louvers, acrylics, ASA sheets, ceiling
                soffits, and ACP / HPL cladding — our curated portfolio brings architectural
                precision to every residential and commercial space.
              </RevealParagraph>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateToSection('materials')}
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-gradient-to-r from-[#6B5140] to-[#4A3629] text-[#F1EAE0] text-sm font-medium hover:from-[#5B4435] hover:to-[#3D2B1F] transition-all shadow-[0_8px_22px_rgba(107,81,64,0.25)]"
                >
                  <span>Explore Material Lines</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('brands')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-gradient-to-r from-[#FAF6F0] to-[#F5EEDB] border border-[#6B5140]/25 text-[#3D2B1F] text-sm font-medium hover:border-[#6B5140]/55 transition-all"
                >
                  <span>Partner Brands</span>
                </button>
              </div>
            </div>

            {/* Right Brand Logo Display */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full max-w-[400px] aspect-square rounded-[24px] bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] border border-[#6B5140]/20 flex flex-col items-center justify-center p-10 text-center shadow-[0_18px_50px_rgba(107,81,64,0.12)]">
                <img
                  src={logoImg}
                  alt={`${BUSINESS_INFO.brandName} Logo`}
                  className="w-56 sm:w-64 h-auto object-contain mx-auto"
                />
                <div className="mt-6 text-xl font-bold tracking-[0.14em] text-[#4A3629]">
                  {BUSINESS_INFO.brandName}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.22em] text-[#6B5140]/75">
                  Core Surface Lines • Partner Brands
                </div>
              </div>
            </div>
          </section>

          {/* Section B: Our Vision (Image Left + Editorial Text Right matching SugtkW_right) */}
          <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative h-[300px] sm:h-[380px] rounded-[20px] overflow-hidden border border-[#6B5140]/20 shadow-[0_16px_44px_rgba(61,43,31,0.12)] group">
                <img
                  src={visionImg}
                  alt="Architects World Vision — Designer Timber Veneers"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <AnimatedHeading prefix="Our " highlight="Vision" />

              <RevealParagraph delay={80}>
                We endeavour to stay ahead of India’s evolving architectural landscape by
                continuously curating emerging surface designs, innovative fluted textures, and
                next-generation interior and exterior materials.
              </RevealParagraph>

              <RevealParagraph delay={180}>
                Our vision is to be the most trusted material partner for architects, interior
                designers, builders, and discerning homeowners — transforming every blueprint into
                a space defined by timeless beauty, tactile depth, and enduring quality.
              </RevealParagraph>
            </div>
          </section>

          {/* Section C: Our Mission (Editorial Text Left + Image Right) */}
          <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <AnimatedHeading prefix="Our " highlight="Mission" />

              <RevealParagraph delay={80}>
                Our mission is to simplify material specification and project execution by offering
                specialized interior and exterior surface solutions under one cohesive architectural
                umbrella.
              </RevealParagraph>

              <RevealParagraph delay={180}>
                Through customized surface solutions, authentic grade transparency, and dependable
                pan-India supply, we empower creators and homeowners to build smarter, bolder, and
                longer-lasting living and commercial environments.
              </RevealParagraph>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[300px] sm:h-[380px] rounded-[20px] overflow-hidden border border-[#6B5140]/20 shadow-[0_16px_44px_rgba(61,43,31,0.12)] group">
                <img
                  src={missionImg}
                  alt="Architects World Mission — Ultra-Gloss & Fluted Acrylic Interiors"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
            </div>
          </section>

          {/* Section D: Our Core Values (Image Left + Values Right matching Euro Pratik Core Values) */}
          <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative h-[300px] sm:h-[380px] rounded-[20px] overflow-hidden border border-[#6B5140]/20 shadow-[0_16px_44px_rgba(61,43,31,0.12)] group">
                <img
                  src={valuesImg}
                  alt="Architects World Core Values — Durable Exterior & Interior Surfaces"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <AnimatedHeading prefix="Our " highlight="Core Values" />

              <RevealParagraph delay={80}>
                We champion quality, durability, and modern architectural performance as superior,
                long-lasting alternatives to conventional wall finishes. From borer- and
                termite-proof structural plywood to moisture-resistant HDHMR, seamless Corian, and
                UV-shielded ACP / HPL and WPC exteriors, every product is selected for real-world
                resilience.
              </RevealParagraph>

              <RevealParagraph delay={180}>
                Guided by integrity, eco-conscious sustainable wood manufacturing partners, and
                design-first curation, we ensure every surface balances refined aesthetics with
                dependable engineering across every project in India.
              </RevealParagraph>
            </div>
          </section>

          {/* Section E: 4 Supply Pillars (No Contact Information) */}
          <section className="space-y-8">
            <div className="text-center">
              <AnimatedHeading prefix="Why " highlight="Architects World" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DESIGN_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                const isDark = idx % 2 === 0;
                return (
                  <div
                    key={pillar.step}
                    className={`rounded-[15px] p-7 flex flex-col justify-start gap-6 border transition-transform duration-300 hover:-translate-y-1 ${
                      isDark
                        ? 'bg-gradient-to-br from-[#6B5140] via-[#594233] to-[#443125] text-[#F1EAE0] border-[#6B5140] shadow-[0_14px_34px_rgba(61,43,31,0.18)]'
                        : 'bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] text-[#3D2B1F] border-[#6B5140]/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`w-5 h-5 ${isDark ? 'text-[#F5EEDB]' : 'text-[#6B5140]'}`} />
                      <span
                        className={`text-xs font-bold tracking-[0.2em] ${
                          isDark ? 'text-[#F5EEDB]/60' : 'text-[#6B5140]/50'
                        }`}
                      >
                        {pillar.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold leading-snug">{pillar.title}</h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isDark ? 'text-[#F5EEDB]/85' : 'text-[#6B5140]/85'
                        }`}
                      >
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
