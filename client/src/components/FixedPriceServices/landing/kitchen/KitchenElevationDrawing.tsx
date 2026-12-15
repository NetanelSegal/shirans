/**
 * An example elevation of the wall run with heights and module widths, the
 * drawing a kitchen supplier quotes from. Centimetres; one unit per centimetre.
 */
export function KitchenElevationDrawing() {
  const base = { top: 230, bottom: 320 };
  const upper = { top: 80, bottom: 170 };
  const modules = [60, 60, 60, 60, 60, 60, 60];
  let x = 60;

  return (
    <svg viewBox='0 60 600 320' role='img' aria-label='חזית לדוגמה של קיר המטבח עם מידות' className='h-auto w-full text-ink'>
      {/* Floor and ceiling */}
      <line x1='30' y1='320' x2='580' y2='320' className='stroke-current' strokeWidth='3' />
      <line x1='30' y1='80' x2='580' y2='80' className='stroke-current' strokeWidth='0.75' strokeDasharray='6 4' />

      {/* Backsplash band */}
      <rect x='60' y={upper.bottom} width='420' height={base.top - upper.bottom - 6} className='fill-line/30' />
      <line x1='60' y1={upper.bottom + 3} x2='480' y2={upper.bottom + 3} className='stroke-accent/50' strokeWidth='3' />

      {/* Counter */}
      <rect x='60' y={base.top - 6} width='420' height='6' className='fill-ink' />

      {modules.map((w, i) => {
        const left = x;
        x += w;
        return (
          <g key={i} className='stroke-current' strokeWidth='1'>
            <rect x={left} y={base.top} width={w} height={base.bottom - base.top - 10} className='fill-surface-raised' />
            <rect x={left} y={upper.top} width={w} height={upper.bottom - upper.top} className='fill-surface-raised' />
            {/* Opening direction, the way joinery drawings mark it */}
            <polyline points={`${left},${base.top} ${left + w},${base.top + 40} ${left},${base.bottom - 10}`} className='fill-none' strokeWidth='0.4' />
            <polyline points={`${left},${upper.top} ${left + w},${upper.top + 45} ${left},${upper.bottom}`} className='fill-none' strokeWidth='0.4' />
          </g>
        );
      })}
      {/* Sink tap */}
      <path d='M268 224 v-24 h14 v6' className='fill-none stroke-current' strokeWidth='2' />

      {/* Tall column with ovens */}
      <rect x='480' y='80' width='70' height='230' className='fill-line/60 stroke-current' strokeWidth='1.25' />
      <rect x='488' y='150' width='54' height='40' className='fill-ink stroke-current' strokeWidth='1' />
      <rect x='488' y='196' width='54' height='40' className='fill-ink stroke-current' strokeWidth='1' />

      {/* Dimensions */}
      <g className='fill-current stroke-current' fontSize='11' fontFamily='inherit'>
        {modules.map((w, i) => (
          <text key={i} x={60 + i * 60 + 30} y='340' textAnchor='middle' stroke='none'>
            60
          </text>
        ))}
        <line x1='60' y1='352' x2='480' y2='352' strokeWidth='0.75' />
        <line x1='60' y1='346' x2='60' y2='358' strokeWidth='0.75' />
        <line x1='480' y1='346' x2='480' y2='358' strokeWidth='0.75' />
        <text x='270' y='372' textAnchor='middle' stroke='none'>4.20</text>

        <line x1='40' y1={base.top} x2='40' y2='320' strokeWidth='0.75' />
        <text x='34' y='280' textAnchor='end' stroke='none'>90</text>
        <line x1='40' y1={upper.bottom} x2='40' y2={base.top} strokeWidth='0.75' />
        <text x='34' y='204' textAnchor='end' stroke='none'>60</text>
        <line x1='40' y1={upper.top} x2='40' y2={upper.bottom} strokeWidth='0.75' />
        <text x='34' y='130' textAnchor='end' stroke='none'>90</text>
        <line x1='565' y1='80' x2='565' y2='320' strokeWidth='0.75' />
        <text x='572' y='200' stroke='none'>2.40</text>
        <text x='170' y='204' textAnchor='middle' stroke='none' fontSize='10' className='fill-ink-muted'>פס LED חם מתחת לארונות</text>
      </g>
    </svg>
  );
}
