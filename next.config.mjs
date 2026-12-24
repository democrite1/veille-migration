import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/**
 * Security headers (audit S2). Every resource is served by the site itself
 * since the flags moved to public/flags, so the policy allows 'self' only.
 * 'unsafe-inline' stays for scripts and styles: Next.js inlines its hydration
 * data in <script> tags, and nonces would require rendering every page on
 * request instead of at build time; the profile bars also use inline widths.
 * The policy is not sent in development, where React Refresh needs eval.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Title and description always in <head> (lot 8). Since Next 15.2, pages
  // rendered on request (the filtered lists of parties and elections) stream
  // their metadata into <body> for clients not on its list of bots, where
  // some crawlers and Lighthouse do not look for it.
  htmlLimitedBots: /.*/,
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);
