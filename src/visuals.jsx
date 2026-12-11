// Illustrative, lightweight SVG visuals (no image files). They are inspired by each project's topic and are not screenshots.
const C = { bg: '#0F1420', panel: '#171C26', line: '#252C39', bar: '#2E3747', acc: '#6C9EFF', mute: '#A1AAB8' }

function Svg({ label, title, children }) {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill={C.bg} />
      <rect width="640" height="36" fill={C.panel} />
      {[18, 32, 46].map((x) => <circle key={x} cx={x} cy="18" r="4" fill={C.line} />)}
      <text x="68" y="22" fontSize="10" fill={C.mute} letterSpacing="1.5">{title}</text>
      <line x1="0" y1="36" x2="640" y2="36" stroke={C.line} />
      {children}
    </svg>
  )
}

const Rows = ({ x, y, n, w = 120, gap = 30 }) => Array.from({ length: n }, (_, i) => (
  <g key={i}><circle cx={x} cy={y + i * gap} r="8" fill={C.bar} /><rect x={x + 18} y={y + i * gap - 6} width={w - i * 12} height="5" rx="2.5" fill={C.bar} /><rect x={x + 18} y={y + i * gap + 3} width={(w - i * 12) / 2} height="4" rx="2" fill={C.line} /></g>
))

export function LmsArt() {
  return (
    <Svg title="LEARNING PLATFORM" label="Illustration of a learning platform with student, teacher and admin areas">
      <rect y="37" width="132" height="323" fill={C.panel} opacity=".6" />
      {['Student', 'Teacher', 'Admin', 'Book Ordering'].map((t, i) => (
        <g key={t}>
          {i === 0 && <><rect y={60 + i * 34 - 15} width="132" height="30" fill={C.acc} opacity=".14" /><rect y={60 + i * 34 - 15} width="3" height="30" fill={C.acc} /></>}
          <text x="20" y={64 + i * 34} fontSize="12" fill={i === 0 ? C.acc : C.mute}>{t}</text>
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={158 + i * 154} y="56" width="142" height="74" rx="10" fill={C.panel} stroke={C.line} />
          <rect x={172 + i * 154} y="74" width="50" height="6" rx="3" fill={C.bar} />
          <rect className="bar" x={172 + i * 154} y="98" width={72 + i * 14} height="10" rx="5" fill={C.acc} opacity={0.95 - i * 0.22} />
        </g>
      ))}
      <rect x="158" y="148" width="296" height="196" rx="10" fill={C.panel} stroke={C.line} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1="174" x2="438" y1={186 + i * 40} y2={186 + i * 40} stroke={C.line} />)}
      <polyline className="draw" points="176,310 224,276 272,288 320,240 368,252 416,204 440,192" fill="none" stroke={C.acc} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="472" y="148" width="148" height="196" rx="10" fill={C.panel} stroke={C.line} />
      <Rows x={492} y={180} n={5} w={90} gap={32} />
    </Svg>
  )
}

export function ComputerArt() {
  return (
    <Svg title="COMPUTER SHOP SYSTEM" label="Illustration of a computer shop system with product inventory and UML class models">
      <rect x="40" y="70" width="210" height="136" rx="10" fill={C.panel} stroke={C.acc} strokeWidth="2" />
      <rect x="54" y="84" width="182" height="108" rx="4" fill={C.bg} />
      {[0, 1, 2, 3].map((i) => <rect key={i} className="bar" x="66" y={98 + i * 22} width={120 - i * 18} height="8" rx="4" fill={i === 0 ? C.acc : C.bar} />)}
      <rect x="130" y="206" width="30" height="26" fill={C.line} />
      <rect x="100" y="232" width="90" height="8" rx="4" fill={C.bar} />
      <rect x="40" y="262" width="210" height="14" rx="4" fill={C.panel} stroke={C.line} />
      <rect x="40" y="288" width="210" height="14" rx="4" fill={C.panel} stroke={C.line} />
      <rect x="40" y="314" width="150" height="14" rx="4" fill={C.panel} stroke={C.line} />
      {[[300, 64, 'Product'], [460, 64, 'Inventory'], [380, 200, 'Order']].map(([x, y, t]) => (
        <g key={t}>
          <rect x={x} y={y} width="140" height="92" rx="6" fill={C.panel} stroke={C.line} />
          <rect x={x} y={y} width="140" height="26" rx="6" fill={C.acc} opacity=".16" />
          <text x={x + 12} y={y + 17} fontSize="11" fill={C.acc} fontWeight="600">{t}</text>
          <rect x={x + 12} y={y + 42} width="86" height="5" rx="2.5" fill={C.bar} />
          <rect x={x + 12} y={y + 58} width="62" height="5" rx="2.5" fill={C.bar} />
          <rect x={x + 12} y={y + 74} width="74" height="5" rx="2.5" fill={C.line} />
        </g>
      ))}
      <path className="draw" d="M440 110 H460 M370 156 V178 H450 V156 M530 156 V178 M450 178 V200" fill="none" stroke={C.acc} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  )
}

export function StaffArt() {
  return (
    <Svg title="STAFF ADMINISTRATION" label="Illustration of a staff management dashboard with an employee list and organisation chart">
      <rect x="28" y="56" width="236" height="284" rx="10" fill={C.panel} stroke={C.line} />
      <rect x="46" y="74" width="80" height="6" rx="3" fill={C.bar} />
      <rect x="196" y="68" width="52" height="18" rx="9" fill={C.acc} opacity=".2" />
      <Rows x={56} y={116} n={6} w={130} gap={36} />
      <rect x="288" y="56" width="324" height="284" rx="10" fill={C.panel} stroke={C.line} />
      <rect x="306" y="74" width="90" height="6" rx="3" fill={C.bar} />
      <rect x="418" y="98" width="100" height="40" rx="8" fill={C.acc} opacity=".18" stroke={C.acc} />
      <rect x="436" y="114" width="64" height="6" rx="3" fill={C.acc} />
      <path className="draw" d="M468 138 V168 M342 168 H594 M342 168 V190 M468 168 V190 M594 168 V190" fill="none" stroke={C.line} strokeWidth="2" />
      {[342, 468, 594].map((x) => <g key={x}><rect x={x - 42} y="190" width="84" height="36" rx="8" fill={C.bg} stroke={C.bar} /><rect x={x - 24} y="204" width="48" height="5" rx="2.5" fill={C.bar} /></g>)}
      {[342, 468, 594].map((x) => <path key={x} d={`M${x} 226 V250`} stroke={C.line} strokeWidth="2" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={306 + (i % 3) * 100} y={256 + Math.floor(i / 3) * 34} width="82" height="22" rx="6" fill={C.bg} stroke={C.line} />)}
    </Svg>
  )
}

export const arts = { lms: LmsArt, computers: ComputerArt, staff: StaffArt }
