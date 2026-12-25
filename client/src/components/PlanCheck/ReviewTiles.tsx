import { useState } from 'react';
import type { TestimonialResponse } from '@shirans/shared';
import { TestimonialsStripSkeleton } from '@/components/skeletons';
import { Carousel } from '@/components/ui/Carousel';
import { useTestimonials } from '@/hooks/useTestimonials';
import { cn } from '@/lib/cn';

/** Longer than this and the tile shows the opening, with a button for the rest. */
const LONG = 170;
const TONES = ['bg-primary text-on-dark', 'bg-surface-raised text-ink', 'bg-surface-sunken text-ink'];

function ReviewTile({ name, message, tone }: Pick<TestimonialResponse, 'name' | 'message'> & { tone: string }) {
  const [open, setOpen] = useState(false);
  const isLong = message.length > LONG;
  return (
    <figure className={cn('flex h-full min-h-80 flex-col justify-between gap-6 rounded-tile p-6 md:p-8', tone)}>
      <div>
        <blockquote className={cn('text-lead font-semibold leading-relaxed', isLong && !open && 'line-clamp-6')}>
          {message}
        </blockquote>
        {isLong && (
          <button
            type='button'
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className='min-h-11 text-small underline underline-offset-4'
          >
            {open ? 'פחות' : 'להמשך הביקורת'}
          </button>
        )}
      </div>
      <figcaption className='text-h3 font-extrabold'>{name}</figcaption>
    </figure>
  );
}

/** The site's client reviews, in this page's big tiles. */
export function ReviewTiles() {
  const { data, isLoading } = useTestimonials();
  if (isLoading) return <TestimonialsStripSkeleton />;
  if (!data?.length) return null;
  return (
    <Carousel
      label='ביקורות'
      items={data}
      getKey={(review, index) => `${review.name}-${index}`}
      itemClassName='basis-[86%] md:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]'
      renderItem={(review, index) => <ReviewTile {...review} tone={TONES[index % TONES.length]} />}
    />
  );
}
