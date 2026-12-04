/**
 * Public site URL, used for metadata, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL to the live domain; on Vercel the production domain
 * is picked up automatically. No domain is hard-coded.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
