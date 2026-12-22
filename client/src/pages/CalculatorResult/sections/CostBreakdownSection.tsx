import type { CostCalculatorAnswers } from '@shirans/shared';
import { Minus } from 'lucide-react';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useCalculatorConfig } from '@/hooks/useCalculatorConfig';
import { buildBreakdown } from '../resultBreakdown';

const NOT_INCLUDED = [
  'מע״מ',
  'מחיר המגרש',
  'אגרות, היטלים ותשלומים לרשויות',
  'ריהוט ומוצרי חשמל',
];

interface CostBreakdownSectionProps {
  estimate: number;
  answers: CostCalculatorAnswers;
}

/**
 * Where the number comes from. A single figure with nothing behind it reads as
 * a guess; split into the house and the choices that were added to it, it
 * reads as an assessment, and it shows which choice moved it most.
 *
 * Needs the rate card, which loads separately. Until it arrives, or if it
 * fails, the section is simply absent: the estimate above already stands.
 */
export function CostBreakdownSection({ estimate, answers }: CostBreakdownSectionProps) {
  const { config } = useCalculatorConfig();
  if (!config) return null;

  const lines = buildBreakdown(answers, config, estimate);
  if (lines.length === 0) return null;

  return (
    <section aria-labelledby="breakdown-title" className="mx-auto w-full max-w-6xl">
      <SectionHeading
        id="breakdown-title"
        eyebrow="פירוט ההערכה"
        title="ממה מורכב הסכום"
        subtitle="החלוקה לפי התשובות שמסרתם. כל הסכומים בקירוב ולפני מע״מ."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
        <div className="bg-surface-raised p-6 md:p-8">
          <ul className="flex flex-col gap-6">
            {lines.map((line) => (
              <li key={line.key}>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-semibold text-ink">{line.label}</p>
                    {line.detail && (
                      <p className="mt-0.5 text-small text-ink-muted">{line.detail}</p>
                    )}
                  </div>
                  <ShekelAmount
                    value={line.amount}
                    className="shrink-0 font-semibold tabular-nums text-ink"
                  />
                </div>
                <div className="mt-3 h-1 bg-surface-sunken" aria-hidden>
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${Math.max(line.share * 100, 1)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-baseline justify-between gap-4 border-t border-line pt-5">
            <p className="text-h3 text-ink">סה״כ משוער</p>
            <ShekelAmount value={estimate} className="text-h3 tabular-nums text-ink" />
          </div>
        </div>

        <aside className="flex flex-col gap-6 bg-surface-sunken p-6 md:p-8">
          <div>
            <h3 className="text-h3 text-ink">מה לא כלול בהערכה</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {NOT_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-muted">
                  <Minus className="mt-1 size-4 shrink-0" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line pt-6">
            <h3 className="text-h3 text-ink">רוצים לדייק את המספר?</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              בשיחה קצרה נעבור יחד על ההערכה, נבין מה חשוב לכם באמת ונראה איפה
              אפשר להתאים את התכנון לתקציב.
            </p>
          </div>
          <p className="mt-auto text-small leading-relaxed text-ink-subtle">
            ההערכה נועדה לתת נקודת פתיחה בלבד. היא אינה הצעת מחיר, כתב כמויות
            או אומדן מקצועי לפרויקט הספציפי.
          </p>
        </aside>
      </div>
    </section>
  );
}
