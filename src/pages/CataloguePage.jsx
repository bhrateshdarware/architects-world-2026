import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Phone,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CATALOGUE_FILTER_GROUPS,
  CATALOGUE_ITEMS,
  GALLERY_BANNER,
} from '../data/catalog';
import {
  checkSubmissionThrottle,
  hasSuspiciousPayload,
  recordSubmissionAttempt,
  safeExternalOpen,
  sanitizeText,
} from '../utils/security';

const BANNER_TITLE = 'CATALOGUE';
const FAKE_PHONES = new Set(['1234567890', '0123456789', '9876543210']);
const MIN_HUMAN_FILL_MS = 700;

export default function CataloguePage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCatalogue, setSelectedCatalogue] = useState(null);

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState({});
  const [securityNotice, setSecurityNotice] = useState('');
  const [submittedState, setSubmittedState] = useState(null); // { name, catalogueTitle, category }

  const [heroProgress, setHeroProgress] = useState(0);
  const heroRef = useRef(null);
  const modalOpenedAtRef = useRef(Date.now());
  const nameInputRef = useRef(null);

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

  useEffect(() => {
    if (!selectedCatalogue) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCatalogue]);

  const filteredCatalogues = useMemo(() => {
    const cleanQuery = sanitizeText(searchQuery, { maxLength: 60 }).trim().toLowerCase();
    return CATALOGUE_ITEMS.filter((item) => {
      const matchesCategory = activeFilter === 'All' || item.category === activeFilter;
      if (!matchesCategory) return false;
      if (!cleanQuery) return true;
      return (
        item.title.toLowerCase().includes(cleanQuery) ||
        item.materialType.toLowerCase().includes(cleanQuery) ||
        item.category.toLowerCase().includes(cleanQuery) ||
        item.summary.toLowerCase().includes(cleanQuery)
      );
    });
  }, [activeFilter, searchQuery]);

  const openCatalogueModal = (item) => {
    setSelectedCatalogue(item);
    setSubmittedState(null);
    setErrors({});
    setSecurityNotice('');
    setTrap('');
    modalOpenedAtRef.current = Date.now();
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
  };

  const closeModal = () => {
    setSelectedCatalogue(null);
    setSubmittedState(null);
    setErrors({});
    setSecurityNotice('');
  };

  const validateRequest = () => {
    const nextErrors = {};
    const cleanName = sanitizeText(customerName, { maxLength: 60 }).trim();
    const digits = mobileNumber.replace(/\D/g, '').slice(0, 10);

    if (
      cleanName.length < 2 ||
      !/^[A-Za-z][A-Za-z\s.'-]{1,59}$/.test(cleanName) ||
      /(.)\1{3,}/i.test(cleanName) ||
      hasSuspiciousPayload(cleanName)
    ) {
      nextErrors.name = 'Enter a valid full name (letters only, minimum 2 characters).';
    }

    if (!/^\d{10}$/.test(digits) || /^(\d)\1{9}$/.test(digits) || FAKE_PHONES.has(digits)) {
      nextErrors.mobile = 'Enter a valid 10-digit WhatsApp / mobile number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSendToWhatsApp = (e) => {
    e.preventDefault();
    setSecurityNotice('');

    if (!selectedCatalogue) return;

    if (trap || Date.now() - modalOpenedAtRef.current < MIN_HUMAN_FILL_MS) {
      return;
    }

    const throttle = checkSubmissionThrottle();
    if (!throttle.allowed) {
      setSecurityNotice(throttle.reason);
      return;
    }

    if (!validateRequest()) return;

    const cleanName = sanitizeText(customerName, { maxLength: 60 }).trim();
    const cleanPhone = mobileNumber.replace(/\D/g, '').slice(0, 10);

    // Format message so admin immediately sees which Category & Catalogue the customer requested first
    const messageLines = [
      `*Catalogue Request — ${BUSINESS_INFO.brandName}*`,
      `Category: ${selectedCatalogue.materialType} (${selectedCatalogue.category})`,
      `Catalogue: ${selectedCatalogue.title} [${selectedCatalogue.code}]`,
      `Customer Name: ${cleanName}`,
      `Mobile No: +91 ${cleanPhone}`,
    ].join('\n');

    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageLines
    )}`;

    const opened = safeExternalOpen(waUrl, ['wa.me']);
    if (!opened) return;

    recordSubmissionAttempt();
    setSubmittedState({
      name: cleanName,
      catalogueTitle: selectedCatalogue.title,
      category: selectedCatalogue.materialType,
    });
    setCustomerName('');
    setMobileNumber('');
    setErrors({});
  };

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
            alt="Architects World Interior and Exterior Material Catalogues"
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
                style={{ animationDelay: `${idx * 36}ms` }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.26em] text-white/75">
            Architectural Material Editions • Request Direct PDF Lookbooks
          </p>
        </div>
      </section>

      {/* 2. Overlapping Solid White Catalogue Sheet */}
      <section className="relative z-10 bg-white rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_60px_rgba(61,43,31,0.28)] py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Editorial Heading */}
          <div className="max-w-[820px] mx-auto text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.02em] leading-[1.15] text-[#3D2B1F]">
              Material <span className="text-[#6B5140] font-semibold">Catalogue Library</span>
            </h2>
            <p className="text-sm sm:text-base text-[#6B5140]/85 leading-relaxed">
              Explore our curated collection of interior and exterior surface lookbooks. Click any
              catalogue below, enter your name and WhatsApp number, and receive the digital
              edition directly from our showroom desk.
            </p>
          </div>

          {/* Category Filter Chips + Search Bar */}
          <div className="mt-10 sm:mt-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#6B5140]/12">
            <div className="flex flex-wrap items-center gap-2">
              {CATALOGUE_FILTER_GROUPS.map((group) => {
                const active = activeFilter === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setActiveFilter(group)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                      active
                        ? 'bg-[#6B5140] text-white shadow-[0_6px_16px_rgba(107,81,64,0.25)]'
                        : 'bg-[#F5EEDB]/75 text-[#4A3629] hover:bg-[#F5EEDB] border border-[#6B5140]/14'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#6B5140]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search veneers, louvers, corian..."
                aria-label="Search material catalogues"
                maxLength={60}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FDFBF8] border border-[#6B5140]/18 text-xs sm:text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none focus:border-[#6B5140] focus:ring-2 focus:ring-[#6B5140]/12 transition-all"
              />
            </div>
          </div>

          {/* Count Summary */}
          <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#6B5140]/70">
            <span>
              Showing {filteredCatalogues.length} of {CATALOGUE_ITEMS.length} Catalogues
            </span>
            <span className="hidden sm:inline">Click any brochure to request on WhatsApp</span>
          </div>

          {/* 20-Item Editorial Catalogue Grid */}
          {filteredCatalogues.length === 0 ? (
            <div className="mt-10 rounded-[24px] border border-[#6B5140]/14 bg-[#F5EEDB]/35 p-10 text-center space-y-3">
              <p className="text-base font-medium text-[#3D2B1F]">
                No catalogues match "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6B5140] text-white text-xs font-medium hover:bg-[#533D30] transition-colors"
              >
                Show All {CATALOGUE_ITEMS.length} Catalogues
              </button>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {filteredCatalogues.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openCatalogueModal(item)}
                  className="group text-left rounded-[22px] border border-[#6B5140]/15 bg-gradient-to-br from-[#FFFFFF] via-[#FBF8F3] to-[#F5EEDB]/75 overflow-hidden shadow-[0_8px_24px_rgba(61,43,31,0.06)] hover:shadow-[0_20px_44px_rgba(61,43,31,0.14)] hover:border-[#6B5140]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Brochure Cover Preview */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#3B2A1F]">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.materialType}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A3629]">
                        {item.materialType}
                      </span>
                      <span className="px-2 py-1 rounded-full bg-black/45 backdrop-blur-sm text-[10px] font-medium tracking-[0.08em] text-white/90">
                        {item.code}
                      </span>
                    </div>

                    {/* Bottom Edition Line */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/90">
                        <BookOpen className="w-3.5 h-3.5 text-[#F5EEDB]" />
                        {item.edition}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-[#3D2B1F] transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Brochure Copy & Action Footer */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B5140]/75">
                        {item.category}
                      </p>
                      <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.01em] leading-snug text-[#3D2B1F] group-hover:text-[#6B5140] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#6B5140]/85 leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>

                      {/* Highlights */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-[#F1EAE0]/85 border border-[#6B5140]/12 text-[10px] font-medium text-[#4A3629]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#6B5140]/12 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6B5140]/75">
                        <FileText className="w-3.5 h-3.5 text-[#6B5140]" />
                        {item.pages}
                      </span>
                      <span className="text-xs font-semibold text-[#3D2B1F] group-hover:text-[#6B5140] inline-flex items-center gap-1">
                        Get Catalogue
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Request Catalogue Modal Popup */}
      {selectedCatalogue && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalogue-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231914]/75 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[26px] border border-[#6B5140]/20 bg-gradient-to-b from-[#FFFFFF] to-[#F7F1E8] shadow-[0_28px_70px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close catalogue request popup"
              className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-[#6B5140]/20 text-[#3D2B1F] flex items-center justify-center shadow-sm transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {submittedState ? (
              <div className="p-7 sm:p-8 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#6B5140]/12 border border-[#6B5140]/25 flex items-center justify-center text-[#6B5140]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B5140]">
                  Catalogue Request Sent
                </p>
                <h3
                  id="catalogue-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#3D2B1F]"
                >
                  Thank you, {submittedState.name}!
                </h3>
                <p className="mt-2.5 text-sm text-[#6B5140]/85 leading-relaxed">
                  Your request for{' '}
                  <strong className="text-[#3D2B1F]">{submittedState.catalogueTitle}</strong> (
                  {submittedState.category}) has been shared with our Architects World desk on
                  WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-6 w-full py-3 px-6 rounded-full bg-[#6B5140] text-white text-sm font-medium hover:bg-[#533D30] transition-colors"
                >
                  Browse More Catalogues
                </button>
              </div>
            ) : (
              <>
                {/* Selected Catalogue Preview Header */}
                <div className="relative h-36 w-full overflow-hidden bg-[#3B2A1F]">
                  <img
                    src={selectedCatalogue.image}
                    alt={selectedCatalogue.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#231914]/95 via-[#231914]/45 to-black/20" />
                  <div className="absolute bottom-3.5 left-5 right-12 text-white">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5EEDB]">
                      <Sparkles className="w-3 h-3" />
                      {selectedCatalogue.materialType} • {selectedCatalogue.code}
                    </span>
                    <h3
                      id="catalogue-modal-title"
                      className="mt-1 text-lg font-semibold leading-snug text-white"
                    >
                      {selectedCatalogue.title}
                    </h3>
                  </div>
                </div>

                {/* Name + Mobile Form */}
                <form onSubmit={handleSendToWhatsApp} noValidate className="p-6 sm:p-7 space-y-4">
                  <div>
                    <p className="text-xs text-[#6B5140]/85 leading-relaxed">
                      Enter your name and WhatsApp mobile number below to receive this catalogue
                      directly from our team.
                    </p>
                  </div>

                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="catalogue-company-field">Leave blank</label>
                    <input
                      id="catalogue-company-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={trap}
                      onChange={(e) => setTrap(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="catalogue-customer-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A3629] mb-1.5"
                    >
                      Your Full Name <span className="text-red-700">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#6B5140]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        ref={nameInputRef}
                        id="catalogue-customer-name"
                        type="text"
                        required
                        maxLength={60}
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Rohan Sharma"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#6B5140]/20 text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/40 focus:outline-none focus:border-[#6B5140] focus:ring-2 focus:ring-[#6B5140]/15 transition-all"
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="catalogue-mobile-number"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A3629] mb-1.5"
                    >
                      WhatsApp / Mobile Number <span className="text-red-700">*</span>
                    </label>
                    <div className="flex items-stretch rounded-xl bg-white border border-[#6B5140]/20 focus-within:border-[#6B5140] focus-within:ring-2 focus-within:ring-[#6B5140]/15 overflow-hidden transition-all">
                      <span className="inline-flex items-center gap-1.5 px-3.5 bg-[#F5EEDB]/60 border-r border-[#6B5140]/15 text-xs font-semibold text-[#4A3629] shrink-0">
                        <Phone className="w-3.5 h-3.5 text-[#6B5140]" />
                        +91
                      </span>
                      <input
                        id="catalogue-mobile-number"
                        type="tel"
                        inputMode="numeric"
                        required
                        maxLength={10}
                        autoComplete="tel-national"
                        value={mobileNumber}
                        onChange={(e) => {
                          const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setMobileNumber(onlyDigits);
                          if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                        }}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-3 bg-white text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/40 focus:outline-none"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.mobile}</p>
                    )}
                  </div>

                  {securityNotice && (
                    <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-900">
                      {securityNotice}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-full bg-[#6B5140] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(107,81,64,0.28)] hover:bg-[#533D30] active:scale-[0.99] transition-all"
                  >
                    Send on WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

