export function HeroGlobeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="absolute inset-0 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214,40,40,0.25) 0%, transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 400 400"
        className="relative h-full max-h-[420px] w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="globeGrad" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#e8e6e3" />
            <stop offset="100%" stopColor="#d4d0cb" />
          </radialGradient>
          <radialGradient id="globeGlow" cx="50%" cy="50%">
            <stop offset="85%" stopColor="#D62828" stopOpacity="0" />
            <stop offset="100%" stopColor="#D62828" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="175" fill="url(#globeGlow)" />
        <circle cx="200" cy="200" r="158" fill="url(#globeGrad)" />
        <circle
          cx="200"
          cy="200"
          r="158"
          fill="none"
          stroke="#D62828"
          strokeOpacity="0.12"
          strokeWidth="2"
        />
        {[0, 30, 60, 90, 120, 150].map((lng) => (
          <ellipse
            key={`m-${lng}`}
            cx="200"
            cy="200"
            rx={158 * Math.cos((lng * Math.PI) / 180)}
            ry="158"
            fill="none"
            stroke="#0F0F0F"
            strokeOpacity="0.05"
            transform={`rotate(${lng} 200 200)`}
          />
        ))}
        <ellipse
          cx="200"
          cy="200"
          rx="158"
          ry="50"
          fill="none"
          stroke="#0F0F0F"
          strokeOpacity="0.05"
        />
        <ellipse
          cx="200"
          cy="120"
          rx="120"
          ry="35"
          fill="none"
          stroke="#0F0F0F"
          strokeOpacity="0.04"
        />
        <ellipse
          cx="200"
          cy="280"
          rx="120"
          ry="35"
          fill="none"
          stroke="#0F0F0F"
          strokeOpacity="0.04"
        />
        {[
          [230, 175],
          [160, 210],
          [270, 230],
          [195, 155],
          [120, 190],
          [300, 200],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === 0 ? 6 : 4}
            fill={i === 0 ? "#D62828" : "#9CA3AF"}
            opacity={i === 0 ? 1 : 0.6}
          />
        ))}
        <path
          d="M 120 180 Q 200 100 280 200"
          fill="none"
          stroke="#D62828"
          strokeWidth="2.5"
          strokeOpacity="0.55"
        />
        <path
          d="M 140 240 Q 200 150 310 215"
          fill="none"
          stroke="#D62828"
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
        <path
          d="M 230 175 Q 280 140 300 200"
          fill="none"
          stroke="#ff6b6b"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
}
