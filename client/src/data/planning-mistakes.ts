import type { FaqItem } from '@/components/ui/Faq';
import { PHONE_DISPLAY, buildWhatsAppHref } from '@/constants/contact';

/**
 * "טעויות בתכנון בית פרטי שעולות כסף": Shiran's paid digital guide (PDF, 20
 * pages). Price, audience and chapters are from her brief of 27.12.2026. The
 * PDF itself is not in the repo or on the site: she sends it to buyers on
 * WhatsApp. The page and the build-time HTML (src/prerender) both read this file.
 */

export const PLANNING_MISTAKES_PATH = '/planning-mistakes';
export const PLANNING_MISTAKES_PRICE = 59;

export const PLANNING_MISTAKES_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, אשמח להזמין את המדריך "טעויות בתכנון בית פרטי שעולות כסף" ב־59 ₪.',
);

/** Sent after paying in Bit, so Shiran can match the payment and send the PDF. */
export const PLANNING_MISTAKES_PAID_HREF = buildWhatsAppHref(
  'היי שירן, העברתי 59 ₪ בביט עבור המדריך "טעויות בתכנון בית פרטי שעולות כסף". אשמח לקבל אותו. שם המשלם/ת: ',
);

/** Where the "pay in Bit" buttons jump to: the ordering steps. */
export const PLANNING_MISTAKES_PAY_ID = 'planning-mistakes-pay';

export const planningMistakesHero = {
  name: 'המדריך: טעויות בתכנון בית פרטי שעולות כסף',
  questions: [
    'בתוכנית הכול נכנס. גם בחיים?',
    'הממ״ד שלנו יהפוך למחסן?',
    'ואיפה נשים את השואב?',
    'ומה אם נתחרט אחרי היציקה?',
  ],
  subtitle: 'על הנייר מוחקים קו. בבית הבנוי שוברים קיר. תשע טעויות שכדאי למצוא בתוכנית שלכם, לפני שמאשרים אותה.',
};

/** What families ask themselves before they approve a plan, and Shiran's answer under each. */
export const PLANNING_MISTAKES_QUESTIONS = [
  {
    question: 'איך יודעים שהרהיטים ייכנסו?',
    answer: 'מציירים אותם במידות אמיתיות, עם דלתות פתוחות. במדריך יש דף מידות שלוקחים לכל פגישה.',
  },
  { question: 'כמה מקום צריך ליד האי?', answer: 'כשהמדיח פתוח, יותר ממה שנראה בתוכנית. יש שרטוט וטבלה.' },
  { question: 'מי בכלל יישן בממ״ד?', answer: 'חדר צר וחשוך יהפוך למחסן. באותם 9 מטר אפשר לקבל חדר טוב.' },
  { question: 'למה בסלון של חברים רותח?', answer: 'שמש ממערב נכנסת מתחת לגגון. עוצרים אותה בחוץ, ומתכננים את זה מראש.' },
  { question: 'על מה אפשר לוותר?', answer: 'חמישה פרטים שמייקרים את הבנייה בשקט, ומה לשאול על כל אחד.' },
];

/** The sample bedroom the visitor furnishes, in cm. The same room as on page 3 of the guide. */
export const SAMPLE_ROOM = { width: 350, depth: 320, bed: { width: 160, depth: 210 }, wardrobe: { width: 260, depth: 60, doors: 5 } };

export const PLANNING_MISTAKES_CHAPTERS = [
  { title: 'תוכנית בלי רהיטים', text: 'איך חדר ענק נגמר ב־50 ס״מ ליד המיטה.' },
  { title: 'מטבח שאי אפשר לעבור בו', text: 'כמה להשאיר ליד האי ומאחורי הכיסאות.' },
  { title: 'ממ״ד שאף אחד לא רוצה', text: 'מה החוק קובע, ואיך מקבלים ממנו חדר.' },
  { title: 'חלון שינה בצד הלא נכון', text: 'שמש, רעש, שכנים ורוח.' },
  { title: 'חלל פתוח בלי מקום לספה', text: 'קודם הקיר של הטלוויזיה, אחר כך הזכוכית.' },
  { title: 'מדרגות שנזכרו בהן בסוף', text: 'חשבון של דקה שמראה כמה מקום הן לוקחות.' },
  { title: 'שמש ישר לתוך הסלון', text: 'איזו הצללה עובדת, ובאיזה כיוון.' },
  { title: 'אין איפה לשים כלום', text: 'כביסה, שואב, מזוודות ונעליים, עם מידות.' },
  { title: 'פרטים שמייקרים את הבית', text: 'מה עולה אותו שינוי לפני הבנייה ואחריה.' },
];

export const PLANNING_MISTAKES_INCLUDED = [
  '20 עמודים, קצר וברור, נוח גם בטלפון',
  'בכל פרק: הטעות, למה היא עולה כסף, דוגמה ומה לעשות במקום',
  'שרטוטים וטבלאות מידות שלוקחים לפגישה עם האדריכל',
  'צ׳ק־ליסט אחד מסכם להדפסה',
  'גם גרסה להדפסה, על רקע לבן',
];

/** Shown under the price, before anyone orders. The full wording is on page 19 of the guide. */
export const PLANNING_MISTAKES_DISCLAIMER =
  'המדריך הוא מידע כללי, ולא תכנון או ייעוץ לבית מסוים. המחירים בו הם סדרי גודל ולא הצעת מחיר. ההחלטות והאחריות עליהן הן שלכם, ולפני שמאשרים בודקים עם אנשי המקצוע שלכם.';

/** Payment is a manual Bit transfer to Shiran's phone; there is no payment provider behind it. */
export const PLANNING_MISTAKES_STEPS = [
  { title: 'מעבירים 59 ₪ בביט', text: `פותחים את ביט ומעבירים למספר ${PHONE_DISPLAY}, שירן גלעד.` },
  { title: 'כותבים לי ששילמתם', text: 'לוחצים על הכפתור. ההודעה כבר כתובה, רק מוסיפים שם.' },
  { title: 'מקבלים את המדריך', text: 'אני שולחת לכם את ה־PDF לוואטסאפ. פותחים אותו ליד התוכנית ומתחילים לבדוק.' },
];

export const planningMistakesAbout = {
  title: 'מי כתבה את המדריך',
  short: 'אדריכלית ומעצבת פנים. מתכננת בתים פרטיים ודירות יוקרה, ומלווה משפחות מהתכנון ועד המפתח.',
};

export const PLANNING_MISTAKES_FAQ: FaqItem[] = [
  {
    question: 'למי המדריך מתאים?',
    answer: 'למשפחות שמתכננות בית פרטי ועוד לא אישרו את התוכנית הסופית. לא צריך לדעת לקרוא תוכניות.',
  },
  {
    question: 'כבר יש לנו אדריכל. צריך את זה?',
    answer: 'כן. המדריך לא מחליף את האדריכל שלכם. הוא עוזר לכם להגיע לפגישה עם השאלות הנכונות ולהבין את התשובות.',
  },
  {
    question: 'כבר התחלנו לבנות. זה עדיין רלוונטי?',
    answer: 'חלק ממנו כן, למשל חשמל, נגרות, הצללה ואחסון. אבל הוא עוזר הכי הרבה לפני שמאשרים את התוכנית.',
  },
  {
    question: 'הדוגמאות והמחירים אמיתיים?',
    answer: 'הדוגמאות נכתבו להמחשה, וכך הן גם מסומנות. התקנות נבדקו בדצמבר 2026. המחירים הם טווחים ממחירונים שפורסמו ברשת, והמקורות רשומים בסוף המדריך. מחירים משתנים, ולכן מבקשים הצעה לבית שלכם.',
  },
  {
    question: 'איך מקבלים אותו?',
    answer: 'מעבירים 59 ₪ בביט וכותבים לי בוואטסאפ, ואני שולחת לכם את המדריך כקובץ PDF, בגרסה לטלפון ובגרסה להדפסה. אין לכם ביט? כתבו לי ואשלח פרטים להעברה בנקאית.',
  },
  {
    question: 'אפשר שתעברי על התוכנית שלנו?',
    answer: 'כן. זה שירות נפרד, בדיקת תוכנית לפני שמאשרים, ב־790 ₪. כתבו לי בוואטסאפ ואסביר.',
  },
];

export const planningMistakesClosing = { lines: ['קודם מוחקים.', 'אחר כך יוצקים.'] };
