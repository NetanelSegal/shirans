import { Photo } from '@/components/ui/Photo';
import { CountUp } from '@/components/ui/StatsBand';
import { SITE_IMAGES } from '@/constants/siteImages';

/** Shiran's own numbers (27.11.2026) and her Google rating, as on the about page. */
const STATS = [
  { value: 10, label: 'שנות ניסיון' },
  { value: 40, prefix: '+', label: 'לקוחות מרוצים' },
  { value: 5, suffix: '.0', label: 'דירוג בגוגל' },
];

/** Who is behind the offer: her portrait as a full tile, with her numbers over it. */
export function AboutShiran({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className='relative isolate flex min-h-[38rem] flex-col justify-end overflow-hidden rounded-tile text-on-dark lg:min-h-[44rem]'>
      <Photo
        image={SITE_IMAGES.shiranPortrait}
        className='absolute inset-0 -z-20 size-full object-[50%_20%] lg:object-[50%_30%]'
      />
      <div
        aria-hidden
        className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep via-primary-deep/60 via-45% to-transparent to-75%'
      />
      <div className='grid gap-6 p-6 md:p-10 lg:grid-cols-2 lg:items-end lg:gap-16'>
        <div>
          <p className='text-body font-semibold'>{title}</p>
          <h2 id={id} className='mt-1 text-mega'>
            שירן גלעד
          </h2>
          <p className='mt-4 max-w-measure text-body text-on-dark/90'>{text}</p>
        </div>
        <dl className='grid grid-cols-3 gap-2 md:gap-3'>
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className='flex flex-col-reverse justify-end gap-1 rounded-panel bg-white/15 p-3 backdrop-blur-md md:p-5'
            >
              <dt className='text-small leading-tight'>{stat.label}</dt>
              <dd className='text-h2 font-extrabold leading-none'>
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
