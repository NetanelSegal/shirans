import { useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import PageSeo from '@/components/Seo/PageSeo';
import Testimonials from '@/pages/Home/components/Testimonials';
import resultCta from '@/assets/calculator/result-cta.webp';
import { AboutShiranSection } from './sections/AboutShiranSection';
import { ContactCtaSection } from './sections/ContactCtaSection';
import { WhatIfSection } from './sections/WhatIfSection';
import FavoriteProjects from '@/components/FavoriteProjects';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { ProcessStepper } from '@/pages/Home/components/ProcessStepper';
import { ImagePanelSection } from './sections/ImagePanelSection';
import { ResultHero } from './sections/ResultHero';
import { StickyContactBar } from './sections/StickyContactBar';
import { readResult, type StoredResult } from './resultStorage';
import { useHideWhenReached } from './useHideWhenReached';
import { buildWhatsAppHref } from '@/constants/contact';
import { buildLeadWhatsAppMessage } from './whatsappMessage';

export default function CalculatorResult() {
  // Read before the first paint rather than in an effect: reading it afterwards
  // meant one frame of blank page for everyone, to cover a case that only
  // matters if this ever renders on a server.
  const [result] = useState<StoredResult | null>(readResult);
  const closingCtaRef = useRef<HTMLElement>(null);
  const showStickyBar = useHideWhenReached(closingCtaRef);


  // Nothing stored means there is no estimate to show — send them to the wizard.
  if (result === null) return <Navigate to="/calculator" replace />;

  // One message for both controls: the answers, the estimate, and a link to the
  // lead this page came from. Built after the guard, so it never has to account
  // for a result that isn't there.
  const whatsappHref = buildWhatsAppHref(buildLeadWhatsAppMessage(result));

  return (
    // The page owns the space between its sections, as one gap. Each section
    // used to bring its own padding, and only some did: the photo panels had
    // none, the rest had `py-section` — 16px on a phone, 128px on a
    // desktop. So neighbours either touched or sat an arbitrary distance apart,
    // and the coloured "what now" band ran straight into the cards on both
    // sides of it. The bottom padding is deeper than the rhythm because the
    // floating bar overlays the end of the page.
    <div
      dir="rtl"
      className="flex flex-col gap-14 bg-surface px-gutter pb-32 md:gap-20 lg:gap-24"
    >
      <PageSeo
        title="ההערכה שלכם - מחשבון עלות הבית | שירן גלעד"
        description="ההערכה הראשונית לעלות בניית הבית שלכם, על בסיס התשובות שמסרתם במחשבון."
        path="/calculator/result"
        noIndex
      />

      {/* Hero and "what if" share the navy and sit flush: one dark opening
          that hands the number straight to the controls that move it. */}
      <div className="flex flex-col">
        <ResultHero estimate={result.estimate} answers={result.answers} whatsappHref={whatsappHref} />
        <WhatIfSection answers={result.answers} estimate={result.estimate} />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <FavoriteProjects title="בתים שתכננתי" />
      </div>

      <div className="-mx-gutter">
        <Section tone="sunken" aria-labelledby="result-process-heading">
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <SectionHeading
              id="result-process-heading"
              title="מהמספר ועד המפתח"
              subtitle="חמישה שלבים מהפגישה הראשונה ועד הכניסה לבית. בחרו שלב ותראו כמה זמן הוא לוקח."
              align="start"
            />
            <ProcessStepper />
            <ButtonLink to="/process" variant="secondary" arrow className="self-start">
              כל הפרטים על התהליך
            </ButtonLink>
          </div>
        </Section>
      </div>

      <AboutShiranSection />

      <section>
        <h2 className="text-h3 text-center text-ink">
          כך מספרים על הדרך המשותפת
        </h2>
        <Testimonials />
      </section>

      <ImagePanelSection image={resultCta} sectionRef={closingCtaRef}>
        <ContactCtaSection
          title="מוכנים להתחיל את הצעד הבא?"
          subtitle="בואו לדבר על הבית שלכם."
          whatsappHref={whatsappHref}
        />
      </ImagePanelSection>

      <StickyContactBar visible={showStickyBar} whatsappHref={whatsappHref} />
    </div>
  );
}
