import { AlertTriangle, ArrowLeft, CheckCircle2, TrendingUp, X } from 'lucide-react';
import { UI_TRANSLATIONS, type Language } from '../i18n/translations';
import type { OverallSummary } from '../types/tarot';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';
import { SiteFooter } from './SiteFooter';

interface OverallSummaryPageProps {
  summary: OverallSummary;
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onCloseSummary: () => void;
  onBackToReading: () => void;
}

export function OverallSummaryPage({
  summary,
  lang,
  onChangeLanguage,
  onCloseSummary,
  onBackToReading,
}: OverallSummaryPageProps) {
  const ui = UI_TRANSLATIONS[lang];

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
              {ui.summaryPageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-xs sm:text-sm text-[#C7B9A3] tabular-nums whitespace-nowrap shrink-0 hidden lg:inline">
              {ui.summaryCount(summary.totalDrawn)}
            </span>

            <LanguageSelector lang={lang} onChange={onChangeLanguage} />

            <button
              type="button"
              onClick={onCloseSummary}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[38px] rounded-lg bg-[#D4AF37] hover:bg-[#E2BE4C] text-[#110E0B] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E0A3]"
            >
              <X className="w-4 h-4" />
              <span>{ui.closeSummaryButton}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Section 1: Overall Summary */}
        <section className="rounded-xl border border-[#D4AF37]/25 bg-[#17130F] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D4AF37]/15 pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#E5C158] tracking-wide">
                {ui.summaryProcessed(summary.totalDrawn)}
              </p>
              <h2
                className="font-sacred text-2xl sm:text-3xl font-semibold text-[#FFF4D6]"
                style={{ textWrap: 'balance' }}
              >
                {ui.summaryMainHeading}
              </h2>
            </div>
            <p className="text-xs text-[#B8A98E]">
              {ui.summaryCloseHint}
            </p>
          </div>

          {/* Question Anchor */}
          <div className="rounded-lg border border-[#D4AF37]/20 bg-[#1D1812] px-4 py-3.5">
            <p className="text-xs text-[#C7A95A] font-medium">{ui.summaryAnchorHeader}</p>
            <p className="text-sm sm:text-base text-[#F2E6CF] mt-1 leading-relaxed">
              {summary.questionAnchor}
            </p>
          </div>

          {/* Overall Narrative */}
          <p className="text-base text-[#F5EFE6] leading-[1.85] max-w-prose">
            {summary.overallOverview}
          </p>

          {/* Drawn Cards Summary Trail */}
          <div className="pt-3 border-t border-[#D4AF37]/15 space-y-3">
            <h3 className="text-xs font-medium text-[#C7B9A3]">
              {ui.summaryTrailHeader}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {summary.drawnCardsTrail.map((item) => (
                <div
                  key={item.position}
                  className="rounded-lg border border-[#D4AF37]/15 bg-[#13100C] px-3.5 py-2.5 space-y-0.5"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#C7A95A] tabular-nums">
                    <span>{ui.slotLabel(item.position)}</span>
                    <span>{item.element}</span>
                  </div>
                  <p className="font-sacred text-sm font-semibold text-[#FFF4D6] truncate">
                    {item.nameEn}
                  </p>
                  <p className="text-xs text-[#B8A98E] truncate">
                    {item.nameTh}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Recommended Actions · Pros · Cons */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="rounded-xl border border-[#D4AF37]/25 bg-[#17130F] p-6 flex flex-col space-y-4">
            <div className="flex items-center gap-2.5 border-b border-[#D4AF37]/15 pb-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#E5C158] shrink-0" />
              <h3 className="font-sacred text-xl font-semibold text-[#F7EAD0]">
                {ui.summaryActionsTitle}
              </h3>
            </div>

            <ol className="space-y-3.5 flex-1">
              {summary.recommendedActions.map((action, idx) => (
                <li key={idx} className="text-sm sm:text-[15px] text-[#EAE0CE] leading-[1.75] flex gap-2.5">
                  <span className="text-xs font-semibold text-[#E5C158] tabular-nums pt-1 shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{action}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-[#34D399]/25 bg-[#17130F] p-6 flex flex-col space-y-4">
            <div className="flex items-center gap-2.5 border-b border-[#D4AF37]/15 pb-3.5">
              <TrendingUp className="w-5 h-5 text-[#6EE7B7] shrink-0" />
              <h3 className="font-sacred text-xl font-semibold text-[#D1FAE5]">
                {ui.summaryProsTitle}
              </h3>
            </div>

            <ul className="space-y-3.5 flex-1">
              {summary.pros.map((pro, idx) => (
                <li key={idx} className="text-sm sm:text-[15px] text-[#EAE0CE] leading-[1.75] flex gap-2.5">
                  <span className="text-xs font-semibold text-[#6EE7B7] tabular-nums pt-1 shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#F59E0B]/25 bg-[#17130F] p-6 flex flex-col space-y-4">
            <div className="flex items-center gap-2.5 border-b border-[#D4AF37]/15 pb-3.5">
              <AlertTriangle className="w-5 h-5 text-[#FBBF24] shrink-0" />
              <h3 className="font-sacred text-xl font-semibold text-[#FEF3C7]">
                {ui.summaryConsTitle}
              </h3>
            </div>

            <ul className="space-y-3.5 flex-1">
              {summary.cons.map((con, idx) => (
                <li key={idx} className="text-sm sm:text-[15px] text-[#EAE0CE] leading-[1.75] flex gap-2.5">
                  <span className="text-xs font-semibold text-[#FBBF24] tabular-nums pt-1 shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="border-t border-[#D4AF37]/20 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToReading}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg border border-[#D4AF37]/30 text-sm font-medium text-[#E5D8C3] hover:bg-[#1E1913] hover:border-[#D4AF37]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
            <span>{ui.backToCardsButton}</span>
          </button>

          <button
            type="button"
            onClick={onCloseSummary}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-8 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E2BE4C] active:translate-y-px text-[#110E0B] text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-[#D4AF37]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E0A3]"
          >
            <X className="w-4 h-4" />
            <span>{ui.closeSummaryButton}</span>
          </button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
