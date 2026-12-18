// Momo, maskot Monsakun (karakter orisinal, digambar dengan SVG).
// mood: 'happy' | 'cheer' | 'oops'   accessory: 'magnifier' | 'trophy' | 'book' | null
export default function Mascot({ size = 160, mood = 'happy', accessory = null, className = '' }) {
  const dark = '#29243A';
  const mouth = {
    happy: <path d="M84 128 Q100 146 116 128" stroke={dark} strokeWidth="5" fill="none" strokeLinecap="round" />,
    cheer: <path d="M82 124 Q100 156 118 124 Z" fill={dark} />,
    oops: <path d="M88 136 Q100 126 112 136" stroke={dark} strokeWidth="5" fill="none" strokeLinecap="round" />,
  }[mood];

  return (
    <svg className={'mascot-svg ' + className} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Momo, maskot Monsakun">
      {/* bintang & kilau */}
      <path d="M32 40 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#FFD966" />
      <path d="M168 34 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#DCD6FA" />
      <circle cx="176" cy="92" r="4" fill="#F17CB5" opacity=".5" />
      {/* tanduk */}
      <path d="M56 58 Q48 28 70 38 Q76 48 72 62z" fill="#FFF0B8" stroke="#F3D77A" strokeWidth="2" />
      <path d="M144 58 Q152 28 130 38 Q124 48 128 62z" fill="#FFF0B8" stroke="#F3D77A" strokeWidth="2" />
      {/* badan */}
      <ellipse cx="100" cy="114" rx="68" ry="62" fill="#F17CB5" />
      <ellipse cx="100" cy="138" rx="40" ry="26" fill="#FCE7F2" opacity=".75" />
      {/* tangan */}
      {mood === 'cheer' ? (
        <>
          <ellipse cx="38" cy="96" rx="12" ry="18" fill="#F17CB5" transform="rotate(-30 38 96)" />
          <ellipse cx="162" cy="96" rx="12" ry="18" fill="#F17CB5" transform="rotate(30 162 96)" />
        </>
      ) : (
        <>
          <ellipse cx="38" cy="130" rx="12" ry="18" fill="#F17CB5" transform="rotate(20 38 130)" />
          <ellipse cx="162" cy="130" rx="12" ry="18" fill="#F17CB5" transform="rotate(-20 162 130)" />
        </>
      )}
      {/* mata */}
      <circle cx="76" cy="102" r="15" fill="#fff" />
      <circle cx="124" cy="102" r="15" fill="#fff" />
      <circle cx={mood === 'oops' ? 78 : 77} cy={mood === 'oops' ? 106 : 103} r="7.5" fill={dark} />
      <circle cx={mood === 'oops' ? 122 : 123} cy={mood === 'oops' ? 106 : 103} r="7.5" fill={dark} />
      <circle cx="79.5" cy="100" r="2.6" fill="#fff" />
      <circle cx="125.5" cy="100" r="2.6" fill="#fff" />
      {/* pipi & mulut */}
      <ellipse cx="62" cy="124" rx="9" ry="6" fill="#FF9CC8" opacity=".8" />
      <ellipse cx="138" cy="124" rx="9" ry="6" fill="#FF9CC8" opacity=".8" />
      {mouth}
      {mood === 'oops' && <path d="M150 70 q6 10 0 16 q-6 -6 0 -16z" fill="#9AD7F2" />}
      {/* aksesori */}
      {accessory === 'magnifier' && (
        <g>
          <circle cx="150" cy="150" r="17" fill="#fff" fillOpacity=".55" stroke={dark} strokeWidth="5" />
          <path d="M162 163 L180 182" stroke={dark} strokeWidth="7" strokeLinecap="round" />
        </g>
      )}
      {accessory === 'trophy' && (
        <g>
          <path d="M138 128 h26 v12 a13 13 0 0 1 -26 0z" fill="#FFD966" stroke="#E0B63C" strokeWidth="2" />
          <rect x="146" y="152" width="10" height="9" fill="#E0B63C" />
          <rect x="140" y="160" width="22" height="6" rx="2" fill="#FFD966" stroke="#E0B63C" strokeWidth="2" />
        </g>
      )}
      {accessory === 'book' && (
        <g>
          <rect x="132" y="138" width="38" height="28" rx="4" fill="#DDF4E9" stroke="#8ED3B2" strokeWidth="2" />
          <path d="M151 138 v28" stroke="#8ED3B2" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}
