import type { SiteImage } from '@/constants/siteImages';
import { SITE_IMAGES } from '@/constants/siteImages';
import p5Kitchen1 from './project5/images/1_desktop.webp';
import p5Kitchen2 from './project5/images/2_desktop.webp';
import p6Kitchen1 from './project6/images/main_desktop.webp';
import p6Kitchen2 from './project6/images/3_desktop.webp';

/**
 * The extra, selling blocks a fixed-price service's landing page gets once it
 * is promoted on its own: the costly mistakes it prevents, real work, the
 * packages side by side, and a closing call. A service without an entry here
 * keeps the plain landing page.
 */

export interface LandingMistake {
  title: string;
  description: string;
}

export interface LandingPackage {
  name: string;
  amount: number;
  tagline: string;
  items: string[];
  recommended?: boolean;
  /** The WhatsApp message this package's button pre-fills. */
  orderMessage: string;
}

export interface BeforeAfterPair {
  before: string;
  after: string;
  caption: string;
}

export interface OfferLanding {
  /** The hero's headline, sharper than the service's title. */
  headline: string;
  hero: {
    eyebrow: string;
    watermark: string;
    priceNote: string;
    detailImage: SiteImage;
    /** What the client walks away with, in three short items. */
    deliverables: string[];
  };
  /** Which drawn showcase of the deliverables the page gets. */
  showcase?: 'kitchen';
  mistakes: { title: string; subtitle: string; items: LandingMistake[] };
  gallery: { title: string; subtitle: string; images: SiteImage[] };
  /** Shown only once Shiran supplies real before photos. */
  beforeAfter?: BeforeAfterPair[];
  packages: LandingPackage[];
  closing: { title: string; body: string };
}

const photo = (alt: string, src: string): SiteImage => ({ alt, sources: [[1200, src]] });

export const OFFER_LANDINGS: Record<string, OfferLanding> = {
  'kitchen-planning': {
    headline: 'תכנון מטבח לחיים שלכם, לא למלאי של הספק',
    hero: {
      eyebrow: 'תכנון מטבח · מחיר קבוע',
      watermark: 'מטבח',
      priceNote: 'פגישת תכנון של שעתיים. תכנון מלא עד החתימה: 5,500 ₪',
      detailImage: SITE_IMAGES.shiranKitchen,
      deliverables: ['תוכנית העמדה', 'חזית עם מידות', 'לוח חומרים'],
    },
    showcase: 'kitchen',
    mistakes: {
      title: '5 טעויות במטבח שמגלים רק אחרי ההתקנה',
      subtitle: 'כולן נראות קטנות על השרטוט. אף אחת לא קטנה כשמבשלים כל יום.',
      items: [
        { title: 'מעבר צר ליד האי', description: 'פחות מ-90 ס"מ בין האי לקיר, ושני אנשים כבר לא עוברים כשהמדיח פתוח.' },
        { title: 'אין איפה להניח', description: 'כיריים צמודות לקיר או למקרר, בלי משטח עבודה אמיתי לידן.' },
        { title: 'מקרר שחוסם', description: 'דלת שנפתחת לכיוון הלא נכון וחוסמת את המעבר או את המגירות.' },
        { title: 'שקעים ותאורה בדיעבד', description: 'בלי שקע לאי, בלי תאורה מעל המשטח, ומגלים את זה אחרי הטיח.' },
        { title: 'אחסון שנגמר', description: 'מזווה שנשכח, מגירות במקום הלא נכון, ואין איפה לשים את הסירים הגדולים.' },
      ],
    },
    gallery: {
      title: 'מטבחים שתכננתי',
      subtitle: 'כל מטבח מתוכנן מאפס, לפי המשפחה שגרה בו.',
      images: [
        SITE_IMAGES.kitchenIsland,
        photo('מטבח לבן עם אי ומקרר גדול בבית בבנימינה', p5Kitchen1),
        photo('מטבח בגווני אגוז עם חלון גדול לגינה', p6Kitchen1),
        photo('קיר כיור לבן עם מדפים פתוחים ווילון במבוק', p5Kitchen2),
        photo('משטח עבודה מול חלון פינתי עם נוף לעצים', p6Kitchen2),
      ],
    },
    packages: [
      {
        name: 'פגישת תכנון',
        amount: 1500,
        tagline: 'לכם יש כבר ספק, וצריך לדעת בדיוק מה לבקש ממנו.',
        items: [
          'פגישה של שעתיים, בזום או אצלכם',
          'סקיצת העמדה: כיור, כיריים, מקרר, אי ומזווה',
          'רשימת דגשים לחברת המטבחים',
          'מידות, מכשירים, נקודות חשמל ומים',
        ],
        orderMessage: 'היי שירן, ראיתי באתר את תכנון המטבח ואשמח לקבוע פגישת תכנון.',
      },
      {
        name: 'תכנון מלא',
        amount: 5500,
        tagline: 'רוצים שמישהי תחזיק את התהליך עד החתימה.',
        recommended: true,
        items: [
          'כל מה שבפגישת התכנון',
          'תוכנית וחזיתות עם מידות',
          'בחירת חזיתות, משטח, ידיות ותאורה',
          'פגישה אחת איתכם אצל ספק המטבחים',
          'בדיקת השרטוט של הספק לפני שחותמים',
        ],
        orderMessage: 'היי שירן, ראיתי באתר את תכנון המטבח ואשמח לשמוע על התכנון המלא.',
      },
    ],
    closing: {
      title: 'מטבח עולה עשרות אלפי שקלים. התכנון עולה חלק קטן מזה',
      body: 'ואם תמשיכו איתי לתכנון מלא של הבית, הסכום יורד מהמחיר.',
    },
  },
};

export const getOfferLanding = (slug: string): OfferLanding | undefined => OFFER_LANDINGS[slug];
