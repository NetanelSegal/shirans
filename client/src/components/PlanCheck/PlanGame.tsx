import { useState } from 'react';
import Button, { ButtonLink } from '@/components/ui/Button';
import { PLAN_CHECK_ORDER_HREF, PLAN_NOTES } from '@/data/plan-check';
import { cn } from '@/lib/cn';
import { PlanDrawing } from './PlanDrawing';

/** Where a tap finds each note, in the drawing's centimetres: [note index, x1, y1, x2, y2]. Generous, for fingers. */
const REGIONS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [0, 110, 30, 460, 290],
  [1, 640, 360, 1230, 480],
  [2, 900, -60, 1270, 360],
  [3, 640, 480, 960, 900],
  [4, 960, 480, 1270, 900],
  [5, -24, 400, 640, 900],
];

const PROBLEMS = PLAN_NOTES.flatMap((note, index) => (note.kind === 'works' ? [] : [index]));
const ALL = PLAN_NOTES.map((_, index) => index);

type Feedback = { kind: 'note'; index: number } | { kind: 'miss' } | null;

/**
 * The sample plan as a game: it looks fine until the visitor starts tapping
 * and the notes appear, just as they do on a plan that comes back. "Show me
 * all" is there for anyone who would rather not play, or can't tap a drawing.
 */
export function PlanGame() {
  const [shown, setShown] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [gaveUp, setGaveUp] = useState(false);

  const found = PROBLEMS.filter((index) => shown.includes(index)).length;
  const done = found === PROBLEMS.length;

  const pick = (x: number, y: number) => {
    if (done) return;
    const hit = REGIONS.find(([, x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2);
    if (!hit) return setFeedback({ kind: 'miss' });
    const [index] = hit;
    setShown((current) => (current.includes(index) ? current : [...current, index]));
    setFeedback({ kind: 'note', index });
  };

  const revealAll = () => {
    setGaveUp(true);
    setShown(ALL);
    setFeedback(null);
  };

  const listed = done ? ALL : feedback?.kind === 'note' ? [feedback.index] : [];

  return (
    <div className='grid items-start gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-12'>
      <div className='bg-surface-raised p-2 text-ink sm:p-6'>
        <PlanDrawing
          shown={done ? ALL : shown}
          onPick={pick}
          className={cn('h-auto w-full touch-manipulation', !done && 'cursor-pointer')}
        />
        <p className='mt-2 text-center text-small text-ink-muted'>תוכנית לדוגמה, להמחשה בלבד</p>
      </div>

      <div className='flex flex-col items-start gap-6'>
        <div className='flex w-full items-center justify-between gap-4 border-b border-on-dark/30 pb-5'>
          <p className='text-h3'>
            {gaveUp ? 'אלה חמש הבעיות' : `מצאתם ${found} מתוך ${PROBLEMS.length}`}
          </p>
          <div aria-hidden className='flex gap-2'>
            {PROBLEMS.map((index, position) => (
              <span
                key={index}
                className={cn(
                  'size-3 rounded-full border border-on-dark transition-colors duration-300 ease-out',
                  position < found && 'bg-surface',
                )}
              />
            ))}
          </div>
        </div>

        <div aria-live='polite' className='w-full'>
          {listed.length === 0 && (
            <p className='text-lead text-on-dark/85'>
              {feedback?.kind === 'miss'
                ? 'כאן דווקא הכול בסדר. חפשו איפה יהיה צר, חסום או חשוך.'
                : 'לחצו על התוכנית במקום שנראה לכם לא נכון.'}
            </p>
          )}
          <ul className='flex flex-col gap-5'>
            {listed.map((index) => {
              const note = PLAN_NOTES[index];
              return (
                <li key={note.title} className='flex gap-4'>
                  <span className='inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-small font-semibold text-ink'>
                    {index + 1}
                  </span>
                  <div>
                    <h3 className={done ? 'text-body font-semibold' : 'text-h3'}>
                      {note.kind === 'works' && !done && 'דווקא זה עובד: '}
                      {note.title}
                    </h3>
                    <p className={done ? 'text-small text-on-dark/85' : 'text-body text-on-dark/85'}>{note.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {done ? (
          <div className='flex flex-col items-start gap-5 border-t border-on-dark/30 pt-6'>
            <p className='text-balance text-h3'>
              {gaveUp ? 'קל לפספס, נכון?' : 'מצאתם את כולן, יש לכם עין טובה.'} ככה בדיוק תחזור אליכם התוכנית שלכם.
            </p>
            <ButtonLink to={PLAN_CHECK_ORDER_HREF} variant='light'>
              לבדוק את התוכנית שלי
            </ButtonLink>
          </div>
        ) : (
          <Button variant='outline' onClick={revealAll}>
            תראי לי את כולן
          </Button>
        )}
      </div>
    </div>
  );
}
