// Decorative animated background for the "The app" section.
// A farm-to-door delivery route: a truck drives from the farm, through the
// market, to a home, with signal pulses, data packets and drifting produce.
// Pure SVG and CSS, no scripts. Everything stops for people who prefer
// reduced motion.

const ROUTE =
  "M 80 760 C 240 650, 400 830, 560 720 C 720 610, 920 760, 1100 660 C 1220 590, 1300 600, 1360 520";

type Drift = {
  left: string;
  top: string;
  size: number;
  dur: number;
  delay: number;
  kind: "leaf" | "tomato" | "coin" | "grain";
};

const DRIFTS: Drift[] = [
  { left: "6%", top: "78%", size: 34, dur: 19, delay: 0, kind: "leaf" },
  { left: "14%", top: "30%", size: 22, dur: 23, delay: 4, kind: "tomato" },
  { left: "27%", top: "86%", size: 26, dur: 21, delay: 9, kind: "grain" },
  { left: "58%", top: "90%", size: 20, dur: 18, delay: 6, kind: "coin" },
  { left: "78%", top: "52%", size: 24, dur: 22, delay: 11, kind: "tomato" },
  { left: "86%", top: "74%", size: 32, dur: 20, delay: 3, kind: "leaf" },
  { left: "93%", top: "36%", size: 22, dur: 24, delay: 8, kind: "grain" },
  { left: "49%", top: "58%", size: 18, dur: 26, delay: 13, kind: "coin" },
];

function Shape({ kind }: { kind: Drift["kind"] }) {
  if (kind === "leaf")
    return (
      <svg viewBox="-4 -16 40 32" width="100%" height="100%">
        <path d="M0 0 C8 -15 24 -15 32 0 C24 15 8 15 0 0 Z" fill="#2f8f4e" />
        <path d="M2 0 L28 0" stroke="#eef4ee" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  if (kind === "tomato")
    return (
      <svg viewBox="-12 -12 24 24" width="100%" height="100%">
        <circle r="10" fill="#d9503f" />
        <path d="M-5 -9 L0 -5 L5 -9 L0 -12 Z" fill="#2f8f4e" />
      </svg>
    );
  if (kind === "coin")
    return (
      <svg viewBox="-12 -12 24 24" width="100%" height="100%">
        <circle r="10" fill="#d9bd7a" />
        <circle r="6" fill="none" stroke="#fbf3da" strokeWidth="1.6" />
      </svg>
    );
  return (
    <svg viewBox="-10 -16 20 32" width="100%" height="100%">
      <path d="M0 14 L0 -12" stroke="#b68a2a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M0 -12 C-6 -9 -6 -4 0 -2 C6 -4 6 -9 0 -12 Z M0 -2 C-6 1 -6 6 0 8 C6 6 6 1 0 -2 Z" fill="#d9a93a" />
    </svg>
  );
}

export default function MotionBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <style>{`
        @keyframes afcl-drift-a { from { transform: translate(0,0) scale(1); } to { transform: translate(60px,30px) scale(1.12); } }
        @keyframes afcl-drift-b { from { transform: translate(0,0) scale(1.08); } to { transform: translate(-70px,-20px) scale(0.95); } }
        @keyframes afcl-float { 0% { transform: translateY(0) rotate(0deg); opacity: 0; } 12% { opacity: .42; } 88% { opacity: .42; } 100% { transform: translateY(-190px) rotate(40deg); opacity: 0; } }
        @keyframes afcl-flow { to { stroke-dashoffset: -64; } }
        @keyframes afcl-ring { 0% { transform: scale(.4); opacity: .65; } 100% { transform: scale(2.6); opacity: 0; } }
        .afcl-blob-a { animation: afcl-drift-a 16s ease-in-out infinite alternate; }
        .afcl-blob-b { animation: afcl-drift-b 20s ease-in-out infinite alternate; }
        .afcl-float { animation: afcl-float linear infinite; }
        .afcl-flow { animation: afcl-flow 2.6s linear infinite; }
        .afcl-ring { transform-box: fill-box; transform-origin: center; animation: afcl-ring 3.2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .afcl-blob-a, .afcl-blob-b, .afcl-float, .afcl-flow, .afcl-ring { animation: none !important; }
          .afcl-float, .afcl-ring, .afcl-mover { display: none; }
        }
      `}</style>

      {/* soft colour that slowly drifts */}
      <div className="afcl-blob-a absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#9bd3a8]/40 blur-3xl" />
      <div className="afcl-blob-b absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#e9d49a]/45 blur-3xl" />

      {/* drifting produce */}
      {DRIFTS.map((d) => (
        <span
          key={`${d.left}-${d.top}`}
          className="afcl-float absolute block"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDuration: `${d.dur}s`,
            animationDelay: `-${d.delay}s`,
          }}
        >
          <Shape kind={d.kind} />
        </span>
      ))}

      {/* the delivery route, the market and the moving truck */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <path id="afcl-route" d={ROUTE} />
        </defs>

        {/* road and flowing dashes */}
        <path d={ROUTE} fill="none" stroke="#0f3d2b" strokeOpacity="0.10" strokeWidth="26" strokeLinecap="round" />
        <path
          d={ROUTE}
          fill="none"
          stroke="#2f8f4e"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="14 18"
          className="afcl-flow"
        />

        {/* three stops: farm, market, home */}
        <g>
          <circle cx="80" cy="760" r="14" fill="#2f8f4e" fillOpacity="0.25" className="afcl-ring" />
          <circle cx="80" cy="760" r="14" fill="#eef4ee" stroke="#2f8f4e" strokeWidth="2.5" />
          <path d="M72 765 C73 755 82 751 90 752 C91 760 84 767 72 765 Z" fill="#2f8f4e" />
        </g>
        <g>
          <circle cx="560" cy="720" r="16" fill="#d9bd7a" fillOpacity="0.35" className="afcl-ring" />
          <circle cx="560" cy="720" r="16" fill="#eef4ee" stroke="#b68a2a" strokeWidth="2.5" />
          <path d="M550 718 L553 710 L567 710 L570 718 Z" fill="#d9a93a" />
          <rect x="552" y="718" width="16" height="9" fill="#0f3d2b" fillOpacity="0.75" />
        </g>
        <g>
          <circle cx="1100" cy="660" r="6" fill="#2f8f4e" fillOpacity="0.6" />
        </g>
        <g>
          <circle cx="1360" cy="520" r="15" fill="#2f8f4e" fillOpacity="0.25" className="afcl-ring" />
          <circle cx="1360" cy="520" r="15" fill="#eef4ee" stroke="#0f3d2b" strokeWidth="2.5" />
          <path d="M1351 522 L1360 513 L1369 522 L1366 522 L1366 529 L1354 529 L1354 522 Z" fill="#0f3d2b" />
        </g>

        {/* data packets: orders and payments moving between the stops */}
        {[0, 3.5, 7].map((b) => (
          <circle key={b} r="4.5" fill="#d9bd7a" className="afcl-mover">
            <animateMotion dur="10s" begin={`${b}s`} repeatCount="indefinite" rotate="auto">
              <mpath href="#afcl-route" />
            </animateMotion>
          </circle>
        ))}

        {/* the delivery truck */}
        <g className="afcl-mover">
          <g transform="translate(-22,-18)">
            <rect x="0" y="2" width="28" height="20" rx="3" fill="#0f3d2b" />
            <path d="M28 8 L38 8 L44 15 L44 22 L28 22 Z" fill="#2f8f4e" />
            <path d="M31 11 L37 11 L41 16 L31 16 Z" fill="#eef4ee" />
            <circle cx="10" cy="24" r="4.5" fill="#10201a" stroke="#eef4ee" strokeWidth="1.5" />
            <circle cx="35" cy="24" r="4.5" fill="#10201a" stroke="#eef4ee" strokeWidth="1.5" />
            <path d="M6 9 C8 5 12 5 14 9 C12 13 8 13 6 9 Z" fill="#9bd3a8" />
          </g>
          <animateMotion dur="16s" repeatCount="indefinite" rotate="auto">
            <mpath href="#afcl-route" />
          </animateMotion>
        </g>
      </svg>
    </div>
  );
}
