import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Phone, Sparkles, User, X } from 'lucide-react';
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
  const [selectedCatalogue, setSelectedCatalogue] = useState(null);

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState({});
  const [securityNotice, setSecurityNotice] = useState('');
  const [submittedState, setSubmittedState] = useState(null);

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
    if (activeFilter === 'All') return CATALOGUE_ITEMS;
    return CATALOGUE_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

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
        className="sticky top-0 z-0 h-[52vh] sm:h-[58vh] min-h-[360px] max-h-[540px] w-full overflow-hidden bg-[#3B2A1F] flex items-center justify-center"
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
            alt="Architects World Catalogues Banner"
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
            className="text-3xl sm:text-5xl lg:text-[60px] font-light tracking-[0.16em] text-white uppercase leading-tight"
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
        </div>
      </section>

      {/* 2. Clean Euro Pratik-Inspired Pure White Catalogue Gallery */}
      <section className="relative z-10 bg-white rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_60px_rgba(61,43,31,0.28)] py-14 sm:py-20">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Clean Centered Category Filter Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {CATALOGUE_FILTER_GROUPS.map((group) => {
              const active = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveFilter(group)}
                  className={`px-4 py-2 rounded-[6px] text-xs sm:text-[13px] font-normal tracking-[0.01em] transition-all duration-200 ${
                    active
                      ? 'bg-[#6B5140] text-white border border-[#6B5140] shadow-[0_6px_16px_rgba(107,81,64,0.22)]'
                      : 'bg-white text-[#3D2B1F] border border-[#6B5140]/25 hover:border-[#6B5140]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {/* Clean 4-Column 3D Catalogue Book Grid — Image + Name Only */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14 sm:gap-y-16">
            {filteredCatalogues.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openCatalogueModal(item)}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                {/* 3D Standing Hardcover Brochure Mockup */}
                <div
                  className="relative w-[200px] sm:w-[215px] aspect-[3/4.05] transition-transform duration-500 ease-out group-hover:-translate-y-2"
                  style={{ perspective: '1100px' }}
                >
                  {/* Soft Floor Drop Shadow */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3.5 left-5 right-3 h-6 rounded-[50%] bg-[#2B1D14]/25 blur-lg transition-all duration-500 group-hover:bg-[#2B1D14]/35 group-hover:blur-xl group-hover:scale-105"
                  />

                  {/* Tilted 3D Book Body */}
                  <div
                    className="relative w-full h-full transition-transform duration-500 ease-out [transform:rotateY(-18deg)_rotateX(2deg)] group-hover:[transform:rotateY(-8deg)_rotateX(1deg)]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Right-Side Thick Cream/White Page Stack */}
                    <div
                      aria-hidden="true"
                      className="absolute top-[5px] bottom-[5px] -right-[14px] w-[16px] rounded-r-[3px] border-y border-r border-[#D6CEC4]"
                      style={{
                        background:
                          'repeating-linear-gradient(90deg, #FBF9F6 0px, #FBF9F6 2px, #E6DFD6 2px, #E6DFD6 3.5px)',
                        transform: 'rotateY(78deg)',
                        transformOrigin: 'left center',
                        boxShadow: 'inset -3px 0 6px rgba(61,43,31,0.14)',
                      }}
                    />

                    {/* Dark Hardcover Back Lip Behind Pages */}
                    <div
                      aria-hidden="true"
                      className="absolute top-[2px] bottom-[2px] -right-[17px] w-[6px] rounded-r-[4px] bg-[#1F1713]"
                      style={{
                        transform: 'rotateY(78deg)',
                        transformOrigin: 'left center',
                      }}
                    />

                    {/* Front Printed Catalogue Cover */}
                    <div className="relative w-full h-full rounded-[6px] overflow-hidden bg-[#2D211B] shadow-[8px_14px_26px_rgba(35,24,18,0.28)] border border-white/15">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Subtle Editorial Cover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E140F]/90 via-[#1E140F]/18 to-[#1E140F]/45" />

                      {/* Spine crease highlight on left */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 via-white/15 to-transparent"
                      />

                      {/* Minimal Cover Branding & Title Printed on Cover */}
                      <div className="absolute top-3.5 left-4 right-3.5 flex items-center justify-between text-white/85">
                        <span className="text-[8.5px] font-semibold uppercase tracking-[0.2em]">
                          Architects World
                        </span>
                        <span className="text-[8px] tracking-[0.14em] text-[#F5EEDB]/85 uppercase">
                          {item.edition}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 text-left text-white">
                        <p className="text-[15px] font-medium leading-tight tracking-[0.01em] drop-shadow">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clean Centered Catalogue Name Only */}
                <h2 className="mt-7 text-[18px] sm:text-[19px] font-normal tracking-[-0.01em] text-[#3D2B1F] group-hover:text-[#6B5140] transition-colors">
                  {item.title}
                </h2>
              </button>
            ))}
          </div>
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
                  <strong className="text-[#3D2B1F]">{submittedState.catalogueTitle}</strong> has
                  been sent to our team on WhatsApp.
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
                {/* Selected Catalogue Header */}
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
                      {selectedCatalogue.materialType}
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
                  <p className="text-xs text-[#6B5140]/85 leading-relaxed">
                    Enter your name and WhatsApp mobile number below to receive this catalogue.
                  </p>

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
