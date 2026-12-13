import type { Language } from '../i18n/translations';

interface LanguageSelectorProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'th', label: 'ไทย' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
];

export function LanguageSelector({ lang, onChange }: LanguageSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-0.5 p-1 rounded-lg border border-[#D4AF37]/25 bg-[#17130F] shrink-0"
    >
      {LANGUAGES.map((item) => {
        const active = item.code === lang;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            aria-pressed={active}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] ${
              active
                ? 'bg-[#D4AF37] text-[#110E0B] font-semibold'
                : 'text-[#C7B9A3] hover:text-[#F5EFE6]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
