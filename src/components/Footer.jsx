import React from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import logoImg from '../assets/logo.png';

export default function Footer({ onNavigate, onNavigateToSection }) {
  return (
    <footer className="bg-white px-4 sm:px-6 lg:px-10 pt-6 pb-8">
      <div className="max-w-[1200px] mx-auto rounded-[20px] bg-gradient-to-br from-[#6B5140] via-[#533D2F] to-[#3B2A1F] text-[#F1EAE0] px-7 sm:px-12 py-12 sm:py-16 shadow-[0_24px_60px_rgba(61,43,31,0.22)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-[10px] bg-gradient-to-br from-[#FAF6F0] to-[#F5EEDB] px-2.5 py-1.5 shrink-0 border border-[#F5EEDB]/40">
                <img
                  src={logoImg}
                  alt={`${BUSINESS_INFO.brandName} Logo`}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <h5 className="text-2xl font-bold tracking-tight text-[#FAF6F0]">
                {BUSINESS_INFO.brandName}
              </h5>
            </div>
            <p className="text-sm sm:text-base text-[#F5EEDB]/75 max-w-sm leading-relaxed">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-xs text-[#F5EEDB]/65">GSTIN: {BUSINESS_INFO.gstin}</p>

            {/* Social & Direct Messaging Icons */}
            <div className="pt-1 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Architects World on Instagram"
                title="Instagram — @architectsworld.india"
                className="w-10 h-10 rounded-[11px] bg-[#F1EAE0]/[0.09] border border-[#F5EEDB]/25 text-[#F5EEDB] hover:bg-[#F5EEDB] hover:text-[#3B2A1F] hover:border-[#F5EEDB] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 shadow-[0_6px_16px_rgba(0,0,0,0.14)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[19px] h-[19px]"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Architects World on WhatsApp (+91 96850 73331)"
                title="WhatsApp — +91 96850 73331"
                className="w-10 h-10 rounded-[11px] bg-[#F1EAE0]/[0.09] border border-[#F5EEDB]/25 text-[#F5EEDB] hover:bg-[#F5EEDB] hover:text-[#3B2A1F] hover:border-[#F5EEDB] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 shadow-[0_6px_16px_rgba(0,0,0,0.14)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[19px] h-[19px]"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.54 2 2.06 6.48 2.06 11.98c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35a9.93 9.93 0 0 0 4.89 1.28h.01c5.5 0 9.97-4.48 9.97-9.98C22.02 6.48 17.54 2 12.04 2zm5.8 14.13c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.24.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.07.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-[#FAF6F0]">Company</div>
            <ul className="space-y-2.5 text-sm text-[#F5EEDB]/75">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about-us');
                  }}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#materials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('materials');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Materials
                </a>
              </li>
              <li>
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/catalogue');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Catalogue
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/gallery');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/#brands"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('brands');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Partner Brands
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Materials Column */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-[#FAF6F0]">Products</div>
            <ul className="space-y-2 text-sm text-[#F5EEDB]/75">
              <li>
                <a
                  href="/#material-plywood"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-plywood');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Plywood &amp; WPC
                </a>
              </li>
              <li>
                <a
                  href="/#material-mdf-hdhmr"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-mdf-hdhmr');
                  }}
                  className="hover:text-white transition-colors"
                >
                  MDF / HDHMR &amp; Veneers
                </a>
              </li>
              <li>
                <a
                  href="/#material-laminates"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-laminates');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Laminates &amp; Corian
                </a>
              </li>
              <li>
                <a
                  href="/#material-charcoal"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-charcoal');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Charcoal &amp; Acrylics
                </a>
              </li>
              <li>
                <a
                  href="/#material-asa-sheets"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-asa-sheets');
                  }}
                  className="hover:text-white transition-colors"
                >
                  ASA Exterior Sheets
                </a>
              </li>
              <li>
                <a
                  href="/#material-soffit-panels"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-soffit-panels');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Soffit Panels
                </a>
              </li>
              <li>
                <a
                  href="/#material-acp-hpl"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-acp-hpl');
                  }}
                  className="hover:text-white transition-colors"
                >
                  ACP / HPL Cladding
                </a>
              </li>
              <li>
                <a
                  href="/#material-decorative-panels"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToSection('material-decorative-panels');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Decorative Wall Panels
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-[#FAF6F0]">Showroom</div>
            <div className="space-y-2 text-sm text-[#F5EEDB]/75 leading-relaxed">
              <p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p>
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p>{BUSINESS_INFO.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F5EEDB]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5EEDB]/65">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.
          </span>
          <span>Supplying Architects, Designers, Builders &amp; Homeowners Across India</span>
        </div>
      </div>
    </footer>
  );
}
