import { useEffect, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { cn } from '@/lib/cn';

/**
 * On a phone, once the hero has scrolled away, the price and the order button
 * stay at the bottom of the screen: a visitor from an ad can act wherever they stop reading.
 */
export function StickyOrderBar({ amount, from, href }: { amount: number; from: boolean; href: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 bg-primary-deep px-5 py-3 text-on-dark shadow-overlay md:hidden',
        'transition-transform duration-300 ease-out motion-reduce:transition-none',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <p className='text-small text-on-dark/85'>
        {from && 'החל מ-'}
        <ShekelAmount value={amount} className='text-h3 text-on-dark' />
      </p>
      <ButtonLink to={href} variant='light' size='sm' tabIndex={visible ? 0 : -1}>
        להזמנה בוואטסאפ
      </ButtonLink>
    </div>
  );
}
