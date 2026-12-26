import { ButtonLink } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { SITE_IMAGES } from '@/constants/siteImages';
import { PLAN_CHECK_PATH, PLAN_CHECK_PRICE } from '@/data/plan-check';

/** A band that sends visitors who already hold a plan to the plan-check page. */
export function PlanCheckPromo() {
  return (
    <Section tone='dark' spacing='tight' aria-labelledby='plan-check-promo-heading'>
      <div className='grid items-center gap-8 md:grid-cols-2 md:gap-12'>
        <div className='flex flex-col items-start gap-5'>
          <h2 id='plan-check-promo-heading' className='text-h1 text-balance text-on-dark'>
            כבר יש לכם תוכנית?
          </h2>
          <p className='max-w-measure text-lead text-on-dark/85'>
            לפני שמאשרים, אעבור עליה ואסמן מה לתקן. {PLAN_CHECK_PRICE} ₪, תוך 48 שעות.
          </p>
          <ButtonLink to={PLAN_CHECK_PATH} variant='light' size='lg' arrow>
            לבדיקת התוכנית
          </ButtonLink>
        </div>
        <Photo
          image={SITE_IMAGES.planCheckHouse}
          alt='דגם של בית לדוגמה, במבט מלמעלה'
          sizes='(min-width: 768px) 50vw, 100vw'
          className='order-first w-full md:order-none'
        />
      </div>
    </Section>
  );
}
