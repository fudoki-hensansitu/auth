import { defineHandler } from 'void';
import { clearSession, currentUser, sameOrigin, workos } from '../server/workos';

export const POST = defineHandler(async (c) => {
  if (!sameOrigin(c)) return c.text('この頁から操作してください', 403);
  const current = await currentUser(c).catch(() => null);
  clearSession(c);
  if (!current) return c.redirect('/');
  return c.redirect(workos().userManagement.getLogoutUrl({ sessionId: current.sessionId, returnTo: new URL('/', c.req.url).toString() }));
});
