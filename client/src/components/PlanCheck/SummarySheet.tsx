import { NOTE_KIND_LABEL, PLAN_NOTES, type NoteKind } from '@/data/plan-check';
import { NoteNumber } from './NoteNumber';

const ORDER: NoteKind[] = ['works', 'issue', 'must'];

/** The written summary that comes with the plan, filled in from the sample plan's notes. */
export function SummarySheet() {
  return (
    <div className='grid gap-6 bg-surface-raised p-6 shadow-card md:grid-cols-3 md:gap-8 md:p-10'>
      {ORDER.map((kind) => (
        <div key={kind} className='flex flex-col gap-4 border-t-2 border-ink pt-4'>
          <h4 className='text-h3 text-ink'>{NOTE_KIND_LABEL[kind]}</h4>
          <ul className='flex flex-col gap-3'>
            {PLAN_NOTES.map((note, index) =>
              note.kind === kind ? (
                <li key={note.title} className='flex items-start gap-3 text-body text-ink-muted'>
                  <NoteNumber number={index + 1} kind={kind} />
                  <span className='pt-0.5'>{note.short}</span>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
