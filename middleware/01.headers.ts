import { defineMiddleware } from 'void';

export default defineMiddleware(async (c, next) => {
  await next();
  c.header('Content-Security-Policy', "frame-ancestors 'none'");
  c.header('X-Frame-Options', 'DENY');
});
