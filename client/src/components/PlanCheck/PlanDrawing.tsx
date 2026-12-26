import type { MouseEvent } from 'react';
import { PLAN_NOTES, type PlanNote } from '@/data/plan-check';

/**
 * A sample ground floor, drawn for this page (no client's home), at one unit
 * per centimetre so the dimensions in the notes are the ones on the drawing.
 * Its mistakes are deliberate; `shown` lists the notes laid over it.
 */

const WALL = 'fill-current';
const THIN = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5 } as const;
const LABEL = { fontSize: 38, textAnchor: 'middle', className: 'fill-ink-muted' } as const;

/** A window: a gap in the wall with a double line. */
function Opening({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const flat = w > h;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className='fill-surface-raised' stroke='currentColor' strokeWidth='2' />
      <line
        x1={flat ? x : x + w / 2}
        y1={flat ? y + h / 2 : y}
        x2={flat ? x + w : x + w / 2}
        y2={flat ? y + h / 2 : y + h}
        stroke='currentColor'
        strokeWidth='2'
      />
    </g>
  );
}

/** Clears a doorway in a wall; the leaf and its swing are drawn over it. */
function Doorway({ gap, leaf, swing }: { gap: [number, number, number, number]; leaf: string; swing: string }) {
  const [x, y, w, h] = gap;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className='fill-surface-raised' />
      <path d={leaf} {...THIN} strokeWidth={5} />
      <path d={swing} {...THIN} strokeWidth={1.5} />
    </g>
  );
}

function Bed({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g {...THIN}>
      <rect x={x} y={y} width={w} height={h} rx='6' />
      <rect x={x + 10} y={y + 10} width={w - 20} height='38' rx='8' />
      <path d={`M${x} ${y + 70}h${w}`} />
    </g>
  );
}

function Dimension({ x, y, length, label }: { x: number; y: number; length: number; label: string }) {
  return (
    <g stroke='currentColor' strokeWidth='3'>
      <path d={`M${x} ${y}v${length}M${x - 10} ${y}h20M${x - 10} ${y + length}h20`} />
      <text x={x - 18} y={y + length / 2 + 14} fontSize='40' fontWeight='600' textAnchor='end' stroke='none' className='fill-current' direction='ltr'>
        {label}
      </text>
    </g>
  );
}

function Marker({ note, number }: { note: PlanNote; number: number }) {
  const solid = note.kind === 'must';
  return (
    <g>
      <circle
        cx={note.x}
        cy={note.y}
        r='34'
        className={solid ? 'fill-primary-deep stroke-surface-raised' : 'fill-surface-raised stroke-current'}
        strokeWidth='5'
        strokeDasharray={note.kind === 'issue' ? '12 7' : undefined}
      />
      <text
        x={note.x}
        y={note.y + 14}
        fontSize='40'
        fontWeight='600'
        textAnchor='middle'
        className={solid ? 'fill-on-dark' : 'fill-current'}
      >
        {number}
      </text>
    </g>
  );
}

interface PlanDrawingProps {
  /** Indexes of the notes to show, each with what it points at. */
  shown: readonly number[];
  /** Where the drawing was tapped, in its own centimetres. */
  onPick?: (x: number, y: number) => void;
  className?: string;
}

export function PlanDrawing({ shown, onPick, className }: PlanDrawingProps) {
  const handleClick = (event: MouseEvent<SVGSVGElement>) => {
    const matrix = event.currentTarget.getScreenCTM();
    if (!onPick || !matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    onPick(point.x, point.y);
  };
  const [aisle, corridor, parentsWindow, safeRoomBed, childsRoom] = PLAN_NOTES.map((_, index) => shown.includes(index));

  return (
    <svg
      onClick={handleClick}
      viewBox='-24 -78 1304 1030'
      role='img'
      aria-label={
        shown.length > 0
          ? `תוכנית לדוגמה של קומת קרקע, עם הערות ממוספרות: ${shown.map((index) => PLAN_NOTES[index].title).join(', ')}`
          : 'תוכנית לדוגמה של קומת קרקע, בלי הערות'
      }
      className={className}
    >
      <text x='600' y='-42' {...LABEL}>רחוב</text>
      <text x='600' y='936' {...LABEL}>גינה</text>
      <text transform='translate(1244 200) rotate(90)' {...LABEL}>גינה</text>

      <rect x='-20' y='-20' width='1240' height='900' className='fill-surface-raised' />

      {/* Outer walls, then the inner ones; the safe room's are thicker. */}
      <path d='M-20 -20H1220V880H-20ZM0 0V860H1200V0Z' fillRule='evenodd' className={WALL} />
      <path d='M480 0h10v250h-10ZM640 0h10v380h-10ZM640 370h560v10H640ZM820 0h10v380h-10Z' className={WALL} />
      <path d='M640 465h320v395h-320ZM665 490v345h270v-345Z' fillRule='evenodd' className={WALL} />
      <path d='M960 465h240v10H960Z' className={WALL} />

      {/* Openings. The parents' room looks at the street; its garden side is solid. */}
      <Opening x={90} y={-20} w={180} h={20} />
      <Opening x={690} y={-20} w={80} h={20} />
      <Opening x={930} y={-20} w={150} h={20} />
      <Opening x={60} y={860} w={500} h={20} />
      <Opening x={-20} y={520} w={20} h={220} />
      <Opening x={755} y={835} w={100} h={45} />
      <Opening x={1030} y={860} w={110} h={20} />

      <Doorway gap={[520, -21, 100, 22]} leaf='M520 0v100' swing='M520 100A100 100 0 0 0 620 0' />
      <Doorway gap={[700, 369, 75, 12]} leaf='M700 370v-75' swing='M700 295A75 75 0 0 1 775 370' />
      <Doorway gap={[850, 369, 80, 12]} leaf='M850 370v-80' swing='M850 290A80 80 0 0 1 930 370' />
      <Doorway gap={[820, 464, 80, 27]} leaf='M820 465v-80' swing='M820 385A80 80 0 0 1 900 465' />
      <Doorway gap={[1000, 464, 80, 12]} leaf='M1000 475v80' swing='M1000 555A80 80 0 0 0 1080 475' />

      {/* Kitchen: the run under the window, tall units, and an island too close to it. */}
      <g {...THIN}>
        <path d='M60 0V60H440V0' />
        <path d='M0 0H60V330H0M0 110H60M0 220H60M0 110L60 0M60 110L0 0' />
        <rect x='130' y='10' width='90' height='40' rx='6' />
        <rect x='165' y='135' width='270' height='100' />
      </g>
      <g {...THIN}>
        {[340, 375].flatMap((cx) => [18, 43].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r='10' />))}
        {[205, 300, 395].map((cx) => (
          <circle key={cx} cx={cx} cy='265' r='19' />
        ))}
      </g>

      {/* Living and dining, open to the garden. */}
      <g {...THIN}>
        <rect x='400' y='500' width='110' height='220' rx='8' />
        {[530, 610, 690].flatMap((cy) => [378, 532].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r='18' />))}
        <path d='M30 430H270V520H120V700H30Z' />
        <path d='M120 520V430M30 520H120' />
        <circle cx='205' cy='615' r='42' />
      </g>

      {/* Bathroom. */}
      <g {...THIN}>
        <rect x='655' y='10' width='160' height='75' rx='10' />
        <rect x='655' y='130' width='50' height='90' />
        <ellipse cx='790' cy='175' rx='28' ry='20' />
      </g>

      <Bed x={985} y={70} w={160} h={200} />
      <g {...THIN}>
        <rect x='830' y='0' width='60' height='240' />
        <path d='M830 80h60M830 160h60' />
        {/* The safe room, its bed pushed under the steel window. */}
        <rect x='665' y='490' width='60' height='180' />
        <rect x='700' y='742' width='200' height='90' rx='6' />
        <rect x='710' y='752' width='38' height='70' rx='8' />
        <path d='M770 742v90' />
      </g>

      <text x='290' y='198' {...LABEL}>אי</text>
      <text x='250' y='365' {...LABEL}>מטבח</text>
      <text x='205' y='770' {...LABEL}>סלון</text>
      <text x='565' y='180' {...LABEL}>כניסה</text>
      <text x='735' y='270' {...LABEL}>רחצה</text>
      <text x='1065' y='220' {...LABEL}>הורים</text>
      <text x='815' y='570' {...LABEL}>ממ"ד</text>
      <text x='1140' y='540' {...LABEL}>ילדים</text>

      {/* What each note points at: the tight gaps, the missing window, the blocked one, the missing furniture. */}
      {aisle && (
        <g>
          <rect x='165' y='62' width='270' height='71' className='fill-primary/10' />
          <Dimension x={410} y={60} length={75} label='75' />
        </g>
      )}
      {corridor && (
        <g>
          <rect x='651' y='381' width='548' height='83' className='fill-primary/10' />
          <Dimension x={1150} y={381} length={83} label='85' />
        </g>
      )}
      {parentsWindow && (
        <rect x='1197' y='60' width='26' height='280' className='fill-surface-raised stroke-current' strokeWidth='3' strokeDasharray='12 8' />
      )}
      {safeRoomBed && <rect x='700' y='742' width='200' height='90' className='fill-primary/10' />}
      {childsRoom && <path d='M962 580v276h58v-276ZM1110 650v206h88v-206Z' {...THIN} strokeWidth={3} strokeDasharray='12 8' />}
      {shown.map((index) => (
        <Marker key={PLAN_NOTES[index].title} note={PLAN_NOTES[index]} number={index + 1} />
      ))}
    </svg>
  );
}
