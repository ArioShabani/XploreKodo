// Japanese Elderly Care Knowledge Base
// Content compiled from authoritative sources for training caregivers
// Sources: Japan Care Worker Guide, academic research, and industry resources

import { db } from './database';

export const loadJapaneseElderlyCareKnowledge = () => {
  // Check if already loaded
  const existing = db.searchKnowledge('Japanese elderly care');
  if (existing.length > 5) {
    return; // Already loaded
  }

  console.log('📚 Loading Japanese Elderly Care knowledge base...');

  const elderlyCareContent = [
    {
      content: `Japan Care Worker Guide - Specified Skilled Worker System

The Specified Skilled Worker (i) system allows foreign caregivers to work in Japan's nursing care industry. Key requirements:
- Age 18 or older (no academic credentials required)
- Pass 3 examinations: Nursing Care Skills Evaluation Test, Nursing Care Japanese Language Evaluation Test, and Japanese Language Proficiency Test (N4 or better)
- Maximum duration: 5 years (renewable)
- Salary equal to or higher than Japanese employees
- Can change jobs within the same industry
- If certified as care worker during 5-year period, can upgrade residence status and bring family

Source: Japan Care Worker Guide (japancwg.com) - Official Ministry of Health, Labour and Welfare program`,
      source: 'Japan Care Worker Guide',
      metadata: { 
        category: 'visa_requirements', 
        type: 'official_guide',
        url: 'https://japancwg.com/',
        importance: 'high'
      }
    },
    {
      content: `Japanese Social Care System - Cultural Context

Japan has the world's oldest population, with unique approaches to elderly care:
- Emphasis on respect for elders (敬老 - keirou) deeply embedded in culture
- Family-centered care tradition, but increasing need for professional caregivers
- High standards for cleanliness, safety, and thoughtfulness
- Integration of technology in care (cutting-edge nursing care techniques)
- Regional facilities offer advanced care technologies
- Support systems for foreign caregivers including language learning resources

Cultural values: Punctuality, attention to detail, respect, harmony (和 - wa), and group orientation are essential.

Source: Academic research on Japanese social care system`,
      source: 'Social Care Research',
      metadata: { 
        category: 'cultural_context', 
        type: 'academic',
        importance: 'high'
      }
    },
    {
      content: `Japan's Welfare System for the Elderly - Historical Context

Japan's elderly care system has evolved significantly:
- Long-term care insurance system (介護保険 - kaigo hoken) established in 2000
- Focus on maintaining independence and quality of life
- Integration of preventive care
- Support for family caregivers
- Growing demand: Approximately 2.4 million caregivers needed by 2026
- Foreign caregivers play crucial role in addressing labor shortage

The system emphasizes dignity, respect, and maintaining social connections for elderly.

Source: Japan Welfare Research`,
      source: 'Welfare System Research',
      metadata: { 
        category: 'system_overview', 
        type: 'research',
        importance: 'high'
      }
    },
    {
      content: `How Japanese Culture Views and Treats Elderly

Japanese society has deep respect for elderly:
- Concept of 敬老 (keirou) - respect for the aged
- Elderly are seen as repositories of wisdom and experience
- Family responsibility for care (though changing with modern society)
- High social status for elderly in traditional settings
- Emphasis on maintaining dignity and independence
- Group harmony (和 - wa) includes caring for elderly members
- Punctuality and respect in all interactions
- Use of honorific language (敬語 - keigo) when speaking to elderly

Important phrases:
- お大事に (odaiji ni) - Take care / Get well soon
- お疲れ様です (otsukaresama desu) - Thank you for your hard work
- よろしくお願いします (yoroshiku onegaishimasu) - Please treat me well

Source: Cultural research and Quora discussions`,
      source: 'Cultural Research',
      metadata: { 
        category: 'cultural_attitudes', 
        type: 'cultural',
        importance: 'high'
      }
    },
    {
      content: `Comprehensive Guide to Being a Care Worker in Japan

Daily Responsibilities:
- Assistance with daily living activities (ADLs)
- Meal preparation and feeding assistance
- Bathing and personal hygiene support
- Medication management
- Mobility assistance
- Emotional support and companionship
- Documentation and reporting

Essential Skills:
- Japanese language proficiency (N4 minimum, N3 recommended)
- Understanding of Japanese care protocols
- Cultural sensitivity
- Physical fitness
- Patience and empathy
- Attention to detail

Work Environment:
- Nursing homes (特別養護老人ホーム - tokubetsu yougo roujin houmu)
- Day care centers (デイサービス - dei saabisu)
- Home care services (訪問介護 - houmon kaigo)
- Hospitals and medical facilities

Training Resources:
- "Nihongo wo Manabou" - Japanese language learning website for care workers
- Nursing care skills evaluation test preparation
- On-the-job training provided by facilities

Source: Comprehensive care worker guides and TERN Group resources`,
      source: 'Care Worker Guide',
      metadata: { 
        category: 'job_requirements', 
        type: 'guide',
        url: 'https://www.tern-group.com/blog/care-worker-in-japan-a-comprehensive-guide',
        importance: 'high'
      }
    },
    {
      content: `Practical Japanese Vocabulary for Elderly Care

Essential Caregiving Terms:
- 介護 (kaigo) - nursing care
- 高齢者 (koureisha) - elderly person
- 患者 (kanja) - patient
- 看護師 (kangoshi) - nurse
- 介護士 (kaigoshi) - care worker
- 体温 (taion) - body temperature
- 血圧 (ketsuatsu) - blood pressure
- 薬 (kusuri) - medicine
- 食事 (shokuji) - meal
- 入浴 (nyuuyoku) - bathing
- リハビリ (rihabiri) - rehabilitation
- 安全 (anzen) - safety

Daily Phrases:
- おはようございます (ohayou gozaimasu) - Good morning
- お元気ですか (ogenki desu ka) - How are you?
- 大丈夫ですか (daijoubu desu ka) - Are you okay?
- お手伝いしましょうか (otetsudai shimashou ka) - Shall I help you?
- ゆっくりでいいです (yukkuri de ii desu) - Take your time

Source: Japan Care Worker Guide and language learning resources`,
      source: 'Caregiving Vocabulary',
      metadata: { 
        category: 'vocabulary', 
        type: 'language_learning',
        importance: 'high'
      }
    },
    {
      content: `Cultural Sensitivity in Japanese Elderly Care

Key Cultural Practices:
1. Bowing (お辞儀 - ojigi) when greeting - shows respect
2. Remove shoes before entering rooms (in some facilities)
3. Use both hands when giving/receiving items
4. Avoid pointing with one finger - use open hand gesture
5. Maintain eye contact but not too direct
6. Speak in calm, respectful tone
7. Be punctual - arriving early is appreciated
8. Follow facility protocols exactly
9. Show appreciation for cooperation
10. Maintain cleanliness and organization

Respectful Behavior:
- Always use polite language (敬語 - keigo)
- Listen carefully and show understanding
- Be patient with slower movements
- Respect personal space and privacy
- Follow cultural meal practices
- Understand non-verbal communication cues

Source: Cultural orientation materials and Japan Care Worker Guide`,
      source: 'Cultural Sensitivity Guide',
      metadata: { 
        category: 'cultural_practices', 
        type: 'training',
        importance: 'high'
      }
    },
    {
      content: `Support Systems for Foreign Care Workers in Japan

Available Support:
- Free consultation services for foreign care workers (JICWELS)
- Language learning resources ("Nihongo wo Manabou" website)
- Exchange parties and networking events
- Comprehensive support from government, local governments, and facilities
- Assistance with daily living information
- Cultural orientation programs
- Online seminars about working in Japan

Resources:
- Japan Care Worker Guide official website and Facebook page
- Ministry of Health, Labour and Welfare programs
- Industry organization support
- Facility-provided training and orientation

The system is designed to help foreign caregivers feel comfortable and succeed in Japan.

Source: Japan Care Worker Guide official resources`,
      source: 'Support Systems',
      metadata: { 
        category: 'support_resources', 
        type: 'official',
        url: 'https://japancwg.com/',
        importance: 'high'
      }
    },
    {
      content: `Career Progression for Care Workers in Japan

Career Path:
1. Specified Skilled Worker (i) - Initial 5-year period
2. Certified Care Worker (介護福祉士 - kaigo fukushishi) - Can be obtained during 5-year period
3. Care Manager (ケアマネージャー - kea maneejaa) - Advanced position
4. Permanent residence - After certification, can upgrade status

Benefits of Certification:
- Can work indefinitely in Japan
- Can bring family members
- Higher salary potential
- More career opportunities
- Permanent residence eligibility

Success Stories:
Many foreign caregivers from Philippines, Vietnam, Myanmar, Indonesia, and Nepal have successfully:
- Obtained care worker certification
- Advanced to care manager positions
- Brought families to Japan
- Built long-term careers in Japanese care industry

Source: Japan Care Worker Guide interviews and success stories`,
      source: 'Career Development',
      metadata: { 
        category: 'career_path', 
        type: 'guidance',
        importance: 'high'
      }
    }
  ];

  // Add all content to knowledge base
  elderlyCareContent.forEach(item => {
    db.addKnowledge(item.content, item.source, item.metadata);
  });

  console.log('✅ Japanese Elderly Care knowledge base loaded');
};

// Auto-load on import (browser only)
if (typeof window !== 'undefined') {
  // Load after a short delay to ensure database is initialized
  setTimeout(() => {
    loadJapaneseElderlyCareKnowledge();
  }, 3000);
}

