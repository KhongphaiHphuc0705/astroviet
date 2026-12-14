import { z } from 'zod';

import { registry } from '../../../../docs/openapi.js';
import { problemDetailsSchema } from '../../../../shared/http/problem-details.js';
import { deleteAccountSchema } from '../schemas/delete-account.schema.js';

const problemContent = {
  'application/problem+json': { schema: problemDetailsSchema },
};

registry.registerPath({
  method: 'delete',
  path: '/api/v1/users/me',
  tags: ['Users'],
  summary: 'Permanently delete the current account',
  security: [{ bearerAuth: [] }],
  request: {
    body: { required: true, content: { 'application/json': { schema: deleteAccountSchema } } },
  },
  responses: {
    204: {
      description: 'Account and associated data deleted. Clears the refresh cookie.',
      headers: z.object({ 'Set-Cookie': z.string() }),
    },
    400: { description: 'MALFORMED_REQUEST', content: problemContent },
    401: { description: 'UNAUTHORIZED or TOKEN_EXPIRED', content: problemContent },
    403: { description: 'PASSWORD_CONFIRMATION_FAILED', content: problemContent },
    429: {
      description: 'RATE_LIMIT_EXCEEDED (5 attempts per 15 minutes per IP and per user)',
      headers: z.object({ 'Retry-After': z.string() }),
      content: problemContent,
    },
  },
});
