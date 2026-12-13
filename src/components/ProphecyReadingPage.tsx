import { ArrowRight, LogOut, Volume2, VolumeX } from 'lucide-react';
import { getLocalizedCard } from '../data/cardLocalization';
import { MAX_CARDS_IN_READING } from '../data/tarotDeck';
import { UI_TRANSLATIONS, type Language } from '../i18n/translations';
import type { CardReading, TarotCard } from '../types/tarot';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';
import { SiteFooter } from './SiteFooter';
import { TarotCardVisual } from './TarotCardVisual';

interface ProphecyReadingPageProps {
  drawnCards: TarotCard[];
  activeIndex: number;
  reading: CardReading;
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onSelectIndex: (index: number) => void;
  onDrawNext: () => void;
  onExit: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function ProphecyReadingPage({
  drawnCards,
  activeIndex,
  reading,
  lang,
  onChangeLanguage,
  onSelectIndex,
  onDrawNext,
  onExit,
  soundEnabled,
  onToggleSound,
}: ProphecyReadingPageProps) {
  const ui = UI_TRANSLATIONS[lang];
  const activeCard = drawnCards[activeIndex];
  const activeLoc = getLocalizedCard(activeCard, lang);
  const totalDrawn = drawnCards.length;
  const isComplete = totalDrawn >= MAX_CARDS_IN_READING;

  return (
    <div className="min-h-screen flex flex-col bg-[#110E0B] text-[#F5EFE6]">
      {/* Top Bar */}
      <header className="border-b border-[#D4AF37]/15 bg-[#110E0B]/95">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
              <BrandLogo size="sm" />
              <span className="font-sacred text-lg sm:text-xl font-semibold text-[#E5C158] whitespace-nowrap shrink-0">
                {ui.brandName}
              </span>
            </div>
            <span aria-hidden="true" className="text-[#D4AF37]/40 hidden sm:inline">·</span>
            <h1 className="font-sacred text-base sm:text-lg font-medium text-[#F5EFE6] whitespace-nowrap shrink-0 hidden sm:block">
              {ui.readingPageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-xs sm:text-sm text-[#C7B9A3] tabular-nums whitespace-nowrap shrink-0 hidden lg:inline">
              {ui.drawnProgress(totalDrawn, MAX_CARDS_IN_READING)}
            </span>

            <LanguageSelector lang={lang} onChange={onChangeLanguage} />

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? ui.soundAriaOn : ui.soundAriaOff}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D4AF37]/25 text-[#D5C7AE] hover:text-[#F5EFE6] hover:border-[#D4AF37]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#E5C158]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg border border-[#D4AF37]/30 text-xs sm:text-sm text-[#E5D8C3] hover:bg-[#1E1913] hover:border-[#D4AF37]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
            >
              <LogOut className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden md:inline">{ui.exitButton}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-7">
        {/* 10-Card Sequence Strip */}
        <section aria-label={ui.sequenceStripLabel} className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-[#B8A98E]">
            <span>{ui.sequenceStripLabel}</span>
            <span className="tabular-nums lg:hidden">
              {ui.drawnProgress(totalDrawn, MAX_CARDS_IN_READING)}
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {Array.from({ length: MAX_CARDS_IN_READING }).map((_, idx) => {
              const card = drawnCards[idx];
              const isSelected = idx === activeIndex;
              const slotNum = idx + 1;

              if (!card) {
                return (
                  <div
                    key={slotNum}
                    className="h-14 rounded-lg border border-dashed border-[#D4AF37]/20 bg-[#15120E]/50 flex flex-col items-center justify-center text-[#786D5C] tabular-nums"
                  >
                    <span className="text-xs font-medium">{slotNum}</span>
                    <span className="text-[10px]">{ui.slotWaiting}</span>
                  </div>
                );
              }

              const cardLoc = getLocalizedCard(card, lang);

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`h-14 px-2 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] ${
                    isSelected
                      ? 'border-[#E5C158] bg-[#251E15] text-[#FFF4D6]'
                      : 'border-[#D4AF37]/25 bg-[#17130F] text-[#C7B9A3] hover:border-[#D4AF37]/50 hover:text-[#F5EFE6]'
                  }`}
                >
                  <span className="text-[10px] text-[#D4AF37] tabular-nums leading-none">
                    {ui.slotLabel(slotNum)}
                  </span>
                  <span className="text-xs font-medium truncate mt-1 leading-tight">
                    {cardLoc.primaryName}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Card + Prophecy Interpretation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Tarot Card Visual */}
          <div className="lg:col-span-4 flex flex-col items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#17130F] p-6 space-y-5">
            <div className="w-full text-center space-y-1">
              <p className="text-xs text-[#C7A95A] tabular-nums">
                {ui.cardOfTotal(activeIndex + 1, MAX_CARDS_IN_READING)}
              </p>
              <p className="text-xs text-[#A99B86]">
                {activeLoc.keywords.join(' · ')}
              </p>
            </div>

            <div className="w-full py-1">
              <TarotCardVisual
                key={activeCard.id}
                card={activeCard}
                position={activeIndex + 1}
                lang={lang}
              />
            </div>

            <div className="w-full pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between text-xs text-[#B8A98E]">
              <span>{ui.elementLabel(activeLoc.elementName)}</span>
              <span className="tabular-nums">{ui.deckSizeLabel}</span>
            </div>
          </div>

          {/* Right Column: Synthesized Reading & 2 Primary Choices */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#17130F] p-6 sm:p-8 space-y-6">
            <div className="space-y-6">
              {/* Role & Headline */}
              <div className="space-y-2 border-b border-[#D4AF37]/15 pb-5">
                <p className="text-sm font-medium text-[#E5C158]">
                  {reading.positionRole}
                </p>
                <h2
                  className="font-sacred text-2xl sm:text-3xl font-semibold text-[#FFF4D6] leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  {reading.headline}
                </h2>
              </div>

              {/* Anchored Question Context */}
              <div className="rounded-lg border border-[#D4AF37]/20 bg-[#1D1812] px-4 py-3.5">
                <p className="text-xs text-[#C7A95A] font-medium">
                  {ui.anchorHeader}
                </p>
                <p className="text-sm sm:text-base text-[#F2E6CF] mt-1 leading-relaxed">
                  {reading.questionAnchor}
                </p>
              </div>

              {/* Main Reading Text */}
              <div className="space-y-4 max-w-prose">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#E8CA74]">
                    {ui.readingHeader}
                  </h3>
                  <p className="text-base text-[#F5EFE6] leading-[1.85]">
                    {reading.mainReading}
                  </p>
                </div>

                {/* Prior Cards Trail */}
                {reading.priorCardsSummary.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <h3 className="text-xs font-medium text-[#C7B9A3]">
                      {ui.priorTrailHeader}
                    </h3>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#D8CBB4]">
                      {reading.priorCardsSummary.map((prior, i) => (
                        <button
                          key={prior.position}
                          type="button"
                          onClick={() => onSelectIndex(prior.position - 1)}
                          className="hover:text-[#E5C158] underline decoration-[#D4AF37]/40 underline-offset-4 cursor-pointer transition-colors"
                        >
                          {i > 0 ? '· ' : ''}{ui.slotLabel(prior.position)}: {prior.nameEn}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Synthesis & Next Step Note */}
                <p className="text-sm text-[#D5C7AE] leading-[1.75] pt-1">
                  {reading.synthesisNote}
                </p>

                {/* Guidance */}
                <div className="border-t border-[#D4AF37]/15 pt-4 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#E8CA74]">
                    {ui.guidanceHeader}
                  </h3>
                  <p className="text-sm sm:text-base text-[#EAE0CE] leading-[1.75]">
                    {reading.guidance}
                  </p>
                </div>
              </div>
            </div>

            {/* Required 2 Options */}
            <div className="border-t border-[#D4AF37]/20 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="text-xs text-[#A99B86] tabular-nums">
                {isComplete
                  ? ui.completeHint
                  : ui.remainingHint(MAX_CARDS_IN_READING - totalDrawn)}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onExit}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg border border-[#D4AF37]/35 text-sm font-medium text-[#EFE4D1] hover:bg-[#241E17] hover:border-[#D4AF37]/65 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
                >
                  <LogOut className="w-4 h-4 text-[#D4AF37]" />
                  <span>{ui.exitButton}</span>
                </button>

                <button
                  type="button"
                  onClick={onDrawNext}
                  disabled={isComplete}
                  className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-8 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E0A3] ${
                    isComplete
                      ? 'bg-[#2C251C] text-[#8E816D] border border-[#D4AF37]/15 cursor-not-allowed'
                      : 'bg-[#D4AF37] hover:bg-[#E2BE4C] active:translate-y-px text-[#110E0B] cursor-pointer shadow-lg shadow-[#D4AF37]/15'
                  }`}
                >
                  <span>{isComplete ? ui.completeButton : ui.nextButton}</span>
                  {!isComplete && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
