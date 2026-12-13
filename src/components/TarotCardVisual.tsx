import { useEffect, useState } from 'react';
import { getLocalizedCard } from '../data/cardLocalization';
import { UI_TRANSLATIONS, type Language } from '../i18n/translations';
import type { TarotCard } from '../types/tarot';
import { TarotCardArtwork } from './TarotCardArtwork';

const CARD_BACK_IMAGE = '/src/assets/images/tarot_card_back_1797150119074.jpg';

interface TarotCardVisualProps {
  card: TarotCard;
  position: number;
  lang: Language;
  animateOnMount?: boolean;
}

export function TarotCardVisual({
  card,
  position,
  lang,
  animateOnMount = true,
}: TarotCardVisualProps) {
  const [revealed, setRevealed] = useState(!animateOnMount);
  const [backImgFailed, setBackImgFailed] = useState(false);

  useEffect(() => {
    if (!animateOnMount) {
      setRevealed(true);
      return;
    }
    setRevealed(false);
    const timer = window.setTimeout(() => {
      setRevealed(true);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [card.id, animateOnMount]);

  const ui = UI_TRANSLATIONS[lang];
  const loc = getLocalizedCard(card, lang);

  return (
    <div className="perspective-1000 w-full max-w-[272px] mx-auto select-none">
      <div
        className={`relative aspect-[3/4.4] w-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce-instant ${
          revealed ? 'rotate-y-180' : ''
        }`}
      >
        {/* Card Back */}
        <div className="absolute inset-0 backface-hidden rounded-xl overflow-hidden border border-[#D4AF37]/40 bg-[#14110D] shadow-2xl">
          {!backImgFailed ? (
            <img
              src={CARD_BACK_IMAGE}
              alt="Tarot card back"
              referrerPolicy="no-referrer"
              onError={() => setBackImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#1E1812] via-[#120F0C] to-[#1E1812]">
              <div className="w-full h-full border border-[#D4AF37]/45 rounded-lg flex items-center justify-center">
                <span className="font-sacred text-2xl text-[#D4AF37]">๙</span>
              </div>
            </div>
          )}
        </div>

        {/* Card Front */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border border-[#D4AF37]/50 bg-[#17130F] p-3 flex flex-col justify-between shadow-2xl">
          <div className="w-full h-full rounded-lg border border-[#D4AF37]/25 bg-gradient-to-b from-[#1E1913] via-[#14100C] to-[#1A1510] px-3.5 py-3 flex flex-col justify-between">
            {/* Top Roman numeral & element metadata */}
            <div className="flex items-center justify-between text-xs text-[#C7B89B] border-b border-[#D4AF37]/20 pb-2">
              <span className="font-sacred font-semibold tracking-wider text-[#E5C158] tabular-nums">
                {card.roman}
              </span>
              <span className="text-[11px] text-[#B8A98E] truncate max-w-[150px]">
                {loc.arcanaName} · {loc.elementName}
              </span>
            </div>

            {/* Center Symbolic Artwork */}
            <div className="flex-1 flex items-center justify-center py-1 min-h-0">
              <TarotCardArtwork card={card} />
            </div>

            {/* Bottom Title Plaque */}
            <div className="border-t border-[#D4AF37]/25 pt-2.5 text-center space-y-0.5">
              <div className="text-[11px] tracking-wide text-[#B8A98E] tabular-nums">
                {ui.slotLabel(position)}
              </div>
              <h3 className="font-sacred text-base font-semibold text-[#F6E7BE] leading-snug">
                {loc.primaryName}
              </h3>
              <p className="text-xs text-[#D5C7AE] leading-snug line-clamp-2">
                {loc.secondaryName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
