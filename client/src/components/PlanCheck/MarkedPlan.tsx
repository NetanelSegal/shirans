import { useState } from 'react';
import Button from '@/components/ui/Button';
import { NOTE_KIND_LABEL, PLAN_NOTES } from '@/data/plan-check';
import { NoteNumber } from './NoteNumber';
import { PlanDrawing } from './PlanDrawing';

const VIEWS = [
  { marked: false, label: 'התוכנית ששלחתם' },
  { marked: true, label: 'התוכנית שחוזרת אליכם' },
];

/**
 * The deliverable itself: a sample plan as it arrives and as it comes back,
 * with the numbered notes beside it.
 */
export function MarkedPlan() {
  const [marked, setMarked] = useState(true);

  return (
    <div className='bg-surface-raised p-4 shadow-card sm:p-6 md:p-10'>
      <div className='mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-8'>
        <div role='group' aria-label='תצוגת התוכנית' className='flex flex-wrap gap-2'>
          {VIEWS.map((view) => (
            <Button
              key={view.label}
              size='sm'
              variant={marked === view.marked ? 'primary' : 'quiet'}
              aria-pressed={marked === view.marked}
              onClick={() => setMarked(view.marked)}
            >
              {view.label}
            </Button>
          ))}
        </div>
        <p className='text-small text-ink-muted'>תוכנית לדוגמה, להמחשה בלבד</p>
      </div>

      <div className='grid items-start gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12'>
        <PlanDrawing marked={marked} className='-mx-2 h-auto w-[calc(100%+1rem)] text-ink sm:mx-0 sm:w-full' />
        <ol
          className={`flex flex-col transition-opacity duration-300 ease-out motion-reduce:transition-none ${marked ? '' : 'opacity-30'}`}
        >
          {PLAN_NOTES.map((note, index) => (
            <li key={note.title} className='flex gap-4 border-t border-line/70 py-4 first:border-t-0 first:pt-0'>
              <NoteNumber number={index + 1} kind={note.kind} />
              <div>
                <h3 className='text-body font-semibold text-ink'>
                  <span className='sr-only'>{NOTE_KIND_LABEL[note.kind]}: </span>
                  {note.title}
                </h3>
                <p className='text-small text-ink-muted'>{note.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
