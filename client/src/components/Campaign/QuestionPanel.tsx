import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { Photo } from '@/components/ui/Photo';
import type { SiteImage } from '@/constants/siteImages';
import { cn } from '@/lib/cn';

interface QuestionPanelProps {
  items: { question: string; answer: string }[];
  /** Fills the half beside the questions, from `lg` up. */
  image: SiteImage;
}

/**
 * The questions people ask themselves, all in view in one tile. One answer is
 * open at a time, and the first starts open so it's clear the rest open too.
 * Shorter than QuestionCubes, for pages where the cubes take too much room.
 */
export function QuestionPanel({ items, image }: QuestionPanelProps) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className='grid overflow-hidden rounded-tile bg-primary text-on-dark lg:grid-cols-[1fr_1.4fr]'>
      <div className='relative hidden lg:block'>
        <Photo image={image} alt='' sizes='40vw' className='absolute inset-0 size-full' />
      </div>
      <ul className='divide-y divide-on-dark/20 px-5 py-2 md:px-10 md:py-6'>
        {items.map(({ question, answer }, index) => {
          const open = index === openIndex;
          const answerId = `${id}-${index}`;
          return (
            <li key={question}>
              <button
                type='button'
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setOpenIndex(open ? null : index)}
                className='flex w-full items-center justify-between gap-4 py-3.5 text-start text-h3 font-extrabold leading-tight'
              >
                {question}
                <Plus
                  aria-hidden
                  strokeWidth={2}
                  className={cn(
                    'size-6 shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none',
                    open && 'rotate-45',
                  )}
                />
              </button>
              <div
                id={answerId}
                aria-hidden={!open}
                className={cn(
                  'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                  open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <p className='overflow-hidden text-body text-on-dark/85'>
                  <span className='block pb-4 pe-10'>{answer}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
