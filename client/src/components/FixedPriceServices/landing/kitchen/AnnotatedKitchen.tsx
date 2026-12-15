import { Photo } from '@/components/ui/Photo';
import { SITE_IMAGES } from '@/constants/siteImages';

/** Every decision on the finished kitchen, pinned where it is. Positions are % of the photo. */
export const KITCHEN_DECISIONS = [
  { x: 35, y: 14, title: 'תאורת מסילה', text: 'ספוטים מכוונים לאורך המטבח' },
  { x: 58, y: 29, title: '3 גופים תלויים', text: 'מעל האי, בגובה שלא מסנוור' },
  { x: 25, y: 26, title: 'חזיתות מט בלי ידיות', text: 'קו נקי, נפתח בלחיצה' },
  { x: 28, y: 40, title: 'LED חם מתחת לארונות', text: 'אור עבודה על המשטח' },
  { x: 62, y: 46, title: 'חיפוי אבן בגובה מלא', text: 'בלי פוגות, קל לניקוי' },
  { x: 84, y: 45, title: 'תנורים בגובה העיניים', text: 'בעמודה בעץ, בלי להתכופף' },
  { x: 42, y: 72, title: 'אי עם אבן נופלת', text: 'משטח שממשיך עד הרצפה' },
  { x: 76, y: 62, title: 'ישיבה ל-4', text: '30 ס"מ בליטה לברכיים' },
];

export function AnnotatedKitchen() {
  return (
    <div className='grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10'>
      <div className='relative overflow-hidden'>
        <Photo image={SITE_IMAGES.kitchenIsland} sizes='(min-width: 1024px) 60vw, 100vw' className='aspect-[3/2] w-full object-cover' />
        {KITCHEN_DECISIONS.map((d, i) => (
          <span
            key={d.title}
            aria-hidden
            style={{ insetInlineStart: `${100 - d.x}%`, top: `${d.y}%` }}
            className='absolute flex size-7 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-surface-raised text-small font-semibold text-ink shadow-raised ring-4 ring-surface-raised/40 md:size-8'
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className='grid grid-cols-1 content-start gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-1'>
        {KITCHEN_DECISIONS.map((d, i) => (
          <li key={d.title} className='flex items-start gap-3'>
            <span className='inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-deep text-small font-semibold text-on-dark'>
              {i + 1}
            </span>
            <span className='flex flex-col'>
              <span className='text-body font-semibold text-ink'>{d.title}</span>
              <span className='text-small text-ink-muted'>{d.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
