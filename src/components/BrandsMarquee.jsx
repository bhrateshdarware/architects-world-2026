import React from 'react';
import { PARTNER_BRANDS } from '../data/catalog';

export default function BrandsMarquee({ onRequestQuote }) {
  const loopedBrands = [...PARTNER_BRANDS, ...PARTNER_BRANDS];

  return (
    <section
      id="brands"
      className="bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        {/* Heading */}
        <div className="max-w-[820px] mx-auto text-center space-y-2.5">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.14] text-[#3D2B1F]">
            Partner &amp; Featured Brands
          </h2>

          <p className="text-sm sm:text-base text-[#6B5140]/85 leading-relaxed">
            Trusted architectural surface collections from India’s premier manufacturers, curated
            for enduring quality and timeless finishes.
          </p>
        </div>

        {/* Single-line Left-to-Right Animated Official Brand Logos */}
        <div
          className="relative overflow-hidden py-3"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          <div className="aw-brands-track-ltr items-center gap-5 sm:gap-6">
            {loopedBrands.map((brand, idx) => (
              <button
                key={`${brand.name}-${idx}`}
                type="button"
                title={`${brand.name} — ${brand.specialty}`}
                onClick={() => onRequestQuote?.(`Brand Enquiry: ${brand.name}`)}
                className="group shrink-0 h-[88px] min-w-[190px] sm:min-w-[215px] px-6 rounded-[15px] bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] border border-[#6B5140]/20 hover:border-[#6B5140]/55 hover:shadow-[0_12px_28px_rgba(107,81,64,0.14)] flex items-center justify-center transition-all duration-300"
              >
                {brand.logoMode === 'wordmark' ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    draggable={false}
                    className="max-h-12 max-w-[165px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center gap-3">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      draggable={false}
                      className="h-9 w-9 object-contain rounded-md shrink-0 transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="text-sm sm:text-[15px] font-bold tracking-tight text-[#3D2B1F] group-hover:text-[#6B5140] whitespace-nowrap">
                      {brand.shortLabel}
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
