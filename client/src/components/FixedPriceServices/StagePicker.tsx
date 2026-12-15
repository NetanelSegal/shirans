import { useState } from 'react';
import { LineIcon } from '@/components/ui/LineIcon';
import { STAGES, servicesInStage, type StageId } from '@/data/fixed-price-services';
import { cn } from '@/lib/cn';
import { OfferTile } from './OfferTile';

/**
 * "באיזה שלב אתם?" — three tabs, one per stage, and the services made for it.
 * Every panel is in the HTML (inactive ones `hidden`), so search engines and
 * the prerender read all the services, not only the first stage's.
 */
export function StagePicker() {
  const [active, setActive] = useState<StageId>(STAGES[0].id);

  return (
    <div className='flex flex-col gap-8 md:gap-10'>
      <div role='tablist' aria-label='באיזה שלב אתם?' className='grid grid-cols-3 gap-2 sm:gap-3'>
        {STAGES.map((stage) => {
          const selected = stage.id === active;
          return (
            <button
              key={stage.id}
              type='button'
              role='tab'
              id={`stage-tab-${stage.id}`}
              aria-selected={selected}
              aria-controls={`stage-panel-${stage.id}`}
              onClick={() => setActive(stage.id)}
              className={cn(
                'flex flex-col items-center gap-2 rounded-card border px-2 py-4 text-center sm:flex-row sm:justify-center sm:gap-3 sm:px-4',
                'transition-colors duration-200 ease-out motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                selected
                  ? 'border-ink bg-ink text-on-dark'
                  : 'border-line bg-transparent text-ink hover-capable:hover:border-ink',
              )}
            >
              <LineIcon name={stage.icon} className='size-6 shrink-0' />
              <span className='text-small font-semibold sm:text-body sm:font-semibold'>{stage.label}</span>
            </button>
          );
        })}
      </div>

      {STAGES.map((stage) => (
        <div
          key={stage.id}
          role='tabpanel'
          id={`stage-panel-${stage.id}`}
          aria-labelledby={`stage-tab-${stage.id}`}
          hidden={stage.id !== active}
          className={cn(stage.id === active ? 'flex flex-col gap-6' : 'hidden')}
        >
          <p className='max-w-measure text-lead text-ink-muted'>{stage.hint}</p>
          <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {servicesInStage(stage.id).map((service) => (
              <li key={service.slug}>
                <OfferTile service={service} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
