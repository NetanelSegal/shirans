import { Photo } from '@/components/ui/Photo';
import { SITE_IMAGES } from '@/constants/siteImages';

/**
 * The materials board: each swatch is a close crop of the finished kitchen,
 * so the palette shown is the one actually built, with what it is and where it goes.
 */
const SWATCHES = [
  { x: 45, y: 72, name: 'אבן בהירה מעורקת', where: 'משטח ואי' },
  { x: 36, y: 44, name: 'אבן לחיפוי', where: 'קיר העבודה' },
  { x: 82, y: 22, name: 'פורניר אגוז', where: 'עמודת ארונות' },
  { x: 24, y: 24, name: 'לכה מט בגוון חול', where: 'חזיתות עליונות' },
  { x: 63, y: 63, name: 'בד בוקלה', where: 'כיסאות בר' },
  { x: 25, y: 88, name: 'פורצלן 120×120', where: 'ריצוף' },
];

export function MaterialBoard() {
  return (
    <ul className='grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6'>
      {SWATCHES.map((s) => (
        <li key={s.name} className='flex flex-col gap-3'>
          <div className='aspect-square overflow-hidden shadow-card'>
            <Photo
              image={SITE_IMAGES.kitchenIsland}
              alt=''
              sizes='1500px'
              className='size-full scale-[5] object-cover'
              style={{ objectPosition: `${s.x}% ${s.y}%`, transformOrigin: `${s.x}% ${s.y}%` }}
            />
          </div>
          <div className='flex flex-col'>
            <span className='text-small font-semibold text-ink'>{s.name}</span>
            <span className='text-small text-ink-muted'>{s.where}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
