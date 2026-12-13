export type ArcanaType = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export type ElementType = 'วิญญาณ' | 'ไฟ' | 'น้ำ' | 'ลม' | 'ดิน';

export type CardPolarity =
  | 'auspicious'
  | 'challenging'
  | 'transformative'
  | 'contemplative';

export type QuestionDomain =
  | 'อนาคตและความสำเร็จ'
  | 'โรคภัย เคราะห์กรรม และความทุกข์ใจ'
  | 'ความรักและความผูกพัน'
  | 'การงานและทรัพย์สิน'
  | 'อุปสรรคและความขัดแย้ง'
  | 'สติปัญญาและการตัดสินใจ'
  | 'การเปลี่ยนแปลงของโชคชะตา'
  | 'ครอบครัวและรากฐานชีวิต';

export interface TarotCard {
  id: string;
  number: number;
  roman: string;
  nameEn: string;
  nameTh: string;
  arcana: ArcanaType;
  element: ElementType;
  polarity: CardPolarity;
  domain: QuestionDomain;
  keywords: [string, string, string];
  questionSubject: string;
  questionDetail: string;
  answerEssence: string;
  elaborationInsight: string;
  guidance: string;
}

export interface CardReading {
  position: number;
  positionRole: string;
  headline: string;
  questionAnchor: string;
  mainReading: string;
  synthesisNote: string;
  guidance: string;
  priorCardsSummary: {
    position: number;
    nameEn: string;
    nameTh: string;
    keywords: [string, string, string];
  }[];
}

export interface OverallSummary {
  totalDrawn: number;
  questionAnchor: string;
  overallOverview: string;
  recommendedActions: string[];
  pros: string[];
  cons: string[];
  drawnCardsTrail: {
    position: number;
    nameEn: string;
    nameTh: string;
    element: ElementType;
    polarity: CardPolarity;
    keywords: [string, string, string];
  }[];
}

export type AppScreen = 'ritual' | 'reading' | 'summary';
