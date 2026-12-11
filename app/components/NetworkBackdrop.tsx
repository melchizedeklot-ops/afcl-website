// Decorative animated background for the dark "Why AFCL" section.
// A network of farms, markets, riders and homes joined by lines, with small
// lights travelling between them. Pure SVG and CSS. Stops for people who
// prefer reduced motion.

type N = { x: number; y: number; r: number; gold?: boolean };

const NODES: N[] = [
  { x: 90, y: 140, r: 6 },
  { x: 260, y: 80, r: 4 },
  { x: 420, y: 190, r: 7, gold: true },
  { x: 610, y: 110, r: 4 },
  { x: 800, y: 210, r: 6 },
  { x: 990, y: 90, r: 5, gold: true },
  { x: 1180, y: 170, r: 7 },
  { x: 1350, y: 80, r: 4 },
  { x: 150, y: 430, r: 5 },
  { x: 330, y: 520, r: 7, gold: true },
  { x: 540, y: 440, r: 4 },
  { x: 760, y: 560, r: 6 },
  { x: 960, y: 470, r: 4 },
  { x: 1150, y: 590, r: 7, gold: true },
  { x: 1340, y: 480, r: 5 },
  { x: 220, y: 720, r: 4 },
  { x: 620, y: 740, r: 5 },
  { x: 1050, y: 730, r: 4 },
];

// pairs of node numbers that are joined
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
  [0, 8], [2, 9], [2, 10], [4, 10], [4, 11], [5, 12], [6, 13], [7, 14],
  [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14],
  [9, 15], [11, 16], [13, 17], [15, 16], [16, 17],
];

// edges that carry a travelling light, with a start delay in seconds
const PULSES: { e: number; delay: number; dur: number }[] = [
  { e: 1, delay: 0, dur: 5 },
  { e: 5, delay: 1.5, dur: 6 },
  { e: 8, delay: 3, dur: 5 },
  { e: 10, delay: 0.8, dur: 6 },
  { e: 13, delay: 2.2, dur: 7 },
  { e: 16, delay: 4, dur: 6 },
  { e: 18, delay: 1, dur: 5 },
  { e: 20, delay: 3.4, dur: 7 },
  { e: 23, delay: 2, dur: 6 },
];

export default function NetworkBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <style>{`
        @keyframes afcl-net-drift { from { transform: translate(0,0); } to { transform: translate(-14px, 10px); } }
        @keyframes afcl-net-glow { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
        @keyframes afcl-net-dash { to { stroke-dashoffset: -48; } }
        .afcl-net { animation: afcl-net-drift 14s ease-in-out infinite alternate; }
        .afcl-net-node { animation: afcl-net-glow 4.5s ease-in-out infinite; }
        .afcl-net-flow { animation: afcl-net-dash 3.4s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .afcl-net, .afcl-net-node, .afcl-net-flow { animation: none !important; }
          .afcl-net-light { display: none; }
        }
      `}</style>

      <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-[#2f8f4e]/25 blur-3xl" />
      <div className="absolute -right-10 bottom-0 h-96 w-96 rounded-full bg-[#d9bd7a]/15 blur-3xl" />

      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="afcl-net absolute inset-0 h-full w-full"
      >
        {EDGES.map(([a, b], i) => (
          <g key={`${a}-${b}`}>
            <line
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              stroke="#ffffff"
              strokeOpacity="0.1"
              strokeWidth="1.2"
            />
            {i % 3 === 0 ? (
              <line
                x1={NODES[a].x}
                y1={NODES[a].y}
                x2={NODES[b].x}
                y2={NODES[b].y}
                stroke="#d9bd7a"
                strokeOpacity="0.35"
                strokeWidth="1.4"
                strokeDasharray="6 10"
                className="afcl-net-flow"
              />
            ) : null}
          </g>
        ))}

        {NODES.map((n, i) => (
          <g key={`${n.x}-${n.y}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r * 3}
              fill={n.gold ? "#d9bd7a" : "#9bd3a8"}
              fillOpacity="0.12"
              className="afcl-net-node"
              style={{ animationDelay: `${(i % 6) * 0.7}s` }}
            />
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.gold ? "#d9bd7a" : "#9bd3a8"}
              fillOpacity="0.9"
            />
          </g>
        ))}

        {PULSES.map((p) => {
          const [a, b] = EDGES[p.e];
          return (
            <circle key={p.e} r="3.5" fill="#ffffff" className="afcl-net-light">
              <animateMotion
                dur={`${p.dur}s`}
                begin={`${p.delay}s`}
                repeatCount="indefinite"
                path={`M ${NODES[a].x} ${NODES[a].y} L ${NODES[b].x} ${NODES[b].y}`}
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.15;0.85;1"
                dur={`${p.dur}s`}
                begin={`${p.delay}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}
      </svg>
    </div>
  );
}
