import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const COUNTER = 60;
const DOOR = 60;
const DOOR_X = 170;
const MIN = 70;
const MAX = 130;

interface Verdict {
  title: string;
  text: string;
  /** The person, seen from above: where they stand and how they turn. */
  person: { x: number; rx: number; ry: number };
}

/** 90 cm is the usual minimum beside an island and about 110 is comfortable; the open door takes 60 of it. */
function getVerdict(aisle: number): Verdict {
  if (aisle < 90)
    return {
      title: 'המדיח פתוח? אף אחד לא עובר.',
      text: 'ומי שעומד ליד הכיור תקוע שם עד שסוגרים אותו.',
      person: { x: 285, rx: 14, ry: 22 },
    };
  if (aisle < 110)
    return {
      title: 'עוברים, אבל רק בצד.',
      text: 'עם סיר חם ביד או עם ילד על הידיים זה כבר סיפור אחר.',
      person: { x: DOOR_X + DOOR / 2, rx: 22, ry: 13 },
    };
  return {
    title: 'המדיח פתוח, ועדיין עוברים.',
    text: 'אותו מטבח ואותם ארונות. רק האי זז.',
    person: { x: DOOR_X + DOOR / 2, rx: 14, ry: 22 },
  };
}

/** A kitchen from above whose island the visitor moves, to feel what a few centimetres on a plan do in the room. */
export function AisleSlider() {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [aisle, setAisle] = useState(75);
  const { title, text, person } = getVerdict(aisle);

  const islandY = COUNTER + aisle;
  const inGap = person.x === DOOR_X + DOOR / 2;
  const personY = inGap ? COUNTER + DOOR + (aisle - DOOR) / 2 : COUNTER + aisle / 2;
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const };

  return (
    <div className='grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16'>
      <svg viewBox='30 0 380 280' aria-hidden className='h-auto w-full bg-surface-raised text-ink'>
        <g fill='none' stroke='currentColor' strokeWidth='1.5'>
          <path d={`M0 ${COUNTER}H440M${DOOR_X} 0V${COUNTER}M${DOOR_X + DOOR} 0V${COUNTER}`} />
          <rect x='285' y='12' width='90' height='36' rx='5' />
          {[50, 90].flatMap((cx) => [18, 42].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r='9' />))}
        </g>
        <rect x={DOOR_X} y={COUNTER} width={DOOR} height={DOOR} className='fill-surface-sunken stroke-current' strokeWidth='1.5' />
        <g className='fill-ink' fontSize='13' textAnchor='middle'>
          <text x={DOOR_X + DOOR / 2} y='35'>מדיח</text>
          <text x={DOOR_X + DOOR / 2} y={COUNTER + 35}>פתוח</text>
        </g>

        <rect x='60' y={islandY} width='320' height='85' className='fill-primary-deep' />
        <text x='220' y={islandY + 49} fontSize='18' textAnchor='middle' className='fill-on-dark'>
          אי
        </text>

        <g stroke='currentColor' strokeWidth='1.5'>
          <path d={`M90 ${COUNTER}V${islandY}M83 ${COUNTER}h14M83 ${islandY}h14`} />
          <text x='82' y={COUNTER + aisle / 2 + 8} fontSize='24' fontWeight='600' textAnchor='end' stroke='none' className='fill-current' direction='ltr'>
            {aisle}
          </text>
        </g>

        <motion.g initial={false} animate={{ x: person.x, y: personY }} transition={transition}>
          <motion.ellipse initial={false} animate={{ rx: person.rx, ry: person.ry }} transition={transition} className='fill-primary/50' />
          <circle r='9' className='fill-primary-deep' />
        </motion.g>
      </svg>

      <div className='flex flex-col gap-6'>
        <div aria-live='polite' className='flex min-h-36 flex-col gap-2'>
          <p className='text-balance text-h2 text-ink'>{title}</p>
          <p className='max-w-measure text-body text-ink-muted'>{text}</p>
        </div>
        <div>
          <label htmlFor={id} className='mb-3 flex items-baseline justify-between gap-4 text-body text-ink'>
            <span>המעבר בין הארונות לאי</span>
            <span className='text-h3'>{aisle} ס"מ</span>
          </label>
          <input
            id={id}
            type='range'
            min={MIN}
            max={MAX}
            step={5}
            value={aisle}
            onChange={(event) => setAisle(Number(event.target.value))}
            aria-valuetext={`${aisle} סנטימטר. ${title}`}
            className='h-11 w-full cursor-pointer accent-primary'
          />
          <div aria-hidden className='flex justify-between text-small text-ink-muted'>
            <span>צר</span>
            <span>רחב</span>
          </div>
        </div>
        <p className='border-t border-line pt-5 text-small text-ink-muted'>
          בין 75 ל־110 יש 35 ס"מ. בתוכנית של 1:100 אלה שלושה וחצי מילימטרים, ולכן כל כך קל לפספס אותם.
        </p>
      </div>
    </div>
  );
}
