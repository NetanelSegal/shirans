import type { FaqItem } from '@/components/ui/Faq';
import type { LineIconName } from '@/components/ui/LineIcon';
import type { SiteImageName } from '@/constants/siteImages';

/**
 * Fixed-price services: small, clearly defined steps a visitor can book on
 * their own, before or instead of a full project. The hub at /consultations
 * sorts them by the stage the visitor is in; each one also has its own landing
 * page at /consultations/<slug>, so it can be promoted on its own.
 * Prices are Shiran's (December 2026), set against Israeli market price lists.
 */

export const CONSULTATIONS_PATH = '/consultations';

export type StageId = 'before' | 'interior' | 'choices';

export interface Stage {
  id: StageId;
  icon: LineIconName;
  label: string;
  /** One line under the stage's services. */
  hint: string;
}

export const STAGES: Stage[] = [
  {
    id: 'before',
    icon: 'compass',
    label: 'לפני שמתחילים',
    hint: 'לפני שקונים מגרש, לפני שבוחרים כיוון, לפני שמגישים תוכנית.',
  },
  {
    id: 'interior',
    icon: 'pencilRuler',
    label: 'מתכננים את הפנים',
    hint: 'החלקים בבית שהכי קל לטעות בהם, ושהכי יקר לתקן.',
  },
  {
    id: 'choices',
    icon: 'gem',
    label: 'בוחרים חומרים',
    hint: 'כשצריך להחליט, ורוצים לידכם מישהי שמבינה.',
  },
];

export interface FixedPrice {
  amount: number;
  /** What this price buys when a service has more than one, e.g. "פריט גדול". */
  label?: string;
}

export interface OfferStep {
  title: string;
  description: string;
}

export interface OfferInclude {
  icon: LineIconName;
  title: string;
  description: string;
}

export interface FixedPriceService {
  slug: string;
  stage: StageId;
  title: string;
  /** One line on the hub's tile. */
  short: string;
  /** Under the title in the landing page's hero. */
  subtitle: string;
  image: SiteImageName;
  introImage: SiteImageName;
  prices: FixedPrice[];
  /** Length or format, e.g. "שעה וחצי, בזום או אצלכם". */
  format: string;
  /** Extra line beside the price, e.g. a discount or a cheaper variant. */
  note?: string;
  intro: { title: string; body: string[] };
  includes: OfferInclude[];
  steps: OfferStep[];
  faq: FaqItem[];
}

export const FIXED_PRICE_SERVICES: FixedPriceService[] = [
  {
    slug: 'consultation',
    stage: 'before',
    title: 'פגישת ייעוץ',
    short: 'שעה וחצי שעושה סדר: מה אפשר, כמה זה עולה, ומה הצעד הבא.',
    subtitle: 'שעה וחצי עם אדריכלית, ויוצאים עם תשובות ברורות ותוכנית לצעד הבא.',
    image: 'serviceConsulting',
    introImage: 'shiranPortrait',
    prices: [{ amount: 750 }],
    format: 'שעה וחצי, בזום או אצלכם',
    note: 'פגישה נוספת: 500 ₪ לשעה.',
    intro: {
      title: 'יש לכם הרבה שאלות, ואף אחד לא נותן תשובה ישירה',
      body: [
        'קבלנים, ספקים וחברים נותנים כל אחד עצה אחרת. בסוף מחליטים לבד, ומגלים את הטעויות רק באמצע הבנייה.',
        'בפגישה אחת עוברים יחד על מה שיש לכם: מגרש, תוכנית, תקציב או רק רעיון. אתם יוצאים עם תשובות לשאלות שלכם ועם סדר ברור של מה עושים עכשיו ומה אחר כך.',
      ],
    },
    includes: [
      { icon: 'document', title: 'הכנה מראש', description: 'שולחים תוכנית, תמונות ו-3 שאלות שהכי בוערות לכם.' },
      { icon: 'chat', title: 'שעה וחצי ממוקדת', description: 'תכנון, חלוקת חללים, חומרים, תקציב וסדר עבודה.' },
      { icon: 'checklist', title: 'סיכום בכתב', description: 'עמוד אחד עם מה שסיכמנו והצעד הבא.' },
    ],
    steps: [
      { title: 'קובעים מועד', description: 'לוחצים "להזמנה" ובוחרים זמן שנוח לכם.' },
      { title: 'שולחים חומרים', description: 'תוכנית, תמונות ושאלות, כדי שהפגישה תתחיל מהעיקר.' },
      { title: 'נפגשים', description: 'בזום או אצלכם, ומקבלים סיכום אחרי הפגישה.' },
    ],
    faq: [
      { question: 'זה מתאים גם לשיפוץ דירה?', answer: 'כן. הפגישה מתאימה לבית פרטי, לתוספת בנייה ולשיפוץ.' },
      { question: 'מה אם צריך עוד זמן?', answer: 'אפשר לקבוע פגישה נוספת ב-500 ₪ לשעה.' },
    ],
  },
  {
    slug: 'plot-check',
    stage: 'before',
    title: 'בדיקת מגרש לפני קנייה',
    short: 'לפני שחותמים: מה מותר לבנות, מה יעלה ביוקר, והאם זה המגרש בשבילכם.',
    subtitle: 'מצאתם מגרש? לפני שחותמים, בודקים מה באמת אפשר לבנות עליו ומה זה יעלה.',
    image: 'singleStoreyHouse',
    introImage: 'serviceLicensing',
    prices: [{ amount: 1900 }],
    format: 'כולל ביקור במגרש, בכל הארץ',
    note: 'בלי ביקור (בדיקה מהמשרד ושיחת זום): 950 ₪.',
    intro: {
      title: 'מגרש זול יכול להיות הבית הכי יקר',
      body: [
        'שיפוע שדורש קירות תומכים, קו בניין שמקטין את הבית, או תב"ע שלא מאפשרת את מה שחלמתם. את כל אלה מגלים בדרך כלל אחרי החתימה.',
        'בבדיקה אחת אתם יודעים כמה מ"ר מותר לבנות, איזה בית נכנס במגרש, ואיפה מסתתרות ההוצאות הגדולות. ואז מחליטים בראש שקט.',
      ],
    },
    includes: [
      { icon: 'document', title: 'בדיקת תב"ע וזכויות', description: 'כמה מ"ר, כמה קומות, קווי בניין ומרתף.' },
      { icon: 'pin', title: 'ביקור במגרש', description: 'שיפוע, גישה, כיווני שמש ומה עלול לעלות ביוקר.' },
      { icon: 'drafting', title: 'סקיצה מהירה', description: 'איזה בית נכנס במגרש, ואיך הוא יושב עליו.' },
      { icon: 'checklist', title: 'המלצה בכתב', description: 'סיכום ברור: ירוק, צהוב או אדום. תוך 5 ימי עבודה.' },
    ],
    steps: [
      { title: 'שולחים את פרטי המגרש', description: 'גוש, חלקה וכתובת, ומה אתם רוצים לבנות.' },
      { title: 'בודקת ומגיעה למגרש', description: 'בדיקה מול התב"ע והרשות, וביקור במקום.' },
      { title: 'מקבלים תשובה', description: 'סיכום בכתב ושיחה קצרה לפני שאתם מחליטים.' },
    ],
    faq: [
      { question: 'כמה זמן לוקחת הבדיקה?', answer: 'עד 5 ימי עבודה מהרגע שקיבלתי את פרטי המגרש. כשיש לחץ של זמן, תגידו לי ונמצא פתרון.' },
      { question: 'זה מחליף עורך דין?', answer: 'לא. עורך הדין בודק את הצד המשפטי והרישום. אני בודקת מה אפשר לבנות ומה זה יעלה.' },
    ],
  },
  {
    slug: 'plan-second-opinion',
    stage: 'before',
    title: 'חוות דעת שנייה על תוכנית',
    short: 'יש לכם תוכנית ומשהו מרגיש לא נכון? בודקים אותה לפני שזה מאוחר.',
    subtitle: 'יש לכם תוכנית ואתם לא בטוחים בה? בודקים אותה לפני ההגשה, ולא באמצע הבנייה.',
    image: 'serviceLicensing',
    introImage: 'openPlanLiving',
    prices: [{ amount: 1200 }],
    format: 'מרחוק, תשובה תוך 3 ימי עבודה',
    intro: {
      title: 'שינוי בתוכנית עולה כמה מאות שקלים. שינוי בבטון עולה עשרות אלפים',
      body: [
        'מסדרון שבולע מטרים, מטבח בלי אור, ארונות שאין להם מקום. בתוכנית קשה לראות את זה, ובבית שכבר נבנה כבר מאוחר מדי.',
        'אני עוברת על התוכנית שלכם בעיניים של מי שתכננה עשרות בתים, ומסמנת בדיוק מה כדאי לשנות.',
      ],
    },
    includes: [
      { icon: 'drafting', title: 'בדיקה של כל הבית', description: 'תנועה בבית, אור, אחסון, חדרים רטובים וממ"ד.' },
      { icon: 'checklist', title: 'עד 10 שיפורים', description: 'כל אחד מסומן "חובה" או "כדאי".' },
      { icon: 'monitor', title: 'שיחת זום', description: '45 דקות שעוברות על הרשימה יחד.' },
    ],
    steps: [
      { title: 'שולחים את התוכנית', description: 'קובץ PDF או תמונה ברורה, ומה מטריד אתכם.' },
      { title: 'בודקת', description: 'תוך 3 ימי עבודה הרשימה אצלכם.' },
      { title: 'עוברים יחד', description: 'שיחת זום שבה אני מסבירה כל שיפור.' },
    ],
    faq: [
      { question: 'זה לא יפגע באדריכל שתכנן?', answer: 'חוות דעת שנייה היא דבר מקובל. הרשימה מנוסחת עניינית, ואפשר להעביר אותה אליו כמו שהיא.' },
      { question: 'מתאים גם לתוכנית של קבלן?', answer: 'כן, ושם זה חשוב במיוחד. תוכניות קבלן נבנות לרוב לפי תבנית ולא לפי המשפחה.' },
    ],
  },
  {
    slug: 'kitchen-planning',
    stage: 'interior',
    title: 'תכנון מטבח',
    short: 'לפני שהולכים לחברת המטבחים, כדי לדעת בדיוק מה מבקשים.',
    subtitle: 'מגיעים לחברת המטבחים עם תכנון מוכן, ולא נותנים למוכר להחליט בשבילכם.',
    image: 'kitchenIsland',
    introImage: 'shiranKitchen',
    prices: [
      { amount: 1500, label: 'פגישת תכנון' },
      { amount: 5500, label: 'תכנון מלא' },
    ],
    format: 'פגישה של שעתיים, או ליווי עד החתימה',
    intro: {
      title: 'המטבח הוא החדר שהכי הרבה משתמשים בו, ושהכי קשה לשנות',
      body: [
        'חברות מטבחים מתכננות לפי המלאי שלהן. אתם צריכים מטבח שמתאים לאיך שאתם מבשלים, מארחים וחיים.',
        'בפגישת תכנון קובעים את ההעמדה ואת הדגשים, ואתם מגיעים לספק עם רשימה ברורה. בתכנון המלא אני מלווה אתכם עד שהשרטוט של הספק נכון.',
      ],
    },
    includes: [
      { icon: 'drafting', title: 'העמדה נכונה', description: 'כיור, כיריים, מקרר, אי ומזווה, כל אחד במקום הנכון.' },
      { icon: 'checklist', title: 'רשימה לספק', description: 'מידות, מכשירים, נקודות חשמל ומים.' },
      { icon: 'gem', title: 'בחירות (בתכנון מלא)', description: 'חזיתות, משטח, ידיות ותאורה.' },
      { icon: 'document', title: 'בדיקת שרטוט (בתכנון מלא)', description: 'עוברת על השרטוט של הספק לפני שחותמים.' },
    ],
    steps: [
      { title: 'שולחים תוכנית', description: 'תוכנית הבית או מידות החלל, ותמונות השראה אם יש.' },
      { title: 'מתכננים יחד', description: 'פגישה של שעתיים שבה נקבעת ההעמדה.' },
      { title: 'הולכים לספק', description: 'עם רשימה מוכנה, או איתי, בתכנון המלא.' },
    ],
    faq: [
      { question: 'חברת המטבחים מתכננת בחינם. למה לשלם?', answer: 'כי היא מתכננת סביב מה שהיא מוכרת. אני מתכננת סביב איך שאתם מבשלים וחיים, ובודקת את ההצעה של הספק לפני שאתם חותמים.' },
      { question: 'עוד לא בחרנו ספק. זה מוקדם מדי?', answer: 'זה בדיוק הזמן. מגיעים לספקים עם תכנון ביד, משווים הצעות על אותו מטבח, ולא מתחילים מאפס אצל כל אחד.' },
      { question: 'מה ההבדל בין שתי האפשרויות?', answer: 'פגישת תכנון נותנת לכם העמדה ורשימה לספק. בתכנון מלא מקבלים גם תוכנית וחזיתות עם מידות, בחירת חומרים, פגישה אצל הספק ובדיקת השרטוט שלו.' },
      { question: 'אפשר להתחיל בפגישה ולהמשיך לתכנון מלא?', answer: 'כן, והסכום של הפגישה יורד מהמחיר של התכנון המלא.' },
    ],
  },
  {
    slug: 'carpentry-planning',
    stage: 'interior',
    title: 'תכנון נגרות לפי פריט',
    short: 'ארונות, ספריות וקירות טלוויזיה שנראים כמו שתכננתם.',
    subtitle: 'משלמים רק על מה שצריך: כל פריט נגרות מתוכנן ומשורטט לנגר, במחיר קבוע.',
    image: 'loftLiving',
    introImage: 'bedroomView',
    prices: [
      { amount: 1200, label: "פריט קטן, עד 1.5 מ'" },
      { amount: 2000, label: "פריט גדול, 1.5 עד 5 מ'" },
    ],
    format: 'פריט קטן: ארון אמבטיה, שידה, נישה. פריט גדול: ארון קיר, ספרייה, קיר טלוויזיה',
    note: '4 פריטים ומעלה: 15% הנחה.',
    intro: {
      title: 'נגר טוב בונה מה שמשרטטים לו. בלי שרטוט, הוא מנחש',
      body: [
        'ארון שנראה כבד, מדפים בגובה לא נוח, תאורה ששכחו. רוב הבעיות בנגרות מתחילות מסקיצה על דף.',
        'אני משרטטת כל פריט עם מידות, חומרים, פרזול ותאורה, כך שהנגר יודע בדיוק מה לבנות, ואתם יודעים בדיוק מה תקבלו.',
      ],
    },
    includes: [
      { icon: 'pencilRuler', title: 'מידות וסקיצה', description: 'בדיקת מידות במקום וסקיצה לאישור.' },
      { icon: 'drafting', title: 'שרטוט לנגר', description: 'מידות, חומרים, פרזול ותאורה משולבת.' },
      { icon: 'checklist', title: 'בדיקת הצעת מחיר', description: 'עוברת על ההצעה של הנגר, שלא יהיו הפתעות.' },
    ],
    steps: [
      { title: 'בוחרים פריטים', description: 'אומרים לי מה צריך: ארון, ספרייה, קיר טלוויזיה.' },
      { title: 'מודדת ומשרטטת', description: 'סקיצה לאישור, וסבב תיקונים אחד.' },
      { title: 'מעבירים לנגר', description: 'שרטוט מוכן לביצוע, ובדיקה של הצעת המחיר.' },
    ],
    faq: [
      { question: 'מה נחשב פריט גדול?', answer: 'כל פריט באורך 1.5 עד 5 מטר, כמו ארון קיר, ספרייה, קיר טלוויזיה או ארון כניסה.' },
      { question: 'יש הנחה על כמה פריטים?', answer: 'כן. מ-4 פריטים ומעלה מקבלים 15% הנחה על הכול.' },
    ],
  },
  {
    slug: 'bathroom-planning',
    stage: 'interior',
    title: 'תכנון חדר רחצה',
    short: 'מקלחת, כיור, ארון וניקוז, כל אחד במקום הנכון.',
    subtitle: 'חדר רחצה שנוח להשתמש בו כל בוקר, עם שרטוט מוכן לאינסטלטור ולרצף.',
    image: 'masterBath',
    introImage: 'bedroom',
    prices: [{ amount: 2500 }],
    format: 'לחדר רחצה',
    intro: {
      title: 'בחדר רחצה כל סנטימטר קובע',
      body: [
        'מקלחון שהדלת שלו נתקעת בכיור, ניקוז שלא בשיפוע, נישה שנחתכת באמצע אריח. בחדר קטן כל טעות מורגשת כל יום.',
        'אני מתכננת את ההעמדה, בוחרת איתכם אריחים וכלים, ומשרטטת בדיוק איפה כל נקודת מים.',
      ],
    },
    includes: [
      { icon: 'drafting', title: 'העמדה', description: 'מקלחון, אסלה, כיור, ארון, ניקוז ושיפועים.' },
      { icon: 'gem', title: 'בחירות', description: 'אריחים, כלים סניטריים ותאורה, עם רשימת קניות.' },
      { icon: 'document', title: 'שרטוט לביצוע', description: 'גבהים, נקודות מים ונישות, לאינסטלטור ולרצף.' },
    ],
    steps: [
      { title: 'שולחים מידות', description: 'תוכנית או מידות החדר, ותמונות השראה.' },
      { title: 'מתכננים ובוחרים', description: 'העמדה, אריחים וכלים, יחד איתכם.' },
      { title: 'מקבלים שרטוט', description: 'מוכן לאינסטלטור ולרצף.' },
    ],
    faq: [
      { question: 'המחיר הוא לכל חדר רחצה?', answer: 'כן, 2,500 ₪ לחדר. בשלושה שירותים ומעלה יש 10% הנחה.' },
    ],
  },
  {
    slug: 'lighting-plan',
    stage: 'interior',
    title: 'תוכנית תאורה וחשמל',
    short: 'לפני שהחשמלאי מתחיל: כל נקודה, מפסק וגוף תאורה במקום.',
    subtitle: 'מחליטים איפה כל נקודת חשמל ותאורה לפני שהחשמלאי מתחיל, ולא אחרי הטיח.',
    image: 'houseEvening',
    introImage: 'livingRoom',
    prices: [{ amount: 3500 }],
    format: 'לבית פרטי',
    intro: {
      title: 'אחרי הטיח, כל שקע שזז עולה ביוקר',
      body: [
        'מפסק מאחורי הדלת, שקע שאין לידו מיטה, סלון עם מנורה אחת באמצע התקרה. החשמלאי עושה מה שאומרים לו, ואם לא אמרו, הוא מחליט לבד.',
        'בתוכנית תאורה וחשמל כל נקודה מתוכננת לפי הריהוט ולפי איך שתחיו בבית.',
      ],
    },
    includes: [
      { icon: 'pin', title: 'נקודות חשמל', description: 'שקעים, מפסקים ונקודות תקשורת בכל הבית.' },
      { icon: 'gem', title: 'תכנון תאורה', description: 'סוג התאורה בכל חלל, ואיפה כל גוף.' },
      { icon: 'document', title: 'שרטוט לחשמלאי', description: 'תוכנית ברורה שאפשר לבצע לפיה.' },
    ],
    steps: [
      { title: 'שולחים תוכנית', description: 'תוכנית הבית, ותוכנית ריהוט אם יש.' },
      { title: 'מתכננים', description: 'פגישה על איך תשתמשו בכל חדר.' },
      { title: 'מקבלים שרטוט', description: 'מוכן לחשמלאי לפני שהוא מתחיל.' },
    ],
    faq: [
      { question: 'מתי הזמן הנכון?', answer: 'בשלב השלד, לפני שהחשמלאי מתחיל להשחיל צנרת. אחרי הטיח כל שינוי עולה הרבה יותר.' },
    ],
  },
  {
    slug: 'facade-materials',
    stage: 'choices',
    title: 'פגישת חזיתות וחומרי חוץ',
    short: 'חיפוי, צבעים, אלומיניום ופרגולה, כדי שהבית ייראה כמו שדמיינתם.',
    subtitle: 'בוחרים חיפוי, צבעים, אלומיניום ופרגולה, כך שהבית ייראה מבחוץ כמו שדמיינתם.',
    image: 'stoneGableHouse',
    introImage: 'houseDay',
    prices: [{ amount: 1500 }],
    format: 'שעתיים, וסיכום אחרי הפגישה',
    intro: {
      title: 'החזית היא מה שכולם רואים',
      body: [
        'אבן שנראתה טוב בתמונה ונראית אחרת בשמש, צבע מסגרות שלא מתאים לחיפוי. בחירות חוץ קשה לשנות, והן קובעות איך הבית ייראה עשרות שנים.',
        'בפגישה אחת בוחרים יחד את כל חומרי החוץ, כך שהם עובדים ביחד.',
      ],
    },
    includes: [
      { icon: 'home', title: 'חיפוי וטיח', description: 'אבן, עץ, טיח וצבעים שמתאימים זה לזה.' },
      { icon: 'building', title: 'אלומיניום ומעקות', description: 'צבע, פרופיל וסוג מעקה.' },
      { icon: 'leaf', title: 'פרגולה וחוץ', description: 'פרגולה, הצללה ומעבר לגינה.' },
    ],
    steps: [
      { title: 'שולחים חזיתות', description: 'הדמיה, חזיתות או תמונות של הבית בבנייה.' },
      { title: 'נפגשים ובוחרים', description: 'שעתיים, עם דוגמאות.' },
      { title: 'מקבלים סיכום', description: 'רשימת כל הבחירות לקבלן ולספקים.' },
    ],
    faq: [
      { question: 'אפשר לעשות את זה בזום?', answer: 'כן. עדיף לראות דוגמאות בעיניים, אבל אפשר לעבוד גם מרחוק עם תמונות ודוגמאות.' },
    ],
  },
  {
    slug: 'suppliers-day',
    stage: 'choices',
    title: 'יום ספקים',
    short: 'יום אחד, 3 עד 4 ספקים, וכל הבחירות סגורות.',
    subtitle: 'יום אחד אצל הספקים עם אדריכלית, וחוזרים הביתה עם כל הבחירות סגורות.',
    image: 'terraceHouse',
    introImage: 'gardenFacade',
    prices: [{ amount: 2800 }],
    format: 'עד 5 שעות',
    intro: {
      title: 'אולם תצוגה אחד, אלף אריחים, ואין לכם מושג מה מתאים',
      body: [
        'ריצוף, חיפוי, כלים סניטריים ומטבח. כל ספק ממליץ על מה שמשתלם לו, וכל בחירה משפיעה על הבאה.',
        'ביום ספקים אני לצידכם: יודעת מה מתאים לבית, מה עומד בתקציב, ומה ייראה טוב גם בעוד עשר שנים.',
      ],
    },
    includes: [
      { icon: 'chat', title: 'שיחת הכנה', description: 'סגנון, תקציב ומה צריך לבחור.' },
      { icon: 'pin', title: '3 עד 4 ספקים', description: 'סיור ובחירות במקום, עד 5 שעות.' },
      { icon: 'checklist', title: 'טבלת סיכום', description: 'מה נבחר, דגם, מחיר וספק.' },
    ],
    steps: [
      { title: 'שיחת הכנה', description: 'מה צריך לבחור, ובאיזה תקציב.' },
      { title: 'יוצאים לסיור', description: 'אני קובעת את הספקים ואת המסלול.' },
      { title: 'מקבלים טבלה', description: 'כל הבחירות מסודרות, מוכנות לקבלן.' },
    ],
    faq: [
      { question: 'אצל אילו ספקים?', answer: 'אני בוחרת ספקים שאני עובדת איתם ומכירה, לפי מה שאתם צריכים ולפי האזור.' },
    ],
  },
];

/** Answers every fixed-price page shares, after its own. */
export const SHARED_FAQ: FaqItem[] = [
  {
    question: 'אם נמשיך לפרויקט מלא, התשלום הולך לאיבוד?',
    answer: 'לא. אם ממשיכים יחד לתכנון מלא, הסכום ששילמתם יורד ממחיר הפרויקט.',
  },
  {
    question: 'אפשר לקחת כמה שירותים ביחד?',
    answer: 'כן. מי שלוקח 3 שירותים ומעלה מקבל 10% הנחה.',
  },
  {
    question: 'את עובדת רק באזור מסוים?',
    answer: 'לא. אני עובדת בכל הארץ. רוב הפגישות אפשר לעשות בזום, וביקורים נקבעים מראש.',
  },
];

export const offerPath = (service: FixedPriceService) => `${CONSULTATIONS_PATH}/${service.slug}`;

export const getFixedPriceService = (slug: string) =>
  FIXED_PRICE_SERVICES.find((service) => service.slug === slug);

export const servicesInStage = (stage: StageId) =>
  FIXED_PRICE_SERVICES.filter((service) => service.stage === stage);

export const lowestPrice = (service: FixedPriceService) =>
  Math.min(...service.prices.map((price) => price.amount));

export function buildOrderMessage(service: FixedPriceService): string {
  return `היי שירן, ראיתי באתר את "${service.title}" ואשמח להזמין.`;
}
