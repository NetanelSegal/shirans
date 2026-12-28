import type { FaqItem } from '@/components/ui/Faq';
import { buildWhatsAppHref } from '@/constants/contact';

/**
 * "מה לבדוק בתוכנית לפני שמאשרים אותה": Shiran's paid checklist (PDF, 9 pages).
 * Name and price are from her messages of 27.12.2026. The PDF itself is
 * not in the repo or on the site: it is emailed to buyers after payment. The page
 * and the build-time HTML (src/prerender) both read this file.
 */

export const PLAN_CHECKLIST_PATH = '/checklist';
export const PLAN_CHECKLIST_PRICE = 99;

/** For questions. Ordering goes through Grow, which asks for the buyer's name, phone and email. */
export const PLAN_CHECKLIST_ORDER_HREF = buildWhatsAppHref(
  'היי שירן, יש לי שאלה על הצ׳ק־ליסט "מה לבדוק בתוכנית לפני שמאשרים": ',
);

/** Her fixed-amount payment page at Grow. The price is set there too: change both together. */
export const PLAN_CHECKLIST_PAY_HREF = 'https://pay.grow.link/ODk2ODE~63e7146b0acbc1efd91a0060d82368f9-NDUyMDgwNQ';

/** Where the order buttons jump to: the order form, and after it the payment steps. */
export const PLAN_CHECKLIST_PAY_ID = 'plan-checklist-pay';

export const planChecklistHero = {
  name: 'צ׳ק־ליסט: מה לבדוק בתוכנית לפני שמאשרים',
  questions: [
    'מבקשים מכם לאשר את התוכנית?',
    'הרהיטים שלנו בכלל ייכנסו?',
    'שכחנו משהו?',
    'ומה אם נתחרט כשיהיה מאוחר?',
  ],
  subtitle: 'על הנייר מוחקים קו. בבית הבנוי שוברים קיר. 78 בדיקות שעוברים עליהן עם התוכנית ביד, לפני שאומרים כן.',
};

/** What families ask themselves before they approve a plan, and Shiran's answer under each. */
export const PLAN_CHECKLIST_QUESTIONS = [
  {
    question: 'אנחנו לא מבינים בתוכניות. נסתדר?',
    answer: 'כן. כל בדיקה כתובה במילים רגילות, ואיפה שצריך יש גם הסבר קצר. לא בטוחים? מסמנים "לתקן" ושואלים.',
  },
  { question: 'איך יודעים שהרהיטים ייכנסו?', answer: 'בודקים שהם מצוירים במידות אמיתיות, ושנשאר מקום לעבור. המידות כתובות ברשימה.' },
  { question: 'מה שוכחים לבדוק?', answer: 'איפה עומד השואב, לאן פונה השמש, ומי יישן בממ״ד.' },
  { question: 'לא נעים לנו להעיר לאדריכל.', answer: 'לא צריך להעיר. שולחים רשימה מסודרת לפני הפגישה, ושואלים ארבע שאלות מוכנות.' },
  { question: 'ומה עושים עם מה שמצאנו?', answer: 'רושמים בעמוד האחרון, שולחים לאדריכל ומבקשים תוכנית מעודכנת.' },
];

/** What nobody says in the planning meeting, and what comes of it. Everyday scenes, not client stories. */
export const PLAN_CHECKLIST_UNSAID = [
  { unsaid: 'אף אחד לא שאל מי יישן בממ״ד.', result: 'היום יש שם קרטונים, אופניים וקרש גיהוץ.' },
  { unsaid: 'אף אחד לא צייר את הארון.', result: 'הדלת שלו נתקעת במיטה. כל בוקר.' },
  { unsaid: 'אף אחד לא אמר לאן פונה הסלון.', result: 'שילמתם על ויטרינה, ובחמש אחר הצהריים התריס סגור.' },
  { unsaid: 'אף אחד לא שאל איפה הכביסה.', result: 'הסל יורד ועולה במדרגות, שנים.' },
  { unsaid: 'לא היה נעים להעיר לאדריכל.', result: 'אז עכשיו מעירים אחד לשני.' },
];

/** The cost of one room nobody uses: 9 m² (the smallest legal safe room) at Shiran's building price of 10,000 to 16,000 ₪ per m². */
export const planChecklistCost = {
  amount: 90000,
  title: 'על חדר שהפך למחסן.',
  text: 'ממ״ד של 9 מ״ר עולה לבנות בערך 90,000 עד 144,000 ₪ לפני מע״מ, לפי 10,000 עד 16,000 ₪ למ״ר. לשאול מי יישן בו לא עולה כלום. זו שאלה אחת מתוך 78.',
};

/** The sample bedroom the visitor furnishes, in cm. */
export const SAMPLE_ROOM = { width: 350, depth: 320, bed: { width: 160, depth: 210 }, wardrobe: { width: 260, depth: 60, doors: 5 } };

export const PLAN_CHECKLIST_TOPICS = [
  { title: 'מגרש וחוץ', text: 'גינה, חניה, פחים ומזגנים' },
  { title: 'כניסה', text: 'מעילים, נעליים ופרטיות' },
  { title: 'מטבח', text: 'גם כשהמדיח פתוח' },
  { title: 'סלון ואוכל', text: 'קיר לספה, דרך לגינה' },
  { title: 'ממ״ד', text: 'חדר שבאמת ישנים בו' },
  { title: 'חדרי שינה', text: 'רהיטים, אוויר ושקט' },
  { title: 'מדרגות', text: 'גובה ראש ורוחב' },
  { title: 'חדרי רחצה', text: 'דלתות, אוורור ומקום לעמוד' },
  { title: 'שמש', text: 'הצללה בצד הנכון' },
  { title: 'אחסון', text: 'כביסה, שואב ומזוודות' },
  { title: 'חשמל ומיזוג', text: 'מה שלא רואים בשרטוט' },
  { title: 'כסף וחתימה', text: 'מה מייקר, ומה סוגרים בכתב' },
];

export const PLAN_CHECKLIST_INCLUDED = [
  '78 בדיקות ב־9 עמודים, מהמגרש ועד השקע ליד המיטה',
  'סימון של הבדיקות הכי חשובות, כדי לדעת ממה להתחיל',
  'המידות שצריך לחפש, עם הסבר למה',
  'ארבע שאלות לאדריכל, ודף לרשום מה לתקן',
  'קובץ לטלפון, וגם גרסה להדפסה על רקע לבן',
];

/** Shown under the price, before anyone orders. The same wording, shorter, is on the last page of the checklist. */
export const PLAN_CHECKLIST_DISCLAIMER =
  'הצ׳ק־ליסט הוא מידע כללי, ולא תכנון או ייעוץ לבית מסוים. ההחלטות והאחריות עליהן הן שלכם, ולפני שמאשרים בודקים עם אנשי המקצוע שלכם.';

/** Grow takes the payment, and a script in Shiran's Google account emails the files within minutes. */
export const PLAN_CHECKLIST_STEPS = [
  { title: 'משלמים 99 ₪', text: 'בביט או בכרטיס אשראי, בעמוד מאובטח של Grow. כותבים בו את המייל שאליו יישלח הצ׳ק־ליסט.' },
  { title: 'מקבלים את הצ׳ק־ליסט', text: 'הצ׳ק־ליסט מגיע למייל שלכם תוך כמה דקות. פותחים אותו ליד התוכנית ומתחילים לסמן.' },
];

/** Shiran's refund terms, chosen on 27.12.2026. Shown right under the payment steps, before anyone pays. */
export const PLAN_CHECKLIST_REFUND =
  'הצ׳ק־ליסט הוא קובץ דיגיטלי שנשלח מיד, ולכן אי אפשר לבטל את הקנייה אחרי שנשלח. לא קיבלתם, הקובץ לא נפתח או חויבתם פעמיים? כתבו לי בוואטסאפ או במייל, ואתקן או אחזיר את מלוא הסכום.';

export const planChecklistAbout = {
  title: 'מי כתבה את הצ׳ק־ליסט',
  short: 'אדריכלית ומעצבת פנים. מתכננת בתים פרטיים ודירות יוקרה, ומלווה משפחות מהתכנון ועד המפתח.',
};

export const PLAN_CHECKLIST_FAQ: FaqItem[] = [
  {
    question: 'למי זה מתאים?',
    answer: 'למשפחות שמתכננות בית פרטי ועוד לא התחילו לבנות. הכי טוב כשהתוכנית כבר אצלכם, ועוד לא אישרתם אותה. לא צריך לדעת לקרוא תוכניות.',
  },
  {
    question: 'יש לנו אדריכל. צריך את זה?',
    answer: 'כן. הצ׳ק־ליסט לא מחליף את האדריכל שלכם. הוא עוזר לכם להגיע לפגישה עם רשימה מסודרת.',
  },
  {
    question: 'למה לשלם על רשימה?',
    answer: 'כי קשה לשאול על מה שלא יודעים שחסר. הרשימה נכתבה מהצד של מי שמתכננת בתים, והיא מראה לכם איפה להסתכל ומה הכי קשה לשנות אחר כך.',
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
    answer: 'משלמים 99 ₪ בעמוד מאובטח, וממלאים בו שם, טלפון ומייל. תוך כמה דקות הצ׳ק־ליסט מגיע למייל שלכם בשני קבצי PDF, לטלפון ולהדפסה. לא הגיע? בדקו בספאם או כתבו לי.',
  },
  {
    question: 'איך אפשר לשלם?',
    answer: 'בביט, בכרטיס אשראי, ב־Apple Pay, ב־Google Pay או ב־PayBox. התשלום נעשה בעמוד של חברת הסליקה Grow, ופרטי הכרטיס לא מגיעים אליי.',
  },
  {
    question: 'אפשר שאת תבדקי את התוכנית שלנו?',
    answer: 'כן. זה שירות נפרד, בדיקת תוכנית לפני שמאשרים, ב־790 ₪. כתבו לי בוואטסאפ ואסביר.',
  },
];

export const planChecklistClosing = { lines: ['קודם מסמנים.', 'אחר כך מאשרים.'] };
