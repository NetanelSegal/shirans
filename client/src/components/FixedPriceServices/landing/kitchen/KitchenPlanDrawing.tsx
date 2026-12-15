/**
 * An example layout plan, drawn the way Shiran hands it over: the run along
 * the wall, the tall column, the island, the clearances, with numbered callouts.
 * Units are centimetres, one per SVG unit.
 */
const CALLOUTS = [
  { n: 1, x: 260, y: 70 },
  { n: 2, x: 150, y: 70 },
  { n: 3, x: 490, y: 85 },
  { n: 4, x: 490, y: 165 },
  { n: 5, x: 275, y: 260 },
  { n: 6, x: 118, y: 155 },
];

export const KITCHEN_PLAN_LEGEND = [
  'כיור מול החלון',
  'כיריים עם 60 ס"מ משטח בכל צד',
  'מקרר בקצה, לא חוסם מעבר',
  'תנורים בגובה העיניים',
  'אי עם ישיבה ל-4',
  'מעבר של 1.10 מ\' בין האי לקיר',
];

export function KitchenPlanDrawing() {
  return (
    <svg viewBox='0 0 560 420' role='img' aria-label='תוכנית העמדה לדוגמה של מטבח עם אי' className='h-auto w-full text-ink'>
      {/* Walls */}
      <rect x='36' y='36' width='488' height='348' className='fill-surface-raised stroke-current' strokeWidth='8' />
      {/* Window on the far wall */}
      <line x1='210' y1='36' x2='310' y2='36' className='stroke-surface-raised' strokeWidth='8' />
      <line x1='210' y1='32' x2='310' y2='32' className='stroke-current' strokeWidth='1.5' />
      <line x1='210' y1='40' x2='310' y2='40' className='stroke-current' strokeWidth='1.5' />

      {/* Base run along the wall */}
      <rect x='40' y='40' width='380' height='60' className='fill-line/40 stroke-current' strokeWidth='1.5' />
      {[100, 160, 220, 300, 360].map((x) => (
        <line key={x} x1={x} y1='40' x2={x} y2='100' className='stroke-current' strokeWidth='0.75' />
      ))}
      {/* Cooktop */}
      {[[130, 60], [170, 60], [130, 85], [170, 85]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy - 5} r='9' className='fill-none stroke-current' strokeWidth='1' />
      ))}
      {/* Sink */}
      <rect x='235' y='50' width='50' height='38' rx='4' className='fill-none stroke-current' strokeWidth='1.25' />

      {/* Tall column: fridge, ovens, pantry */}
      <rect x='460' y='40' width='60' height='260' className='fill-line/60 stroke-current' strokeWidth='1.5' />
      <line x1='460' y1='130' x2='520' y2='130' className='stroke-current' strokeWidth='1' />
      <line x1='460' y1='200' x2='520' y2='200' className='stroke-current' strokeWidth='1' />
      <line x1='460' y1='40' x2='520' y2='130' className='stroke-current' strokeWidth='0.5' />
      <line x1='520' y1='40' x2='460' y2='130' className='stroke-current' strokeWidth='0.5' />

      {/* Island and stools */}
      <rect x='150' y='210' width='250' height='100' className='fill-line/40 stroke-current' strokeWidth='1.5' />
      <line x1='150' y1='290' x2='400' y2='290' className='stroke-current' strokeWidth='0.75' strokeDasharray='4 3' />
      {[185, 240, 300, 355].map((cx) => (
        <circle key={cx} cx={cx} cy='335' r='14' className='fill-surface-raised stroke-current' strokeWidth='1' />
      ))}

      {/* Dimensions */}
      <g className='fill-current stroke-current' fontSize='12' fontFamily='inherit'>
        <line x1='40' y1='16' x2='520' y2='16' strokeWidth='0.75' />
        <line x1='40' y1='10' x2='40' y2='22' strokeWidth='0.75' />
        <line x1='520' y1='10' x2='520' y2='22' strokeWidth='0.75' />
        <text x='280' y='12' textAnchor='middle' stroke='none'>4.80</text>

        <line x1='150' y1='398' x2='400' y2='398' strokeWidth='0.75' />
        <line x1='150' y1='392' x2='150' y2='404' strokeWidth='0.75' />
        <line x1='400' y1='392' x2='400' y2='404' strokeWidth='0.75' />
        <text x='275' y='414' textAnchor='middle' stroke='none'>2.50</text>

        <line x1='130' y1='100' x2='130' y2='210' strokeWidth='0.75' strokeDasharray='3 3' />
        <line x1='124' y1='100' x2='136' y2='100' strokeWidth='0.75' />
        <line x1='124' y1='210' x2='136' y2='210' strokeWidth='0.75' />
      </g>

      {/* Numbered callouts */}
      {CALLOUTS.map(({ n, x, y }) => (
        <g key={n}>
          <circle cx={x} cy={y} r='11' className='fill-primary-deep' />
          <text x={x} y={y + 4} textAnchor='middle' fontSize='12' fontWeight='600' className='fill-on-dark'>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}
