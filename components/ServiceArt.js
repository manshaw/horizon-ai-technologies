// Original line illustrations for the six services. They always sit on a dark navy panel (.art).
// `kind` matches a service slug in data/content.js. Decorative only, so they are hidden from screen readers.
// Colours: leaf green = crops and growth, gold = sun and harvest, orange = drone detections, sky = data.

const SKY = '#38bdf8';
const LEAF = '#46d17b';
const LEAF_L = '#8de8ab';
const FIELD = '#1f8a56';
const GOLD = '#f4b942';
const DETECT = '#ff8a4c';
const DEEP = '#0f2a4a';
const LINE = 'rgba(255,255,255,.18)';
const PANEL = 'rgba(255,255,255,.06)';

// Four viewfinder corners around a box, the "detected" marker used across the site.
function Brackets({ x, y, w, h, c = DETECT, s = 9 }) {
  return (
    <path
      d={`M${x} ${y + s}V${y}h${s}M${x + w - s} ${y}h${s}v${s}M${x + w} ${y + h - s}v${s}h-${s}M${x + s} ${y + h}h-${s}v-${s}`}
      fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"
    />
  );
}

// A small crop plant seen from above: three leaves round a bright centre.
function Plant({ x, y, r, c = LEAF }) {
  return (
    <g>
      <circle cx={x - r * 0.62} cy={y + r * 0.1} r={r} fill={c} opacity=".78" />
      <circle cx={x + r * 0.62} cy={y + r * 0.1} r={r} fill={c} opacity=".78" />
      <circle cx={x} cy={y - r * 0.7} r={r} fill={c} />
      <circle cx={x} cy={y - r * 0.05} r={r * 0.38} fill={LEAF_L} />
    </g>
  );
}

function Vision() {
  return (
    <>
      <path d="M160 78a40 40 0 0180 0z" fill={GOLD} opacity=".95" />
      <path d="M-200 78H600V300H-200z" fill={FIELD} opacity=".16" />
      <path d="M-200 78h800" stroke={LEAF_L} strokeOpacity=".5" strokeWidth="1.5" />
      {[-160, -60, 40, 130, 270, 360, 460, 560].map((x) => (
        <path key={x} d={`M200 78L${x} 240`} stroke={LEAF} strokeOpacity=".5" strokeWidth="1.5" />
      ))}
      <Plant x={92} y={192} r={11} /><Brackets x={66} y={166} w={52} h={42} />
      <Plant x={204} y={174} r={9} /><Brackets x={182} y={152} w={44} h={36} c={GOLD} />
      <Plant x={312} y={198} r={12} /><Brackets x={285} y={171} w={54} h={44} />
      <Plant x={150} y={121} r={5} /><Brackets x={136} y={108} w={28} h={22} c={LEAF_L} s={6} />
      <Plant x={262} y={127} r={5.5} /><Brackets x={247} y={113} w={30} h={23} c={LEAF_L} s={6} />
      <path className="art-scan" d="M40 84v150" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
    </>
  );
}

function Intelligence() {
  const cols = [
    [60, [60, 110, 160]],
    [130, [40, 85, 135, 180]],
    [200, [75, 145]],
  ];
  const edges = [];
  for (let c = 0; c < cols.length - 1; c++) {
    cols[c][1].forEach((y1) => cols[c + 1][1].forEach((y2) => edges.push([cols[c][0], y1, cols[c + 1][0], y2])));
  }
  return (
    <>
      {edges.map(([x1, y1, x2, y2]) => (
        <path key={`${x1}-${y1}-${y2}`} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={LINE} />
      ))}
      <path className="art-flow" d="M60 110L130 85L200 145L252 110" fill="none" stroke={GOLD} strokeWidth="2.5" />
      {cols.map(([x, ys]) => ys.map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill={DEEP} stroke={LEAF} strokeWidth="2" />))}
      <rect x="252" y="62" width="112" height="96" rx="16" fill={PANEL} stroke={LEAF_L} strokeOpacity=".8" strokeWidth="1.5" />
      <path d="M272 158l-6 22 30-22z" fill={PANEL} stroke={LEAF_L} strokeOpacity=".8" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="281" cy="85" r="10" fill={LEAF} />
      <path d="M281 91V84M281 85c-5 0-8-3-8-7 4 0 8 2 8 7zM281 87c4 0 7-2 7-6-4 0-7 2-7 6z" fill="none" stroke={DEEP} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M298 82h46M298 90h30M270 108h72M270 122h58" stroke="#fff" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round" />
      <rect x="270" y="136" width="30" height="11" rx="5.5" fill={LEAF} />
      <rect x="306" y="136" width="30" height="11" rx="5.5" fill={GOLD} />
    </>
  );
}

function Analytics() {
  return (
    <>
      <rect x="40" y="34" width="320" height="176" rx="16" fill={PANEL} stroke={LINE} />
      {[82, 122, 162].map((y) => <path key={y} d={`M58 ${y}h284`} stroke={LINE} strokeDasharray="3 6" />)}
      {[[70, 52], [112, 76], [154, 62], [196, 98], [238, 86], [280, 120]].map(([x, h]) => (
        <rect key={x} x={x} y={190 - h} width="24" height={h} rx="5" fill={LEAF} opacity=".55" />
      ))}
      <path d="M82 128C110 112 116 96 124 100S152 128 166 112s28-46 42-42 26 16 42 6 30-32 46-28" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
      {[[124, 100], [208, 70], [296, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#fff" stroke={GOLD} strokeWidth="3" />)}
      <circle cx="326" cy="178" r="17" fill="none" stroke={LINE} strokeWidth="7" />
      <path d="M326 161a17 17 0 11-15 25" fill="none" stroke={LEAF_L} strokeWidth="7" />
    </>
  );
}

function Automation() {
  return (
    <>
      <path className="art-flow" d="M82 120h34M164 108l40-38M164 132l40 38M252 70l40 38M252 170l40-38" fill="none" stroke={LEAF_L} strokeWidth="2" />
      <circle cx="58" cy="120" r="24" fill={LEAF} />
      <path d="M51 108l20 12-20 12z" fill={DEEP} />
      <rect x="116" y="96" width="48" height="48" rx="12" fill={PANEL} stroke={LEAF_L} strokeWidth="2" />
      <path d="M128 112h24M128 120h24M128 128h14" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
      {[46, 146].map((y) => (
        <g key={y}>
          <rect x="204" y={y} width="48" height="48" rx="12" fill={PANEL} stroke={LEAF_L} strokeWidth="2" />
          <circle cx="228" cy={y + 24} r="9" fill="none" stroke={GOLD} strokeWidth="3.5" strokeDasharray="5 3" />
        </g>
      ))}
      <path d="M316 90l30 30-30 30-30-30z" fill={DEEP} stroke={GOLD} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M304 120l8 8 16-16" fill="none" stroke={GOLD} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Software() {
  return (
    <>
      <rect x="44" y="40" width="250" height="160" rx="14" fill={PANEL} stroke={LEAF_L} strokeOpacity=".8" strokeWidth="1.5" />
      <path d="M44 68h250" stroke={LEAF_L} strokeOpacity=".4" />
      {[DETECT, GOLD, LEAF].map((c, i) => <circle key={c} cx={62 + i * 14} cy="54" r="4" fill={c} />)}
      {[[64, 88, 70, LEAF], [80, 106, 108, SKY], [80, 124, 80, GOLD], [96, 142, 96, LEAF_L], [80, 160, 52, GOLD], [64, 178, 40, LEAF]].map(([x, y, w, c]) => (
        <path key={y} d={`M${x} ${y}h${w}`} stroke={c} strokeWidth="6" strokeLinecap="round" />
      ))}
      <rect x="264" y="76" width="92" height="142" rx="16" fill={DEEP} stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
      <path d="M296 88h28" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      {/* a farm map: field parcels in different greens and gold */}
      <rect x="276" y="102" width="68" height="42" rx="6" fill={FIELD} />
      <rect x="279" y="105" width="31" height="17" rx="3" fill={LEAF} />
      <rect x="313" y="105" width="28" height="17" rx="3" fill={GOLD} opacity=".9" />
      <rect x="279" y="125" width="17" height="16" rx="3" fill={LEAF_L} opacity=".85" />
      <rect x="299" y="125" width="42" height="16" rx="3" fill="#2fa862" />
      <path d="M278 160h62M278 174h44" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
      <rect x="278" y="188" width="64" height="16" rx="8" fill={LEAF} />
    </>
  );
}

function Cloud() {
  return (
    <>
      <path d="M150 112a34 34 0 014-68 52 52 0 0198-6 37 37 0 013 74z" fill={PANEL} stroke={LEAF_L} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M184 82l14 14 28-30" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path className="art-flow" d="M164 112v26H84v24M200 112v50M236 112v26h80v24" fill="none" stroke={LEAF_L} strokeWidth="2" />
      {[48, 164, 280].map((x, i) => (
        <g key={x}>
          <rect x={x} y="162" width="72" height="48" rx="10" fill={DEEP} stroke={LINE} strokeWidth="1.5" />
          <path d={`M${x + 14} 178h32M${x + 14} 194h32`} stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
          <circle cx={x + 58} cy="178" r="3.5" fill={i === 1 ? GOLD : LEAF} />
          <circle cx={x + 58} cy="194" r="3.5" fill={SKY} />
        </g>
      ))}
    </>
  );
}

const art = {
  'computer-vision': Vision,
  'ai-machine-learning': Intelligence,
  'data-analytics': Analytics,
  automation: Automation,
  'software-development': Software,
  'cloud-consulting': Cloud,
};

export default function ServiceArt({ kind }) {
  const Art = art[kind];
  return (
    <div className="art">
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <Art />
      </svg>
    </div>
  );
}
