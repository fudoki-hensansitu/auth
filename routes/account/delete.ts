import { defineHandler } from 'void';
import { clearSession, workos } from '../../server/workos';

export const POST = defineHandler(async (c) => {
  await workos().userManagement.deleteUser(c.get('current').user.id);
  clearSession(c);
  return c.redirect('/');
});
