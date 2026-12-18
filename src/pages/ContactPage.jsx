import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, GALLERY_BANNER } from '../data/catalog';
import {
  checkSubmissionThrottle,
  hasSuspiciousPayload,
  recordSubmissionAttempt,
  safeExternalOpen,
  sanitizeText,
} from '../utils/security';

const BANNER_TITLE = 'CONTACT US';

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const FAKE_PHONES = new Set(['1234567890', '0123456789', '9876543210']);
const MIN_HUMAN_FILL_MS = 1200;

export default function ContactPage({ prefilledTopic }) {
  const safePrefill = sanitizeText(prefilledTopic || '', { maxLength: 140 });
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contactNumber: '',
    city: 'Indore',
    message: safePrefill ? `Interested in: ${safePrefill}\n` : '',
    trap: '',
  });
  const [errors, setErrors] = useState({});
  const [securityNotice, setSecurityNotice] = useState('');
  const [thankYouName, setThankYouName] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const heroRef = useRef(null);
  const formOpenedAtRef = useRef(Date.now());

  useEffect(() => {
    const cleanTopic = sanitizeText(prefilledTopic || '', { maxLength: 140 });
    if (cleanTopic) {
      setFormData((prev) => ({
        ...prev,
        message: `Interested in: ${cleanTopic}\n`,
      }));
    }
  }, [prefilledTopic]);

  useEffect(() => {
    if (!showThankYou) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setShowThankYou(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showThankYou]);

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

  const validateForm = () => {
    const nextErrors = {};
    const first = sanitizeText(formData.firstName, { maxLength: 40 }).trim();
    const last = sanitizeText(formData.lastName, { maxLength: 40 }).trim();
    const email = sanitizeText(formData.email, { maxLength: 120 }).trim();
    const phone = formData.contactNumber.replace(/\D/g, '').slice(0, 10);
    const city = sanitizeText(formData.city, { maxLength: 40 }).trim();
    const rawMsg = formData.message.trim();
    const msg = sanitizeText(rawMsg, { maxLength: 800, preserveNewlines: true }).trim();

    if (!/[a-zA-Z]{2,}/.test(first) || /(.)\1{3,}/i.test(first) || hasSuspiciousPayload(first)) {
      nextErrors.firstName = 'Enter a valid first name (letters only, min 2 characters).';
    }
    if (!/[a-zA-Z]{2,}/.test(last) || /(.)\1{3,}/i.test(last) || hasSuspiciousPayload(last)) {
      nextErrors.lastName = 'Enter a valid last name (letters only, min 2 characters).';
    }
    if (email && (!EMAIL_REGEX.test(email) || hasSuspiciousPayload(email))) {
      nextErrors.email = 'Enter a valid email address (e.g. name@domain.com) or leave it blank.';
    }
    if (!/^\d{10}$/.test(phone) || /^(\d)\1{9}$/.test(phone) || FAKE_PHONES.has(phone)) {
      nextErrors.contactNumber = 'Enter a valid 10-digit mobile number.';
    }
    if (!/[a-zA-Z]{2,}/.test(city) || /(.)\1{3,}/i.test(city) || hasSuspiciousPayload(city)) {
      nextErrors.city = 'Enter a valid city name.';
    }
    if (hasSuspiciousPayload(rawMsg)) {
      nextErrors.message = 'Scripts, HTML tags, or unsafe expressions are not permitted.';
    } else if (msg.length < 10) {
      nextErrors.message = 'Please enter at least 10 characters describing your requirement.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const first = sanitizeText(formData.firstName, { maxLength: 40 }).trim();
    const last = sanitizeText(formData.lastName, { maxLength: 40 }).trim();
    const email = sanitizeText(formData.email, { maxLength: 120 }).trim();
    const phone = formData.contactNumber.replace(/\D/g, '').slice(0, 10);
    const city = sanitizeText(formData.city, { maxLength: 40 }).trim();
    const msg = sanitizeText(formData.message, { maxLength: 800, preserveNewlines: true }).trim();

    const text = [
      `*New Consultation Request — ${BUSINESS_INFO.brandName}*`,
      `Name: ${first} ${last}`,
      email ? `Email: ${email}` : null,
      `Phone: +91 ${phone}`,
      `Project City: ${city}`,
      `Requirements:\n${msg}`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSecurityNotice('');

    if (formData.trap || Date.now() - formOpenedAtRef.current < MIN_HUMAN_FILL_MS) {
      return;
    }

    const throttle = checkSubmissionThrottle();
    if (!throttle.allowed) {
      setSecurityNotice(throttle.reason);
      return;
    }

    if (!validateForm()) return;

    const fullName = `${sanitizeText(formData.firstName, { maxLength: 40 }).trim()} ${sanitizeText(
      formData.lastName,
      { maxLength: 40 }
    ).trim()}`;
    const opened = safeExternalOpen(buildWhatsAppUrl(), ['wa.me']);
    if (!opened) return;

    recordSubmissionAttempt();
    formOpenedAtRef.current = Date.now();
    setThankYouName(fullName);
    setShowThankYou(true);
    setErrors({});
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      contactNumber: '',
      city: 'Indore',
      message: '',
      trap: '',
    });
  };

  const placeQuery = encodeURIComponent(
    'Architects World, 6-A Sneh Nagar, Indore, Madhya Pradesh 452001'
  );
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${placeQuery}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${placeQuery}&t=&z=18&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative bg-[#3B2A1F]">
      {/* 1. Full-Bleed Sticky Architectural Header Banner */}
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
            alt="Contact Architects World Showroom Banner"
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
            Indore Showroom • Pan-India Consultation
          </p>
        </div>
      </section>

      {/* 2. Overlapping Solid White Content Sheet */}
      <div className="relative z-10 bg-white rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_60px_rgba(61,43,31,0.28)] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto space-y-12 sm:space-y-16">
          {/* Intro Heading */}
          <div className="max-w-[780px] mx-auto text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.02em] leading-[1.15] text-[#3D2B1F]">
              Let’s Specify{' '}
              <span className="text-[#6B5140] font-semibold">Your Next Space</span>
            </h2>
            <p className="text-sm sm:text-base text-[#6B5140]/85 leading-relaxed">
              {BUSINESS_INFO.serviceReach}
            </p>
          </div>

          {/* Aligned 3-Block Grid: Left Column (Form + Compact Map below) & Right Column (Showroom Card) */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Consultation Form + Map Interface fitted right below */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="rounded-[20px] bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] border border-[#6B5140]/20 p-6 sm:p-8 shadow-[0_12px_32px_rgba(107,81,64,0.08)]">
                <form noValidate onSubmit={handleSubmit} className="relative space-y-4">
                  <input
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.trap}
                    onChange={(e) => setFormData({ ...formData, trap: e.target.value })}
                    className="absolute -left-[9999px] w-px h-px opacity-0 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#4A3629] mb-1.5">
                        First Name*
                      </label>
                      <input
                        required
                        type="text"
                        maxLength={40}
                        value={formData.firstName}
                        onChange={(e) => {
                          const clean = e.target.value.replace(/[^a-zA-Z\s.'-]/g, '');
                          setFormData({ ...formData, firstName: clean });
                          if (errors.firstName) setErrors({ ...errors, firstName: '' });
                        }}
                        placeholder="First Name"
                        className={`w-full px-4 py-3 rounded-[10px] bg-[#FBF8F4] border text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none focus:ring-2 focus:ring-[#6B5140]/30 ${
                          errors.firstName ? 'border-red-600' : 'border-[#6B5140]/20'
                        }`}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs text-red-700">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A3629] mb-1.5">
                        Last Name*
                      </label>
                      <input
                        required
                        type="text"
                        maxLength={40}
                        value={formData.lastName}
                        onChange={(e) => {
                          const clean = e.target.value.replace(/[^a-zA-Z\s.'-]/g, '');
                          setFormData({ ...formData, lastName: clean });
                          if (errors.lastName) setErrors({ ...errors, lastName: '' });
                        }}
                        placeholder="Last Name"
                        className={`w-full px-4 py-3 rounded-[10px] bg-[#FBF8F4] border text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none focus:ring-2 focus:ring-[#6B5140]/30 ${
                          errors.lastName ? 'border-red-600' : 'border-[#6B5140]/20'
                        }`}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs text-red-700">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#4A3629] mb-1.5">
                        Email <span className="text-xs font-normal text-[#6B5140]/70">(Optional)</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value.replace(/\s/g, '') });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="you@studio.in (optional)"
                        className={`w-full px-4 py-3 rounded-[10px] bg-[#FBF8F4] border text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none focus:ring-2 focus:ring-[#6B5140]/30 ${
                          errors.email ? 'border-red-600' : 'border-[#6B5140]/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A3629] mb-1.5">
                        Contact Number*
                      </label>
                      <div
                        className={`flex items-center rounded-[10px] bg-[#FBF8F4] border overflow-hidden focus-within:ring-2 focus-within:ring-[#6B5140]/30 ${
                          errors.contactNumber ? 'border-red-600' : 'border-[#6B5140]/20'
                        }`}
                      >
                        <span className="pl-3.5 pr-2 text-xs font-semibold text-[#6B5140] select-none">
                          +91
                        </span>
                        <input
                          required
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={formData.contactNumber}
                          onChange={(e) => {
                            const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setFormData({ ...formData, contactNumber: digitsOnly });
                            if (errors.contactNumber) setErrors({ ...errors, contactNumber: '' });
                          }}
                          placeholder="10-digit number"
                          className="w-full pr-4 py-3 bg-transparent text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none"
                        />
                      </div>
                      {errors.contactNumber && (
                        <p className="mt-1 text-xs text-red-700">{errors.contactNumber}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A3629] mb-1.5">
                        Project City*
                      </label>
                      <input
                        required
                        type="text"
                        maxLength={40}
                        value={formData.city}
                        onChange={(e) => {
                          const clean = e.target.value.replace(/[^a-zA-Z\s.-]/g, '');
                          setFormData({ ...formData, city: clean });
                          if (errors.city) setErrors({ ...errors, city: '' });
                        }}
                        placeholder="Indore"
                        className={`w-full px-4 py-3 rounded-[10px] bg-[#FBF8F4] border text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none focus:ring-2 focus:ring-[#6B5140]/30 ${
                          errors.city ? 'border-red-600' : 'border-[#6B5140]/20'
                        }`}
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#4A3629] mb-1.5">
                      Material Requirements &amp; Message*
                    </label>
                    <textarea
                      required
                      rows={4}
                      maxLength={800}
                      value={formData.message}
                      onChange={(e) => {
                        const clean = sanitizeText(e.target.value, {
                          maxLength: 800,
                          preserveNewlines: true,
                        });
                        setFormData({ ...formData, message: clean });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Share your required material categories, partner brands, thickness, or site location..."
                      className={`w-full px-4 py-3 rounded-[10px] bg-[#FBF8F4] border text-sm text-[#3D2B1F] placeholder:text-[#6B5140]/45 focus:outline-none focus:ring-2 focus:ring-[#6B5140]/30 ${
                        errors.message ? 'border-red-600' : 'border-[#6B5140]/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  {securityNotice && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-[10px] px-3.5 py-2.5"
                    >
                      {securityNotice}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-gradient-to-r from-[#6B5140] to-[#4A3629] text-[#F1EAE0] text-sm font-medium hover:from-[#5B4435] hover:to-[#3D2B1F] transition-all shadow-[0_8px_22px_rgba(107,81,64,0.25)]"
                  >
                    <span>Send Consultation Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Compact Map Interface aligned right below Consultation Request */}
              <div className="flex-1 flex flex-col rounded-[20px] bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] border border-[#6B5140]/20 overflow-hidden shadow-[0_10px_28px_rgba(107,81,64,0.08)]">
                <div className="px-5 py-3.5 border-b border-[#6B5140]/15 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A3629]">
                      <MapPin className="w-3.5 h-3.5 text-[#6B5140] shrink-0" />
                      <span className="truncate">Showroom Map</span>
                    </div>
                  </div>
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B5140] hover:text-[#3D2B1F] hover:underline shrink-0"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="relative flex-1 min-h-[210px] w-full bg-[#F5EEDB]">
                  <iframe
                    title="Architects World Indore Showroom Map"
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Right Rich Espresso Gradient Showroom Concierge Card */}
            <div className="lg:col-span-5 rounded-[20px] bg-gradient-to-br from-[#6B5140] via-[#533D2F] to-[#3B2A1F] text-[#F1EAE0] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_50px_rgba(61,43,31,0.22)]">
              <div className="space-y-2.5">
                <h3 className="text-2xl sm:text-3xl font-bold leading-tight text-[#FAF6F0]">
                  {BUSINESS_INFO.brandName}
                </h3>
                <p className="text-sm text-[#F5EEDB]/80 leading-relaxed">{BUSINESS_INFO.tagline}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="rounded-[12px] bg-[#F1EAE0]/[0.08] border border-[#F5EEDB]/20 p-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F5EEDB] shrink-0 mt-1" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#F5EEDB]/65">
                      Showroom Address
                    </div>
                    <div className="text-[#FAF6F0] mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.address}
                    </div>
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="rounded-[12px] bg-[#F1EAE0]/[0.08] border border-[#F5EEDB]/20 p-4 flex items-center gap-3 hover:bg-[#F1EAE0]/[0.14] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F5EEDB] shrink-0" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#F5EEDB]/65">
                      Direct Phone
                    </div>
                    <div className="text-[#FAF6F0] font-medium mt-0.5">{BUSINESS_INFO.phone}</div>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.emailHref}
                  className="rounded-[12px] bg-[#F1EAE0]/[0.08] border border-[#F5EEDB]/20 p-4 flex items-center gap-3 hover:bg-[#F1EAE0]/[0.14] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F5EEDB] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#F5EEDB]/65">
                      Official Email
                    </div>
                    <div className="text-[#FAF6F0] font-medium mt-0.5 break-all">
                      {BUSINESS_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="rounded-[12px] bg-[#F1EAE0]/[0.08] border border-[#F5EEDB]/20 p-4 flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#F5EEDB] shrink-0" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#F5EEDB]/65">
                      Service Reach
                    </div>
                    <div className="text-[#FAF6F0]/90 text-xs sm:text-sm mt-0.5">
                      Showroom Visits in Indore &amp; Material Dispatch Across India
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F5EEDB]/20 flex items-center justify-between text-xs text-[#F5EEDB]/70">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#F5EEDB]" />
                  <span>Registered GSTIN</span>
                </span>
                <span className="font-mono text-[#FAF6F0] font-semibold">{BUSINESS_INFO.gstin}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Thank You Popup Modal */}
      {showThankYou && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowThankYou(false)}
          className="fixed inset-0 z-[70] bg-[#3B2A1F]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="ep-card-enter relative max-w-md w-full rounded-[20px] bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] border border-[#6B5140]/25 p-7 sm:p-8 text-center shadow-[0_24px_60px_rgba(61,43,31,0.28)] space-y-4"
          >
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              aria-label="Close popup"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F5EEDB] text-[#6B5140] hover:text-[#3D2B1F] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-14 h-14 mx-auto rounded-full bg-[#6B5140]/15 text-[#6B5140] flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#3D2B1F]">Thank You!</h3>
            <p className="text-sm sm:text-base text-[#6B5140]/90 leading-relaxed">
              Thank you{thankYouName ? `, ${thankYouName}` : ''}! Your consultation request has been
              received by{' '}
              <span className="font-semibold text-[#3D2B1F]">{BUSINESS_INFO.brandName}</span>. Our
              team will connect with you shortly.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                className="px-6 py-2.5 rounded-[10px] bg-gradient-to-r from-[#6B5140] to-[#4A3629] text-[#F1EAE0] text-sm font-medium hover:from-[#5B4435] hover:to-[#3D2B1F] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
