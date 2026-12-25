import type { NoteKind } from '@/data/plan-check';
import { cn } from '@/lib/cn';

/** A note's number, drawn as its marker is on the plan: solid for a must, dashed for a problem, a plain ring for what works. */
export function NoteNumber({ number, kind }: { number: number; kind: NoteKind }) {
  return (
    <span
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-small font-semibold',
        kind === 'must' && 'border-primary-deep bg-primary-deep text-on-dark',
        kind === 'issue' && 'border-dashed border-ink text-ink',
        kind === 'works' && 'border-ink text-ink',
      )}
    >
      {number}
    </span>
  );
}
