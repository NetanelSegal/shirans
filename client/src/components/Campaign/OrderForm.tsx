import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import { orderFormSchema, type OrderFormInput, type OrderFormOutput } from '@shirans/shared';
import useEmailSend from '@/components/Contact/useEmailSend';
import Button from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Input } from '@/components/ui/Input';
import { isPreviewDeploy } from '@/config/env';
import { trackLead } from '@/lib/analytics';
import { submitContact } from '@/services/contact.service';

interface OrderFormProps {
  /** A short id of the product, e.g. "plan-checklist": remembers in this tab that the form was sent. */
  id: string;
  /** What is being bought, as Shiran will read it in the order. */
  product: string;
  price: number;
  /** WhatsApp link, offered if the form fails to send. */
  helpHref: string;
  /** The payment step. Shown only once the details were received. */
  children: ReactNode;
}

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const storageKey = (id: string) => `order-sent:${id}`;

/** Only a flag, never the details: a phone may reload the tab while the buyer is in the Bit app. */
function wasSent(id: string): boolean {
  try {
    return sessionStorage.getItem(storageKey(id)) === '1';
  } catch {
    return false;
  }
}

function rememberSent(id: string): void {
  try {
    sessionStorage.setItem(storageKey(id), '1');
  } catch {
    // Storage blocked: the buyer fills the form again after a reload.
  }
}

/**
 * The first step of buying a guide: name, phone and email, and then the payment
 * step. The details go to Shiran's inbox and to the admin's contacts list, as
 * in ContactForm; either one landing counts as received.
 */
export function OrderForm({ id, product, price, helpHref, children }: OrderFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormInput, unknown, OrderFormOutput>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: { name: '', phoneNumber: '', email: '', marketingConsent: false },
  });
  const { sendEmail } = useEmailSend();
  const [status, setStatus] = useState<Status>(() => (wasSent(id) ? 'sent' : 'idle'));
  const [justSent, setJustSent] = useState(false);
  const sentRef = useRef<HTMLParagraphElement>(null);

  // The form is replaced by the payment step, so focus and scroll follow it.
  useEffect(() => {
    if (!justSent) return;
    sentRef.current?.focus({ preventScroll: true });
    sentRef.current?.scrollIntoView({ block: 'center' });
  }, [justSent]);

  const onSubmit = async ({ name, phoneNumber, email, marketingConsent }: OrderFormOutput) => {
    setStatus('sending');
    // A preview deploy sends nothing, but still opens the payment step so it can be reviewed.
    if (!isPreviewDeploy) {
      const message = `הזמנה: ${product}, ${price} ₪. נשלח לפני התשלום. מאשר/ת לקבל עדכונים: ${marketingConsent ? 'כן' : 'לא'}.`;
      const results = await Promise.allSettled([
        sendEmail({ name, phoneNumber, email, context: message }).then((res) => {
          if (!res) throw new Error('Email not sent');
        }),
        submitContact({ name, phoneNumber, email, message }),
      ]);
      if (results.every((result) => result.status === 'rejected')) {
        setStatus('failed');
        return;
      }
      trackLead('product_order');
    }
    rememberSent(id);
    setStatus('sent');
    setJustSent(true);
  };

  if (status === 'sent') {
    return (
      <>
        <p ref={sentRef} tabIndex={-1} className='mb-5 flex items-center gap-3 text-lead font-semibold text-ink outline-none'>
          <Check aria-hidden strokeWidth={2.5} className='size-6 shrink-0' />
          {isPreviewDeploy ? 'זו גרסת תצוגה, הפרטים לא נשלחו. כך נראה השלב הבא:' : 'הפרטים אצלי. עכשיו נשאר רק לשלם.'}
        </p>
        {children}
      </>
    );
  }

  return (
    <div className='grid items-center gap-6 rounded-tile bg-primary p-4 text-on-dark md:grid-cols-2 md:gap-10 md:p-10'>
      <div className='px-2 pt-2 md:p-0'>
        <h3 className='text-h2 font-extrabold'>לאן לשלוח לכם?</h3>
        <p className='mt-2 max-w-measure text-lead text-on-dark/85'>משאירים שם, טלפון ומייל, ואז עוברים לתשלום.</p>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className='flex flex-col gap-3 rounded-panel bg-surface-raised p-4 text-ink md:p-6'
      >
        <Input label='שם מלא' required autoComplete='name' {...register('name')} error={errors.name} />
        <Input
          label='טלפון'
          type='tel'
          required
          autoComplete='tel'
          dir='rtl'
          {...register('phoneNumber')}
          error={errors.phoneNumber}
        />
        <Input label='אימייל' type='email' required autoComplete='email' {...register('email')} error={errors.email} />
        <Checkbox label='אשמח לקבל משירן גם טיפים ועדכונים' className='py-2' {...register('marketingConsent')} />
        <Button type='submit' arrow fullWidth disabled={status === 'sending'}>
          {status === 'sending' ? 'שולח…' : 'המשך לתשלום'}
        </Button>
        {status === 'failed' && (
          <p role='alert' className='text-small text-danger'>
            הפרטים לא נשלחו. נסו שוב, או{' '}
            <a href={helpHref} target='_blank' rel='noopener noreferrer' className='underline underline-offset-4'>
              כתבו לי בוואטסאפ
            </a>
            .
          </p>
        )}
        <p className='text-small text-ink-muted'>
          הפרטים נשמרים אצלי כדי לשלוח לכם את ההזמנה, לפי{' '}
          <a href='/privacy' target='_blank' rel='noopener' className='underline underline-offset-4'>
            מדיניות הפרטיות
          </a>
          .
        </p>
      </form>
    </div>
  );
}
