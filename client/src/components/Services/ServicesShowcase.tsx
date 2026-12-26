import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Photo } from '@/components/ui/Photo';
import { PLAN_CHECK_SERVICE, SERVICES, type Service } from '@/constants/services';
import { cn } from '@/lib/cn';

/**
 * The home page's services as a photo mosaic: the main service large, the rest
 * as tiles with their name over the photo. On desktop the description slides
 * up on hover; on a phone only the main service shows it, so the small tiles
 * stay clean. The whole tile is the link.
 *
 * Desktop (4 columns): the first service fills 2×2, four tiles sit beside it,
 * two run wide underneath, and the plan check closes it as a full-width strip.
 * Phone: the first and the last full width, the rest two across.
 */
const LAYOUT = [
  'col-span-2 md:row-span-2',
  '',
  '',
  '',
  '',
  'md:col-span-2',
  'md:col-span-2',
  'col-span-2 md:col-span-4',
];

function Tile({ service, className, featured }: { service: Service; className?: string; featured?: boolean }) {
  const isStrip = service.id === PLAN_CHECK_SERVICE.id;
  const wide = featured || isStrip;
  return (
    <li className={cn('group relative isolate min-h-56 overflow-hidden bg-primary-deep', className)}>
      <Photo
        image={service.image}
        sizes={wide ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
        className={cn(
          'absolute inset-0 -z-10 size-full transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none',
          service.imageClassName,
          // The cutout sits at the far side, clear of the text.
          isStrip && 'object-left pr-32 md:px-12',
        )}
      />
      {!isStrip && (
        <div
          aria-hidden
          className='absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/90 via-primary-deep/35 to-primary-deep/0 transition-opacity duration-500 group-hover:opacity-100'
        />
      )}
      <div className='flex h-full flex-col justify-end gap-2 p-4 text-on-dark sm:p-6'>
        {featured && <span className='text-eyebrow font-semibold tracking-wide text-on-dark/75'>השירות המרכזי</span>}
        <h3 className={cn('text-on-dark', featured ? 'text-h2' : 'text-h3')}>
          <Link to={service.href} className='after:absolute after:inset-0 focus-visible:outline-none'>
            {service.title}
          </Link>
        </h3>
        {/* Always visible on touch screens; slides up on hover where there is one. */}
        <p
          className={cn(
            'max-w-md text-small text-on-dark/85',
            'hover-capable:max-h-0 hover-capable:translate-y-2 hover-capable:opacity-0',
            'hover-capable:transition-all hover-capable:duration-500 hover-capable:ease-out',
            'hover-capable:group-hover:max-h-24 hover-capable:group-hover:translate-y-0 hover-capable:group-hover:opacity-100',
            'hover-capable:group-focus-within:max-h-24 hover-capable:group-focus-within:opacity-100',
            wide && 'hover-capable:max-h-24 hover-capable:translate-y-0 hover-capable:opacity-100',
            !featured && 'hidden sm:block',
          )}
        >
          {service.description}
        </p>
        <span className='inline-flex items-center gap-1 text-small font-semibold text-on-dark underline-offset-4 group-hover:underline'>
          לפרטים
          <ArrowLeft className='size-4 transition-transform duration-300 group-hover:-translate-x-1' strokeWidth={1.75} aria-hidden />
        </span>
      </div>
      {/* A thin frame that draws in on hover */}
      <span
        aria-hidden
        className='pointer-events-none absolute inset-3 border border-on-dark/0 transition-colors duration-500 group-hover:border-on-dark/40'
      />
    </li>
  );
}

export function ServicesShowcase() {
  return (
    <ul className='grid auto-rows-[minmax(14rem,auto)] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:auto-rows-[16rem]'>
      {SERVICES.map((service, index) => (
        <Tile key={service.id} service={service} className={LAYOUT[index]} featured={index === 0} />
      ))}
    </ul>
  );
}
