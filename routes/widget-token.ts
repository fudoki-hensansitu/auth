import { defineHandler } from 'void';
import { env } from 'void/env';
import { workos } from '../server/workos';

export const GET = defineHandler(async (c) => {
  const { token } = await workos().widgets.createToken({
    organizationId: env.WORKOS_DEVELOPERS_ORG_ID,
    userId: c.get('current').user.id,
    scopes: ['widgets:user-api-keys:manage-self'],
  });
  return c.json({ token }, 200, { 'Cache-Control': 'no-store' });
});
