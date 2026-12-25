import type { FaqItem } from '@/components/ui/Faq';
import type { LineIconName } from '@/components/ui/LineIcon';
import { buildWhatsAppHref } from '@/constants/contact';

/**
 * "בדיקת תוכנית לפני שמאשרים": a fixed-price review of a plan the client
 * already has. The terms (price, 48 hours, what is and isn't included, the
 * credit) are Shiran's own, from her brief of 25.12.2026. The page and the
 * build-time HTML (src/prerender) both read this file.
 */

export const PLAN_CHECK_PATH = '/plan-check';
export const PLAN_CHECK_PRICE = 790;

export const PLAN_CHECK_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, יש לי תוכנית ואשמח להזמין בדיקת תוכנית ב־790 ₪.',
);

export const planCheckHero = {
  name: 'בדיקת תוכנית לפני שמאשרים',
  title: 'על הנייר זה קו. בבית זה כבר קיר.',
  subtitle:
    'לא בטוחים שהקשיבו לכם, או שזה באמת יעבוד בשטח? אעבור על התוכנית שלכם, אסמן מה עובד ומה כדאי לתקן, ואחזיר אותה תוך 48 שעות מהתשלום ומקבלת החומר.',
  credit: 'ממשיכים איתי לתכנון מלא תוך 30 יום? הסכום מתקזז.',
};

/** The doubts that bring people here, in Shiran's words (25.12.2026), each with what the check does about it. */
export const PLAN_CHECK_DOUBTS = [
  {
    question: 'האדריכל שלכם לא ממש מקשיב לכם?',
    answer:
      'ביקשתם, הסברתם, וקיבלתם תשובה של "ככה עושים". תכתבו לי מה חשוב לכם, ואני אקרא את התוכנית דרך זה.',
  },
  {
    question: 'לא בטוחים שכל מה שרציתם נמצא בתוך הבית?',
    answer:
      'המזווה, פינת העבודה, המקום לעגלה. שלחו לי את רשימת הרצונות שלכם, ואסמן מה נכנס לתוכנית, מה נשכח ומה נכנס רק על הנייר.',
  },
  {
    question: 'לא סגורים שהכול תקני ובאמת יעבוד בשטח?',
    answer:
      'אבדוק מידות, מעברים, דלתות וריהוט, כמו שהם יהיו בבית אמיתי. ואם אראה משהו שצריך בדיקה של קונסטרוקטור או של הוועדה, אכתוב לכם את זה.',
  },
];

export type NoteKind = 'must' | 'issue' | 'works';

export const NOTE_KIND_LABEL: Record<NoteKind, string> = {
  must: 'חייבים לתקן',
  issue: 'בעייתי',
  works: 'עובד',
};

export interface PlanNote {
  title: string;
  text: string;
  /** The same note in a few words, for the summary sheet. */
  short: string;
  kind: NoteKind;
  /** Centre of the numbered marker on the drawing, in the drawing's centimetres. */
  x: number;
  y: number;
}

/** The notes on the sample plan, in the order of their numbers. The plan is drawn for this page; it is no client's home. */
export const PLAN_NOTES: PlanNote[] = [
  {
    title: 'המעבר ליד האי צר מדי',
    text: '75 ס"מ בין האי לארונות. כשהמדיח פתוח אי אפשר לעבור. לצמצם את האי ולהגיע ל־110.',
    short: 'להרחיב את המעבר ליד האי',
    kind: 'must',
    x: 285,
    y: 98,
  },
  {
    title: 'דלת הממ"ד חוסמת את המסדרון',
    text: 'המסדרון ברוחב 85 ס"מ, והדלת נפתחת לתוכו. להרחיב אותו או להזיז את הפתח.',
    short: 'להזיז את דלת הממ"ד',
    kind: 'must',
    x: 745,
    y: 424,
  },
  {
    title: 'החלון בצד הלא נכון',
    text: 'חדר ההורים נפתח לרחוב, והקיר שפונה לגינה אטום. להעביר את החלון לגינה.',
    short: 'להעביר את החלון של חדר ההורים',
    kind: 'must',
    x: 1170,
    y: 46,
  },
  {
    title: 'המיטה חוסמת את חלון הממ"ד',
    text: 'באזעקה צריך להגיע מהר לחלון ולסגור אותו, וכאן מטפסים בשבילו על המיטה. להעביר אותה לקיר הצדדי.',
    short: 'להזיז את המיטה מחלון הממ"ד',
    kind: 'issue',
    x: 815,
    y: 660,
  },
  {
    title: 'חדר ילדים בלי ריהוט',
    text: 'רוחב 2.40 נראה סביר, עד שמציירים ארון ומיטה ונשארים 90 ס"מ. לבדוק עם ריהוט במידות.',
    short: 'לצייר ריהוט בחדר הילדים',
    kind: 'issue',
    x: 1065,
    y: 700,
  },
  {
    title: 'הסלון פתוח לגינה',
    text: 'הסלון ופינת האוכל מקבלים אור ויציאה ישירה לחצר. את זה לא משנים.',
    short: 'הסלון ופינת האוכל פתוחים לגינה',
    kind: 'works',
    x: 330,
    y: 800,
  },
];

export const PLAN_CHECK_MOMENTS: { icon: LineIconName; title: string; text: string }[] = [
  {
    icon: 'drafting',
    title: 'לפני שמאשרים לאדריכל',
    text: 'קיבלתם תוכנית, משהו בה לא יושב לכם, ואתם לא בטוחים מה.',
  },
  {
    icon: 'document',
    title: 'לפני שמגישים להיתר',
    text: 'עכשיו עוד קל להזיז קיר או חלון. אחרי ההגשה זה כבר סיפור אחר.',
  },
  {
    icon: 'checklist',
    title: 'לפני שחותמים עם קבלן',
    text: 'כדאי שהתוכנית תהיה סגורה לפני שמתמחרים ומתחילים לבנות לפיה.',
  },
];

export const PLAN_CHECK_INCLUDED = [
  'התוכנית שלכם, עם הערות ממוספרות עליה',
  'סיכום קצר: מה עובד, מה בעייתי ומה חייבים לתקן',
  'שיחת טלפון או זום של 20 דקות',
];

export const PLAN_CHECK_EXCLUDED = [
  'שרטוט מחדש של התוכנית',
  'הגשה להיתר',
  'בדיקת תב"ע וזכויות בנייה',
  'קונסטרוקציה',
];

export const PLAN_CHECK_STEPS = [
  { title: 'שולחים לי את התוכנית', text: 'בוואטסאפ, עם רשימה של מה שביקשתם שיהיה בבית ומה מטריד אתכם.' },
  { title: 'משלמים מראש', text: '790 ₪, בביט או בהעברה.' },
  { title: 'מקבלים תשובה תוך 48 שעות', text: 'התוכנית המסומנת והסיכום, ואז שיחה של 20 דקות. שישי, שבת וחג לא נספרים.' },
];

export const planCheckAbout = {
  title: 'מי עוברת על התוכנית שלכם',
  body: [
    'אני שירן גלעד, אדריכלית ומעצבת פנים. כבר 10 שנים אני מתכננת בתים פרטיים ודירות יוקרה, ומלווה אותם מהתכנון ועד המפתח.',
    'אני קוראת תוכנית דרך היום שלכם: איפה מניחים את הקניות, מי עובר ליד מי במטבח, ולאן נפתחת הדלת בלילה. את מה שאני מוצאת אני כותבת לכם פשוט, בלי מונחים מקצועיים.',
  ],
};

export const PLAN_CHECK_FAQ: FaqItem[] = [
  {
    question: 'יש לי כבר אדריכל. זה לא מביך?',
    answer:
      'ממש לא. זו חוות דעת תכנונית נוספת, והיא לא מחליפה את מי שתכנן לכם. את ההערות אתם מקבלים אליכם, ומחליטים לבד מה לקחת מהן לאדריכל שלכם.',
  },
  {
    question: 'מה צריך לשלוח?',
    answer:
      'תוכנית עם מידות, עדיף כקובץ PDF. אם יש גם חזיתות, חתכים או תוכנית ריהוט, צרפו אותם. ותכתבו לי מי גר בבית, מה ביקשתם שיהיה בו ומה לא יושב לכם.',
  },
  {
    question: 'זה מתאים גם לתוספת או לשיפוץ?',
    answer: 'כן. הבדיקה מתאימה לתוכנית של בית פרטי, תוספת בנייה או שיפוץ.',
  },
  {
    question: 'הבדיקה כוללת זכויות בנייה או קונסטרוקציה?',
    answer:
      'לא. אני בודקת את התכנון עצמו: חלוקה, מעברים, ריהוט, אור ונוחות. בדיקת תב"ע וזכויות, קונסטרוקציה, שרטוט מחדש והגשה להיתר לא כלולים.',
  },
  {
    question: 'איך עובד הקיזוז?',
    answer: 'אם תמשיכו איתי לתכנון מלא תוך 30 יום, 790 השקלים ששילמתם יורדים ממחיר התכנון.',
  },
  {
    question: 'איך משלמים?',
    answer: 'מראש, בביט או בהעברה בנקאית. 48 השעות נספרות מהרגע שהתשלום והתוכנית הגיעו אליי. שישי, שבת וחג לא נספרים.',
  },
];

export const planCheckClosing = {
  title: 'התוכנית כבר אצלכם? שלחו לי אותה.',
  body: 'עדיף לגלות עכשיו שהמעבר צר, ולא כשהמטבח כבר מותקן.',
};
