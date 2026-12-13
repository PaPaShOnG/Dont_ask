import type { TarotCard } from '../types/tarot';

interface Props {
  card: TarotCard;
}

function renderMajorSymbol(number: number) {
  switch (number) {
    case 0: // The Fool
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="70" r="22" strokeDasharray="3 3" />
          <circle cx="100" cy="70" r="8" fill="currentColor" fillOpacity="0.2" />
          <path d="M55 170 L95 120 L125 148 L150 170" />
          <path d="M100 92 L100 120" />
          <path d="M72 45 L80 53 M128 45 L120 53 M100 32 L100 42" />
        </g>
      );
    case 1: // The Magician
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <path d="M76 58 C76 46, 94 46, 100 58 C106 70, 124 70, 124 58 C124 46, 106 46, 100 58 C94 70, 76 70, 76 58 Z" />
          <line x1="100" y1="78" x2="100" y2="155" />
          <polygon points="100,82 94,95 106,95" fill="currentColor" fillOpacity="0.25" />
          <circle cx="64" cy="122" r="10" />
          <polygon points="136,112 146,132 126,132" />
          <path d="M68 158 L132 158" />
        </g>
      );
    case 2: // High Priestess
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="52" y="55" width="14" height="110" rx="2" />
          <rect x="134" y="55" width="14" height="110" rx="2" />
          <circle cx="100" cy="95" r="22" />
          <path d="M88 138 A22 22 0 0 0 112 138 A17 17 0 0 1 88 138 Z" fill="currentColor" fillOpacity="0.25" />
          <text x="59" y="114" textAnchor="middle" fontSize="11" fill="currentColor" stroke="none">B</text>
          <text x="141" y="114" textAnchor="middle" fontSize="11" fill="currentColor" stroke="none">J</text>
        </g>
      );
    case 3: // The Empress
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="86" r="26" fill="currentColor" fillOpacity="0.1" />
          <line x1="100" y1="112" x2="100" y2="154" />
          <line x1="82" y1="133" x2="118" y2="133" />
          <path d="M74 52 L84 42 L100 50 L116 42 L126 52" />
          <circle cx="74" cy="52" r="2.5" fill="currentColor" />
          <circle cx="100" cy="48" r="2.5" fill="currentColor" />
          <circle cx="126" cy="52" r="2.5" fill="currentColor" />
        </g>
      );
    case 4: // The Emperor
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="64" y="68" width="72" height="84" rx="4" />
          <path d="M82 68 L82 48 L100 58 L118 48 L118 68" fill="currentColor" fillOpacity="0.15" />
          <circle cx="100" cy="110" r="18" />
          <line x1="100" y1="84" x2="100" y2="136" />
          <line x1="74" y1="110" x2="126" y2="110" />
        </g>
      );
    case 5: // The Hierophant
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <line x1="100" y1="42" x2="100" y2="162" />
          <line x1="84" y1="60" x2="116" y2="60" />
          <line x1="76" y1="78" x2="124" y2="78" />
          <line x1="88" y1="96" x2="112" y2="96" />
          <circle cx="78" cy="138" r="11" />
          <circle cx="122" cy="138" r="11" />
          <path d="M86 130 L114 146 M114 130 L86 146" />
        </g>
      );
    case 6: // The Lovers
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="60" r="16" fill="currentColor" fillOpacity="0.15" />
          <path d="M62 64 Q80 48 100 60 Q120 48 138 64" />
          <circle cx="80" cy="126" r="24" />
          <circle cx="120" cy="126" r="24" />
          <path d="M100 108 L100 144" strokeDasharray="3 3" />
        </g>
      );
    case 7: // The Chariot
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <polygon points="100,45 140,85 130,148 70,148 60,85" />
          <circle cx="100" cy="108" r="22" fill="currentColor" fillOpacity="0.12" />
          <path d="M56 148 A16 16 0 1 0 88 148" />
          <path d="M112 148 A16 16 0 1 0 144 148" />
          <polygon points="100,90 105,103 118,103 107,111 111,124 100,116 89,124 93,111 82,103 95,103" fill="currentColor" fillOpacity="0.3" />
        </g>
      );
    case 8: // Strength
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <path d="M74 62 C74 50, 94 50, 100 62 C106 74, 126 74, 126 62 C126 50, 106 50, 100 62 C94 74, 74 74, 74 62 Z" />
          <circle cx="100" cy="122" r="32" />
          <circle cx="100" cy="122" r="18" fill="currentColor" fillOpacity="0.15" />
          <path d="M84 122 Q100 102 116 122 Q100 142 84 122 Z" />
        </g>
      );
    case 9: // The Hermit
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <polygon points="100,54 126,98 74,98" />
          <polygon points="100,112 126,68 74,68" />
          <rect x="80" y="50" width="40" height="72" rx="6" strokeDasharray="3 3" />
          <path d="M100 122 L100 162" />
          <path d="M62 162 L138 162" />
        </g>
      );
    case 10: // Wheel of Fortune
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="108" r="44" />
          <circle cx="100" cy="108" r="28" fill="currentColor" fillOpacity="0.1" />
          <circle cx="100" cy="108" r="8" fill="currentColor" fillOpacity="0.3" />
          <line x1="100" y1="64" x2="100" y2="152" />
          <line x1="56" y1="108" x2="144" y2="108" />
          <line x1="69" y1="77" x2="131" y2="139" />
          <line x1="131" y1="77" x2="69" y2="139" />
        </g>
      );
    case 11: // Justice
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <line x1="100" y1="45" x2="100" y2="162" />
          <line x1="56" y1="84" x2="144" y2="84" />
          <path d="M56 84 L46 122 L66 122 Z" />
          <path d="M144 84 L134 122 L154 122 Z" />
          <path d="M44 122 A14 10 0 0 0 68 122" fill="currentColor" fillOpacity="0.2" />
          <path d="M132 122 A14 10 0 0 0 156 122" fill="currentColor" fillOpacity="0.2" />
        </g>
      );
    case 12: // The Hanged Man
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <line x1="56" y1="54" x2="144" y2="54" />
          <line x1="100" y1="54" x2="100" y2="124" />
          <circle cx="100" cy="138" r="18" fill="currentColor" fillOpacity="0.18" />
          <path d="M74 138 L62 138 M126 138 L138 138 M100 162 L100 172" />
        </g>
      );
    case 13: // Death
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="104" r="34" />
          <circle cx="110" cy="98" r="28" fill="#16120E" stroke="none" />
          <path d="M52 152 Q100 130 148 152" />
          <circle cx="100" cy="104" r="6" fill="currentColor" fillOpacity="0.3" />
        </g>
      );
    case 14: // Temperance
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <path d="M56 76 L80 76 L72 104 L64 104 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M120 120 L144 120 L136 148 L128 148 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M76 90 C102 90, 96 132, 124 132" strokeDasharray="3 2" />
          <path d="M74 96 C100 96, 94 138, 122 138" />
          <polygon points="100,48 112,68 88,68" />
        </g>
      );
    case 15: // The Devil
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <polygon points="100,152 64,82 136,82" fill="currentColor" fillOpacity="0.12" />
          <path d="M72 64 Q80 42 94 56 M128 64 Q120 42 106 56" />
          <circle cx="100" cy="108" r="14" />
          <ellipse cx="76" cy="154" rx="14" ry="7" />
          <ellipse cx="124" cy="154" rx="14" ry="7" />
          <line x1="90" y1="154" x2="110" y2="154" />
        </g>
      );
    case 16: // The Tower
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <rect x="78" y="80" width="44" height="84" />
          <path d="M74 74 L86 60 L100 72 L114 60 L126 74" />
          <path d="M138 40 L104 72 L118 76 L92 104" strokeWidth="2" />
          <line x1="88" y1="106" x2="96" y2="106" />
          <line x1="104" y1="130" x2="112" y2="130" />
        </g>
      );
    case 17: // The Star
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <polygon
            points="100,44 109,78 144,87 109,96 100,130 91,96 56,87 91,78"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <circle cx="66" cy="56" r="4" />
          <circle cx="134" cy="56" r="4" />
          <path d="M52 146 Q76 136 100 146 Q124 156 148 146" />
          <path d="M62 160 Q86 150 110 160 Q128 166 142 160" />
        </g>
      );
    case 18: // The Moon
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="78" r="28" fill="currentColor" fillOpacity="0.12" />
          <path d="M90 54 A24 24 0 0 0 90 102 A18 18 0 0 1 90 54 Z" fill="currentColor" fillOpacity="0.3" />
          <rect x="48" y="108" width="16" height="52" />
          <rect x="136" y="108" width="16" height="52" />
          <path d="M100 164 Q86 144 100 128 Q114 114 100 106" />
        </g>
      );
    case 19: // The Sun
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <circle cx="100" cy="106" r="28" fill="currentColor" fillOpacity="0.24" />
          <circle cx="100" cy="106" r="14" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 100 + Math.cos(angle) * 34;
            const y1 = 106 + Math.sin(angle) * 34;
            const x2 = 100 + Math.cos(angle) * 52;
            const y2 = 106 + Math.sin(angle) * 52;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>
      );
    case 20: // Judgement
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <path d="M52 72 Q78 52 100 76 Q122 52 148 72" />
          <path d="M62 88 Q84 72 100 90 Q116 72 138 88" />
          <line x1="100" y1="46" x2="100" y2="128" />
          <polygon points="88,128 112,128 100,108" fill="currentColor" fillOpacity="0.2" />
          <rect x="64" y="144" width="72" height="18" rx="2" />
        </g>
      );
    case 21: // The World
    default:
      return (
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <ellipse cx="100" cy="106" rx="34" ry="48" />
          <ellipse cx="100" cy="106" rx="26" ry="40" strokeDasharray="4 3" />
          <circle cx="100" cy="106" r="12" fill="currentColor" fillOpacity="0.25" />
          <circle cx="54" cy="56" r="6" />
          <circle cx="146" cy="56" r="6" />
          <circle cx="54" cy="156" r="6" />
          <circle cx="146" cy="156" r="6" />
        </g>
      );
  }
}

function renderMinorSuitSymbol(arcana: TarotCard['arcana'], number: number) {
  const isCourt = number >= 11;
  const rankBadge = number === 11 ? 'PAGE' : number === 12 ? 'KNIGHT' : number === 13 ? 'QUEEN' : number === 14 ? 'KING' : null;

  const drawSuitEmblem = (cx: number, cy: number, scale = 1) => {
    switch (arcana) {
      case 'wands':
        return (
          <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
            <line x1="0" y1="-26" x2="0" y2="26" stroke="currentColor" strokeWidth="2.2" />
            <path d="M0 -18 C10 -24, 14 -14, 0 -8" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
            <path d="M0 0 C-10 -6, -14 4, 0 10" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="0" cy="-28" r="3" fill="currentColor" />
          </g>
        );
      case 'cups':
        return (
          <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
            <path d="M-18 -18 L18 -18 C18 4, 8 12, 0 12 C-8 12, -18 4, -18 -18 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.6" />
            <line x1="0" y1="12" x2="0" y2="24" stroke="currentColor" strokeWidth="1.8" />
            <path d="M-12 24 L12 24" stroke="currentColor" strokeWidth="1.8" />
          </g>
        );
      case 'swords':
        return (
          <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
            <polygon points="0,-30 4,8 -4,8" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.4" />
            <line x1="-14" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="2" />
            <line x1="0" y1="8" x2="0" y2="24" stroke="currentColor" strokeWidth="2" />
            <circle cx="0" cy="26" r="3" fill="currentColor" />
          </g>
        );
      case 'pentacles':
      default:
        return (
          <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
            <circle cx="0" cy="0" r="22" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
            <polygon
              points="0,-17 5,-5 17,-5 7,3 11,15 0,8 -11,15 -7,3 -17,-5 -5,-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </g>
        );
    }
  };

  if (isCourt) {
    return (
      <g>
        {/* Sacred Thai-inspired Crown / Halo for Court Cards */}
        <path
          d="M68 72 L80 50 L100 62 L120 50 L132 72 Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="100" cy="116" r="36" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        {drawSuitEmblem(100, 116, 1.15)}
        {rankBadge && (
          <text
            x="100"
            y="168"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="2.5"
            fill="currentColor"
            opacity="0.85"
          >
            {rankBadge}
          </text>
        )}
      </g>
    );
  }

  return (
    <g>
      <circle cx="100" cy="106" r="46" fill="none" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
      <circle cx="100" cy="106" r="38" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" strokeOpacity="0.55" />
      {drawSuitEmblem(100, 106, 1.35)}
    </g>
  );
}

export function TarotCardArtwork({ card }: Props) {
  return (
    <svg
      viewBox="0 0 200 212"
      className="w-full h-full text-[#E3BF65]"
      aria-hidden="true"
    >
      {/* Subtle geometric mandala background */}
      <circle cx="100" cy="106" r="68" fill="none" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.25" />
      <polygon
        points="100,26 164,106 100,186 36,106"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.2"
      />
      {/* Corner filigree */}
      <path d="M22 36 L22 22 L36 22" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <path d="M164 22 L178 22 L178 36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <path d="M22 176 L22 190 L36 190" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <path d="M164 190 L178 190 L178 176" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />

      {card.arcana === 'major'
        ? renderMajorSymbol(card.number)
        : renderMinorSuitSymbol(card.arcana, card.number)}
    </svg>
  );
}
