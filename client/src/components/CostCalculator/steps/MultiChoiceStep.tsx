import { CircleSlash } from 'lucide-react';
import type { CalculatorComponent } from '@shirans/shared';
import { ChoiceCard } from '../ChoiceCard';
import type { MultiChoiceStep as MultiChoiceStepDefinition } from '../types';

/** A house gets one pool: picking either kind drops the other. */
const EXCLUSIVE_WITH: Partial<Record<CalculatorComponent, CalculatorComponent>> = {
  pool: 'luxury_pool',
  luxury_pool: 'pool',
};

interface MultiChoiceStepProps {
  step: MultiChoiceStepDefinition;
  value: CalculatorComponent[];
  onChange: (value: CalculatorComponent[]) => void;
}

export function MultiChoiceStep({
  step,
  value,
  onChange,
}: MultiChoiceStepProps) {
  const toggle = (option: CalculatorComponent) => {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
      return;
    }
    const rival = EXCLUSIVE_WITH[option];
    onChange([...value.filter((item) => item !== rival), option]);
  };

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
      {step.options.map((option) => (
        <ChoiceCard
          key={option.value}
          option={option}
          variant={option.image ? 'image' : 'icon'}
          selected={value.includes(option.value as CalculatorComponent)}
          onSelect={() => toggle(option.value as CalculatorComponent)}
        />
      ))}
      {/* An explicit way to say "none of these" — an empty list is a valid
          answer, but without a card for it visitors thought they had to pick. */}
      <ChoiceCard
        option={{ value: 'none', label: 'ללא אלמנט מיוחד', icon: CircleSlash }}
        variant="icon"
        className="justify-center !text-center"
        selected={value.length === 0}
        onSelect={() => onChange([])}
      />
    </div>
  );
}
