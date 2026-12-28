import { PLAN_CHECKLIST_UNSAID } from '@/data/plan-checklist';

/** What nobody brought up in the meeting, and beside it how the family lives with it afterwards. */
export function UnsaidList() {
  return (
    <ul className='divide-y divide-line rounded-tile bg-surface-raised px-5 md:px-10'>
      {PLAN_CHECKLIST_UNSAID.map(({ unsaid, result }) => (
        <li key={unsaid} className='grid gap-1.5 py-5 md:grid-cols-2 md:items-center md:gap-10 md:py-7'>
          <p className='text-balance text-h3 font-extrabold leading-tight md:text-h2 md:font-extrabold'>{unsaid}</p>
          <p className='text-lead text-ink-muted'>{result}</p>
        </li>
      ))}
    </ul>
  );
}
