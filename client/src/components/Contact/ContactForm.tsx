import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ERROR_KEYS, footerFormSchema, type FooterFormInput, type FooterFormOutput } from '@shirans/shared';
import { getClientErrorMessage } from '@/constants/errorMessages';
import { isPreviewDeploy } from '@/config/env';
import { submitContact } from '@/services/contact.service';
import { Input } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { trackLead } from '@/lib/analytics';
import useEmailSend from './useEmailSend';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const PREVIEW_NOTICE = 'זו גרסת תצוגה — הטופס לא נשלח.';

/**
 * The lead form: name and phone (required), email and message (optional). Sends to the inbox (EmailJS) and
 * the admin's contacts list at once; either one landing counts as sent.
 *
 * `compact` drops the message box and lays the fields out in one row from
 * `md` up — for a page's first screen, where a tall form reads like the end
 * of the page.
 */
export function ContactForm({
  submitLabel = 'שליחה',
  className,
  compact = false,
}: {
  submitLabel?: string;
  className?: string;
  compact?: boolean;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FooterFormInput, unknown, FooterFormOutput>({ resolver: zodResolver(footerFormSchema) });
  const { sendEmail } = useEmailSend();
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (data: FooterFormOutput) => {
    setStatus('sending');
    const results = await Promise.allSettled([
      sendEmail(data).then((res) => {
        if (!res) throw new Error('Email not sent');
      }),
      submitContact({
        name: data.name,
        email: data.email ?? '',
        phoneNumber: data.phoneNumber,
        message: data.context ?? '',
      }),
    ]);

    if (results.some((result) => result.status === 'fulfilled')) {
      trackLead('contact_form');
      setStatus('sent');
      reset();
    } else {
      setStatus('failed');
    }
  };

  const message =
    status === 'sent'
      ? 'תודה! הפרטים התקבלו ואחזור אליכם בהקדם.'
      : status === 'failed'
        ? isPreviewDeploy
          ? PREVIEW_NOTICE
          : getClientErrorMessage(ERROR_KEYS.SERVER.CONTACT.SUBMIT_FAILED)
        : null;

  return (
    <form
      className={cn(compact ? 'grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-start' : 'flex flex-col gap-3', className)}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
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
      <Input label='אימייל (אופציונלי)' type='email' autoComplete='email' {...register('email')} error={errors.email} />
      {!compact && (
        <Input as='textarea' label='הודעה (אופציונלי)' rows={3} {...register('context')} error={errors.context} />
      )}

      <Button type='submit' arrow fullWidth disabled={status === 'sending'} className={compact ? 'md:h-full md:min-h-12' : 'mt-1'}>
        {status === 'sending' ? 'שולח…' : submitLabel}
      </Button>

      <p
        role='status'
        aria-live='polite'
        className={cn(
          'min-h-5 text-center text-small',
          compact && 'md:col-span-4',
          status === 'failed' ? 'text-danger' : 'text-success',
        )}
      >
        {message}
      </p>
    </form>
  );
}
