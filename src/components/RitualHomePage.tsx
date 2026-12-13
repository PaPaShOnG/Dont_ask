import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { UI_TRANSLATIONS, type Language } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';
import { SiteFooter } from './SiteFooter';

const HERO_ALTAR_IMAGE = '/src/assets/images/hero_sacred_altar_1797150117781.jpg';
const CARD_BACK_IMAGE = '/src/assets/images/tarot_card_back_1797150119074.jpg';

interface RitualHomePageProps {
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onStartReading: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function RitualHomePage({
  lang,
  onChangeLanguage,
  onStartReading,
  soundEnabled,
  onToggleSound,
}: RitualHomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [cardImgFailed, setCardImgFailed] = useState(false);
  const ui = UI_TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#110E0B] text-[#F5EFE6]">
      {/* Top Bar */}
      <header className="border-b border-[#D4AF37]/15 bg-[#110E0B]/95">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <BrandLogo size="sm" />
            <span className="font-sacred text-lg sm:text-xl font-semibold tracking-wide text-[#E5C158] whitespace-nowrap shrink-0">
              {ui.brandName}
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-sm text-[#B8AA95]">
            <span className="whitespace-nowrap shrink-0">{ui.headerTaglineLeft}</span>
            <span aria-hidden="true" className="text-[#D4AF37]/40">·</span>
            <span className="whitespace-nowrap shrink-0">{ui.headerTaglineRight}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSelector lang={lang} onChange={onChangeLanguage} />

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? ui.soundAriaOn : ui.soundAriaOff}
              className="inline-flex items-center gap-2 px-3 py-2 min-h-[38px] rounded-lg border border-[#D4AF37]/25 text-xs text-[#D5C7AE] hover:text-[#F5EFE6] hover:border-[#D4AF37]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#E5C158]" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? ui.soundOn : ui.soundOff}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Ritual Content */}
      <main className="flex-1 flex items-center py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Sacred Guidance, Mantra & Primary Action */}
          <section className="lg:col-span-7 flex flex-col justify-center space-y-7">
            <div className="space-y-4">
              <p className="text-xs tracking-wider text-[#C7A95A]">
                {ui.ritualKicker}
              </p>

              <div className="flex items-center gap-5">
                <BrandLogo size="lg" />
                <h1
                  className="font-sacred font-bold text-[#F7EAD0] leading-tight"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', textWrap: 'balance' }}
                >
                  {ui.brandName}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#E4D9C7] leading-[1.8] max-w-2xl">
                {ui.ritualIntro}
              </p>
            </div>

            {/* Sacred Prayer & Mantra Block */}
            <div className="border-y border-[#D4AF37]/25 py-6 space-y-4 bg-[#17130F]/60 px-5 sm:px-7 rounded-lg">
              <p className="text-sm sm:text-base text-[#D7C9B2]">
                {ui.ritualCalmPrayer}
              </p>

              <div className="space-y-2.5 py-2 border-y border-[#D4AF37]/15">
                <p className="font-sacred text-base sm:text-lg font-semibold text-[#E8CA74]">
                  {ui.ritualNamo}
                </p>
                <p className="font-sacred text-lg sm:text-xl font-semibold text-[#FFF4D6] leading-relaxed">
                  {ui.ritualMantra}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#D7C9B2]">
                {ui.ritualCalmPrayer}
              </p>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-1">
              <button
                type="button"
                onClick={onStartReading}
                className="inline-flex items-center justify-center min-h-[48px] px-9 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#E2BE4C] active:translate-y-px text-[#110E0B] font-semibold text-base tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-[#D4AF37]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E0A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#110E0B]"
              >
                {ui.startButton}
              </button>

              <p className="text-xs sm:text-sm text-[#A99B86] leading-relaxed">
                {ui.startHint}
              </p>
            </div>
          </section>

          {/* Right Column: Sacred Visual Plate & 3-Step Concept Guide */}
          <aside className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#17130F] overflow-hidden">
            {/* Hero Altar Image with Card Back Inset */}
            <div className="relative flex-1 min-h-[260px] lg:min-h-[340px] overflow-hidden bg-[#1A1510]">
              {!heroImgFailed ? (
                <img
                  src={HERO_ALTAR_IMAGE}
                  alt={ui.sequenceTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#231B13] via-[#15110D] to-[#0E0B09]" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#17130F] via-[#17130F]/35 to-transparent" />

              {/* Subtle Tarot Card Back Preview */}
              <div className="absolute bottom-4 right-5 w-24 sm:w-28 aspect-[3/4.3] rounded-lg overflow-hidden border border-[#D4AF37]/50 shadow-2xl bg-[#14110D]">
                {!cardImgFailed ? (
                  <img
                    src={CARD_BACK_IMAGE}
                    alt="Tarot card back"
                    referrerPolicy="no-referrer"
                    onError={() => setCardImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-sacred text-2xl text-[#D4AF37]">
                    ๙
                  </div>
                )}
              </div>

              <div className="absolute bottom-4 left-5 right-32">
                <p className="text-xs text-[#E5C158] font-medium">{ui.sequenceTitle}</p>
                <p className="font-sacred text-lg text-[#F7EAD0] mt-0.5">
                  {ui.sequenceSubtitle}
                </p>
              </div>
            </div>

            {/* Clean 3-Row Concept Explanation */}
            <div className="p-5 sm:p-6 divide-y divide-[#D4AF37]/15 text-sm">
              <div className="pb-3.5">
                <p className="font-semibold text-[#E8CA74]">
                  {ui.step1Title}
                </p>
                <p className="text-[#C7B9A3] mt-1 leading-relaxed">
                  {ui.step1Desc}
                </p>
              </div>
              <div className="py-3.5">
                <p className="font-semibold text-[#E8CA74]">
                  {ui.step2Title}
                </p>
                <p className="text-[#C7B9A3] mt-1 leading-relaxed">
                  {ui.step2Desc}
                </p>
              </div>
              <div className="pt-3.5">
                <p className="font-semibold text-[#E8CA74]">
                  {ui.step3Title}
                </p>
                <p className="text-[#C7B9A3] mt-1 leading-relaxed">
                  {ui.step3Desc}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
