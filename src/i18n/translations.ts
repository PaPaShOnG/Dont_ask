export type Language = 'th' | 'en' | 'zh';

export interface UIStrings {
  brandName: string;
  pageTitleHome: string;
  headerTaglineLeft: string;
  headerTaglineRight: string;
  soundOn: string;
  soundOff: string;
  soundAriaOn: string;
  soundAriaOff: string;
  ritualKicker: string;
  ritualIntro: string;
  ritualCalmPrayer: string;
  ritualNamo: string;
  ritualMantra: string;
  startButton: string;
  startHint: string;
  sequenceTitle: string;
  sequenceSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  readingPageTitle: string;
  exitButton: string;
  nextButton: string;
  completeButton: string;
  sequenceStripLabel: string;
  drawnProgress: (drawn: number, max: number) => string;
  slotWaiting: string;
  slotLabel: (n: number) => string;
  cardOfTotal: (n: number, max: number) => string;
  elementLabel: (el: string) => string;
  deckSizeLabel: string;
  anchorHeader: string;
  readingHeader: string;
  priorTrailHeader: string;
  guidanceHeader: string;
  completeHint: string;
  remainingHint: (remaining: number) => string;
  summaryPageTitle: string;
  summaryCount: (n: number) => string;
  summaryProcessed: (n: number) => string;
  summaryMainHeading: string;
  summaryCloseHint: string;
  summaryAnchorHeader: string;
  summaryTrailHeader: string;
  summaryActionsTitle: string;
  summaryProsTitle: string;
  summaryConsTitle: string;
  backToCardsButton: string;
  closeSummaryButton: string;
  arcanaLabels: Record<'major' | 'wands' | 'cups' | 'swords' | 'pentacles', string>;
  elementNames: Record<'วิญญาณ' | 'ไฟ' | 'น้ำ' | 'ลม' | 'ดิน', string>;
  domainNames: Record<string, string>;
}

export const UI_TRANSLATIONS: Record<Language, UIStrings> = {
  th: {
    brandName: '๙ไม่ต้องถาม๙',
    pageTitleHome: '๙ไม่ต้องถาม๙',
    headerTaglineLeft: 'ไพ่ทาโรต์ ๗๘ ใบ',
    headerTaglineRight: 'ตั้งจิตเปิดทีละใบ',
    soundOn: 'สวดพาหุง: เปิด',
    soundOff: 'สวดพาหุง: ปิด',
    soundAriaOn: 'ปิดเสียงสวดพาหุงทำนองดุดัน',
    soundAriaOff: 'เปิดเสียงสวดพาหุงทำนองดุดัน',
    ritualKicker: 'พิธีตั้งจิตพยากรณ์ · ศาสตร์ไพ่ทาโรต์',
    ritualIntro:
      'โปรแกรมดูดวง ไม่ต้องถาม ไม่จำเป็นต้องพิมพ์หรือเอ่ยคำถามออกมา เพียงรวบรวมสมาธิ แล้วตั้งคำถามที่อยู่ในใจให้ชัดเจน',
    ritualCalmPrayer: 'ตั้งจิตอธิษฐานให้สงบ แล้วตั้งคำถามไว้ในใจ',
    ritualNamo: 'ตั้งนโมฯ 3 จบ',
    ritualMantra: '“โอม ปัจจะ พ่อแก่เพชรฉลูกัณฑ์ เจวะ นะมะพะทะ โสมาเร”',
    startButton: 'เริ่มการทำนาย',
    startHint: 'เมื่อพร้อมแล้ว กดปุ่มเพื่อสุ่มเปิดไพ่ใบแรกอัตโนมัติ',
    sequenceTitle: 'ลำดับการพยากรณ์',
    sequenceSubtitle: 'สุ่มเปิดไพ่ทีละ ๑ ใบ',
    step1Title: '๐๑. ไพ่ใบที่ ๑ · กำหนดคำถามในใจ',
    step1Desc: 'อ่านความหมายหน้าไพ่ใบแรกเพื่อสะท้อนคำถามที่ตั้งจิตไว้โดยไม่ต้องเอ่ยออกมา',
    step2Title: '๐๒. ไพ่ใบที่ ๒ · คำตอบของคำถาม',
    step2Desc: 'พยากรณ์คำตอบโดยอ้างอิงและเชื่อมโยงกับความหมายของไพ่ใบแรกอย่างสอดคล้อง',
    step3Title: '๐๓. ไพ่ใบที่ ๓ – ๑๐ · ขยายความต่อเนื่อง',
    step3Desc: 'เปิดไพ่ขยายความเหตุปัจจัย แรงหนุน อุปสรรค และบทสรุปโดยอิงไพ่ก่อนหน้าทั้งหมด',
    readingPageTitle: 'คำพยากรณ์',
    exitButton: 'ออกจากการพยากรณ์',
    nextButton: 'ต่อไป',
    completeButton: 'ครบ 10 ใบแล้ว',
    sequenceStripLabel: 'ลำดับไพ่ในการทำนาย (คลิกเพื่อย้อนดูไพ่ที่เปิดแล้ว)',
    drawnProgress: (drawn, max) => `เปิดแล้ว ${drawn} / ${max} ใบ`,
    slotWaiting: 'รอเปิด',
    slotLabel: (n) => `ใบที่ ${n}`,
    cardOfTotal: (n, max) => `ไพ่ใบที่ ${n} จาก ${max}`,
    elementLabel: (el) => `ธาตุประจำไพ่: ${el}`,
    deckSizeLabel: 'สำรับ ๗๘ ใบ',
    anchorHeader: 'แก่นคำถามตั้งต้น (จากไพ่ใบที่ ๑)',
    readingHeader: 'คำทำนาย',
    priorTrailHeader: 'ไพ่ก่อนหน้าที่นำมาอ้างอิงร่วมกัน',
    guidanceHeader: 'ข้อพึงปฏิบัติและคำแนะนำ',
    completeHint: 'เปิดไพ่ครบทั้ง ๑๐ ใบแล้ว สามารถคลิกดูคำพยากรณ์ย้อนหลังแต่ละใบได้',
    remainingHint: (remaining) => `สามารถสุ่มเปิดไพ่เพิ่มเติมได้อีก ${remaining} ใบ`,
    summaryPageTitle: 'บทสรุปคำพยากรณ์',
    summaryCount: (n) => `สรุปจากไพ่ทั้งหมด ${n} ใบ`,
    summaryProcessed: (n) => `ประมวลผลจากไพ่ที่เปิดทั้งหมด ${n} ใบ`,
    summaryMainHeading: 'บทสรุปภาพรวมทั้งหมด',
    summaryCloseHint: 'กรุณาอ่านทบทวนแล้วกด “ปิดหน้าสรุป” เพื่อกลับสู่หน้าแรก',
    summaryAnchorHeader: 'แก่นคำถามตั้งต้น',
    summaryTrailHeader: 'ลำดับไพ่ทั้งหมดที่เปิดในการทำนายครั้งนี้',
    summaryActionsTitle: 'สิ่งควรกระทำ',
    summaryProsTitle: 'ข้อดีและจุดเกื้อหนุน',
    summaryConsTitle: 'ข้อเสียและข้อพึงระวัง',
    backToCardsButton: 'ย้อนกลับไปดูไพ่',
    closeSummaryButton: 'ปิดหน้าสรุป',
    arcanaLabels: {
      major: 'ไพ่ชุดใหญ่',
      wands: 'ชุดไม้เท้า',
      cups: 'ชุดถ้วย',
      swords: 'ชุดดาบ',
      pentacles: 'ชุดเหรียญ',
    },
    elementNames: {
      วิญญาณ: 'วิญญาณ',
      ไฟ: 'ไฟ',
      น้ำ: 'น้ำ',
      ลม: 'ลม',
      ดิน: 'ดิน',
    },
    domainNames: {
      อนาคตและความสำเร็จ: 'อนาคตและความสำเร็จ',
      'โรคภัย เคราะห์กรรม และความทุกข์ใจ': 'โรคภัย เคราะห์กรรม และความทุกข์ใจ',
      ความรักและความผูกพัน: 'ความรักและความผูกพัน',
      การงานและทรัพย์สิน: 'การงานและทรัพย์สิน',
      อุปสรรคและความขัดแย้ง: 'อุปสรรคและความขัดแย้ง',
      สติปัญญาและการตัดสินใจ: 'สติปัญญาและการตัดสินใจ',
      การเปลี่ยนแปลงของโชคชะตา: 'การเปลี่ยนแปลงของโชคชะตา',
      ครอบครัวและรากฐานชีวิต: 'ครอบครัวและรากฐานชีวิต',
    },
  },
  en: {
    brandName: '๙ไม่ต้องถาม๙',
    pageTitleHome: '๙ไม่ต้องถาม๙ · Silent Tarot Oracle',
    headerTaglineLeft: '78-Card Tarot Deck',
    headerTaglineRight: 'Draw One Card at a Time',
    soundOn: 'Phahung Chant: On',
    soundOff: 'Phahung Chant: Off',
    soundAriaOn: 'Mute Phahung background chant',
    soundAriaOff: 'Play Phahung background chant',
    ritualKicker: 'Contemplative Divination · Sacred Tarot',
    ritualIntro:
      'Silent Tarot Reading — No need to type or speak your question aloud. Simply gather your focus and hold the question within your heart clearly.',
    ritualCalmPrayer: 'Calm your mind in silent prayer and hold your question in your heart.',
    ritualNamo: 'Chant Namo Tassa 3 times',
    ritualMantra: '“Om Patcha Pho Kae Phetchalukan Chewa Na-Ma-Pha-Tha So-Ma-Re”',
    startButton: 'Start Reading',
    startHint: 'When ready, press the button to automatically draw the first card.',
    sequenceTitle: 'Reading Flow',
    sequenceSubtitle: 'Auto-drawn 1 card at a time',
    step1Title: '01. Card 1 · Reveals Your Silent Question',
    step1Desc: 'Interprets the first card face to reflect the unspoken question within your heart.',
    step2Title: '02. Card 2 · Direct Answer',
    step2Desc: 'Answers the question harmoniously by directly referencing the meaning of Card 1.',
    step3Title: '03. Cards 3 – 10 · Expanding Synthesis',
    step3Desc: 'Elaborates causes, support, obstacles, and outcome by weaving all previous cards together.',
    readingPageTitle: 'Prophecy Reading',
    exitButton: 'Exit Reading',
    nextButton: 'Next Card',
    completeButton: 'All 10 Cards Drawn',
    sequenceStripLabel: 'Card Sequence (click any drawn card to review)',
    drawnProgress: (drawn, max) => `Drawn ${drawn} / ${max}`,
    slotWaiting: 'Pending',
    slotLabel: (n) => `Card ${n}`,
    cardOfTotal: (n, max) => `Card ${n} of ${max}`,
    elementLabel: (el) => `Element: ${el}`,
    deckSizeLabel: '78-Card Deck',
    anchorHeader: 'Core Unspoken Question (from Card 1)',
    readingHeader: 'Prophecy Interpretation',
    priorTrailHeader: 'Preceding Cards Referenced',
    guidanceHeader: 'Guidance & Practical Counsel',
    completeHint: 'All 10 cards have been drawn. Select any card above to review its reading.',
    remainingHint: (remaining) => `${remaining} more card${remaining > 1 ? 's' : ''} available to draw`,
    summaryPageTitle: 'Reading Summary',
    summaryCount: (n) => `Synthesized from ${n} card${n > 1 ? 's' : ''}`,
    summaryProcessed: (n) => `Comprehensive Synthesis of ${n} Drawn Card${n > 1 ? 's' : ''}`,
    summaryMainHeading: 'Overall Prophecy Summary',
    summaryCloseHint: 'Review the full synthesis below, then click “Close Summary” to return home.',
    summaryAnchorHeader: 'Founding Question',
    summaryTrailHeader: 'Complete Sequence of Cards Drawn',
    summaryActionsTitle: 'Recommended Actions',
    summaryProsTitle: 'Strengths & Blessings',
    summaryConsTitle: 'Drawbacks & Cautions',
    backToCardsButton: 'Back to Cards',
    closeSummaryButton: 'Close Summary',
    arcanaLabels: {
      major: 'Major Arcana',
      wands: 'Suit of Wands',
      cups: 'Suit of Cups',
      swords: 'Suit of Swords',
      pentacles: 'Suit of Pentacles',
    },
    elementNames: {
      วิญญาณ: 'Spirit',
      ไฟ: 'Fire',
      น้ำ: 'Water',
      ลม: 'Air',
      ดิน: 'Earth',
    },
    domainNames: {
      อนาคตและความสำเร็จ: 'Future & Success',
      'โรคภัย เคราะห์กรรม และความทุกข์ใจ': 'Health, Karma & Sorrow',
      ความรักและความผูกพัน: 'Love & Relationships',
      การงานและทรัพย์สิน: 'Career & Prosperity',
      อุปสรรคและความขัดแย้ง: 'Obstacles & Conflict',
      สติปัญญาและการตัดสินใจ: 'Wisdom & Decisions',
      การเปลี่ยนแปลงของโชคชะตา: 'Turns of Destiny',
      ครอบครัวและรากฐานชีวิต: 'Family & Foundations',
    },
  },
  zh: {
    brandName: '๙ไม่ต้องถาม๙',
    pageTitleHome: '๙ไม่ต้องถาม๙ · 无言塔罗占卜',
    headerTaglineLeft: '78张完整塔罗牌',
    headerTaglineRight: '每次自动抽取一张',
    soundOn: '降魔颂经：开',
    soundOff: '降魔颂经：关',
    soundAriaOn: '关闭巴洪降魔诵经背景音',
    soundAriaOff: '开启巴洪降魔诵经背景音',
    ritualKicker: '静心祈愿 · 塔罗神谕占卜',
    ritualIntro:
      '无需提问占卜程序——无需输入或说出您的问题，只需凝聚心神，在心中清晰默念所问之事即可。',
    ritualCalmPrayer: '请静心祈愿，将问题默念于心',
    ritualNamo: '默念南无本师三遍',
    ritualMantra: '“唵 帕查 帕盖佩查鲁甘 杰哇 纳玛帕塔 索玛雷”',
    startButton: '开始占卜',
    startHint: '准备就绪后，点击按钮即可自动抽取第一张牌',
    sequenceTitle: '占卜流程',
    sequenceSubtitle: '逐张随机抽取',
    step1Title: '01. 第 1 张牌 · 映照心中所问',
    step1Desc: '依据首张牌面含义，直接解读您心中默念而未言明的问题主题。',
    step2Title: '02. 第 2 张牌 · 针对性解答',
    step2Desc: '紧密结合第 1 张牌的问题含义，给出呼应一致的占卜解答。',
    step3Title: '03. 第 3 – 10 张牌 · 递进延展解析',
    step3Desc: '结合此前已抽出的所有牌面，延展解析成因、助力、阻碍与最终归宿。',
    readingPageTitle: '神谕占卜',
    exitButton: '退出占卜',
    nextButton: '下一张',
    completeButton: '已抽满 10 张',
    sequenceStripLabel: '占卜牌序（点击已抽出的牌可随时回看）',
    drawnProgress: (drawn, max) => `已抽取 ${drawn} / ${max} 张`,
    slotWaiting: '待抽取',
    slotLabel: (n) => `第 ${n} 张`,
    cardOfTotal: (n, max) => `第 ${n} 张 / 共 ${max} 张`,
    elementLabel: (el) => `牌面元素：${el}`,
    deckSizeLabel: '78 张全副塔罗',
    anchorHeader: '心中核心问题（源于第 1 张牌）',
    readingHeader: '占卜解析',
    priorTrailHeader: '关联参照的此前牌面',
    guidanceHeader: '行事建议与指引',
    completeHint: '10 张牌已全部抽出，可点击上方任意牌面回看详细解析。',
    remainingHint: (remaining) => `还可继续随机抽取 ${remaining} 张延展牌`,
    summaryPageTitle: '占卜总览',
    summaryCount: (n) => `综合解析已抽出的 ${n} 张牌`,
    summaryProcessed: (n) => `已综合分析全部 ${n} 张牌面`,
    summaryMainHeading: '整体占卜总览',
    summaryCloseHint: '请仔细阅读以下总结，完成后点击“关闭总览”返回首页。',
    summaryAnchorHeader: '初始核心问题',
    summaryTrailHeader: '本次占卜抽出的全部牌序',
    summaryActionsTitle: '宜行之事',
    summaryProsTitle: '优势与助力',
    summaryConsTitle: '劣势与警示',
    backToCardsButton: '返回查看牌面',
    closeSummaryButton: '关闭总览',
    arcanaLabels: {
      major: '大阿卡那',
      wands: '权杖牌组',
      cups: '圣杯牌组',
      swords: '宝剑牌组',
      pentacles: '星币牌组',
    },
    elementNames: {
      วิญญาณ: '灵性',
      ไฟ: '火',
      น้ำ: '水',
      ลม: '风',
      ดิน: '土',
    },
    domainNames: {
      อนาคตและความสำเร็จ: '未来与成功',
      'โรคภัย เคราะห์กรรม และความทุกข์ใจ': '疾病、业障与忧苦',
      ความรักและความผูกพัน: '爱情与羁绊',
      การงานและทรัพย์สิน: '事业与财富',
      อุปสรรคและความขัดแย้ง: '阻碍与冲突',
      สติปัญญาและการตัดสินใจ: '智慧与抉择',
      การเปลี่ยนแปลงของโชคชะตา: '命运转折',
      ครอบครัวและรากฐานชีวิต: '家庭与根基',
    },
  },
};
