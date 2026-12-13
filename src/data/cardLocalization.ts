import { UI_TRANSLATIONS, type Language } from '../i18n/translations';
import type { TarotCard } from '../types/tarot';
import type { CardLocaleContent } from './cardLocaleTypes';
import { MAJOR_TRANSLATIONS_EN_ZH } from './majorTranslationsEnZh';
import { MINOR_SWORDS_PENTACLES_EN_ZH } from './minorSwordsPentaclesEnZh';
import { MINOR_WANDS_CUPS_EN_ZH } from './minorWandsCupsEnZh';

const ALL_EN_ZH_TRANSLATIONS: Record<string, CardLocaleContent> = {
  ...MAJOR_TRANSLATIONS_EN_ZH,
  ...MINOR_WANDS_CUPS_EN_ZH,
  ...MINOR_SWORDS_PENTACLES_EN_ZH,
};

export interface LocalizedCardFields {
  primaryName: string;
  secondaryName: string;
  elementName: string;
  arcanaName: string;
  domainName: string;
  keywords: [string, string, string];
  questionSubject: string;
  questionDetail: string;
  answerEssence: string;
  elaborationInsight: string;
  guidance: string;
}

export function getLocalizedCard(card: TarotCard, lang: Language): LocalizedCardFields {
  const ui = UI_TRANSLATIONS[lang];
  const entry = ALL_EN_ZH_TRANSLATIONS[card.id];

  if (lang === 'en' && entry) {
    return {
      primaryName: card.nameEn,
      secondaryName: card.nameTh,
      elementName: ui.elementNames[card.element],
      arcanaName: ui.arcanaLabels[card.arcana],
      domainName: ui.domainNames[card.domain] ?? card.domain,
      ...entry.en,
    };
  }

  if (lang === 'zh' && entry) {
    return {
      primaryName: entry.nameZh,
      secondaryName: card.nameEn,
      elementName: ui.elementNames[card.element],
      arcanaName: ui.arcanaLabels[card.arcana],
      domainName: ui.domainNames[card.domain] ?? card.domain,
      ...entry.zh,
    };
  }

  return {
    primaryName: card.nameEn,
    secondaryName: card.nameTh,
    elementName: ui.elementNames[card.element],
    arcanaName: ui.arcanaLabels[card.arcana],
    domainName: card.domain,
    keywords: card.keywords,
    questionSubject: card.questionSubject,
    questionDetail: card.questionDetail,
    answerEssence: card.answerEssence,
    elaborationInsight: card.elaborationInsight,
    guidance: card.guidance,
  };
}
