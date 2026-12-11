/**
 * Decorative illustrations for the home page, drawn in the Retro brand colours. They are
 * pictures only: real reports and numbers come from the API.
 */
export function StreetIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-label={label} className="h-auto w-full">
      <defs>
        <linearGradient id="hero-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--brand-tint)" />
          <stop offset="1" stopColor="var(--background)" />
        </linearGradient>
        <linearGradient id="hero-road" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3d4a52" />
          <stop offset="1" stopColor="#263037" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="500" height="420" rx="28" fill="url(#hero-sky)" />
      <circle cx="420" cy="82" r="34" fill="#e9c46a" />
      {/* Skyline in the four brand colours */}
      <rect x="40" y="150" width="56" height="140" rx="4" fill="#264653" />
      <rect x="104" y="110" width="44" height="180" rx="4" fill="#e76f51" />
      <rect x="156" y="170" width="60" height="120" rx="4" fill="#e9c46a" />
      <rect x="222" y="90" width="70" height="200" rx="4" fill="#2a9d8f" />
      <rect x="300" y="130" width="50" height="160" rx="4" fill="#264653" />
      <rect x="358" y="160" width="64" height="130" rx="4" fill="#e76f51" />
      <rect x="430" y="120" width="46" height="170" rx="4" fill="#e9c46a" />
      <g fill="#ffffff" opacity=".55">
        <rect x="236" y="108" width="12" height="14" rx="2" />
        <rect x="262" y="108" width="12" height="14" rx="2" />
        <rect x="236" y="134" width="12" height="14" rx="2" />
        <rect x="262" y="134" width="12" height="14" rx="2" />
        <rect x="236" y="160" width="12" height="14" rx="2" />
        <rect x="262" y="160" width="12" height="14" rx="2" />
        <rect x="116" y="128" width="8" height="10" />
        <rect x="130" y="128" width="8" height="10" />
        <rect x="116" y="148" width="8" height="10" />
        <rect x="130" y="148" width="8" height="10" />
        <rect x="52" y="170" width="10" height="12" />
        <rect x="72" y="170" width="10" height="12" />
        <rect x="312" y="150" width="10" height="12" />
        <rect x="330" y="150" width="10" height="12" />
        <rect x="442" y="140" width="9" height="11" />
        <rect x="458" y="140" width="9" height="11" />
      </g>
      {/* Streetlight */}
      <path
        d="M80 300V196q0-12 14-12h18"
        stroke="#263037"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="114" cy="188" r="8" fill="#e9c46a" />
      {/* Road */}
      <path d="M10 300h500v102a28 28 0 0 1-28 28H38a28 28 0 0 1-28-28z" fill="url(#hero-road)" />
      <path d="M30 366h470" stroke="#e9c46a" strokeWidth="6" strokeDasharray="34 24" />
      {/* Pothole */}
      <ellipse cx="330" cy="336" rx="42" ry="11" fill="#1a2025" />
      <ellipse cx="330" cy="333" rx="34" ry="7" fill="#11161a" />
      {/* Trees */}
      <rect x="460" y="250" width="6" height="50" fill="#5b4632" />
      <circle cx="463" cy="244" r="24" fill="#2a9d8f" />
      <rect x="186" y="256" width="6" height="44" fill="#5b4632" />
      <circle cx="189" cy="250" r="20" fill="#2a9d8f" />
      {/* Report pins */}
      <path
        d="M330 236c-14 0-24 10.5-24 23.6C306 277 330 296 330 296s24-19 24-36.4C354 246.5 344 236 330 236z"
        fill="#e76f51"
        stroke="#fff"
        strokeWidth="3"
      />
      <circle cx="330" cy="259" r="8" fill="#fff" />
      <path
        d="M114 116c-11 0-19 8.2-19 18.4C95 148 114 163 114 163s19-15 19-28.6c0-10.2-8-18.4-19-18.4z"
        fill="#264653"
        stroke="#fff"
        strokeWidth="3"
      />
      <path
        d="m108 135 4.5 4.5 8-8.5"
        stroke="#fff"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MapIllustration({ label }: { label: string }) {
  const pins = [
    { x: 34, y: 38, color: '#e76f51', delay: '0s' },
    { x: 58, y: 58, color: '#2a9d8f', delay: '.15s' },
    { x: 74, y: 30, color: '#264653', delay: '.3s' },
    { x: 22, y: 72, color: '#e9c46a', delay: '.45s' },
    { x: 48, y: 22, color: '#2a9d8f', delay: '.6s' },
  ];
  return (
    <div role="img" aria-label={label} className="relative h-full min-h-64 w-full overflow-hidden">
      <svg
        viewBox="0 0 700 380"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="700" height="380" fill="var(--surface-strong)" />
        <g fill="none" strokeLinecap="round" stroke="var(--surface)">
          <path d="M-20 90 C 160 60, 300 140, 720 100" strokeWidth="16" />
          <path d="M120 -20 C 140 120, 90 260, 160 400" strokeWidth="12" />
          <path d="M-20 260 C 200 240, 420 300, 720 250" strokeWidth="12" />
          <path d="M300 -20 L 330 400" strokeWidth="7" />
          <path d="M-20 180 L 720 200" strokeWidth="7" />
        </g>
        <path
          d="M470 -20 C 430 140, 520 260, 480 400"
          stroke="#e9c46a"
          strokeWidth="18"
          fill="none"
          opacity=".7"
        />
        <path
          d="M560 300 C 600 260, 680 280, 720 320 L 720 400 L 540 400 Z"
          fill="#9fd3e6"
          opacity=".7"
        />
        <ellipse cx="250" cy="330" rx="70" ry="28" fill="#9fd3e6" opacity=".7" />
        <rect x="360" y="40" width="80" height="50" rx="8" fill="#2a9d8f" opacity=".25" />
        <rect x="40" y="290" width="70" height="60" rx="8" fill="#2a9d8f" opacity=".25" />
      </svg>
      {pins.map((pin) => (
        <div
          key={`${pin.x}-${pin.y}`}
          className="absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
        >
          <svg
            viewBox="0 0 30 40"
            aria-hidden="true"
            className="animate-fade-up h-10 w-[30px] drop-shadow"
            style={{ animationDelay: pin.delay }}
          >
            <path
              d="M15 1C7 1 1 7 1 14.6 1 25 15 39 15 39s14-14 14-24.4C29 7 23 1 15 1z"
              fill={pin.color}
              stroke="#fff"
              strokeWidth="2"
            />
            <circle cx="15" cy="14.5" r="5" fill="#fff" />
          </svg>
        </div>
      ))}
    </div>
  );
}
