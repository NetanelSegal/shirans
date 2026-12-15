import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Photo } from '@/components/ui/Photo';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { SITE_IMAGES } from '@/constants/siteImages';
import { lowestPrice, offerPath, type FixedPriceService } from '@/data/fixed-price-services';

/** A fixed-price service as a photo tile: what it is, from what price, and a way into its page. */
export function OfferTile({ service }: { service: FixedPriceService }) {
  const fromPrice = service.prices.length > 1;

  return (
    <Link
      to={offerPath(service)}
      className='group flex h-full flex-col overflow-hidden bg-surface-soft shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
    >
      <div className='overflow-hidden'>
        <Photo
          image={SITE_IMAGES[service.image]}
          sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          className='aspect-[4/3] w-full transition-transform duration-700 ease-out motion-reduce:transition-none hover-capable:group-hover:scale-105'
        />
      </div>
      <div className='flex flex-1 flex-col gap-3 p-6 md:p-7'>
        <h3 className='text-h3 text-ink'>{service.title}</h3>
        <p className='text-body text-ink-muted'>{service.short}</p>
        <div className='mt-auto flex items-center justify-between gap-4 border-t border-line/70 pt-4'>
          <p className='text-small text-ink-muted'>
            {fromPrice && 'החל מ-'}
            <ShekelAmount value={lowestPrice(service)} className='text-h3 text-ink' />
          </p>
          <span className='inline-flex items-center gap-1.5 text-small font-semibold text-ink underline-offset-4 hover-capable:group-hover:underline'>
            לפרטים
            <ArrowLeft aria-hidden strokeWidth={1.5} className='size-4' />
          </span>
        </div>
      </div>
    </Link>
  );
}
