import type { Language } from '../i18n/translations';
import type {
  CardPolarity,
  CardReading,
  ElementType,
  OverallSummary,
  QuestionDomain,
  TarotCard,
} from '../types/tarot';
import { getLocalizedCard } from './cardLocalization';
import { MAJOR_ARCANA } from './majorArcana';
import { MINOR_SWORDS_PENTACLES } from './minorSwordsPentacles';
import { MINOR_WANDS_CUPS } from './minorWandsCups';

export const FULL_TAROT_DECK: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...MINOR_WANDS_CUPS,
  ...MINOR_SWORDS_PENTACLES,
];

export const MAX_CARDS_IN_READING = 10;

export function drawRandomCard(excludedIds: string[]): TarotCard | null {
  const available = FULL_TAROT_DECK.filter((card) => !excludedIds.includes(card.id));
  if (available.length === 0) return null;

  let randomIndex = 0;
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    randomIndex = array[0] % available.length;
  } else {
    randomIndex = Math.floor(Math.random() * available.length);
  }

  return available[randomIndex];
}

const POSITION_ROLES: Record<Language, Record<number, { title: string; short: string }>> = {
  th: {
    1: { title: 'ไพ่ใบที่ ๑ · กำหนดคำถามในใจ', short: 'กำหนดคำถามในใจ' },
    2: { title: 'ไพ่ใบที่ ๒ · คำตอบแห่งคำพยากรณ์', short: 'คำตอบแห่งคำพยากรณ์' },
    3: { title: 'ไพ่ใบที่ ๓ · ขยายความ: รากฐานและเหตุปัจจัยเบื้องหลัง', short: 'รากฐานและเหตุปัจจัยเบื้องหลัง' },
    4: { title: 'ไพ่ใบที่ ๔ · ขยายความ: แรงหนุนและโอกาสที่เกื้อกูล', short: 'แรงหนุนและโอกาสที่เกื้อกูล' },
    5: { title: 'ไพ่ใบที่ ๕ · ขยายความ: บททดสอบและสิ่งที่พึงระวัง', short: 'บททดสอบและสิ่งที่พึงระวัง' },
    6: { title: 'ไพ่ใบที่ ๖ · ขยายความ: สภาวะจิตใจและท่าทีที่ควรตั้งมั่น', short: 'สภาวะจิตใจและท่าทีที่ควรตั้งมั่น' },
    7: { title: 'ไพ่ใบที่ ๗ · ขยายความ: อิทธิพลจากคนรอบข้างและสิ่งแวดล้อม', short: 'อิทธิพลจากคนรอบข้างและสิ่งแวดล้อม' },
    8: { title: 'ไพ่ใบที่ ๘ · ขยายความ: จุดเปลี่ยนและแนวทางคลี่คลาย', short: 'จุดเปลี่ยนและแนวทางคลี่คลาย' },
    9: { title: 'ไพ่ใบที่ ๙ · ขยายความ: แนวโน้มความคืบหน้าในระยะใกล้', short: 'แนวโน้มความคืบหน้าในระยะใกล้' },
    10: { title: 'ไพ่ใบที่ ๑๐ · ขยายความ: บทสรุปแห่งคำพยากรณ์และผลลัพธ์ปลายทาง', short: 'บทสรุปแห่งคำพยากรณ์และผลลัพธ์ปลายทาง' },
  },
  en: {
    1: { title: 'Card 1 · Reveals Your Unspoken Question', short: 'Unspoken Question' },
    2: { title: 'Card 2 · Direct Answer to Your Question', short: 'Direct Answer' },
    3: { title: 'Card 3 · Elaboration: Underlying Roots & Causes', short: 'Underlying Roots & Causes' },
    4: { title: 'Card 4 · Elaboration: Support & Helping Openings', short: 'Support & Helping Openings' },
    5: { title: 'Card 5 · Elaboration: Obstacles & Tests to Watch', short: 'Obstacles & Tests to Watch' },
    6: { title: 'Card 6 · Elaboration: Inner Mindset & Posture', short: 'Inner Mindset & Posture' },
    7: { title: 'Card 7 · Elaboration: People & Surrounding Influences', short: 'People & Surrounding Influences' },
    8: { title: 'Card 8 · Elaboration: Turning Point & Resolution Key', short: 'Turning Point & Resolution Key' },
    9: { title: 'Card 9 · Elaboration: Near-Term Momentum', short: 'Near-Term Momentum' },
    10: { title: 'Card 10 · Elaboration: Final Culmination & Outcome', short: 'Final Culmination & Outcome' },
  },
  zh: {
    1: { title: '第 1 张牌 · 映照心中默念之问', short: '映照心中之问' },
    2: { title: '第 2 张牌 · 针对性核心解答', short: '核心解答' },
    3: { title: '第 3 张牌 · 延展：深层根源与来龙去脉', short: '深层根源与成因' },
    4: { title: '第 4 张牌 · 延展：外在助力与有利契机', short: '助力与契机' },
    5: { title: '第 5 张牌 · 延展：考验阻碍与警示之处', short: '阻碍与警示' },
    6: { title: '第 6 张牌 · 延展：内在心境与应持态度', short: '心境与态度' },
    7: { title: '第 7 张牌 · 延展：周围人际与环境影响', short: '人际与环境' },
    8: { title: '第 8 张牌 · 延展：转折契机与化解之道', short: '转折与化解' },
    9: { title: '第 9 张牌 · 延展：近期进展走势', short: '近期进展走势' },
    10: { title: '第 10 张牌 · 延展：最终结局与整体归宿', short: '最终结局归宿' },
  },
};

function describeElementInterplay(el1: ElementType, el2: ElementType, lang: Language): string {
  const pair = [el1, el2].sort().join('-');

  if (lang === 'en') {
    if (el1 === el2) {
      const name = getLocalizedCard(FULL_TAROT_DECK.find((c) => c.element === el1)!, 'en').elementName;
      return `Both cards share the ${name} element, uniting question and answer into a concentrated stream.`;
    }
    switch (pair) {
      case 'ไฟ-ลม':
        return 'Fire and Air fuel each other powerfully, accelerating movement and results faster than expected.';
      case 'ดิน-น้ำ':
        return 'Water nourishes Earth, fostering steady growth and lasting, tangible stability.';
      case 'ดิน-ไฟ':
        return 'Fire meets Earth, turning intent into concrete structure if impatience is kept in check.';
      case 'น้ำ-ลม':
        return 'Air ripples Water, pointing to sensitive thoughts and emotions that benefit from steady mindfulness.';
      case 'ลม-ดิน':
        return 'Air meets Earth, calling for fresh ideas to align with disciplined, grounded reality.';
      case 'น้ำ-ไฟ':
        return 'Fire meets Water, asking for balance between bold urgency and patient adaptability.';
      default:
        return 'Both elements combine meaningfully to guide events toward equilibrium.';
    }
  }

  if (lang === 'zh') {
    if (el1 === el2) {
      const name = getLocalizedCard(FULL_TAROT_DECK.find((c) => c.element === el1)!, 'zh').elementName;
      return `两张牌同属${name}元素，令问题与答案的能量高度共振、一气呵成。`;
    }
    switch (pair) {
      case 'ไฟ-ลม':
        return '火风相助、势头强劲，事情将比预期更快推进并显露结果。';
      case 'ดิน-น้ำ':
        return '水土相融相生，滋养出循序渐进且扎实稳固的成果。';
      case 'ดิน-ไฟ':
        return '火土相接，只要克制急躁，便能将热忱转化为实际可见的成果。';
      case 'น้ำ-ลม':
        return '风动水波，思绪与情感较为敏感，需稳住心神莫随波动摇。';
      case 'ลม-ดิน':
        return '风土交会，提醒将新想法落回严谨务实的现实条件中执行。';
      case 'น้ำ-ไฟ':
        return '水火交融，需要在积极推进与冷静包容之间取得平衡。';
      default:
        return '两股元素相互呼应，正引导局势走向协调平衡。';
    }
  }

  if (el1 === el2) {
    return `ไพ่ทั้งสองใบครองธาตุ${el1}เช่นเดียวกัน ทำให้พลังของคำถามและคำตอบหนุนส่งเป็นเนื้อเดียวกันอย่างเข้มข้น`;
  }
  switch (pair) {
    case 'ไฟ-ลม':
      return 'ธาตุไฟและธาตุลมเกื้อหนุนกันอย่างแรงกล้า เรื่องราวจะขยับขยายและเห็นผลรวดเร็วเกินคาด';
    case 'ดิน-น้ำ':
      return 'ธาตุน้ำและธาตุดินหล่อเลี้ยงซึ่งกันและกัน ก่อเกิดความอุดมสมบูรณ์และผลลัพธ์ที่ค่อยเป็นค่อยไปแต่มั่นคง';
    case 'ดิน-ไฟ':
      return 'ธาตุไฟผสานกับธาตุดิน ช่วยแปรเปลี่ยนความตั้งใจให้กลายเป็นรูปธรรมที่จับต้องได้จริง หากไม่ใจร้อนเกินไป';
    case 'น้ำ-ลม':
      return 'ธาตุลมกระทบผิวน้ำ สื่อถึงความคิดและความรู้สึกที่ไหวตัวง่าย จำเป็นต้องประคองสติไม่ให้หวั่นไหวตามอารมณ์';
    case 'ลม-ดิน':
      return 'ธาตุลมปะทะธาตุดิน แสดงถึงการต้องนำความคิดใหม่มาปรับให้เข้ากับความเป็นจริงที่มั่นคงและมีวินัย';
    case 'น้ำ-ไฟ':
      return 'ธาตุไฟและธาตุน้ำมาบรรจบกัน ต้องรู้จักปรับสมดุลระหว่างความมุ่งมั่นเร่งรัดกับความใจเย็นผ่อนปรน';
    default:
      return `พลังของธาตุ${el1}และธาตุ${el2}ผสานกันอย่างมีนัยสำคัญ เพื่อปรับทิศทางของเรื่องให้ลงตัว`;
  }
}

function describePolarityPairing(qPol: CardPolarity, aPol: CardPolarity, lang: Language): string {
  if (lang === 'en') {
    if (qPol === 'auspicious' && aPol === 'auspicious') {
      return 'This is an especially harmonious pairing—your hopeful question receives strong reinforcement for smooth success.';
    }
    if (qPol === 'challenging' && aPol === 'auspicious') {
      return 'Although your question arose from worry or hardship, this answer clearly signals relief and brighter clarity ahead.';
    }
    if (qPol === 'auspicious' && aPol === 'challenging') {
      return 'While your aim seeks progress, this answer cautions you to resolve specific hurdles before full success settles.';
    }
    if (qPol === 'challenging' && aPol === 'challenging') {
      return 'Both cards highlight a testing phase demanding steady patience, discernment, and careful attention to root causes.';
    }
    if (aPol === 'transformative') {
      return 'This answer signals a pivotal shift that transforms the original situation into a fresh chapter.';
    }
    return 'This answer counsels calm reflection and thoughtful judgment in responding to the question in your heart.';
  }

  if (lang === 'zh') {
    if (qPol === 'auspicious' && aPol === 'auspicious') {
      return '此乃相得益彰的吉庆组合，您心中期盼向好之事将获强力加持，顺遂可期。';
    }
    if (qPol === 'challenging' && aPol === 'auspicious') {
      return '虽然最初的疑问源于忧虑或困顿，但答案明确指向云开雾散、逐步好转的光明前景。';
    }
    if (qPol === 'auspicious' && aPol === 'challenging') {
      return '尽管心怀进取期盼，此牌提醒在顺利达成前仍须先妥善化解眼前考验与隐患。';
    }
    if (qPol === 'challenging' && aPol === 'challenging') {
      return '两张牌共同反映出一段磨练期，务必保持耐心与清醒，从根源处谨慎化解而不可大意。';
    }
    if (aPol === 'transformative') {
      return '此解答揭示重要的转折节点，将把原本的局势推向崭新阶段。';
    }
    return '此解答提示须以冷静思考与稳健判断来回应心中所问之事。';
  }

  if (qPol === 'auspicious' && aPol === 'auspicious') {
    return 'ถือเป็นคู่ไพ่ที่สอดคล้องเป็นมงคลยิ่ง คำถามที่ตั้งใจดีอยู่แล้วจะได้รับแรงเสริมให้สำเร็จราบรื่น';
  }
  if (qPol === 'challenging' && aPol === 'auspicious') {
    return 'แม้คำถามตั้งต้นจะเกิดจากความกังวลหรือเคราะห์ทุกข์ แต่คำตอบของไพ่ชี้ชัดว่าเหตุร้ายกำลังจะคลี่คลายไปสู่ทางสว่าง';
  }
  if (qPol === 'auspicious' && aPol === 'challenging') {
    return 'แม้เรื่องที่ถามจะมุ่งหวังความก้าวหน้าและสิ่งดีงาม แต่ไพ่เตือนให้ระวังอุปสรรคหรือบททดสอบที่ต้องแก้ไขก่อนจึงจะสำเร็จเต็มเม็ดเต็มหน่วย';
  }
  if (qPol === 'challenging' && aPol === 'challenging') {
    return 'ไพ่ทั้งสองสะท้อนภาวะที่ยังต้องใช้ความอดทนและสติปัญญาอย่างยิ่งในการประคองตัว ขอให้ตั้งมั่นแก้ไขที่ต้นเหตุอย่างไม่ประมาท';
  }
  if (aPol === 'transformative') {
    return 'คำตอบชี้ถึงจุดเปลี่ยนผ่านสำคัญที่จะพลิกรูปแบบเดิมของคำถามให้เข้าสู่วาระใหม่';
  }
  return 'คำตอบเน้นให้ใช้ความสุขุมรอบคอบและไตร่ตรองให้รอบด้านเพื่อรับมือกับคำถามในใจได้อย่างเหมาะสม';
}

function getDomainContextBridge(
  domain: QuestionDomain,
  answerCard: TarotCard,
  lang: Language,
): string {
  const ans = getLocalizedCard(answerCard, lang);

  if (lang === 'en') {
    const domainLead: Record<QuestionDomain, string> = {
      'อนาคตและความสำเร็จ': 'Regarding your silent question about the future, success, advancement, or travel',
      'โรคภัย เคราะห์กรรม และความทุกข์ใจ': 'Addressing your concern over illness, karmic hardship, sorrow, or heavy feelings',
      'ความรักและความผูกพัน': 'In response to your unspoken question about love and heartfelt bonds',
      'การงานและทรัพย์สิน': 'Regarding your question on career, finances, and material stability',
      'อุปสรรคและความขัดแย้ง': 'Looking at the obstacles, friction, and pressure you are facing',
      'สติปัญญาและการตัดสินใจ': 'For your search for clarity, wisdom, and the right decision',
      'การเปลี่ยนแปลงของโชคชะตา': 'Concerning the turning tides of timing and destiny you hold in mind',
      'ครอบครัวและรากฐานชีวิต': 'Regarding family harmony, home, and life foundations',
    };
    return `${domainLead[domain]}, ${ans.primaryName} reveals: ${ans.answerEssence}`;
  }

  if (lang === 'zh') {
    const domainLead: Record<QuestionDomain, string> = {
      'อนาคตและความสำเร็จ': '针对您心中关切的未来前景、成功进步与出行方向',
      'โรคภัย เคราะห์กรรม และความทุกข์ใจ': '针对您内心挂念的疾病、业障困厄、忧苦与心结压力',
      'ความรักและความผูกพัน': '回应您心中所问的感情缘分与亲密羁绊',
      'การงานและทรัพย์สิน': '针对您所关心的事业发展、财运与物质根基',
      'อุปสรรคและความขัดแย้ง': '面对您当前所牵挂的阻碍、冲突与压力局面',
      'สติปัญญาและการตัดสินใจ': '回应您正寻求的清明智慧与关键抉择',
      'การเปลี่ยนแปลงของโชคชะตา': '针对您心中默念的时运变化与命运转折',
      'ครอบครัวและรากฐานชีวิต': '关乎您所挂念的家庭和睦、家宅与生活根基',
    };
    return `${domainLead[domain]}，牌面「${ans.primaryName}」给出的解答是：${ans.answerEssence}`;
  }

  switch (domain) {
    case 'อนาคตและความสำเร็จ':
      return `เมื่อพิจารณาต่อเรื่องอนาคต ความสำเร็จ ความก้าวหน้า หรือการเดินทางที่ตั้งจิตถามนั้น หน้าไพ่ ${answerCard.nameEn} บอกกล่าวว่า ${answerCard.answerEssence}`;
    case 'โรคภัย เคราะห์กรรม และความทุกข์ใจ':
      return `เมื่อเทียบเคียงกับเรื่องโรคภัย เคราะห์กรรม ความทุกข์ หรือสิ่งที่ทำให้จิตใจเศร้าหมองในใจของคุณ หน้าไพ่ ${answerCard.nameEn} พยากรณ์ว่า ${answerCard.answerEssence}`;
    case 'ความรักและความผูกพัน':
      return `สำหรับคำถามด้านความรัก สายใยความผูกพัน และความสัมพันธ์ที่อยู่ในใจ หน้าไพ่ ${answerCard.nameEn} ให้คำตอบว่า ${answerCard.answerEssence}`;
    case 'การงานและทรัพย์สิน':
      return `ต่อข้อสงสัยด้านการงาน การเงิน โชคลาภ และการสร้างฐานะ หน้าไพ่ ${answerCard.nameEn} สะท้อนผลลัพธ์ว่า ${answerCard.answerEssence}`;
    case 'อุปสรรคและความขัดแย้ง':
      return `เมื่อมองไปยังปมปัญหา ความขัดแย้ง และแรงกดดันที่กำลังเผชิญ หน้าไพ่ ${answerCard.nameEn} ชี้แนวโน้มว่า ${answerCard.answerEssence}`;
    case 'สติปัญญาและการตัดสินใจ':
      return `สำหรับคำถามที่ต้องการความกระจ่างและการตัดสินใจอันถูกต้อง หน้าไพ่ ${answerCard.nameEn} ชี้แนะว่า ${answerCard.answerEssence}`;
    case 'การเปลี่ยนแปลงของโชคชะตา':
      return `ในจังหวะแห่งความเปลี่ยนแปลงของดวงชะตาที่ตั้งจิตถามไว้ หน้าไพ่ ${answerCard.nameEn} เผยให้เห็นว่า ${answerCard.answerEssence}`;
    case 'ครอบครัวและรากฐานชีวิต':
      return `ต่อความห่วงใยในเรื่องครอบครัว บ้านเรือน และรากฐานความมั่นคง หน้าไพ่ ${answerCard.nameEn} บอกเหตุว่า ${answerCard.answerEssence}`;
  }
}

function getPositionSpecificLens(
  position: number,
  card: TarotCard,
  allPrior: TarotCard[],
  lang: Language,
): string {
  const qCard = allPrior[0];
  const aCard = allPrior[1];
  const qLoc = getLocalizedCard(qCard, lang);
  const aLoc = getLocalizedCard(aCard, lang);
  const cLoc = getLocalizedCard(card, lang);

  const polarities = [...allPrior, card].map((c) => c.polarity);
  const auspiciousCount = polarities.filter((p) => p === 'auspicious').length;
  const challengingCount = polarities.filter((p) => p === 'challenging').length;

  if (lang === 'en') {
    const trail = allPrior.map((c, idx) => `Card ${idx + 1} (${getLocalizedCard(c, 'en').primaryName})`).join(' → ');
    switch (position) {
      case 3:
        return `Connecting your unspoken question in Card 1 (${qLoc.primaryName}) and the answer in Card 2 (${aLoc.primaryName}), Card 3 (${cLoc.primaryName}) uncovers the underlying root cause: ${cLoc.elaborationInsight} This reinforces the core message: ${cLoc.answerEssence}`;
      case 4:
        return `Continuing from ${trail}, Card 4 (${cLoc.primaryName}) reveals supportive openings reinforcing Card 2’s answer: ${cLoc.elaborationInsight} Centered on ${qLoc.questionSubject}, the energies of "${cLoc.keywords.join(' · ')}" actively help move things forward.`;
      case 5:
        return `Reading forward from ${trail}, Card 5 (${cLoc.primaryName}) highlights a test or pitfall around ${qLoc.questionSubject}: ${cLoc.elaborationInsight} Addressing this prevents weakening the outlook shown in Card 2 (${aLoc.primaryName}).`;
      case 6:
        return `Reflecting all preceding cards (${trail}), Card 6 (${cLoc.primaryName}) points directly to your inner mindset and posture: ${cLoc.elaborationInsight} Aligning your attitude here strengthens the answer begun in Card 2.`;
      case 7:
        return `Building upon ${trail}, Card 7 (${cLoc.primaryName}) illuminates the influence of people and surroundings on ${qLoc.primaryName}: ${cLoc.elaborationInsight} These external dynamics directly affect the course predicted in Card 2.`;
      case 8:
        return `Synthesizing ${trail}, Card 8 (${cLoc.primaryName}) provides the turning point and key to resolution: ${cLoc.elaborationInsight} Applying "${cLoc.keywords[0]}" and "${cLoc.keywords[1]}" helps steer ${qLoc.questionSubject} smoothly onward.`;
      case 9:
        return `Nearing culmination after ${trail}, Card 9 (${cLoc.primaryName}) shows the near-term trajectory: ${cLoc.answerEssence} Together with its deeper nuance: ${cLoc.elaborationInsight}`;
      case 10: {
        const balance =
          auspiciousCount > challengingCount
            ? 'Overall across all 10 cards, the spread leans decidedly toward resolution, support, and auspicious fulfillment.'
            : challengingCount > auspiciousCount
              ? 'Overall across all 10 cards, the spread reveals meaningful tests requiring steady patience, awareness, and disciplined action to reach solid ground.'
              : 'Overall across all 10 cards, opportunities and tests stand balanced—results depend closely on mindful conduct and steady follow-through.';
        return `Final culmination uniting all 9 prior cards (${trail}) into Card 10 (${cLoc.primaryName}): From your silent question on ${qLoc.questionSubject} (Card 1) and primary answer ${aLoc.primaryName} (Card 2), the ultimate outcome rests in ${cLoc.primaryName} — ${cLoc.answerEssence} ${balance}`;
      }
      default:
        return cLoc.elaborationInsight;
    }
  }

  if (lang === 'zh') {
    const trail = allPrior.map((c, idx) => `第${idx + 1}张(${getLocalizedCard(c, 'zh').primaryName})`).join(' → ');
    switch (position) {
      case 3:
        return `结合第1张牌的提问（${qLoc.primaryName}）与第2张牌的解答（${aLoc.primaryName}），第3张牌「${cLoc.primaryName}」揭示了背后的深层根源：${cLoc.elaborationInsight} 这进一步印证了核心趋势：${cLoc.answerEssence}`;
      case 4:
        return `承接 ${trail} 的脉络，第4张牌「${cLoc.primaryName}」指出了前来呼应第2张牌解答的助力与良机：${cLoc.elaborationInsight} 紧扣您所问的${qLoc.questionSubject}，「${cLoc.keywords.join(' · ')}」的能量正帮助局面顺畅推进。`;
      case 5:
        return `延续 ${trail} 的整体走势，第5张牌「${cLoc.primaryName}」针对${qLoc.questionSubject}提醒您须留意眼前的考验与盲点：${cLoc.elaborationInsight} 妥善防范此点，方能护住第2张牌（${aLoc.primaryName}）所示的良性发展。`;
      case 6:
        return `综合此前全部牌面（${trail}），第6张牌「${cLoc.primaryName}」直指您自身的内在心境与应对姿态：${cLoc.elaborationInsight} 若能按此调整心态，第2张牌揭示的结果将更为稳固明确。`;
      case 7:
        return `顺着 ${trail} 向下延展，第7张牌「${cLoc.primaryName}」揭示周围人物与外在环境对初始问题（${qLoc.primaryName}）的影响：${cLoc.elaborationInsight} 这些外部互动正直接牵动第2张牌所言的进展节奏。`;
      case 8:
        return `汇整 ${trail} 的讯息，第8张牌「${cLoc.primaryName}」点出了扭转或化解局势的关键转折：${cLoc.elaborationInsight} 善用「${cLoc.keywords[0]}」与「${cLoc.keywords[1]}」，便能引导${qLoc.questionSubject}稳步向前。`;
      case 9:
        return `在 ${trail} 之后临近收尾阶段，第9张牌「${cLoc.primaryName}」显示近期的实际推进动向：${cLoc.answerEssence} 同时深化提示：${cLoc.elaborationInsight}`;
      case 10: {
        const balance =
          auspiciousCount > challengingCount
            ? '纵观十张牌的整体走势，全盘明显倾向于化解阻碍、顺遂吉庆与稳步成就。'
            : challengingCount > auspiciousCount
              ? '纵观十张牌的整体走势，反映前路仍有若干历练与考验，须秉持耐心、清醒与务实应对方能安稳通关。'
              : '纵观十张牌的整体走势，机遇与考验相互平衡，最终成效取决于您的心态把控与扎实行动。';
        return `集结此前九张牌（${trail}）汇归于第10张终局牌「${cLoc.primaryName}」：自第1张牌所问的${qLoc.questionSubject}，经由第2张主答牌「${aLoc.primaryName}」展开至今，最终结局落于「${cLoc.primaryName}」——${cLoc.answerEssence} ${balance}`;
      }
      default:
        return cLoc.elaborationInsight;
    }
  }

  const priorNamesList = allPrior
    .map((c, idx) => `ใบที่ ${idx + 1} (${c.nameEn})`)
    .join(' → ');

  switch (position) {
    case 3:
      return `เมื่อเชื่อมโยงจากคำถามในไพ่ใบที่ 1 (${qCard.nameEn}) และคำตอบในไพ่ใบที่ 2 (${aCard.nameEn}) ไพ่ใบที่ 3 "${card.nameEn}" เปิดเผยให้เห็นรากฐานเบื้องหลังว่า ${card.elaborationInsight} สอดรับกับแก่นเรื่องที่ว่า "${card.answerEssence}"`;
    case 4:
      return `ต่อเนื่องจากลำดับ ${priorNamesList} ไพ่ใบที่ 4 "${card.nameEn}" แสดงให้เห็นแรงหนุนและโอกาสที่กำลังเข้ามาเสริมคำตอบของไพ่ใบที่ 2 โดยตรง: ${card.elaborationInsight} ยิ่งเมื่ออิงกับคำถามเรื่อง${qCard.questionSubject} จะเห็นได้ว่าพลังงานของ "${card.keywords.join(' · ')}" กำลังช่วยเปิดทางให้สถานการณ์ขยับตัว`;
    case 5:
      return `เมื่ออ่านเรียงร้อยต่อจาก ${priorNamesList} ไพ่ใบที่ 5 "${card.nameEn}" ทำหน้าที่เตือนถึงบททดสอบหรือจุดที่ต้องระมัดระวังเป็นพิเศษในเรื่อง${qCard.questionSubject} กล่าวคือ ${card.elaborationInsight} เพื่อไม่ให้จุดนี้มาบั่นทอนแนวโน้มจากไพ่ใบที่ 2 (${aCard.nameEn})`;
    case 6:
      return `สะท้อนต่อเนื่องจากไพ่ก่อนหน้าทั้งหมด (${priorNamesList}) ไพ่ใบที่ 6 "${card.nameEn}" ชี้ตรงมายังสภาวะจิตใจและท่าทีของคุณเอง: ${card.elaborationInsight} หากวางใจให้สอดคล้องกับบทเรียนของไพ่ใบนี้ คำตอบที่ปรากฏตั้งแต่ใบที่ 2 จะยิ่งเด่นชัดและมั่นคงขึ้น`;
    case 7:
      return `จากภาพรวมของ ${priorNamesList} ไพ่ใบที่ 7 "${card.nameEn}" ขยายความถึงอิทธิพลของคนรอบข้างและสิ่งแวดล้อมที่เข้ามาเกี่ยวข้องกับคำถามตั้งต้น (${qCard.nameEn}): ${card.elaborationInsight} ซึ่งส่งผลกระทบโดยตรงต่อจังหวะที่ไพ่ใบที่ 2 ได้ทำนายไว้`;
    case 8:
      return `เมื่อสังเคราะห์แนวโน้มของ ${priorNamesList} เข้าด้วยกัน ไพ่ใบที่ 8 "${card.nameEn}" คือจุดเปลี่ยนและกุญแจคลี่คลายสถานการณ์: ${card.elaborationInsight} แสดงให้เห็นว่าคุณสามารถใช้แนวทาง "${card.keywords[0]}" และ "${card.keywords[1]}" เพื่อพลิกหรือประคองเรื่อง${qCard.questionSubject}ให้เดินหน้าต่อไปได้`;
    case 9:
      return `ก้าวเข้าสู่ระยะใกล้เคียงบทสรุปต่อจาก ${priorNamesList} ไพ่ใบที่ 9 "${card.nameEn}" แสดงความคืบหน้าล่าสุดของเรื่องที่ตั้งจิตถาม: ${card.answerEssence} ผสานกับมิติขยายความที่ว่า ${card.elaborationInsight}`;
    case 10: {
      const overallBalance =
        auspiciousCount > challengingCount
          ? 'ภาพรวมของไพ่ทั้ง ๑๐ ใบโน้มเอียงไปทางคลี่คลายและเกื้อกูลเป็นมงคลอย่างเด่นชัด'
          : challengingCount > auspiciousCount
            ? 'ภาพรวมของไพ่ทั้ง ๑๐ ใบสะท้อนบททดสอบที่ต้องอาศัยความเพียร สติ และความไม่ประมาทเป็นสำคัญจึงจะผ่านพ้นสู่ความมั่นคง'
            : 'ภาพรวมของไพ่ทั้ง ๑๐ ใบมีความสมดุลระหว่างโอกาสและบททดสอบ ผลลัพธ์ขึ้นอยู่กับการวางใจและการลงมือทำอย่างมีสติ';
      return `บทสรุปสุดท้ายที่รวบรวมความหมายของไพ่ทั้ง ๙ ใบก่อนหน้า (${priorNamesList}) มาสู่ไพ่ใบที่ 10 "${card.nameEn}": จากคำถามในใจเรื่อง${qCard.questionSubject} (ใบที่ 1) และคำตอบหลักจาก ${aCard.nameEn} (ใบที่ 2) ผลลัพธ์ปลายทางตกอยู่ที่ "${card.nameTh}" — ${card.answerEssence} ${overallBalance}`;
    }
    default:
      return card.elaborationInsight;
  }
}

export function synthesizeCardReading(
  drawnCards: TarotCard[],
  targetIndex: number,
  lang: Language = 'th',
): CardReading {
  const card = drawnCards[targetIndex];
  const position = targetIndex + 1;
  const roleInfo = POSITION_ROLES[lang][position] ?? {
    title: `${position}`,
    short: '',
  };

  const questionCard = drawnCards[0];
  const priorCards = drawnCards.slice(0, targetIndex);
  const cLoc = getLocalizedCard(card, lang);
  const qLoc = getLocalizedCard(questionCard, lang);

  const priorCardsSummary = priorCards.map((c, idx) => {
    const loc = getLocalizedCard(c, lang);
    return {
      position: idx + 1,
      nameEn: loc.primaryName,
      nameTh: loc.secondaryName,
      keywords: loc.keywords,
    };
  });

  if (position === 1) {
    if (lang === 'en') {
      return {
        position,
        positionRole: roleInfo.title,
        headline: `Card 1 Reveals Your Silent Question: ${cLoc.questionSubject}`,
        questionAnchor: `The question within your heart (from ${cLoc.primaryName}) concerns ${cLoc.questionSubject}.`,
        mainReading: `${cLoc.questionDetail} Thus, the first card mirrors the genuine intent or concern held in silent prayer before drawing, centered around "${cLoc.keywords.join(' · ')}".`,
        synthesisNote: `Now that Card 1 has clarified your silent question, press "Next Card" to draw Card 2 for the direct answer.`,
        guidance: cLoc.guidance,
        priorCardsSummary: [],
      };
    }

    if (lang === 'zh') {
      return {
        position,
        positionRole: roleInfo.title,
        headline: `第 1 张牌映照心中之问：关于${cLoc.questionSubject}`,
        questionAnchor: `您心中默念未言之问（源于「${cLoc.primaryName}」）关乎${cLoc.questionSubject}。`,
        mainReading: `${cLoc.questionDetail} 首张牌正如一面明镜，映照出您祈愿时内心最真实的关切，核心围绕着「${cLoc.keywords.join(' · ')}」。`,
        synthesisNote: `既然首张牌已明确心中所问方向，请点击「下一张」抽取第 2 张牌，为您揭晓直接解答。`,
        guidance: cLoc.guidance,
        priorCardsSummary: [],
      };
    }

    return {
      position,
      positionRole: roleInfo.title,
      headline: `ไพ่ใบแรกจับจิตตั้งคำถาม: เรื่อง${card.questionSubject}`,
      questionAnchor: `คำถามที่ซ่อนอยู่ในใจของคุณ (จากหน้าไพ่ ${card.nameEn}) คือเรื่อง${card.questionSubject}`,
      mainReading: `${card.questionDetail} ไพ่ใบแรกจึงเป็นเสมือนกระจกสะท้อนความปรารถนาหรือความกังวลแท้จริงที่คุณตั้งจิตอธิษฐานไว้ก่อนเปิดไพ่ โดยแก่นพลังงานของคำถามนี้ผูกพันอยู่กับเรื่อง "${card.keywords.join(' · ')}"`,
      synthesisNote: `เมื่อได้ทราบทิศทางของคำถามในใจจากไพ่ใบแรกแล้ว ขอเชิญเปิดไพ่ใบที่ ๒ (กดปุ่ม "ต่อไป") เพื่อรับฟังคำตอบของคำถามนี้โดยเฉพาะ`,
      guidance: card.guidance,
      priorCardsSummary: [],
    };
  }

  if (position === 2) {
    const elementNote = describeElementInterplay(questionCard.element, card.element, lang);
    const polarityNote = describePolarityPairing(questionCard.polarity, card.polarity, lang);
    const bridge = getDomainContextBridge(questionCard.domain, card, lang);

    if (lang === 'en') {
      return {
        position,
        positionRole: roleInfo.title,
        headline: `Answer to "${qLoc.primaryName}" Speaks Through "${cLoc.primaryName}"`,
        questionAnchor: `Referencing Card 1 (${qLoc.primaryName}): ${qLoc.questionSubject}`,
        mainReading: `${bridge} Compared directly with your founding question card (${qLoc.primaryName}), ${polarityNote}`,
        synthesisNote: `${elementNote} — To explore underlying roots, support, cautions, and outcome, press "Next Card" for Cards 3 through 10.`,
        guidance: cLoc.guidance,
        priorCardsSummary,
      };
    }

    if (lang === 'zh') {
      return {
        position,
        positionRole: roleInfo.title,
        headline: `针对「${qLoc.primaryName}」之问，由「${cLoc.primaryName}」作答`,
        questionAnchor: `呼应第 1 张牌问题（${qLoc.primaryName}）：${qLoc.questionSubject}`,
        mainReading: `${bridge} 结合首张问卜牌「${qLoc.primaryName}」综合来看，${polarityNote}`,
        synthesisNote: `${elementNote} 若希望深入了解幕后成因、助力、警示与最终结局，可继续点击「下一张」抽取第 3 至第 10 张延展牌。`,
        guidance: cLoc.guidance,
        priorCardsSummary,
      };
    }

    return {
      position,
      positionRole: roleInfo.title,
      headline: `คำตอบสำหรับคำถาม "${questionCard.nameEn}" ปรากฏผ่าน "${card.nameEn}"`,
      questionAnchor: `อ้างอิงคำถามจากไพ่ใบที่ ๑ (${questionCard.nameEn}): ${questionCard.questionSubject}`,
      mainReading: `${bridge} ทั้งนี้เมื่อเทียบกับไพ่ตั้งคำถามใบแรกคือ ${questionCard.nameEn} (${questionCard.nameTh}) แล้ว ${polarityNote}`,
      synthesisNote: `${elementNote} — หากต้องการทราบรายละเอียดเบื้องหลัง แรงหนุน อุปสรรค และบทสรุปเพิ่มเติม สามารถกด "ต่อไป" เพื่อเปิดไพ่ขยายความใบที่ ๓ ถึงใบที่ ๑๐ ได้`,
      guidance: card.guidance,
      priorCardsSummary,
    };
  }

  const mainReading = getPositionSpecificLens(position, card, priorCards, lang);
  const elementBridge = describeElementInterplay(
    priorCards[priorCards.length - 1].element,
    card.element,
    lang,
  );

  if (lang === 'en') {
    const priorTrail = priorCards
      .map((c, idx) => `Card ${idx + 1} ${getLocalizedCard(c, 'en').primaryName}`)
      .join(' · ');
    return {
      position,
      positionRole: roleInfo.title,
      headline: `${roleInfo.short}: ${cLoc.primaryName}`,
      questionAnchor: `Founding Question (Card 1 · ${qLoc.primaryName}): ${qLoc.questionSubject}`,
      mainReading,
      synthesisNote:
        position < MAX_CARDS_IN_READING
          ? `Linked with all ${priorCards.length} prior cards (${priorTrail}): ${elementBridge} Press "Next Card" to reveal Card ${position + 1}.`
          : `All 10 cards are now complete (${priorTrail} · Card 10 ${cLoc.primaryName}). Carry these insights forward with mindfulness and grace.`,
      guidance: cLoc.guidance,
      priorCardsSummary,
    };
  }

  if (lang === 'zh') {
    const priorTrail = priorCards
      .map((c, idx) => `第${idx + 1}张 ${getLocalizedCard(c, 'zh').primaryName}`)
      .join(' · ');
    return {
      position,
      positionRole: roleInfo.title,
      headline: `${roleInfo.short}：${cLoc.primaryName}`,
      questionAnchor: `初始问题（第 1 张 · ${qLoc.primaryName}）：${qLoc.questionSubject}`,
      mainReading,
      synthesisNote:
        position < MAX_CARDS_IN_READING
          ? `串联此前全部 ${priorCards.length} 张牌（${priorTrail}）：${elementBridge} 可点击「下一张」继续抽取第 ${position + 1} 张牌。`
          : `全副 10 张神谕牌已抽取圆满（${priorTrail} · 第10张 ${cLoc.primaryName}），愿您以清醒与善念运用其中智慧。`,
      guidance: cLoc.guidance,
      priorCardsSummary,
    };
  }

  const priorTrail = priorCards.map((c, idx) => `ใบที่ ${idx + 1} ${c.nameEn}`).join(' · ');

  const synthesisNote =
    position < MAX_CARDS_IN_READING
      ? `เชื่อมโยงกับไพ่ก่อนหน้าทั้ง ${priorCards.length} ใบ (${priorTrail}): ${elementBridge} สามารถกด "ต่อไป" เพื่อขยายความในไพ่ใบที่ ${position + 1} ได้`
      : `ครบทั้ง ๑๐ ใบแห่งคำพยากรณ์แล้ว (${priorTrail} · ใบที่ 10 ${card.nameEn}) ขอให้เก็บสาระสำคัญและแนวทางปฏิบัติทั้งมวลไปปรับใช้ด้วยสติและเมตตาธรรม`;

  return {
    position,
    positionRole: roleInfo.title,
    headline: `${roleInfo.short}: ${card.nameTh}`,
    questionAnchor: `คำถามตั้งต้น (ใบที่ ๑ ${questionCard.nameEn}): ${questionCard.questionSubject}`,
    mainReading,
    synthesisNote,
    guidance: card.guidance,
    priorCardsSummary,
  };
}

function uniqueItems(items: string[], maxCount: number): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const cleaned = item.trim();
    if (cleaned && !seen.has(cleaned)) {
      seen.add(cleaned);
      result.push(cleaned);
      if (result.length >= maxCount) break;
    }
  }
  return result;
}

export function synthesizeOverallSummary(
  drawnCards: TarotCard[],
  lang: Language = 'th',
): OverallSummary {
  const totalDrawn = drawnCards.length;
  const questionCard = drawnCards[0];
  const answerCard = drawnCards[1];
  const lastCard = drawnCards[drawnCards.length - 1];

  const qLoc = getLocalizedCard(questionCard, lang);
  const aLoc = answerCard ? getLocalizedCard(answerCard, lang) : null;
  const lLoc = getLocalizedCard(lastCard, lang);

  const auspiciousCards = drawnCards.filter((c) => c.polarity === 'auspicious');
  const transformativeCards = drawnCards.filter((c) => c.polarity === 'transformative');
  const contemplativeCards = drawnCards.filter((c) => c.polarity === 'contemplative');
  const challengingCards = drawnCards.filter((c) => c.polarity === 'challenging');

  let questionAnchor = '';
  let overallOverview = '';
  const rawActions: string[] = [];
  const rawPros: string[] = [];
  const rawCons: string[] = [];

  if (lang === 'en') {
    questionAnchor = `Unspoken Question (Card 1 · ${qLoc.primaryName}): ${qLoc.questionSubject}`;

    if (totalDrawn === 1) {
      overallOverview = `You drew 1 card (${qLoc.primaryName}), reflecting that the question held silently in your heart concerns ${qLoc.questionSubject}. ${qLoc.questionDetail} Its core energy centers around "${qLoc.keywords.join(' · ')}".`;
    } else if (totalDrawn === 2 && aLoc) {
      const pairNote = describePolarityPairing(questionCard.polarity, answerCard.polarity, 'en');
      overallOverview = `Across 2 drawn cards, Card 1 (${qLoc.primaryName}) surfaced your unspoken question on ${qLoc.questionSubject}, and Card 2 (${aLoc.primaryName}) answered directly: ${aLoc.answerEssence} ${pairNote}`;
    } else if (aLoc) {
      const trailText = drawnCards
        .map((c, idx) => `Card ${idx + 1} ${getLocalizedCard(c, 'en').primaryName}`)
        .join(' → ');
      const direction =
        auspiciousCards.length > challengingCards.length
          ? 'Taken as a whole, the spread leans favorably toward resolution, support, and steady success.'
          : challengingCards.length > auspiciousCards.length
            ? 'Taken as a whole, the spread signals meaningful tests calling for patience, awareness, and disciplined solutions.'
            : 'Taken as a whole, opportunities and tests balance evenly—mindful execution makes the decisive difference.';
      overallOverview = `Synthesizing all ${totalDrawn} drawn cards (${trailText}), your founding question (${qLoc.primaryName}) centers on ${qLoc.questionSubject}, answered primarily by ${aLoc.primaryName}: ${aLoc.answerEssence} Expanding through your final drawn card (${lLoc.primaryName}), the concluding insight shows: ${lLoc.elaborationInsight} ${direction}`;
    }

    if (aLoc) rawActions.push(`Follow the primary answer (${aLoc.primaryName}): ${aLoc.guidance}`);
    rawActions.push(`Address your core question (${qLoc.primaryName}): ${qLoc.guidance}`);
    for (let i = 2; i < drawnCards.length; i++) {
      const cLoc = getLocalizedCard(drawnCards[i], 'en');
      rawActions.push(`From Card ${i + 1} (${cLoc.primaryName}): ${cLoc.guidance}`);
    }
    if (challengingCards.length > 0) {
      rawActions.push('Practice calm mindfulness, prayer, and charitable merit to ease heaviness and clear obstacles.');
    }
    if (auspiciousCards.length > 0) {
      rawActions.push('Take steady, sincere practical steps so the favorable openings shown in the spread bear concrete fruit.');
    }

    auspiciousCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'en');
      rawPros.push(`Favorable energy from Card ${pos} (${cLoc.primaryName}): Strong in "${cLoc.keywords[0]}" and "${cLoc.keywords[1]}" — ${cLoc.answerEssence}`);
    });
    transformativeCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'en');
      rawPros.push(`Breakthrough shift from Card ${pos} (${cLoc.primaryName}): Helps break stagnation toward fresh renewal (${cLoc.keywords[0]}).`);
    });
    if (rawPros.length === 0) {
      contemplativeCards.forEach((c) => {
        const pos = drawnCards.indexOf(c) + 1;
        const cLoc = getLocalizedCard(c, 'en');
        rawPros.push(`Thoughtful clarity from Card ${pos} (${cLoc.primaryName}): Protects you from hasty missteps through calm reflection.`);
      });
    }
    if (rawPros.length === 0) {
      rawPros.push(`Early awareness gained from ${qLoc.primaryName} equips you to respond wisely before issues escalate.`);
      rawPros.push('This testing period strengthens inner resilience and reveals who truly stands by you.');
    }

    challengingCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'en');
      rawCons.push(`Caution from Card ${pos} (${cLoc.primaryName}): Watch closely for "${cLoc.keywords[0]}" and "${cLoc.keywords[1]}" — ${cLoc.elaborationInsight}`);
    });
    contemplativeCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'en');
      rawCons.push(`Risk of hesitation from Card ${pos} (${cLoc.primaryName}): Do not let prolonged doubt cost timely momentum.`);
    });
    if (rawCons.length === 0) {
      rawCons.push('When cards look overwhelmingly bright, guard against overconfidence, impatience, or overlooking small details.');
      rawCons.push(`Avoid overextending your energy at the expense of health and balance within ${qLoc.domainName}.`);
    } else if (rawCons.length === 1) {
      rawCons.push('Avoid major binding commitments while emotions run high or key facts remain incomplete.');
    }
  } else if (lang === 'zh') {
    questionAnchor = `心中之问（第 1 张 · ${qLoc.primaryName}）：关于${qLoc.questionSubject}`;

    if (totalDrawn === 1) {
      overallOverview = `本次共抽取 1 张牌（${qLoc.primaryName}），映照出您心中默念之问围绕着${qLoc.questionSubject}。${qLoc.questionDetail} 其核心能量聚焦于「${qLoc.keywords.join(' · ')}」。`;
    } else if (totalDrawn === 2 && aLoc) {
      const pairNote = describePolarityPairing(questionCard.polarity, answerCard.polarity, 'zh');
      overallOverview = `综合所抽出的 2 张牌：第 1 张牌「${qLoc.primaryName}」显露您心中关于${qLoc.questionSubject}的提问，第 2 张牌「${aLoc.primaryName}」直接作答为：${aLoc.answerEssence} ${pairNote}`;
    } else if (aLoc) {
      const trailText = drawnCards
        .map((c, idx) => `第${idx + 1}张 ${getLocalizedCard(c, 'zh').primaryName}`)
        .join(' → ');
      const direction =
        auspiciousCards.length > challengingCards.length
          ? '综合全盘牌面来看，整体明显倾向于化解阻隔、顺遂成就。'
          : challengingCards.length > auspiciousCards.length
            ? '综合全盘牌面来看，目前仍带有若干考验与磨练，须靠耐心与对症化解方能稳步过关。'
            : '综合全盘牌面来看，机遇与提醒相辅相成，成败关键在于保持清醒与稳健落实。';
      overallOverview = `汇总本次抽出的全部 ${totalDrawn} 张牌（${trailText}），您的初始核心问题（${qLoc.primaryName}）聚焦于${qLoc.questionSubject}，主答牌「${aLoc.primaryName}」指示：${aLoc.answerEssence} 延展至最后一张牌「${lLoc.primaryName}」可见收尾启示：${lLoc.elaborationInsight} ${direction}`;
    }

    if (aLoc) rawActions.push(`依循主答牌指引（${aLoc.primaryName}）：${aLoc.guidance}`);
    rawActions.push(`回应初始核心问题（${qLoc.primaryName}）：${qLoc.guidance}`);
    for (let i = 2; i < drawnCards.length; i++) {
      const cLoc = getLocalizedCard(drawnCards[i], 'zh');
      rawActions.push(`参考第 ${i + 1} 张牌（${cLoc.primaryName}）：${cLoc.guidance}`);
    }
    if (challengingCards.length > 0) {
      rawActions.push('日常保持静心祈福、多行善积德与平和作息，有助化解阴霾与减轻心理负荷。');
    }
    if (auspiciousCards.length > 0) {
      rawActions.push('以真诚稳健的步骤落实既定计划，令牌面所示的良机化作实际成果。');
    }

    auspiciousCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'zh');
      rawPros.push(`第 ${pos} 张牌（${cLoc.primaryName}）带来吉利助力：凸显「${cLoc.keywords[0]}」与「${cLoc.keywords[1]}」—— ${cLoc.answerEssence}`);
    });
    transformativeCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'zh');
      rawPros.push(`第 ${pos} 张牌（${cLoc.primaryName}）带来破局转机：有助于打破停滞、迎向新生（${cLoc.keywords[0]}）。`);
    });
    if (rawPros.length === 0) {
      contemplativeCards.forEach((c) => {
        const pos = drawnCards.indexOf(c) + 1;
        const cLoc = getLocalizedCard(c, 'zh');
        rawPros.push(`第 ${pos} 张牌（${cLoc.primaryName}）赋予审慎智慧：令您能看清局势全貌，避免冲动失误。`);
      });
    }
    if (rawPros.length === 0) {
      rawPros.push(`透过「${qLoc.primaryName}」及早看清症结所在，本身就是助您提前应对、化险为夷的重要优势。`);
      rawPros.push('眼前历练能磨砺您的内心韧性，并帮您看清真正值得信赖的人与方向。');
    }

    challengingCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'zh');
      rawCons.push(`第 ${pos} 张牌（${cLoc.primaryName}）提醒防备：「${cLoc.keywords[0]}」与「${cLoc.keywords[1]}」—— ${cLoc.elaborationInsight}`);
    });
    contemplativeCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      const cLoc = getLocalizedCard(c, 'zh');
      rawCons.push(`第 ${pos} 张牌（${cLoc.primaryName}）留意拖延风险：切勿因反复犹豫而错失最佳推进时机。`);
    });
    if (rawCons.length === 0) {
      rawCons.push('当牌面整体十分顺遂时，仍须警惕大意轻敌、急躁冒进或忽略细节隐患。');
      rawCons.push(`在推进「${qLoc.domainName}」相关事务时，注意劳逸结合以免透支身心。`);
    } else if (rawCons.length === 1) {
      rawCons.push('在情绪尚未平复或信息仍不够完整前，不宜匆忙拍板重大决定。');
    }
  } else {
    questionAnchor = `คำถามในใจ (ไพ่ใบที่ ๑ · ${questionCard.nameEn} - ${questionCard.nameTh}): เรื่อง${questionCard.questionSubject}`;

    if (totalDrawn === 1) {
      overallOverview = `ในการพยากรณ์ครั้งนี้เปิดไพ่ทั้งหมด ๑ ใบ ได้แก่ ${questionCard.nameEn} (${questionCard.nameTh}) ซึ่งสะท้อนว่าเรื่องที่ตั้งจิตอธิษฐานอยู่ในใจคือเรื่อง${questionCard.questionSubject} ${questionCard.questionDetail} แนวโน้มเบื้องต้นผูกพันกับพลังงาน "${questionCard.keywords.join(' · ')}" อันเป็นจุดตั้งต้นของคำตอบทั้งหมด`;
    } else if (totalDrawn === 2) {
      const polaritySummary = describePolarityPairing(questionCard.polarity, answerCard.polarity, 'th');
      overallOverview = `จากไพ่ทั้ง ๒ ใบที่เปิดได้ คำถามตั้งต้นในใจจากไพ่ใบที่ ๑ (${questionCard.nameEn}) คือเรื่อง${questionCard.questionSubject} และคำตอบโดยตรงจากไพ่ใบที่ ๒ (${answerCard.nameEn} - ${answerCard.nameTh}) พยากรณ์ว่า ${answerCard.answerEssence} ${polaritySummary}`;
    } else {
      const trailText = drawnCards
        .map((c, idx) => `ใบที่ ${idx + 1} ${c.nameEn}`)
        .join(' → ');
      const overallDirection =
        auspiciousCards.length > challengingCards.length
          ? 'ภาพรวมตลอดสำรับที่เปิดออกมาโน้มเอียงไปในทางเกื้อกูลและคลี่คลายไปสู่ความสำเร็จอย่างชัดเจน'
          : challengingCards.length > auspiciousCards.length
            ? 'ภาพรวมสะท้อนว่าสถานการณ์ยังมีบททดสอบและความละเอียดอ่อนที่ต้องใช้ความอดทนและการแก้ไขอย่างถูกจุดจึงจะผ่านพ้นไปได้ด้วยดี'
            : 'ภาพรวมมีความสมดุลระหว่างโอกาสที่เปิดกว้างกับข้อควรระวังที่ต้องประคองสติควบคู่กันไป';

      overallOverview = `จากการเปิดไพ่ทั้ง ${totalDrawn} ใบ (${trailText}) มีแก่นคำถามตั้งต้นอยู่ที่ "${questionCard.nameEn}" ในเรื่อง${questionCard.questionSubject} โดยมี "${answerCard.nameEn}" เป็นคำตอบหลักว่า ${answerCard.answerEssence} เมื่อขยายความต่อเนื่องมาจนถึงไพ่ใบสุดท้ายคือ "${lastCard.nameEn}" (${lastCard.nameTh}) สรุปได้ถึงบทปลายทางว่า ${lastCard.elaborationInsight} ${overallDirection}`;
    }

    if (answerCard) {
      rawActions.push(`ยึดแนวทางจากคำตอบหลัก (${answerCard.nameEn}): ${answerCard.guidance}`);
    }
    rawActions.push(`ตั้งสติรับมือกับแก่นคำถาม (${questionCard.nameEn}): ${questionCard.guidance}`);
    for (let i = 2; i < drawnCards.length; i++) {
      const c = drawnCards[i];
      rawActions.push(`ตามนัยไพ่ใบที่ ${i + 1} (${c.nameEn}): ${c.guidance}`);
    }
    if (challengingCards.length > 0) {
      rawActions.push(
        'หมั่นทำบุญตักบาตร สวดมนต์เจริญสติ และแผ่เมตตาเพื่อคลายเคราะห์กรรมหรือความขุ่นมัวในใจให้เบาบางลง',
      );
    }
    if (auspiciousCards.length > 0) {
      rawActions.push(
        'ลงมือปฏิบัติตามแผนที่วางไว้ด้วยความจริงใจและต่อเนื่อง เพื่อให้โอกาสดีที่ปรากฏในหน้าไพ่ก่อผลลัพธ์ที่เป็นรูปธรรม',
      );
    }

    auspiciousCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      rawPros.push(
        `พลังมงคลจากใบที่ ${pos} (${c.nameEn}): เด่นเรื่อง "${c.keywords[0]}" และ "${c.keywords[1]}" — ${c.answerEssence}`,
      );
    });
    transformativeCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      rawPros.push(
        `จุดเปลี่ยนเปิดทางใหม่จากใบที่ ${pos} (${c.nameEn}): ช่วยผลักดันให้หลุดจากสภาวะเดิมไปสู่โอกาสที่สดใสขึ้น (${c.keywords[0]})`,
      );
    });
    if (rawPros.length === 0) {
      contemplativeCards.forEach((c) => {
        const pos = drawnCards.indexOf(c) + 1;
        rawPros.push(
          `ความรอบคอบและสติปัญญาจากใบที่ ${pos} (${c.nameEn}): ช่วยให้มองเห็นความจริงอย่างสงบและไม่ผลีผลามตัดสินใจผิดพลาด`,
        );
      });
    }
    if (rawPros.length === 0) {
      rawPros.push(
        `การรู้เท่าทันปัญหาตั้งแต่เนิ่นๆ จากหน้าไพ่ (${questionCard.nameEn}) เป็นข้อดีสำคัญที่ทำให้คุณเตรียมตัวตั้งรับและแก้ไขได้ทันท่วงทีก่อนเหตุบานปลาย`,
      );
      rawPros.push(
        'สถานการณ์นี้ช่วยฝึกความเข้มแข็งของจิตใจและคัดกรองผู้คนหรือแนวทางที่ไม่เหมาะสมออกไปจากชีวิต',
      );
    }

    challengingCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      rawCons.push(
        `ข้อควรระวังจากใบที่ ${pos} (${c.nameEn}): ระวังเรื่อง "${c.keywords[0]}" และ "${c.keywords[1]}" — ${c.elaborationInsight}`,
      );
    });
    contemplativeCards.forEach((c) => {
      const pos = drawnCards.indexOf(c) + 1;
      rawCons.push(
        `จุดที่อาจล่าช้าหรือลังเลจากใบที่ ${pos} (${c.nameEn}): อย่าปล่อยให้ความครุ่นคิดหรือความลังเลทำให้เสียจังหวะสำคัญ`,
      );
    });
    if (rawCons.length === 0) {
      rawCons.push(
        'เมื่อหน้าไพ่โน้มไปทางดีอย่างมาก พึงระวังความประมาท ความใจร้อน หรือการมองข้ามรายละเอียดเล็กน้อยที่อาจทำให้ผลลัพธ์สะดุดได้',
      );
      rawCons.push(
        `พึงระวังการทุ่มเทเกินพอดีจนกระทบสมดุลกายใจ โดยเฉพาะในด้าน${questionCard.domain}`,
      );
    } else if (rawCons.length === 1) {
      rawCons.push(
        'หลีกเลี่ยงการตัดสินใจใหญ่ในช่วงที่อารมณ์ยังแปรปรวนหรือข้อมูลยังไม่ครบถ้วนรอบด้าน',
      );
    }
  }

  return {
    totalDrawn,
    questionAnchor,
    overallOverview,
    recommendedActions: uniqueItems(rawActions, 5),
    pros: uniqueItems(rawPros, 4),
    cons: uniqueItems(rawCons, 4),
    drawnCardsTrail: drawnCards.map((c, idx) => {
      const cLoc = getLocalizedCard(c, lang);
      return {
        position: idx + 1,
        nameEn: cLoc.primaryName,
        nameTh: cLoc.secondaryName,
        element: cLoc.elementName as ElementType,
        polarity: c.polarity,
        keywords: cLoc.keywords,
      };
    }),
  };
}
