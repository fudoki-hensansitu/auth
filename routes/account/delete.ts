import { defineHandler } from 'void';
import { clearSession, deleteAccount } from '../../server/workos';

export const POST = defineHandler(async (c) => {
  await deleteAccount(c.get('current').user.id);
  clearSession(c);
  return c.redirect('/');
});
