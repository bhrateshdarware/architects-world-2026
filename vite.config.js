import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const BASE_SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-DNS-Prefetch-Control': 'off',
};

const STRICT_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://api.fontshare.com",
  "font-src 'self' https://fonts.gstatic.com https://api.fontshare.com https://cdn.fontshare.com data:",
  "img-src 'self' data: blob:",
  'frame-src https://maps.google.com https://www.google.com',
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me",
].join('; ');

/**
 * Injects strict production Content-Security-Policy meta tag on build only
 * so Vite dev HMR remains unaffected while production builds lock down scripts and origins.
 */
function productionCspPlugin() {
  return {
    name: 'architects-world-production-csp',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      const cspMeta = `<meta http-equiv="Content-Security-Policy" content="${STRICT_CSP};" />`;
      return html.replace('<head>', `<head>\n    ${cspMeta}`);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), productionCspPlugin()],
  build: {
    sourcemap: false,
  },
  server: {
    cors: false,
    headers: BASE_SECURITY_HEADERS,
    fs: {
      strict: true,
    },
    watch: {
      // Ensures reliable live HMR inside hidden parent directories (e.g. .gemini) on macOS
      usePolling: true,
      interval: 250,
      ignored: ['**/node_modules/**', '**/dist/**'],
    },
  },
  preview: {
    cors: false,
    headers: {
      ...BASE_SECURITY_HEADERS,
      'Content-Security-Policy': `${STRICT_CSP}; frame-ancestors 'none';`,
    },
  },
});
