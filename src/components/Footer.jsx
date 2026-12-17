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
