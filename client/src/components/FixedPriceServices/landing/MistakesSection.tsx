import { X } from 'lucide-react';
import EnterAnimation from '@/components/animations/EnterAnimation';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { OfferLanding } from '@/data/offer-landings';

/** The problem, made concrete: the mistakes the service prevents. */
export function MistakesSection({ id, mistakes }: { id: string; mistakes: OfferLanding['mistakes'] }) {
  return (
    <Section aria-labelledby={id}>
      <EnterAnimation>
        <SectionHeading id={id} title={mistakes.title} subtitle={mistakes.subtitle} className='mb-10 md:mb-14' />
        <ol className='grid gap-px bg-line/70 sm:grid-cols-2 lg:grid-cols-5'>
          {mistakes.items.map((item) => (
            <li key={item.title} className='flex flex-col gap-3 bg-surface px-6 py-8'>
              <span className='inline-flex size-10 items-center justify-center rounded-full ring-1 ring-line'>
                <X aria-hidden strokeWidth={1.25} className='size-5 text-accent' />
              </span>
              <h3 className='text-h3 text-ink'>{item.title}</h3>
              <p className='text-small text-ink-muted'>{item.description}</p>
            </li>
          ))}
        </ol>
      </EnterAnimation>
    </Section>
  );
}
