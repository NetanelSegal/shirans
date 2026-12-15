import type { FaqItem } from '@/components/ui/Faq';

/**
 * The fixed-price services page (/consultations): small, clearly defined steps
 * a visitor can book on their own, before or instead of a full project.
 * Prices are Shiran's (December 2026), set against Israeli market price lists.
 */

export interface FixedPrice {
  amount: number;
  /** What this price buys when a service has more than one, e.g. "פריט גדול". */
  label?: string;
}

export interface FixedPriceService {
  id: string;
  title: string;
  /** One line: who this is for. */
  forWho: string;
  includes: string[];
  prices: FixedPrice[];
  /** Length or format, e.g. "שעה וחצי, בזום או אצלכם". */
  format: string;
  /** Extra line under the list, e.g. a discount or a cheaper variant. */
  note?: string;
}

export interface FixedPriceGroup {
  id: string;
  title: string;
  subtitle: string;
  services: FixedPriceService[];
}

export const FIXED_PRICE_GROUPS: FixedPriceGroup[] = [
  {
    id: 'before',
    title: 'לפני שמתחילים',
    subtitle: 'לפני שקונים מגרש, לפני שבוחרים כיוון, לפני שמגישים תוכנית.',
    services: [
      {
        id: 'consultation',
        title: 'פגישת ייעוץ',
        forWho: 'לכל מי שמתכנן בית, תוספת או שיפוץ ורוצה תשובות ברורות.',
        includes: [
          'שולחים מראש תוכנית, תמונות ו-3 שאלות שהכי בוערות לכם',
          'עוברים יחד על תכנון, חלוקת חללים, חומרים, תקציב וסדר עבודה',
          'סיכום של עמוד אחד אחרי הפגישה',
        ],
        prices: [{ amount: 750 }],
        format: 'שעה וחצי, בזום או אצלכם',
        note: 'פגישה נוספת: 500 ₪ לשעה.',
      },
      {
        id: 'plot-check',
        title: 'בדיקת מגרש לפני קנייה',
        forWho: 'מצאתם מגרש ועוד לא חתמתם? זה הזמן לבדוק אותו.',
        includes: [
          'בדיקת התב"ע וזכויות הבנייה: כמה מ"ר, קומות, קווי בניין, מרתף',
          'ביקור במגרש: שיפוע, גישה, כיווני שמש ומה עלול לעלות ביוקר',
          'סקיצה מהירה של הבית שנכנס במגרש',
          'סיכום בכתב עם המלצה ברורה, תוך 5 ימי עבודה',
        ],
        prices: [{ amount: 1900 }],
        format: 'כולל ביקור במגרש, בכל הארץ',
        note: 'בלי ביקור (בדיקה מהמשרד ושיחת זום): 950 ₪.',
      },
      {
        id: 'second-opinion',
        title: 'חוות דעת שנייה על תוכנית',
        forWho: 'יש לכם תוכנית ואתם לא בטוחים בה? לפני הגשה להיתר או לפני שמתחילים לבנות.',
        includes: [
          'בדיקת התוכנית: תנועה בבית, אור, אחסון, חדרים רטובים וממ"ד',
          'רשימה של עד 10 שיפורים, מסומנים "חובה" או "כדאי"',
          'שיחת זום של 45 דקות שעוברת על הרשימה',
        ],
        prices: [{ amount: 1200 }],
        format: 'מרחוק, תשובה תוך 3 ימי עבודה',
      },
    ],
  },
  {
    id: 'interior',
    title: 'תכנון פנים',
    subtitle: 'החלקים בבית שהכי קל לטעות בהם, ושהכי יקר לתקן.',
    services: [
      {
        id: 'kitchen',
        title: 'תכנון מטבח',
        forWho: 'לפני שהולכים לחברת המטבחים, כדי לדעת בדיוק מה מבקשים.',
        includes: [
          'פגישת תכנון: סקיצת העמדה של כיור, כיריים, מקרר, אי ומזווה, ורשימת דגשים לחברת המטבחים',
          'תכנון מלא: גם תוכנית וחזיתות עם מידות, בחירת חזיתות, משטח ותאורה, פגישה אצל הספק ובדיקת השרטוט שלו לפני שחותמים',
        ],
        prices: [
          { amount: 1500, label: 'פגישת תכנון' },
          { amount: 5500, label: 'תכנון מלא' },
        ],
        format: 'פגישת תכנון של שעתיים, או ליווי עד החתימה',
      },
      {
        id: 'carpentry',
        title: 'תכנון נגרות לפי פריט',
        forWho: 'ארונות, ספריות וקירות טלוויזיה שנראים כמו שתכננתם.',
        includes: [
          'בדיקת מידות, סקיצה ושרטוט לנגר עם מידות, חומרים, פרזול ותאורה',
          'סבב תיקונים אחד',
          'בדיקה של הצעת המחיר של הנגר',
        ],
        prices: [
          { amount: 1200, label: 'פריט קטן, עד 1.5 מ\'' },
          { amount: 2000, label: 'פריט גדול, 1.5 עד 5 מ\'' },
        ],
        format: 'פריט קטן: ארון אמבטיה, שידה, נישה. פריט גדול: ארון קיר, ספרייה, קיר טלוויזיה',
        note: '4 פריטים ומעלה: 15% הנחה.',
      },
      {
        id: 'bathroom',
        title: 'תכנון חדר רחצה',
        forWho: 'מקלחת, אסלה, כיור וארון, כל אחד במקום הנכון.',
        includes: [
          'העמדה: מקלחון, אסלה, כיור, ארון, ניקוז ושיפועים',
          'בחירת אריחים, כלים סניטריים ותאורה, עם רשימת קניות',
          'שרטוט לאינסטלטור ולרצף: גבהים, נקודות מים ונישות',
        ],
        prices: [{ amount: 2500 }],
        format: 'לחדר רחצה',
      },
      {
        id: 'lighting',
        title: 'תוכנית תאורה וחשמל',
        forWho: 'בשלב השלד, לפני שהחשמלאי מתחיל. אחרי זה כבר מאוחר.',
        includes: [
          'מיקום נקודות חשמל, מפסקים ותאורה בכל הבית',
          'סוגי גופי התאורה בכל חלל',
          'שרטוט מסודר לחשמלאי',
        ],
        prices: [{ amount: 3500 }],
        format: 'לבית פרטי',
      },
    ],
  },
  {
    id: 'choices',
    title: 'בחירות וחומרים',
    subtitle: 'כשצריך להחליט, ורוצים שמישהו שמבין יהיה לידכם.',
    services: [
      {
        id: 'facade',
        title: 'פגישת חזיתות וחומרי חוץ',
        forWho: 'כדי שהבית ייראה מבחוץ כמו שדמיינתם.',
        includes: [
          'בחירת חיפוי, טיח וצבעים',
          'אלומיניום, מעקות ופרגולה',
          'סיכום הבחירות אחרי הפגישה',
        ],
        prices: [{ amount: 1500 }],
        format: 'שעתיים',
      },
      {
        id: 'suppliers-day',
        title: 'יום ספקים',
        forWho: 'בונים עכשיו וצריכים לבחור ריצוף, חיפוי, כלים סניטריים ומטבח.',
        includes: [
          'שיחת הכנה: סגנון, תקציב ומה צריך לבחור',
          'סיור אצל 3 עד 4 ספקים ובחירות במקום',
          'טבלת סיכום: מה נבחר, דגם, מחיר וספק',
        ],
        prices: [{ amount: 2800 }],
        format: 'עד 5 שעות',
      },
    ],
  },
];

export const FIXED_PRICE_STEPS = [
  { title: 'בוחרים', text: 'מוצאים את השירות שמתאים לשלב שבו אתם נמצאים.' },
  { title: 'קובעים', text: 'לוחצים "להזמנה", ואני חוזרת אליכם לקבוע מועד ולשלוח לינק לתשלום.' },
  { title: 'נפגשים', text: 'בזום או אצלכם, בכל הארץ. יוצאים עם תשובות ותוכנית.' },
];

export const FIXED_PRICE_FAQ: FaqItem[] = [
  {
    question: 'אם נמשיך לפרויקט מלא, התשלום הולך לאיבוד?',
    answer: 'לא. אם ממשיכים יחד לתכנון מלא, הסכום ששילמתם יורד ממחיר הפרויקט.',
  },
  {
    question: 'אפשר לקחת כמה שירותים ביחד?',
    answer: 'כן. מי שלוקח 3 שירותים ומעלה מקבל 10% הנחה, ובנגרות יש 15% הנחה מ-4 פריטים.',
  },
  {
    question: 'את עובדת רק באזור מסוים?',
    answer: 'לא. אני עובדת בכל הארץ. רוב הפגישות אפשר לעשות בזום, וביקורים נקבעים מראש.',
  },
  {
    question: 'מה צריך להכין לפני הפגישה?',
    answer: 'תוכנית אם יש, תמונות של המקום, ורשימה קצרה של שאלות. אחרי ההזמנה אשלח לכם מה בדיוק להביא.',
  },
];

export function buildOrderMessage(service: FixedPriceService): string {
  return `היי שירן, ראיתי באתר את "${service.title}" ואשמח להזמין.`;
}
