import { defineHandler } from 'void';
import { env } from 'void/env';
import { currentUser, SessionUnavailable, workos } from '../server/workos';

export const GET = defineHandler(async (c) => {
  const current = await currentUser(c).catch((e) => {
    if (e instanceof SessionUnavailable) return 'unavailable' as const;
    throw e;
  });
  if (current === 'unavailable') return c.json({ error: '時間をおいて試してください' }, 503);
  if (!current) return c.json({ error: 'ログインしてください' }, 401);
  const { token } = await workos().widgets.createToken({
    organizationId: env.WORKOS_DEVELOPERS_ORG_ID,
    userId: current.user.id,
    scopes: ['widgets:user-api-keys:manage-self'],
  });
  return c.json({ token }, 200, { 'Cache-Control': 'no-store' });
});
