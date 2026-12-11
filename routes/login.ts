import { defineHandler } from 'void';
import { env } from 'void/env';
import { callbackUrl, issueState, workos } from '../server/workos';

export const GET = defineHandler((c) => {
  const url = workos().userManagement.getAuthorizationUrl({
    provider: 'authkit',
    clientId: env.WORKOS_CLIENT_ID,
    redirectUri: callbackUrl(c),
    state: issueState(c),
  });
  return c.redirect(url);
});
