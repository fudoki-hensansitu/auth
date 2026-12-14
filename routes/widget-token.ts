import { defineHandler } from 'void';
import { personalOrganizationId, workos } from '../server/workos';

export const GET = defineHandler(async (c) => {
  const userId = c.get('current').user.id;
  const organizationId = await personalOrganizationId(userId);
  if (!organizationId) return c.json({ error: 'ログインし直してください' }, 409);
  const { token } = await workos().widgets.createToken({ organizationId, userId, scopes: ['widgets:user-api-keys:manage-self'] });
  return c.json({ token }, 200, { 'Cache-Control': 'no-store' });
});
