/**
 * Client-side defense-in-depth helpers: input sanitization, injection detection,
 * submission rate limiting, safe section IDs, and allowlisted external navigation.
 */

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const BIDI_SPOOF_RE = /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const SUSPICIOUS_PAYLOAD_RE =
  /<\s*\/?\s*(?:script|iframe|object|embed|svg|style|link|meta)\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(?:load|error|click|mouseover|focus)\s*=|\{\{[\s\S]*?\}\}|\$\{[\s\S]*?\}/i;

const STORAGE_KEY = 'aw_consultation_attempts_v1';
const COOLDOWN_MS = 15_000;
const WINDOW_MS = 10 * 60_000;
const MAX_REQUESTS_IN_WINDOW = 5;

let memoryAttempts = [];

/**
 * Removes ASCII control characters, zero-width/bidi spoofing characters,
 * and angle brackets while capping maximum length.
 */
export function sanitizeText(value, { maxLength = 500, preserveNewlines = false } = {}) {
  if (typeof value !== 'string') return '';
  let clean = value
    .replace(CONTROL_CHARS_RE, '')
    .replace(BIDI_SPOOF_RE, '')
    .replace(/[<>]/g, '');

  if (!preserveNewlines) {
    clean = clean.replace(/[\r\n]+/g, ' ');
  } else {
    clean = clean.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n');
  }

  return clean.slice(0, maxLength);
}

/**
 * Returns true if user-supplied text contains script/HTML/template injection patterns.
 */
export function hasSuspiciousPayload(value) {
  if (typeof value !== 'string') return false;
  return SUSPICIOUS_PAYLOAD_RE.test(value);
}

function readAttempts() {
  const now = Date.now();
  let stored = memoryAttempts;

  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) stored = parsed;
      }
    }
  } catch {
    // Fallback to in-memory tracking when sessionStorage is blocked
  }

  return stored.filter((ts) => typeof ts === 'number' && now - ts < WINDOW_MS);
}

function writeAttempts(attempts) {
  memoryAttempts = attempts;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
    }
  } catch {
    // Ignore storage write errors in restricted browsing modes
  }
}

/**
 * Checks whether a consultation submission is permitted under the cooldown and burst limit.
 */
export function checkSubmissionThrottle() {
  const now = Date.now();
  const recent = readAttempts();
  const latest = recent[recent.length - 1];

  if (latest && now - latest < COOLDOWN_MS) {
    const waitSec = Math.ceil((COOLDOWN_MS - (now - latest)) / 1000);
    return {
      allowed: false,
      reason: `Please wait ${waitSec} seconds before sending another consultation request.`,
    };
  }

  if (recent.length >= MAX_REQUESTS_IN_WINDOW) {
    return {
      allowed: false,
      reason: 'Submission limit reached. Please call or WhatsApp our showroom directly for urgent enquiries.',
    };
  }

  return { allowed: true, reason: '' };
}

/**
 * Records a successful consultation attempt for client-side throttling.
 */
export function recordSubmissionAttempt() {
  const recent = readAttempts();
  recent.push(Date.now());
  writeAttempts(recent);
}

/**
 * Opens an external URL only if it uses strict HTTPS and an allowlisted hostname.
 */
export function safeExternalOpen(url, allowedHosts = ['wa.me']) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    if (!allowedHosts.includes(parsed.hostname)) return false;
    window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
    return true;
  } catch {
    return false;
  }
}

/**
 * Validates DOM section identifiers before querying or pushing to URL hash.
 */
export function isSafeSectionId(sectionId) {
  return typeof sectionId === 'string' && /^[a-z0-9-]+$/i.test(sectionId);
}

