/** Original geometric artwork used as honest placeholders for portfolio concepts. */
export default function ProjectArt({ variant, className = '', labels = {} }) {
  const common = {
    className: `project-art ${className}`,
    viewBox: '0 0 800 500',
    preserveAspectRatio: 'xMidYMid slice',
    role: 'img',
    'aria-label': `${variant} concept artwork`,
  }

  if (variant === 'nexus') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="art-nexus" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0d140d" />
            <stop offset="1" stopColor="#070907" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#art-nexus)" />
        <g stroke="#39ff14" strokeOpacity="0.09">
          {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={i * 80} y1="0" x2={i * 80} y2="500" />)}
          {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 80} x2="800" y2={i * 80} />)}
        </g>
        <circle cx="400" cy="250" r="200" fill="none" stroke="#39ff14" strokeOpacity="0.12" />
        <circle cx="400" cy="250" r="270" fill="none" stroke="#39ff14" strokeOpacity="0.06" />
        <g transform="translate(300 42)">
          <rect x="0" y="0" width="200" height="420" rx="26" fill="#0b100b" stroke="#39ff14" strokeOpacity="0.45" />
          <rect x="12" y="12" width="176" height="396" rx="18" fill="#080c08" stroke="#ffffff" strokeOpacity="0.09" />
          <rect x="78" y="22" width="44" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.18" />
          <text x="28" y="76" fill="#ffffff" fillOpacity="0.85" fontSize="15" fontFamily="Sora, sans-serif" fontWeight="600">{labels.balance ?? ''}</text>
          <text x="28" y="108" fill="#39ff14" fontSize="30" fontFamily="Sora, sans-serif" fontWeight="700">24,890</text>
          <path d="M28 160H172" stroke="#ffffff" strokeOpacity="0.08" />
          <path d="M28 250L68 220L98 238L138 185L172 198" fill="none" stroke="#39ff14" strokeWidth="2.5" />
          <path d="M28 250L68 220L98 238L138 185L172 198V300H28Z" fill="#39ff14" fillOpacity="0.06" />
          <g fill="#39ff14">
            <circle cx="68" cy="220" r="3" /><circle cx="138" cy="185" r="3" />
          </g>
          <rect x="28" y="330" width="144" height="1" fill="#ffffff" fillOpacity="0.08" />
          <rect x="28" y="352" width="60" height="20" rx="2" fill="#39ff14" fillOpacity="0.16" />
          <rect x="100" y="352" width="72" height="20" rx="2" fill="#ffffff" fillOpacity="0.05" />
        </g>
      </svg>
    )
  }

  if (variant === 'orbit') {
    return (
      <svg {...common}>
        <rect width="800" height="500" fill="#090d09" />
        <g stroke="#ffffff" strokeOpacity="0.05">
          {Array.from({ length: 10 }, (_, i) => <line key={`v${i}`} x1={i * 90} y1="0" x2={i * 90} y2="500" />)}
        </g>
        <rect x="80" y="62" width="640" height="380" rx="6" fill="#0b0f0b" stroke="#39ff14" strokeOpacity="0.3" />
        <path d="M80 104H720" stroke="#ffffff" strokeOpacity="0.09" />
        <g fill="#ffffff" fillOpacity="0.22">
          <circle cx="104" cy="83" r="4" /><circle cx="120" cy="83" r="4" /><circle cx="136" cy="83" r="4" />
        </g>
        <path d="M80 104V442" stroke="#ffffff" strokeOpacity="0.09" />
        <g fill="#39ff14" fillOpacity="0.55">
          <rect x="104" y="132" width="86" height="6" rx="3" />
          <rect x="104" y="164" width="60" height="6" rx="3" fill="#ffffff" fillOpacity="0.16" />
          <rect x="104" y="196" width="72" height="6" rx="3" fill="#ffffff" fillOpacity="0.16" />
        </g>
        <g fill="#0f160f" stroke="#39ff14" strokeOpacity="0.28">
          <rect x="220" y="132" width="140" height="90" rx="3" />
          <rect x="378" y="132" width="140" height="90" rx="3" />
          <rect x="536" y="132" width="152" height="90" rx="3" />
        </g>
        <g fill="#39ff14" fontFamily="Sora, sans-serif" fontSize="22" fontWeight="700">
          <text x="238" y="185">84%</text><text x="396" y="185">12.4k</text><text x="554" y="185">0.9s</text>
        </g>
        <text x="220" y="252" fill="#ffffff" fillOpacity="0.3" fontSize="9" fontFamily="Sora, sans-serif" letterSpacing="2">{labels.performance ?? ''}</text>
        <g>
          {[40, 68, 54, 92, 74, 110, 88, 126, 102, 140, 120, 160].map((h, i) => (
            <rect key={i} x={228 + i * 38} y={410 - h} width="18" height={h} fill="#39ff14" fillOpacity={0.18 + i * 0.045} />
          ))}
        </g>
        <path d="M80 442H720" stroke="#39ff14" strokeOpacity="0.2" />
      </svg>
    )
  }

  if (variant === 'atlas') {
    return (
      <svg {...common}>
        <rect width="800" height="500" fill="#080c08" />
        <g fill="none" stroke="#39ff14">
          <circle cx="400" cy="250" r="185" strokeOpacity="0.35" />
          <circle cx="400" cy="250" r="135" strokeOpacity="0.2" />
          <circle cx="400" cy="250" r="85" strokeOpacity="0.12" />
          <ellipse cx="400" cy="250" rx="185" ry="68" strokeOpacity="0.22" transform="rotate(-24 400 250)" />
          <ellipse cx="400" cy="250" rx="185" ry="68" strokeOpacity="0.14" transform="rotate(38 400 250)" />
          <path d="M215 250H585" strokeOpacity="0.16" />
          <path d="M400 65V435" strokeOpacity="0.16" />
        </g>
        <g fill="#39ff14">
          {[[400, 65], [586, 250], [400, 435], [214, 250], [530, 122], [268, 378]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i % 2 ? 4 : 6} />
          ))}
        </g>
        <g fill="none" stroke="#ffffff" strokeOpacity="0.16">
          <path d="M400 65L530 122L586 250L530 378L400 435L268 378L214 250L268 122Z" />
        </g>
        <g fontFamily="Sora, sans-serif" fill="#ffffff" fillOpacity="0.3" fontSize="10" letterSpacing="2">
          <text x="40" y="60">{labels.atlas ?? ''}</text>
          <text x="40" y="460">N 51.5 / E 0.12</text>
        </g>
        <circle cx="400" cy="250" r="18" fill="#39ff14" fillOpacity="0.08" stroke="#39ff14" strokeOpacity="0.6" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <rect width="800" height="500" fill="#0a0d0a" />
      <g stroke="#39ff14" strokeOpacity="0.12">
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1="0" y1={i * 62} x2="800" y2={i * 62} />)}
      </g>
      <text x="60" y="330" fill="#39ff14" fontSize="290" fontFamily="Sora, sans-serif" fontWeight="800" letterSpacing="-24">P</text>
      <path d="M300 250h40l24-70 32 140 28-100 22 30h54" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" />
      <g fill="none" stroke="#39ff14" strokeOpacity="0.3">
        <circle cx="620" cy="150" r="54" /><circle cx="620" cy="150" r="86" strokeDasharray="4 8" />
      </g>
      <g fontFamily="Sora, sans-serif" fill="#ffffff" fillOpacity="0.35" fontSize="10" letterSpacing="3">
        <text x="62" y="72">{labels.pulse ?? ''}</text>
        <text x="62" y="455">{labels.slogan ?? ''}</text>
      </g>
    </svg>
  )
}
