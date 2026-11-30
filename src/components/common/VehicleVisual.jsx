function VehicleVisual({ className = "", color = "#60a5fa" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 420"
      role="img"
      aria-label="Minh họa xe điện VinFast VF3"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vf3-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
        <linearGradient id="vf3-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="vf3-floor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="vf3-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="320" cy="220" rx="270" ry="180" fill="url(#vf3-halo)" />
      <ellipse cx="320" cy="350" rx="240" ry="20" fill="url(#vf3-floor)" />

      <path
        d="M112 300c-10 0-18-8-18-18v-30c0-11 7-20 18-22l45-7 44-63c9-13 24-20 39-20h170c16 0 31 7 41 20l42 55 47 8c12 2 20 12 20 24v25c0 10-8 18-18 18H112z"
        fill="url(#vf3-body)"
        stroke="#bfdbfe"
        strokeWidth="3"
      />

      <path
        d="M209 183c6-8 14-12 24-12h52v74H166l43-62z"
        fill="url(#vf3-glass)"
        opacity="0.92"
      />
      <path
        d="M297 171h78c12 0 23 5 31 14l39 52H297v-66z"
        fill="url(#vf3-glass)"
        opacity="0.92"
      />
      <path d="M288 171v74" stroke="#e2e8f0" strokeWidth="6" />

      <path
        d="M116 254h426c8 0 14 6 14 14v12H102v-12c0-8 6-14 14-14z"
        fill="#1e40af"
        opacity="0.18"
      />
      <path d="M103 272h452" stroke="#2563eb" strokeWidth="3" opacity="0.5" />

      <rect x="94" y="222" width="18" height="28" rx="9" fill="#dbeafe" />
      <rect x="94" y="228" width="18" height="16" rx="8" fill="#f8fafc" />
      <rect x="546" y="222" width="18" height="28" rx="9" fill="#ef4444" opacity="0.9" />
      <rect x="546" y="228" width="18" height="16" rx="8" fill="#fecaca" />

      <circle cx="200" cy="300" r="48" fill="#0f172a" />
      <circle cx="200" cy="300" r="28" fill="#94a3b8" />
      <circle cx="200" cy="300" r="12" fill="#e2e8f0" />
      <circle cx="460" cy="300" r="48" fill="#0f172a" />
      <circle cx="460" cy="300" r="28" fill="#94a3b8" />
      <circle cx="460" cy="300" r="12" fill="#e2e8f0" />

      <path
        d="M248 292h164"
        stroke="#1d4ed8"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M276 317h108"
        stroke="#1d4ed8"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}

export default VehicleVisual;
