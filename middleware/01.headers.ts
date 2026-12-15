import { defineMiddleware } from 'void';

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.workoscdn.com https://cdn.workos.com",
  "connect-src 'self' https://api.workos.com",
  "font-src 'self' data:",
  "form-action 'self' https://api.workos.com",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
].join('; ');

export default defineMiddleware(async (c, next) => {
  await next();
  c.header('Content-Security-Policy', import.meta.env.DEV ? "frame-ancestors 'none'" : CSP);
  c.header('X-Frame-Options', 'DENY');
  c.header('X-Robots-Tag', 'noindex, nofollow');
});
