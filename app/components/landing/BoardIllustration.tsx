import type { Copy } from "./copy";

const BONE = "#f2e9dc";
const EMBER = "#ff6b3d";
const NIGHT = "#1b1320";

const heroes = [
  { x: 256, y: 280, color: "#b8506a", letter: "S", hp: 0.55 },
  { x: 288, y: 344, color: "#c9973a", letter: "B", hp: 0.9 },
  { x: 352, y: 296, color: "#2f8f83", letter: "I", hp: 0.75 },
];

const pillars = [
  [160, 184],
  [384, 184],
  [160, 376],
  [384, 376],
];

const wave = [6, 12, 18, 10, 20, 14, 8, 16, 22, 12, 7, 14];

function Tool({ i, active }: { i: number; active?: boolean }) {
  const cy = 82 + i * 46;
  const stroke = active ? NIGHT : BONE;
  const glyphs = [
    <path key="m" d={`M32 ${cy - 9}v18M23 ${cy}h18`} />,
    <circle key="f" cx={32} cy={cy} r={8} strokeDasharray="3 3" />,
    <circle key="t" cx={32} cy={cy} r={7} fill={stroke} />,
    <path key="s" d={`M25 ${cy + 6}v-6M32 ${cy + 8}v-16M39 ${cy + 6}v-10`} />,
    <g key="l">
      <circle cx={32} cy={cy} r={4} />
      <path d={`M32 ${cy - 10}v3M32 ${cy + 7}v3M22 ${cy}h3M39 ${cy}h3`} />
    </g>,
  ];
  return (
    <g>
      <rect
        x={14}
        y={cy - 18}
        width={36}
        height={36}
        rx={9}
        fill={active ? EMBER : "rgba(242,233,220,0.06)"}
      />
      <g
        fill="none"
        stroke={stroke}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={active ? 1 : 0.75}
      >
        {glyphs[i]}
      </g>
    </g>
  );
}

export default function BoardIllustration({ t }: { t: Copy["board"] }) {
  return (
    <svg
      viewBox="0 0 720 520"
      role="img"
      aria-label={t.label}
      className="block h-auto w-full"
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <defs>
        <clipPath id="map">
          <rect x={64} y={56} width={640} height={448} rx={10} />
        </clipPath>
        <pattern id="grid" width={32} height={32} patternUnits="userSpaceOnUse" x={0} y={24}>
          <path d="M32 0H0V32" fill="none" stroke="rgba(20,12,16,0.32)" strokeWidth={1} />
        </pattern>
        <linearGradient id="pool" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d4a5e" />
          <stop offset="1" stopColor="#3a8a98" />
        </linearGradient>
        <radialGradient id="torch" cx={304} cy={300} r={230} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffb36b" stopOpacity={0.42} />
          <stop offset="1" stopColor="#ffb36b" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="seen" cx={304} cy={300} r={240} gradientUnits="userSpaceOnUse">
          <stop offset="0.7" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <radialGradient id="brushed" cx={600} cy={250} r={96} gradientUnits="userSpaceOnUse">
          <stop offset="0.62" stopColor="#000" />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
        <mask id="fog">
          <rect x={64} y={56} width={640} height={448} fill="#fff" />
          <circle cx={304} cy={300} r={240} fill="url(#seen)" />
          <circle cx={600} cy={250} r={96} fill="url(#brushed)" />
        </mask>
      </defs>

      {/* App frame */}
      <rect width={720} height={520} rx={18} fill="#120c16" />
      <text x={64} y={30} fill={BONE} fontSize={14} fontWeight={500}>
        {t.session}
      </text>
      <circle className="live-dot" cx={600} cy={25} r={4} fill={EMBER} />
      <text x={612} y={30} fill={BONE} fontSize={13} opacity={0.8}>
        {t.online}
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <Tool key={i} i={i} active={i === 1} />
      ))}

      <g clipPath="url(#map)">
        {/* Rock */}
        <rect x={64} y={56} width={640} height={448} fill="#2a2024" />

        {/* Floors */}
        <g fill="#76645c" stroke="#16101a" strokeWidth={6} strokeLinejoin="round">
          <path d="M96 120H448V248H576V88H720V392H576V312H448V440H96Z" />
        </g>
        <g fill="#827066">
          <rect x={128} y={152} width={96} height={64} />
          <rect x={288} y={376} width={128} height={32} />
          <rect x={608} y={120} width={64} height={32} />
        </g>
        <path d="M96 120H448V248H576V88H720V392H576V312H448V440H96Z" fill="url(#grid)" />

        {/* Pool */}
        <path
          d="M590 300C590 250 620 214 664 214C706 214 722 252 722 300C722 352 690 386 650 386C612 386 590 344 590 300Z"
          fill="url(#pool)"
        />
        <path d="M612 268C630 250 652 246 676 254" fill="none" stroke="#bfe3e6" strokeOpacity={0.45} strokeWidth={2} strokeLinecap="round" />

        {/* Lower cave */}
        <path d="M64 470C160 452 260 486 360 472C470 456 560 490 720 466V520H64Z" fill="#1d4a5e" />
        <path d="M64 470C160 452 260 486 360 472C470 456 560 490 720 466" fill="none" stroke="#3a8a98" strokeWidth={3} />

        {/* Pillars */}
        {pillars.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <ellipse cx={x + 4} cy={y + 6} rx={15} ry={13} fill="#000" opacity={0.3} />
            <circle cx={x} cy={y} r={14} fill="#4b3d3a" />
            <path d={`M${x - 10} ${y - 6}A12 12 0 0 1 ${x + 4} ${y - 13}`} fill="none" stroke="#a08b80" strokeWidth={2} strokeLinecap="round" />
          </g>
        ))}

        <rect x={64} y={56} width={640} height={448} fill="url(#torch)" />

        {/* Move in progress */}
        <path d="M368 293L470 281" stroke={EMBER} strokeWidth={2.5} strokeDasharray="6 6" strokeLinecap="round" />
        <circle cx={496} cy={280} r={15} fill="none" stroke={EMBER} strokeWidth={2} strokeDasharray="4 4" />

        {/* Aboleth */}
        <ellipse cx={652} cy={238} rx={30} ry={26} fill="#000" opacity={0.35} />
        <circle cx={648} cy={228} r={30} fill="#4f7b73" stroke={EMBER} strokeWidth={3.5} />
        <path d="M628 214A24 24 0 0 1 652 202" fill="none" stroke="#9cc4b9" strokeWidth={2.5} strokeLinecap="round" />
        <text x={648} y={229} textAnchor="middle" dominantBaseline="central" fill={BONE} fontSize={28} style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
          A
        </text>
        <rect x={612} y={266} width={72} height={6} rx={3} fill="#16101a" />
        <rect x={612} y={266} width={52} height={6} rx={3} fill={EMBER} />

        {/* Heroes */}
        {heroes.map((h) => (
          <g key={h.letter}>
            <ellipse cx={h.x + 3} cy={h.y + 5} rx={15} ry={13} fill="#000" opacity={0.35} />
            <circle cx={h.x} cy={h.y} r={15} fill={h.color} stroke={BONE} strokeWidth={2.5} />
            <text x={h.x} y={h.y + 1} textAnchor="middle" dominantBaseline="central" fill={BONE} fontSize={17} style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
              {h.letter}
            </text>
            <rect x={h.x - 13} y={h.y - 25} width={26} height={4} rx={2} fill="#16101a" />
            <rect x={h.x - 13} y={h.y - 25} width={26 * h.hp} height={4} rx={2} fill={BONE} />
          </g>
        ))}

        {/* Fog of war */}
        <rect x={64} y={56} width={640} height={448} fill="#0b0710" opacity={0.93} mask="url(#fog)" />

        {/* Brush */}
        <circle cx={600} cy={250} r={86} fill="none" stroke={EMBER} strokeWidth={2} strokeDasharray="7 7" />
        <rect x={560} y={344} width={80} height={26} rx={13} fill={EMBER} />
        <text x={600} y={361} textAnchor="middle" fill={NIGHT} fontSize={13} fontWeight={700}>
          {t.brush}
        </text>
      </g>

      {/* Monster tooltip */}
      <g>
        <rect x={452} y={128} width={190} height={52} rx={9} fill={NIGHT} stroke="rgba(255,107,61,0.5)" />
        <text x={466} y={151} fill={BONE} fontSize={18} style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
          {t.monster}
        </text>
        <text x={466} y={169} fill={BONE} fontSize={12} opacity={0.75}>
          {t.stats}
        </text>
      </g>

      {/* Sound chip */}
      <g>
        <rect x={80} y={448} width={262} height={40} rx={20} fill={NIGHT} opacity={0.94} />
        {wave.map((h, i) => (
          <rect key={i} x={98 + i * 5} y={468 - h / 2} width={3} height={h} rx={1.5} fill={EMBER} />
        ))}
        <text x={166} y={473} fill={BONE} fontSize={13}>
          {t.sound}
        </text>
      </g>
    </svg>
  );
}
