import { defineHandler } from 'void';
import { clearSession, currentUser, workos } from '../server/workos';

export const POST = defineHandler(async (c) => {
  const current = await currentUser(c).catch(() => null);
  clearSession(c);
  if (!current) return c.redirect('/');
  return c.redirect(workos().userManagement.getLogoutUrl({ sessionId: current.sessionId, returnTo: new URL('/', c.req.url).toString() }));
});
