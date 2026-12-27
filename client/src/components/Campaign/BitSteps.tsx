import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ButtonLink, buttonStyles } from '@/components/ui/Button';
import { PHONE_DISPLAY } from '@/constants/contact';

interface BitStepsProps {
  /** Three steps: pay, say you paid, get the guide. */
  steps: { title: string; text: string }[];
  /** The WhatsApp message that says the payment was made. */
  paidHref: string;
}

/** The three ordering steps, with the two things a buyer does here: copy the Bit number, and say they paid. */
export function BitSteps({ steps, paidHref }: BitStepsProps) {
  const [copied, setCopied] = useState(false);

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY.replace(/\D/g, ''));
      setCopied(true);
    } catch {
      // Clipboard blocked: the number is written in the step, so it can still be typed.
      setCopied(false);
    }
  };

  const actions = [
    <button key='copy' type='button' onClick={copyNumber} className={buttonStyles({ variant: 'light' })}>
      {copied ? <Check aria-hidden className='size-5' /> : <Copy aria-hidden className='size-5' />}
      <span aria-live='polite'>{copied ? 'המספר הועתק' : 'העתקת המספר'}</span>
    </button>,
    <ButtonLink key='paid' to={paidHref} variant='light'>
      שילמתי, שלחו לי
    </ButtonLink>,
  ];

  return (
    <ol className='grid gap-8 rounded-tile bg-primary p-6 text-on-dark md:grid-cols-3 md:p-10'>
      {steps.map((step, index) => (
        <li key={step.title} className='flex gap-5 md:flex-col'>
          <span aria-hidden className='w-10 shrink-0 text-h1 font-extrabold leading-none'>
            {index + 1}
          </span>
          <div className='flex flex-col items-start'>
            <h3 className='text-h3 font-bold'>{step.title}</h3>
            <p className='mb-4 mt-1 text-body text-on-dark/85'>{step.text}</p>
            {actions[index]}
          </div>
        </li>
      ))}
    </ol>
  );
}
