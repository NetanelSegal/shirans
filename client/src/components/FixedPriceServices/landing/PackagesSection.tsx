import { Check } from 'lucide-react';
import EnterAnimation from '@/components/animations/EnterAnimation';
import { ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { buildWhatsAppHref } from '@/constants/contact';
import type { LandingPackage } from '@/data/offer-landings';
import { cn } from '@/lib/cn';

/** The packages side by side, the recommended one on the dark band's colour, each with its own order button. */
export function PackagesSection({ id, packages }: { id: string; packages: LandingPackage[] }) {
  return (
    <Section id='packages' aria-labelledby={id} className='scroll-mt-[var(--nav-height)]'>
      <EnterAnimation>
        <SectionHeading
          id={id}
          title='בוחרים את מה שמתאים לכם'
          subtitle='מחיר קבוע, בלי הפתעות. הפגישה יורדת מהמחיר אם ממשיכים לתכנון המלא.'
          className='mb-10 md:mb-14'
        />
        <ul className='mx-auto grid max-w-5xl gap-6 md:grid-cols-2'>
          {packages.map((pkg) => {
            const dark = pkg.recommended;
            return (
              <li
                key={pkg.name}
                className={cn(
                  'relative flex flex-col gap-6 p-7 shadow-card md:p-10',
                  dark ? 'bg-primary-deep text-on-dark' : 'bg-surface-soft text-ink ring-1 ring-line',
                )}
              >
                {dark && (
                  <span className='absolute -top-3 start-7 rounded-full bg-on-dark px-3 py-1 text-small font-semibold text-ink md:start-10'>
                    מומלץ
                  </span>
                )}
                <div className='flex flex-col gap-2'>
                  <h3 className='text-h3'>{pkg.name}</h3>
                  <p className={cn('text-body', dark ? 'text-on-dark/85' : 'text-ink-muted')}>{pkg.tagline}</p>
                </div>
                <ShekelAmount value={pkg.amount} className='text-h1' />
                <ul className='flex flex-col gap-3'>
                  {pkg.items.map((item) => (
                    <li key={item} className='flex items-start gap-3 text-body'>
                      <Check aria-hidden strokeWidth={1.5} className='mt-1 size-5 shrink-0' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  to={buildWhatsAppHref(pkg.orderMessage)}
                  variant={dark ? 'light' : 'primary'}
                  className='mt-auto self-stretch justify-center sm:self-start'
                >
                  {dark ? 'אני רוצה תכנון מלא' : 'לקביעת פגישת תכנון'}
                </ButtonLink>
              </li>
            );
          })}
        </ul>
      </EnterAnimation>
    </Section>
  );
}
