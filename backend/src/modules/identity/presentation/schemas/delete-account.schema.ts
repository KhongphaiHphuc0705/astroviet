import { z } from 'zod';

import '../../../../docs/openapi.js';

export const deleteAccountSchema = z
  .object({
    password: z
      .string()
      .min(1, 'Mật khẩu không được để trống')
      .refine(
        (value) => Buffer.byteLength(value, 'utf8') <= 72,
        'Mật khẩu quá dài (tối đa 72 byte)',
      ),
  })
  .openapi('DeleteAccountRequest');

export type DeleteAccountRequest = z.infer<typeof deleteAccountSchema>;
