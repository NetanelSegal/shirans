import type { FaqItem } from '@/components/ui/Faq';
import { PHONE_DISPLAY, buildWhatsAppHref } from '@/constants/contact';

/**
 * "מה לבדוק בתוכנית לפני שמאשרים אותה": Shiran's paid checklist (PDF, 5 pages).
 * Name, price and length are from her message of 27.12.2026. The PDF itself is
 * not in the repo or on the site: she sends it to buyers on WhatsApp. The page
 * and the build-time HTML (src/prerender) both read this file.
 */

export const PLAN_CHECKLIST_PATH = '/checklist';
export const PLAN_CHECKLIST_PRICE = 39;

export const PLAN_CHECKLIST_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, אשמח להזמין את הצ׳ק־ליסט "מה לבדוק בתוכנית לפני שמאשרים" ב־39 ₪.',
);

/** Sent after paying in Bit, so Shiran can match the payment and send the PDF. */
export const PLAN_CHECKLIST_PAID_HREF = buildWhatsAppHref(
  'היי שירן, העברתי 39 ₪ בביט עבור הצ׳ק־ליסט "מה לבדוק בתוכנית לפני שמאשרים". אשמח לקבל אותו. שם המשלם/ת: ',
);

/** Where the "pay in Bit" buttons jump to: the ordering steps. */
export const PLAN_CHECKLIST_PAY_ID = 'plan-checklist-pay';

export const planChecklistHero = {
  name: 'צ׳ק־ליסט: מה לבדוק בתוכנית לפני שמאשרים',
  questions: [
    'מבקשים מכם לאשר את התוכנית?',
    'הרהיטים שלנו בכלל ייכנסו?',
    'שכחנו משהו?',
    'ומה אם נתחרט אחרי היציקה?',
  ],
  subtitle: '35 בדיקות לבית פרטי, בחמישה עמודים. פותחים את התוכנית, מסמנים מה סגור ומה לתקן, ומגיעים לפגישה עם רשימה.',
};

/** What families ask themselves before they approve a plan, and Shiran's answer under each. */
export const PLAN_CHECKLIST_QUESTIONS = [
  {
    question: 'אנחנו לא מבינים בתוכניות. נסתדר?',
    answer: 'כן. כל בדיקה היא שורה אחת, במילים רגילות. לא בטוחים? מסמנים "לתקן" ושואלים.',
  },
  { question: 'איך יודעים שהרהיטים ייכנסו?', answer: 'בודקים שהם מצוירים במידות אמיתיות, ושנשאר מקום לעבור. המידות כתובות ברשימה.' },
  { question: 'מה שוכחים לבדוק?', answer: 'איפה עומד השואב, לאן פונה השמש, ומי יישן בממ״ד.' },
  { question: 'לא נעים לנו להעיר לאדריכל.', answer: 'יש בפנים חמש שאלות מוכנות לפגישה. שואלים אותן כמו שהן.' },
  { question: 'ומה עושים עם מה שמצאנו?', answer: 'רושמים בעמוד האחרון, שולחים לאדריכל ומבקשים תוכנית מעודכנת.' },
];

/** The sample bedroom the visitor furnishes, in cm. */
export const SAMPLE_ROOM = { width: 350, depth: 320, bed: { width: 160, depth: 210 }, wardrobe: { width: 260, depth: 60, doors: 5 } };

export const PLAN_CHECKLIST_TOPICS = [
  { title: 'רהיטים', text: 'נכנסים, ונשאר מקום לעבור' },
  { title: 'מטבח', text: 'גם כשהמדיח פתוח' },
  { title: 'סלון ואוכל', text: 'קיר לספה, דרך לגינה' },
  { title: 'ממ״ד', text: 'חדר שבאמת ישנים בו' },
  { title: 'שינה ורחצה', text: 'אוויר, נוף ופרטיות' },
  { title: 'מדרגות', text: 'גובה ראש ורוחב' },
  { title: 'שמש', text: 'הצללה בצד הנכון' },
  { title: 'אחסון', text: 'כביסה, שואב ומזוודות' },
  { title: 'חשמל', text: 'שקעים ומתגים במקום' },
  { title: 'כסף', text: 'מה מייקר, ועל מה מוותרים' },
];

export const PLAN_CHECKLIST_INCLUDED = [
  '35 בדיקות, עם מקום לסמן סגור או לתקן',
  'המידות שצריך לחפש בתוכנית',
  'חמש שאלות מוכנות לפגישה עם האדריכל',
  'קובץ לטלפון, וגם גרסה להדפסה על רקע לבן',
];

/** Shown under the price, before anyone orders. The same wording, shorter, is on the last page of the checklist. */
export const PLAN_CHECKLIST_DISCLAIMER =
  'הצ׳ק־ליסט הוא מידע כללי, ולא תכנון או ייעוץ לבית מסוים. ההחלטות והאחריות עליהן הן שלכם, ולפני שמאשרים בודקים עם אנשי המקצוע שלכם.';

/** Payment is a manual Bit transfer to Shiran's phone; there is no payment provider behind it. */
export const PLAN_CHECKLIST_STEPS = [
  { title: 'מעבירים 39 ₪ בביט', text: `פותחים את ביט ומעבירים למספר ${PHONE_DISPLAY}, שירן גלעד.` },
  { title: 'כותבים לי ששילמתם', text: 'לוחצים על הכפתור. ההודעה כבר כתובה, רק מוסיפים שם.' },
  { title: 'מקבלים את הצ׳ק־ליסט', text: 'אני שולחת לכם את ה־PDF לוואטסאפ. פותחים אותו ליד התוכנית ומתחילים לסמן.' },
];

export const planChecklistAbout = {
  title: 'מי כתבה את הצ׳ק־ליסט',
  short: 'אדריכלית ומעצבת פנים. מתכננת בתים פרטיים ודירות יוקרה, ומלווה משפחות מהתכנון ועד המפתח.',
};

export const PLAN_CHECKLIST_FAQ: FaqItem[] = [
  {
    question: 'למי זה מתאים?',
    answer: 'למשפחות שמתכננות בית פרטי, קיבלו תוכנית ועוד לא אישרו אותה. לא צריך לדעת לקרוא תוכניות.',
  },
  {
    question: 'יש לנו אדריכל. צריך את זה?',
    answer: 'כן. הצ׳ק־ליסט לא מחליף את האדריכל שלכם. הוא עוזר לכם להגיע לפגישה עם רשימה מסודרת.',
  },
  {
    question: 'כבר אישרנו. זה עדיין שווה?',
    answer: 'לפעמים כן, למשל בחשמל, בהצללה ובאחסון. אבל הכי קל לתקן לפני שמאשרים.',
  },
  {
    question: 'מאיפה המידות?',
    answer: 'גובה הראש במדרגות ודלת הממ״ד נבדקו מול התקנות בדצמבר 2026. שאר המידות הן המלצות תכנון, וכך זה גם כתוב בצ׳ק־ליסט.',
  },
  {
    question: 'איך מקבלים אותו?',
    answer: 'מעבירים 39 ₪ בביט וכותבים לי בוואטסאפ, ואני שולחת לכם קובץ PDF, בגרסה לטלפון ובגרסה להדפסה. אין לכם ביט? כתבו לי ואשלח פרטים להעברה בנקאית.',
  },
  {
    question: 'אפשר שאת תבדקי את התוכנית שלנו?',
    answer: 'כן. זה שירות נפרד, בדיקת תוכנית לפני שמאשרים, ב־790 ₪. כתבו לי בוואטסאפ ואסביר.',
  },
];

export const planChecklistClosing = { lines: ['קודם מסמנים.', 'אחר כך מאשרים.'] };
