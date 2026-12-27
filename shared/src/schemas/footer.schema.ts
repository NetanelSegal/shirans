import { z } from 'zod';

/**
 * The site's lead form. Only a name and a phone number are required: every
 * extra required field costs leads, and Shiran calls people back by phone.
 * The phone may be typed with dashes or spaces; it is stored as 10 digits.
 * Messages are in Hebrew because the form shows them as they are.
 */
export const footerFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'נא לכתוב שם (לפחות 2 אותיות)')
    .max(50, 'השם ארוך מדי'),
  phoneNumber: z
    .string()
    .transform((value) => value.replace(/\D/g, ''))
    .pipe(z.string().regex(/^0\d{9}$/, 'נא לכתוב מספר טלפון תקין (10 ספרות)')),
  email: z.union([z.literal(''), z.email('כתובת האימייל לא תקינה').max(50, 'כתובת האימייל ארוכה מדי')]).optional(),
  context: z.string().optional(),
});

export type FooterFormInput = z.input<typeof footerFormSchema>;
export type FooterFormOutput = z.output<typeof footerFormSchema>;

/**
 * The order form of the paid guides. Unlike the lead form, email is required:
 * Shiran wants a phone number and an email from every buyer (27.12.2026).
 */
export const orderFormSchema = footerFormSchema.pick({ name: true, phoneNumber: true }).extend({
  email: z.string().trim().min(1, 'נא לכתוב אימייל').pipe(z.email('כתובת האימייל לא תקינה').max(50, 'כתובת האימייל ארוכה מדי')),
  /** Marketing messages need their own yes; ordering is not one. */
  marketingConsent: z.boolean(),
});

export type OrderFormInput = z.input<typeof orderFormSchema>;
export type OrderFormOutput = z.output<typeof orderFormSchema>;
