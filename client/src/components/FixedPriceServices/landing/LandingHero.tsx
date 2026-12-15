import { ButtonLink, buttonStyles } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import type { SiteImage } from '@/constants/siteImages';
import { EXPERIENCE_STATS } from '@/data/home-content';

interface LandingHeroProps {
  titleId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  /** The cheapest way in, shown as "החל מ-". */
  fromAmount: number;
  priceNote: string;
  orderHref: string;
  image: SiteImage;
  detailImage: SiteImage;
  /** Short words on the floating card over the photos: what the client walks away with. */
  deliverables: string[];
  /** Huge, faint word behind the hero. */
  watermark: string;
}

/**
 * An editorial hero for a promoted service: large light type on cream beside
 * a layered photo collage, the price and both calls on the first screen, and a
 * floating card that says in three words what the client gets.
 */
export function LandingHero({
  titleId,
  eyebrow,
  title,
  subtitle,
  fromAmount,
  priceNote,
  orderHref,
  image,
  detailImage,
  deliverables,
  watermark,
}: LandingHeroProps) {
  return (
    <section
      aria-labelledby={titleId}
      className='relative overflow-hidden bg-surface pb-16 pt-10 md:pb-24 md:pt-16'
    >
      <span
        aria-hidden
        className='pointer-events-none absolute -bottom-[0.18em] start-0 select-none whitespace-nowrap text-[clamp(7rem,22vw,20rem)] font-light leading-none text-ink/[0.04]'
      >
        {watermark}
      </span>

      <div className='relative mx-auto grid max-w-container items-center gap-12 px-gutter lg:grid-cols-[1fr_1.05fr] lg:gap-16'>
        <div className='flex flex-col items-start gap-6'>
          <p className='flex items-center gap-3 text-small font-semibold text-accent-strong'>
            <span aria-hidden className='h-px w-10 bg-accent/70' />
            {eyebrow}
          </p>
          <h1 id={titleId} className='text-h1 text-balance text-ink'>
            {title}
          </h1>
          <p className='max-w-measure text-lead text-ink-muted'>{subtitle}</p>

          <div className='flex flex-wrap items-end gap-x-6 gap-y-3 border-y border-line/70 py-5'>
            <p className='flex items-baseline gap-2 text-ink'>
              <span className='text-small text-ink-muted'>החל מ-</span>
              <ShekelAmount value={fromAmount} className='text-h2' />
            </p>
            <p className='text-small text-ink-muted'>{priceNote}</p>
          </div>

          <div className='flex flex-wrap gap-3'>
            <ButtonLink to={orderHref} variant='primary' size='lg'>
              להזמנה בוואטסאפ
            </ButtonLink>
            <a href='#deliverables' className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
              מה מקבלים
            </a>
          </div>

          <ul className='flex flex-wrap gap-x-8 gap-y-2'>
            {[...EXPERIENCE_STATS, { value: '5.0', label: 'בגוגל' }].map((stat) => (
              <li key={stat.label} className='flex items-baseline gap-2'>
                <span className='text-h3 text-ink' dir='ltr'>
                  {stat.value}
                </span>
                <span className='text-small text-ink-muted'>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The collage: the main photo, a detail overlapping its corner, and the card. */}
        <div className='relative order-first lg:order-none'>
          <Photo
            image={image}
            priority
            sizes='(min-width: 1024px) 50vw, 100vw'
            className='aspect-[4/3] w-full object-cover shadow-raised lg:aspect-[5/6]'
          />
          <div className='absolute -bottom-8 end-4 w-[38%] overflow-hidden border-4 border-surface shadow-raised md:-bottom-10 md:end-[-1.5rem]'>
            <Photo image={detailImage} sizes='20vw' className='aspect-[3/4] w-full object-cover' />
          </div>
          <div className='absolute start-4 top-4 flex flex-col gap-2 rounded-card bg-surface-raised/85 p-4 shadow-card backdrop-blur-md md:start-[-1.5rem] md:top-10 md:p-5'>
            <p className='text-eyebrow text-ink-muted'>מה תקבלו ביד</p>
            <ul className='flex flex-col gap-1.5'>
              {deliverables.map((item, index) => (
                <li key={item} className='flex items-center gap-2.5 text-small font-semibold text-ink'>
                  <span className='inline-flex size-6 items-center justify-center rounded-full bg-primary-deep text-eyebrow text-on-dark' dir='ltr'>
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
