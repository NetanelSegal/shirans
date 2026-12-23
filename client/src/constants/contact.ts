import type { LineIconName } from '@/components/ui/LineIcon';

/**
 * How to reach Shiran — the one list the contact page, the contact band, the
 * footer and the calculator result all read, so a number or a handle changes in
 * one place.
 */

/** 052-5174443 in the international form WhatsApp expects. */
const WHATSAPP_NUMBER = '972525174443';

export const PHONE_DISPLAY = '052-5174443';
export const PHONE_HREF = 'tel:0525174443';
export const EMAIL = 'Studioimpact.shiran@gmail.com';

/**
 * Where Shiran works, shown in the footer and on the contact page. Approved by
 * Shiran on 2026-12-20 for local search (Harish, the Sharon, Emek Hefer) while
 * keeping the whole country. Matches AREA_SERVED in lib/structuredData.ts.
 */
export const SERVICE_AREA_LINE = 'המשרד בחריש · ליווי צמוד באזור השרון ועמק חפר · עבודה בכל הארץ';

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** The WhatsApp link for buttons that aren't tied to one page's context. */
export const WHATSAPP_HREF = buildWhatsAppHref(
  'היי שירן, הגעתי מהאתר ואשמח לשמוע פרטים על תכנון הבית שלי.',
);

export interface ContactChannel {
  icon: LineIconName;
  label: string;
  href: string;
  /** Screen-reader name when the visible label alone is ambiguous. */
  ariaLabel?: string;
  external?: boolean;
}

export const SOCIAL_CHANNELS: ContactChannel[] = [
  {
    icon: 'facebook',
    label: 'Shiran_gilad',
    href: 'https://www.facebook.com/shiran.gilad.94',
    ariaLabel: 'שירן גלעד בפייסבוק',
    external: true,
  },
  {
    icon: 'instagram',
    label: 'Shiran_gilad',
    href: 'https://www.instagram.com/shiran_gilad/',
    ariaLabel: 'שירן גלעד באינסטגרם',
    external: true,
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  { icon: 'phone', label: PHONE_DISPLAY, href: PHONE_HREF, ariaLabel: `התקשרו ${PHONE_DISPLAY}` },
  { icon: 'mail', label: EMAIL, href: `mailto:${EMAIL}` },
  ...SOCIAL_CHANNELS,
];
