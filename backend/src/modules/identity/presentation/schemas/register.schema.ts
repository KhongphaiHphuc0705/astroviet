import { z } from 'zod';

export const registerSchema = z
  .object({
    email: z.string().trim().toLowerCase().email('Email không hợp lệ'),
    password: z
      .string()
      .min(8, 'Mật khẩu phải có ít nhất 8 ký tự')
      .max(72, 'Mật khẩu quá dài (tối đa 72 ký tự)')
      .regex(/\d/, 'Mật khẩu phải có ít nhất 1 chữ số')
      .refine((pw) => Buffer.byteLength(pw, 'utf8') <= 72, 'Mật khẩu quá dài (tối đa 72 byte)'),
    displayName: z.string().min(1).max(100).optional(),
    termsAccepted: z.boolean().optional(),
    termsVersion: z.string().min(1).max(64).optional(),
    birthDataConsent: z.boolean().optional(),
    privacyVersion: z.string().min(1).max(64).optional(),
  })
  .openapi('RegisterRequest');

export type RegisterRequest = z.infer<typeof registerSchema>;
