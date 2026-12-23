import React from 'react';
import { BUSINESS_INFO } from '../data/catalog';

const DEFAULT_WHATSAPP_GREETING =
  'Hello Architects World, I would like to enquire about interior and exterior materials.';

export default function FloatingWhatsApp() {
  const whatsappUrl = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
    DEFAULT_WHATSAPP_GREETING
  )}`;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group">
      {/* Subtle Desktop Hover Tooltip */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-3.5 py-2 rounded-full bg-[#3B2A1F] text-[#FAF6F0] text-xs font-medium tracking-[0.02em] shadow-[0_10px_25px_rgba(35,24,18,0.28)] opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
      >
        Chat on WhatsApp
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Architects World on WhatsApp (+91 96850 73331)"
        title="WhatsApp — +91 96850 73331"
        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_12px_28px_rgba(37,211,102,0.42)] hover:shadow-[0_16px_36px_rgba(30,190,93,0.52)] hover:scale-105 active:scale-95 transition-all duration-200 ring-4 ring-white/90"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-7 h-7 sm:w-[30px] sm:h-[30px]"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.54 2 2.06 6.48 2.06 11.98c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35a9.93 9.93 0 0 0 4.89 1.28h.01c5.5 0 9.97-4.48 9.97-9.98C22.02 6.48 17.54 2 12.04 2zm5.8 14.13c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.24.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.07.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z" />
        </svg>
      </a>
    </div>
  );
}
