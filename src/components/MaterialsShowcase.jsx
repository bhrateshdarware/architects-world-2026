import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MATERIAL_CATEGORIES } from '../data/catalog';
import MaterialTexture from './MaterialTexture';

// Alternating warm Light Mocha & Pale Chocolate gradients
const CARD_GRADIENTS = [
  'linear-gradient(135deg, #FAF6F0 0%, #F1EAE0 52%, #F5EEDB 100%)',
  'linear-gradient(135deg, #F1EAE0 0%, #F5EEDB 55%, #E0D3C3 100%)',
  'linear-gradient(135deg, #F5EFE7 0%, #EDE4D8 50%, #E4D8C8 100%)',
];

export default function MaterialsShowcase({ selectedCategoryId, onSelectCategory, onRequestQuote }) {
  const stackRef = useRef(null);
  const cardRefs = useRef([]);
  const [cardProgress, setCardProgress] = useState(() => MATERIAL_CATEGORIES.map(() => 0));

  useEffect(() => {
    let rafId = null;

    const updateStackDepth = () => {
      rafId = null;
      const next = MATERIAL_CATEGORIES.map((_, idx) => {
        const currentEl = cardRefs.current[idx];
        const nextEl = cardRefs.current[idx + 1];
        if (!currentEl || !nextEl) return 0;

        const currRect = currentEl.getBoundingClientRect();
        const nextRect = nextEl.getBoundingClientRect();
        const overlap = currRect.bottom - nextRect.top;
        const height = Math.max(1, currRect.height);
        return Math.max(0, Math.min(1, overlap / height));
      });

      setCardProgress(next);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateStackDepth);
      }
    };

    updateStackDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="materials"
      className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1200px] mx-auto space-y-8 sm:space-y-10">
        {/* Compact Section Heading */}
        <div className="max-w-[820px] mx-auto text-center space-y-2.5">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.14] text-[#3D2B1F]">
            Core Material Categories
          </h2>

          <p className="text-sm sm:text-base text-[#6B5140]/85 leading-relaxed">
            Explore our signature interior, exterior, and architectural surface collections crafted
            for modern residential and commercial spaces.
          </p>
        </div>

        {/* Compact One-by-One Sticky Overlapping Stack */}
        <div ref={stackRef} className="relative space-y-4 sm:space-y-5 pb-4">
          {MATERIAL_CATEGORIES.map((cat, idx) => {
            const isHighlighted = cat.id === selectedCategoryId;
            const cardGradient = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
            const overlapRatio = cardProgress[idx] || 0;
            const scale = 1 - overlapRatio * 0.045;
            const dimOpacity = 1 - overlapRatio * 0.16;
            const stickyTop = 92 + idx * 5;

            return (
              <div
                key={cat.id}
                id={`material-${cat.id}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: idx + 1,
                }}
                className="sticky will-change-transform"
              >
                <div
                  onClick={() => onSelectCategory?.(cat.id)}
                  style={{
                    background: cardGradient,
                    transform: `scale(${scale.toFixed(4)})`,
                    opacity: dimOpacity,
                  }}
                  className={`rounded-[18px] border p-2.5 transition-shadow duration-300 origin-top ${
                    isHighlighted
                      ? 'border-[#6B5140]/55 shadow-[0_18px_45px_rgba(107,81,64,0.18)]'
                      : 'border-[#6B5140]/20 shadow-[0_12px_32px_rgba(61,43,31,0.08)]'
                  }`}
                >
                  <div className="grid lg:grid-cols-12 gap-4 items-stretch">
                    {/* Left Compact Content Column */}
                    <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FAF6F0] to-[#F1EAE0] border border-[#6B5140]/20 text-[11px] font-medium text-[#6B5140]">
                            {cat.zone}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-snug text-[#3D2B1F]">
                          {cat.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#6B5140]/90 leading-relaxed">
                          {cat.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {cat.specs.map((spec) => (
                            <span
                              key={spec}
                              className="px-2.5 py-1 rounded-[8px] bg-gradient-to-r from-[#FAF6F0] to-[#F1EAE0] border border-[#6B5140]/15 text-[11px] font-medium text-[#4A3629]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRequestQuote(cat.name);
                          }}
                          className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-[9px] bg-gradient-to-r from-[#6B5140] to-[#4A3629] text-[#F1EAE0] text-xs sm:text-sm font-medium hover:from-[#5B4435] hover:to-[#3D2B1F] transition-all shadow-[0_6px_18px_rgba(107,81,64,0.25)]"
                        >
                          <span>Explore More</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>

                    {/* Right Compact Visual Panel */}
                    <div className="lg:col-span-5 relative h-[190px] sm:h-[210px] lg:h-[246px] rounded-[13px] overflow-hidden border border-[#6B5140]/15">
                      <MaterialTexture image={cat.image} alt={cat.name} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/65 via-transparent to-[#3D2B1F]/10" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center text-[#F1EAE0]">
                        <span className="text-xs sm:text-sm font-semibold">{cat.shortName}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
