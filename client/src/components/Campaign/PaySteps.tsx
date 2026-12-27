import { Lock } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';

interface PayStepsProps {
  /** Two steps: pay, get the product. */
  steps: { title: string; text: string }[];
  /** The product's fixed-amount payment page at Grow (pay.grow.link). */
  payHref: string;
  price: number;
  /** Cancellation and refund terms. The law wants them in front of the buyer before paying. */
  refund: string;
}

/** How to buy: pay on Grow's page, which opens in a new tab and takes the buyer's details, and get the file by email. */
export function PaySteps({ steps, payHref, price, refund }: PayStepsProps) {
  return (
    <div data-track-price={price} className='rounded-tile bg-primary p-6 text-on-dark md:p-10'>
      <ol className='grid gap-8 md:grid-cols-2'>
        {steps.map((step, index) => (
          <li key={step.title} className='flex gap-5 md:flex-col'>
            <span aria-hidden className='w-10 shrink-0 text-h1 font-extrabold leading-none'>
              {index + 1}
            </span>
            <div className='flex flex-col items-start'>
              <h3 className='text-h3 font-bold'>{step.title}</h3>
              <p className='mb-4 mt-1 text-body text-on-dark/85'>{step.text}</p>
              {index === 0 && (
                <ButtonLink to={payHref} variant='light'>
                  <Lock aria-hidden className='size-5' />
                  לתשלום מאובטח, {price} ₪
                </ButtonLink>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className='mt-8 border-t border-on-dark/25 pt-5 text-small text-on-dark/85'>
        <strong className='font-semibold'>ביטולים והחזרים:</strong> {refund}
      </p>
    </div>
  );
}
