import { useState } from 'react';
import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { buildWhatsAppHref } from '@/constants/contact';
import { PLAN_CHECK_QUESTIONS } from '@/data/plan-check';
import { cn } from '@/lib/cn';

function countLabel(count: number): string {
  if (count === 0) return 'סימנתם? אפשר לשלוח לי את השאלות שלכם.';
  if (count === 1) return 'סימנתם שאלה אחת. שווה לקבל עליה תשובה לפני שמאשרים.';
  return `סימנתם ${count} שאלות. שווה לקבל עליהן תשובה לפני שמאשרים.`;
}

function buildMessage(marked: string[]): string {
  if (marked.length === 0) return 'היי שירן, יש לי תוכנית ויש לי שאלות לגביה.';
  return `היי שירן, יש לי תוכנית, ואלה השאלות שמטרידות אותי:\n${marked.map((question) => `• ${question}`).join('\n')}`;
}

/**
 * The questions as a list to mark. Marking one fills its row with navy and
 * shows what the check does about it; the marked ones go into the WhatsApp
 * message.
 */
export function QuestionWall() {
  const [marked, setMarked] = useState<string[]>([]);
  const toggle = (question: string) =>
    setMarked((current) =>
      current.includes(question) ? current.filter((item) => item !== question) : [...current, question],
    );
  // Keep the page's order in the message, whatever order they were marked in.
  const inOrder = PLAN_CHECK_QUESTIONS.map((item) => item.question).filter((question) => marked.includes(question));

  return (
    <>
      <ul className='border-b border-ink'>
        {PLAN_CHECK_QUESTIONS.map(({ question, answer }, index) => {
          const isMarked = marked.includes(question);
          const answerId = `plan-check-answer-${index}`;
          return (
            <li
              key={question}
              className={cn(
                'relative -mx-gutter border-t px-gutter transition-colors duration-300 ease-out motion-reduce:transition-none md:mx-0 md:px-8',
                isMarked ? 'border-on-dark/30 bg-primary-deep text-on-dark' : 'border-ink text-ink hover:bg-surface-raised',
              )}
            >
              <div className='grid py-6 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12 md:py-8'>
                <button
                  type='button'
                  aria-pressed={isMarked}
                  aria-describedby={isMarked ? answerId : undefined}
                  onClick={() => toggle(question)}
                  className='flex items-center justify-between gap-5 text-start after:absolute after:inset-0 md:flex-row-reverse md:justify-end'
                >
                  <span className='text-balance text-h2 font-light'>{question}</span>
                  <span
                    aria-hidden
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full border',
                      isMarked ? 'border-on-dark bg-surface text-ink' : 'border-ink',
                    )}
                  >
                    {isMarked && <Check strokeWidth={2} className='size-5' />}
                  </span>
                </button>
                <p
                  id={answerId}
                  hidden={!isMarked}
                  className='mt-4 max-w-measure text-body text-on-dark/85 md:mt-0'
                >
                  {answer}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className='mt-8 flex flex-col items-start gap-5 md:mt-10 md:flex-row md:items-center md:justify-between'>
        <p aria-live='polite' className='text-balance text-h3 text-ink'>
          {countLabel(marked.length)}
        </p>
        <ButtonLink to={buildWhatsAppHref(buildMessage(inOrder))} variant='primary' className='shrink-0'>
          לשלוח לי בוואטסאפ
        </ButtonLink>
      </div>
    </>
  );
}
