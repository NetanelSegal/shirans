import { Link } from 'react-router-dom';
import type { CostCalculatorAnswers } from '@shirans/shared';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { Eyebrow } from '@/components/ui/SectionHeading';
import resultHero from '@/assets/calculator/result-hero.webp';
import { ImagePanelSection } from './ImagePanelSection';
import { describeHouse, perSqm } from '../resultBreakdown';

interface ResultHeroProps {
  estimate: number;
  answers: CostCalculatorAnswers;
}

/**
 * The number is the reason the visitor is here, so it is the largest thing on
 * the page, set light like the site's headlines rather than boxed like a form
 * value. Around it: what it was computed for (so it reads as *their* number),
 * what it means per m² (the figure people compare with friends and builders),
 * and a way back to change an answer.
 */
export function ResultHero({ estimate, answers }: ResultHeroProps) {
  const facts = describeHouse(answers);

  return (
    <ImagePanelSection image={resultHero} minHeight="lg:min-h-[32rem]">
      <Eyebrow rule>ההערכה הראשונית שלכם</Eyebrow>
      <h1 className="mt-4 text-h2 text-balance text-ink">
        תודה! זה סדר הגודל לבניית הבית שלכם
      </h1>

      <ShekelAmount
        value={estimate}
        className="mt-8 block text-display leading-none tabular-nums text-ink"
      />

      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-small text-ink-muted">
        <div className="flex gap-1.5">
          <dt>למ״ר בנוי:</dt>
          <dd className="font-semibold text-ink">
            <ShekelAmount value={perSqm(estimate, answers.builtAreaSqm)} />
          </dd>
        </div>
        <div className="flex gap-1.5">
          <dt>מע״מ:</dt>
          <dd className="font-semibold text-ink">לא כולל</dd>
        </div>
      </dl>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="הנתונים שמסרתם">
        {facts.map((fact) => (
          <li
            key={fact}
            className="rounded-full border border-line bg-surface-raised px-3 py-1 text-small text-ink"
          >
            {fact}
          </li>
        ))}
      </ul>

      <Link
        to="/calculator"
        className="mt-5 self-start text-small font-semibold text-ink underline underline-offset-4 hover-capable:hover:text-ink-muted"
      >
        לשנות תשובות ולחשב שוב
      </Link>
    </ImagePanelSection>
  );
}
