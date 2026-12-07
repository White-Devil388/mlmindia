export default function PlanDiagram({ type }) {
  switch (type) {
    case "binary":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          <line x1="160" y1="38" x2="90" y2="82" stroke="#F26B1D" strokeWidth="2.2" />
          <line x1="160" y1="38" x2="230" y2="82" stroke="#F26B1D" strokeWidth="2.2" />
          <line x1="90" y1="98" x2="54" y2="136" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="90" y1="98" x2="126" y2="136" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="230" y1="98" x2="194" y2="136" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="230" y1="98" x2="266" y2="136" stroke="#94A3B8" strokeWidth="1.8" />

          <rect x="132" y="10" width="56" height="16" rx="8" fill="#F26B1D" />
          <text x="160" y="21" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">YOU</text>
          <circle cx="160" cy="38" r="11" fill="#F26B1D" stroke="#fff" strokeWidth="2" />

          <rect x="58" y="57" width="64" height="14" rx="7" fill="#fff" stroke="#E4E8F0" />
          <text x="90" y="67" textAnchor="middle" fill="#1A1A22" fontSize="7.5" fontWeight="600">LEFT LEG</text>
          <circle cx="90" cy="86" r="11" fill="#2563EB" stroke="#fff" strokeWidth="2" />

          <rect x="198" y="57" width="64" height="14" rx="7" fill="#fff" stroke="#E4E8F0" />
          <text x="230" y="67" textAnchor="middle" fill="#1A1A22" fontSize="7.5" fontWeight="600">RIGHT LEG</text>
          <circle cx="230" cy="86" r="11" fill="#2563EB" stroke="#fff" strokeWidth="2" />

          {[54, 126, 194, 266].map((x) => (
            <circle key={x} cx={x} cy="138" r="9" fill="#FF9933" stroke="#fff" strokeWidth="2" />
          ))}
        </svg>
      );

    case "unilevel":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          {[46, 103, 160, 217, 274].map((x) => (
            <line key={x} x1="160" y1="34" x2={x} y2="88" stroke="#2563EB" strokeWidth="1.8" opacity="0.7" />
          ))}
          {[32, 60, 89, 117, 146, 174, 203, 231, 260, 288].map((x, idx) => (
            <line key={x} x1={[46, 103, 160, 217, 274][Math.floor(idx / 2)]} y1="96" x2={x} y2="138" stroke="#CBD5E1" strokeWidth="1.4" />
          ))}
          <circle cx="160" cy="30" r="13" fill="#0B0B0F" stroke="#fff" strokeWidth="2" />
          <text x="160" y="33" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">YOU</text>
          {[46, 103, 160, 217, 274].map((x) => (
            <circle key={x} cx={x} cy="88" r="10" fill="#2563EB" stroke="#fff" strokeWidth="2" />
          ))}
          {[32, 60, 89, 117, 146, 174, 203, 231, 260, 288].map((x) => (
            <circle key={x} cx={x} cy="138" r="7" fill="#138808" stroke="#fff" strokeWidth="1.5" />
          ))}
          <text x="274" y="26" textAnchor="middle" fill="#2563EB" fontSize="8" fontWeight="700">Unlimited Width</text>
        </svg>
      );

    case "generation":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          <rect x="20" y="20" width="215" height="32" rx="8" fill="#FFF4EC" stroke="#F26B1D" strokeOpacity="0.35" />
          <rect x="20" y="68" width="215" height="32" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeOpacity="0.35" />
          <rect x="20" y="116" width="215" height="32" rx="8" fill="#F0FDF4" stroke="#138808" strokeOpacity="0.35" />

          {[72, 128, 184].map((x) => <circle key={x} cx={x} cy="36" r="9" fill="#F26B1D" stroke="#fff" strokeWidth="1.5" />)}
          {[56, 102, 148, 194].map((x) => <circle key={x} cx={x} cy="84" r="9" fill="#2563EB" stroke="#fff" strokeWidth="1.5" />)}
          {[46, 84, 122, 160, 198].map((x) => <circle key={x} cx={x} cy="132" r="8" fill="#138808" stroke="#fff" strokeWidth="1.5" />)}

          <text x="246" y="40" fill="#F26B1D" fontSize="9.5" fontWeight="700">Gen 1</text>
          <text x="246" y="88" fill="#2563EB" fontSize="9.5" fontWeight="700">Gen 2</text>
          <text x="246" y="136" fill="#138808" fontSize="9.5" fontWeight="700">Gen 3</text>
        </svg>
      );

    case "matrix":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          {[76, 160, 244].map((x) => (
            <line key={x} x1="160" y1="34" x2={x} y2="82" stroke="#2563EB" strokeWidth="2" />
          ))}
          {[
            [48, 76, 104],
            [132, 160, 188],
            [216, 244, 272],
          ].map((group, gi) =>
            group.map((cx) => (
              <line key={cx} x1={[76, 160, 244][gi]} y1="88" x2={cx} y2="136" stroke="#94A3B8" strokeWidth="1.5" />
            ))
          )}
          <circle cx="160" cy="30" r="12" fill="#0B0B0F" stroke="#fff" strokeWidth="2" />
          {[76, 160, 244].map((x) => (
            <circle key={x} cx={x} cy="84" r="10" fill="#2563EB" stroke="#fff" strokeWidth="2" />
          ))}
          {[48, 76, 104, 132, 160, 188, 216, 244, 272].map((x) => (
            <circle key={x} cx={x} cy="138" r="7.5" fill="#F26B1D" stroke="#fff" strokeWidth="1.5" />
          ))}
          <text x="270" y="28" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="700">3×3 Matrix</text>
        </svg>
      );

    case "board":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          <rect x="22" y="42" width="102" height="86" rx="12" fill="#fff" stroke="#F26B1D" strokeWidth="2" />
          <text x="73" y="59" textAnchor="middle" fill="#F26B1D" fontSize="8.5" fontWeight="700">Board A</text>
          {[50, 73, 96].map((x) => <circle key={x} cx={x} cy="80" r="7" fill="#0B0B0F" />)}
          {[50, 73, 96].map((x) => <circle key={x} cx={x} cy="106" r="7" fill="#F26B1D" />)}

          <path d="M134 85 L182 85" stroke="#138808" strokeWidth="3" strokeLinecap="round" />
          <polygon points="180,79 192,85 180,91" fill="#138808" />
          <text x="160" y="73" textAnchor="middle" fill="#138808" fontSize="8" fontWeight="700">SPLIT</text>

          <rect x="198" y="22" width="100" height="56" rx="10" fill="#fff" stroke="#2563EB" strokeWidth="1.8" />
          <text x="248" y="39" textAnchor="middle" fill="#2563EB" fontSize="8" fontWeight="700">New Board 1</text>
          {[225, 248, 271].map((x) => <circle key={x} cx={x} cy="58" r="6.5" fill="#2563EB" />)}

          <rect x="198" y="92" width="100" height="56" rx="10" fill="#fff" stroke="#138808" strokeWidth="1.8" />
          <text x="248" y="109" textAnchor="middle" fill="#138808" fontSize="8" fontWeight="700">New Board 2</text>
          {[225, 248, 271].map((x) => <circle key={x} cx={x} cy="128" r="6.5" fill="#138808" />)}
        </svg>
      );

    case "hybrid":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          <circle cx="160" cy="85" r="56" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="160" y1="36" x2="96" y2="86" stroke="#F26B1D" strokeWidth="2.2" />
          <line x1="160" y1="36" x2="224" y2="86" stroke="#2563EB" strokeWidth="2.2" />
          <line x1="160" y1="36" x2="160" y2="128" stroke="#138808" strokeWidth="2.2" />
          <circle cx="160" cy="36" r="13" fill="#0B0B0F" stroke="#fff" strokeWidth="2" />
          <rect x="56" y="74" width="80" height="26" rx="13" fill="#F26B1D" />
          <text x="96" y="90" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">Binary</text>
          <rect x="184" y="74" width="80" height="26" rx="13" fill="#2563EB" />
          <text x="224" y="90" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">Matrix</text>
          <rect x="116" y="120" width="88" height="26" rx="13" fill="#138808" />
          <text x="160" y="136" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">Unilevel</text>
        </svg>
      );

    case "monoline":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          <line x1="48" y1="85" x2="272" y2="85" stroke="#F26B1D" strokeWidth="3" />
          {[56, 108, 160, 212, 264].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="85" r="14" fill={i === 0 ? "#0B0B0F" : i % 2 === 0 ? "#F26B1D" : "#2563EB"} stroke="#fff" strokeWidth="2" />
              <text x={x} y="88" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">#{i + 1}</text>
            </g>
          ))}
          <text x="160" y="132" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="600">Single Straight-Line Queue</text>
        </svg>
      );

    case "investment":
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          {[48, 86, 68, 110, 96].map((h, i) => (
            <rect
              key={i}
              x={56 + i * 44}
              y={140 - h}
              width="28"
              height={h}
              rx="6"
              fill={i % 2 === 0 ? "#F26B1D" : "#2563EB"}
              opacity={0.85 + i * 0.03}
            />
          ))}
          <path d="M58 106 L114 78 L160 88 L204 42 L252 26" fill="none" stroke="#138808" strokeWidth="3" strokeLinecap="round" />
          <circle cx="252" cy="26" r="6" fill="#138808" />
          <rect x="206" y="14" width="60" height="20" rx="10" fill="#138808" />
          <text x="236" y="27" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">ROI %</text>
        </svg>
      );

    case "repurchase":
    default:
      return (
        <svg viewBox="0 0 320 170" className="plan-svg" aria-hidden="true">
          <circle cx="160" cy="85" r="46" fill="none" stroke="#F26B1D" strokeWidth="3" strokeDasharray="18 8" />
          <rect x="122" y="65" width="76" height="40" rx="10" fill="#0B0B0F" />
          <text x="160" y="83" textAnchor="middle" fill="#FF9933" fontSize="9" fontWeight="700">BV / PV</text>
          <text x="160" y="96" textAnchor="middle" fill="#fff" fontSize="7.5">Auto Bonus</text>
          <circle cx="160" cy="39" r="9" fill="#138808" stroke="#fff" strokeWidth="2" />
          <circle cx="206" cy="85" r="9" fill="#2563EB" stroke="#fff" strokeWidth="2" />
          <circle cx="160" cy="131" r="9" fill="#F26B1D" stroke="#fff" strokeWidth="2" />
          <circle cx="114" cy="85" r="9" fill="#2563EB" stroke="#fff" strokeWidth="2" />
        </svg>
      );
  }
}
