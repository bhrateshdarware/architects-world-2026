import React from 'react';
import { BRAND_GROUPS } from '../data/catalog';

export default function BrandsMarquee({ onRequestQuote }) {
  return (
    <section id="brands" className="bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1200px] mx-auto space-y-12 sm:space-y-14">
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

        {/* Static Architectural Logo Wall — Direct on White Background, No Capsules */}
        <div className="space-y-11 sm:space-y-12">
          {BRAND_GROUPS.map((group) => (
            <div key={group.id} className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B5140]/80 shrink-0">
                  {group.title}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-[#6B5140]/20 via-[#6B5140]/10 to-transparent" />
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-8 gap-y-7 sm:gap-x-12 sm:gap-y-9 px-2">
                {group.brands.map((brand) => (
                  <button
                    key={brand.name}
                    type="button"
                    title={`${brand.name} — ${brand.specialty}`}
                    aria-label={`${brand.name} — ${brand.specialty}`}
                    onClick={() => onRequestQuote?.(`Brand Enquiry: ${brand.name}`)}
                    className="group relative flex items-center justify-center h-14 sm:h-16 min-w-[130px] sm:min-w-[155px] bg-transparent border-0 p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B5140]/40 rounded-lg transition-transform duration-300 ease-out hover:scale-110"
                  >
                    {brand.logoMode === 'wordmark' ? (
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        draggable={false}
                        className="max-h-11 sm:max-h-12 max-w-[150px] sm:max-w-[170px] w-auto object-contain select-none"
                      />
                    ) : (
                      <div className="flex items-center gap-2.5">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          draggable={false}
                          className="h-8 w-8 sm:h-9 sm:w-9 object-contain shrink-0 select-none"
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
          ))}
        </div>
      </div>
    </section>
  );
}
