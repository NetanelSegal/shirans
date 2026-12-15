import EnterAnimation from '@/components/animations/EnterAnimation';
import BeforeAfterImage from '@/components/ui/BeforeAfterImage/BeforeAfterImage';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { OfferLanding } from '@/data/offer-landings';
import { cn } from '@/lib/cn';

/** Proof: Shiran's own work, one large photo and the rest beside it, and before/after where there is one. */
export function GallerySection({
  id,
  gallery,
  beforeAfter,
}: {
  id: string;
  gallery: OfferLanding['gallery'];
  beforeAfter?: OfferLanding['beforeAfter'];
}) {
  return (
    <Section tone='soft' aria-labelledby={id}>
      <EnterAnimation>
        <SectionHeading id={id} title={gallery.title} subtitle={gallery.subtitle} className='mb-10 md:mb-14' />
        <ul className='grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4'>
          {gallery.images.map((image, index) => (
            <li
              key={image.alt}
              className={cn('overflow-hidden', index === 0 && 'col-span-2 md:row-span-2')}
            >
              <Photo
                image={image}
                sizes={index === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
                className='size-full min-h-full object-cover aspect-[4/3]'
              />
            </li>
          ))}
        </ul>

        {beforeAfter && beforeAfter.length > 0 && (
          <div className='mt-14 flex flex-col gap-8'>
            <h3 className='text-h3 text-ink'>לפני ואחרי</h3>
            <ul className='grid gap-8 md:grid-cols-2'>
              {beforeAfter.map((pair) => (
                <li key={pair.caption} className='flex flex-col gap-3'>
                  <BeforeAfterImage beforeSrc={pair.before} afterSrc={pair.after} alt={pair.caption} />
                  <p className='text-small text-ink-muted'>{pair.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </EnterAnimation>
    </Section>
  );
}
