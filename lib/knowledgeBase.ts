// Initialize knowledge base with Japanese learning content
import { db } from './database';

export const initializeKnowledgeBase = () => {
  // Check if already initialized
  const existing = db.searchKnowledge('Japanese');
  if (existing.length > 10) {
    return; // Already initialized
  }

  // Japanese Language Learning Content
  const japaneseContent = [
    {
      content: `JLPT N5 Basic Greetings:
- おはよう (Ohayou) - Good morning
- こんにちは (Konnichiwa) - Hello (daytime)
- こんばんは (Konbanwa) - Good evening
- ありがとう (Arigatou) - Thank you
- すみません (Sumimasen) - Excuse me / Sorry
- さようなら (Sayounara) - Goodbye`,
      source: 'JLPT N5 Curriculum',
      metadata: { level: 'N5', category: 'greetings' }
    },
    {
      content: `JLPT N5 Numbers:
- 一 (ichi) - 1
- 二 (ni) - 2
- 三 (san) - 3
- 四 (yon/shi) - 4
- 五 (go) - 5
- 六 (roku) - 6
- 七 (nana/shichi) - 7
- 八 (hachi) - 8
- 九 (kyuu/ku) - 9
- 十 (juu) - 10`,
      source: 'JLPT N5 Curriculum',
      metadata: { level: 'N5', category: 'numbers' }
    },
    {
      content: `JLPT N4 Essential Verbs:
- する (suru) - to do
- 来る (kuru) - to come
- 行く (iku) - to go
- 食べる (taberu) - to eat
- 飲む (nomu) - to drink
- 見る (miru) - to see
- 聞く (kiku) - to hear/listen
- 話す (hanasu) - to speak
- 働く (hataraku) - to work
- 勉強する (benkyou suru) - to study`,
      source: 'JLPT N4 Curriculum',
      metadata: { level: 'N4', category: 'verbs' }
    },
    {
      content: `SSW Caregiving (Kaigo) Vocabulary:
- 介護 (kaigo) - caregiving
- 患者 (kanja) - patient
- 看護師 (kangoshi) - nurse
- 体温 (taion) - body temperature
- 血圧 (ketsuatsu) - blood pressure
- 薬 (kusuri) - medicine
- 食事 (shokuji) - meal
- 入浴 (nyuuyoku) - bathing
- リハビリ (rihabiri) - rehabilitation
- 安全 (anzen) - safety`,
      source: 'SSW Caregiving Course',
      metadata: { level: 'SSW', category: 'caregiving' }
    },
    {
      content: `Food Service Japanese:
- いらっしゃいませ (irasshaimase) - Welcome (to customers)
- 注文 (chuumon) - order
- メニュー (menyuu) - menu
- お会計 (okaikei) - bill/check
- お箸 (ohashi) - chopsticks
- お水 (omizu) - water
- お茶 (ocha) - tea
- コーヒー (koohii) - coffee
- ありがとうございました (arigatou gozaimashita) - Thank you (formal)`,
      source: 'SSW Food Service Course',
      metadata: { level: 'SSW', category: 'food_service' }
    },
    {
      content: `Japanese Workplace Etiquette:
1. Always arrive 10 minutes early
2. Bow when greeting (お辞儀 - ojigi)
3. Use honorific language (敬語 - keigo) with superiors
4. Remove shoes in certain areas
5. Exchange business cards (名刺 - meishi) with both hands
6. Never point with one finger
7. Avoid eating while walking
8. Be punctual - time is highly valued`,
      source: 'Cultural Orientation',
      metadata: { category: 'etiquette', type: 'cultural' }
    },
    {
      content: `JLPT N4 Grammar - て-form:
The て-form is used for:
- Making requests: 食べてください (tabete kudasai) - Please eat
- Connecting actions: 食べて、飲んで (tabete, nonde) - Eat and drink
- Present progressive: 食べています (tabete imasu) - I am eating

Common conjugations:
- 食べる → 食べて (taberu → tabete)
- 飲む → 飲んで (nomu → nonde)
- 行く → 行って (iku → itte)`,
      source: 'JLPT N4 Grammar',
      metadata: { level: 'N4', category: 'grammar' }
    },
    {
      content: `Interview Phrases for Japanese Jobs:
- よろしくお願いします (yoroshiku onegaishimasu) - Nice to meet you / Please treat me well
- 自己紹介 (jikoshoukai) - self-introduction
- 志望動機 (shibou douki) - motivation for applying
- 長所 (chousho) - strengths
- 短所 (tansho) - weaknesses
- 頑張ります (ganbarimasu) - I will do my best`,
      source: 'Interview Preparation',
      metadata: { category: 'interview', type: 'job_ready' }
    },
    {
      content: `Daily Life in Japan - Essential Phrases:
- おはようございます (ohayou gozaimasu) - Good morning (formal)
- いただきます (itadakimasu) - Said before eating
- ごちそうさまでした (gochisousama deshita) - Said after eating
- お疲れ様です (otsukaresama desu) - Good work / You must be tired
- お先に失礼します (osaki ni shitsurei shimasu) - Excuse me for leaving first
- おやすみなさい (oyasumi nasai) - Good night`,
      source: 'Daily Life Japanese',
      metadata: { category: 'daily_life', level: 'N4' }
    },
    {
      content: `SSW Agriculture Vocabulary:
- 農業 (nougyou) - agriculture
- 作物 (sakumotsu) - crops
- 収穫 (shuukaku) - harvest
- 種 (tane) - seeds
- 肥料 (hiryou) - fertilizer
- 農薬 (nouyaku) - pesticide
- トラクター (torakutaa) - tractor
- 温室 (onshitsu) - greenhouse
- 灌漑 (kangai) - irrigation`,
      source: 'SSW Agriculture Course',
      metadata: { level: 'SSW', category: 'agriculture' }
    }
  ];

  // Add all content to knowledge base
  japaneseContent.forEach(item => {
    db.addKnowledge(item.content, item.source, item.metadata);
  });

  console.log('Knowledge base initialized with Japanese learning content');
};

// Initialize on import
if (typeof window !== 'undefined') {
  initializeKnowledgeBase();
}

