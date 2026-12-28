import type { ReactNode } from 'react';
import { RotatingHeadline } from '@/components/Campaign/RotatingHeadline';
import { Container } from '@/components/ui/Section';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { PLAN_CHECK_PRICE, planCheckHero } from '@/data/plan-check';
import { PlanToHouse } from './PlanToHouse';

/**
 * The first screen: a question people ask themselves, big, over the sample
 * plan as it rises into a house, with the price and the order button beside it.
 */
export function PlanCheckHero({ children }: { children: ReactNode }) {
  return (
    <section
      aria-labelledby='plan-check-title'
      className='relative isolate overflow-hidden rounded-b-tile bg-primary-deep text-on-dark'
    >
      <Container className='grid items-center gap-x-10 pb-8 pt-[calc(var(--nav-height)+1.25rem)] lg:min-h-svh lg:grid-cols-[1fr_1.15fr] lg:pb-10'>
        <div className='lg:self-end'>
          <RotatingHeadline id='plan-check-title' name={planCheckHero.name} questions={planCheckHero.questions} />
        </div>

        <PlanToHouse className='-mx-4 -mt-2 sm:mx-0 lg:row-span-2 lg:-me-10' />

        <div className='mt-5 flex flex-col gap-5 lg:mt-8 lg:self-start'>
          <p className='max-w-measure text-lead text-on-dark/85'>{planCheckHero.subtitle}</p>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
            <ShekelAmount value={PLAN_CHECK_PRICE} className='text-h1 font-bold' />
            {children}
          </div>
          <p className='text-small text-on-dark/85'>{planCheckHero.credit}</p>
        </div>
      </Container>
    </section>
  );
}
