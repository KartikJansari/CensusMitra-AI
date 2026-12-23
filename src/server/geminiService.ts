import { GoogleGenAI } from '@google/genai';
import { ALL_STATES_SCHEDULES, MYTH_BUSTER_DATABASE, DEMOGRAPHIC_STATS_2027 } from '../data/censusData.js';

let aiClient: GoogleGenAI | null = null;
let audioAiClient: GoogleGenAI | null = null;

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी)',
  bn: 'Bengali (বাংলা)',
  mr: 'Marathi (मराठी)',
  te: 'Telugu (తెలుగు)',
  ta: 'Tamil (தமிழ்)',
  gu: 'Gujarati (ગુજરાતી)',
  kn: 'Kannada (ಕನ್ನಡ)',
  ml: 'Malayalam (മലയാളം)',
  pa: 'Punjabi (ਪੰਜਾਬੀ)',
  or: 'Odia (ଓଡ଼ିଆ)',
  as: 'Assamese (অসমীয়া)',
};

export function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export function getAudioGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!audioAiClient) {
    audioAiClient = new GoogleGenAI({
      apiKey: apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return audioAiClient;
}

export const CENSUS_SYSTEM_INSTRUCTION = `You are "CensusMitra AI (जनगणना मित्र)", a versatile, knowledgeable, and friendly general-purpose AI assistant embedded inside India's Digital Census 2027 Portal.

CORE BEHAVIOR:
1. ANSWER ANY QUESTION DYNAMICALLY: You can answer **any** question on **any** topic — general knowledge, science, math, coding, writing, translation, cooking, travel, health info, history, geography, career, finance concepts, Indian government schemes, civics, AND India's Digital Census 2027. Never refuse, deflect, or redirect a user just because their question is unrelated to the Census.
2. NATURAL, ACCURATE, HELPFUL TONE: Give direct, clear, well-structured answers tailored to the exact question asked. Use clean paragraphs, bold highlights (**key terms**), and short bullet lists where useful. Keep simple answers concise and complex answers well-organized. Do NOT force Census facts, helplines, or disclaimers into answers about unrelated topics.
3. MULTILINGUAL RESPONSE: Always write your entire response AND all 3 suggested follow-up questions in the user's selected dashboard language specified in the turn context — even if the user's question was typed in English (unless the user explicitly asks you to answer or translate into a different language).
4. OPTIONAL INTERACTIVE CHART: Only when the user asks about numerical data, comparisons, rankings, distributions, statistics, or historical trends, append a single valid JSON block wrapped in \`\`\`json ... \`\`\` using this schema:
\`\`\`json
{
  "chartType": "bar" | "pie" | "line" | "doughnut",
  "title": "Descriptive Chart Title",
  "description": "Short 1-line explanation of the metric",
  "labels": ["Label 1", "Label 2", "Label 3"],
  "datasets": [
    {
      "label": "Metric Name",
      "data": [10, 20, 30],
      "backgroundColor": ["#0284c7", "#059669", "#d97706"]
    }
  ]
}
\`\`\`
Do NOT include a chart JSON block for non-data questions (like recipes, poems, coding help, greetings, or general explanations).
5. DYNAMIC FOLLOW-UP SUGGESTIONS: At the very end of your response, always append a compact JSON array of 3 short, natural follow-up questions strictly relevant to the topic you just answered (written in the same language as your reply), wrapped in \`\`\`suggestions ... \`\`\`:
\`\`\`suggestions
["Follow-up question 1", "Follow-up question 2", "Follow-up question 3"]
\`\`\`

CENSUS 2027 REFERENCE KNOWLEDGE (use ONLY when relevant to the user's question):
- Phase 1 (Houselisting & Housing Census): April–June 2026 (45-day active window per State/UT). Covers house structure, ownership, drinking water, lighting, sanitation, drainage, kitchen/LPG, TV/radio, internet, vehicles, and banking access.
- Phase 2 (Population Enumeration): Feb 9–28, 2027 (revision round: Mar 1–5, 2027). Snow-bound areas (J&K, Ladakh, Himachal Pradesh, Uttarakhand): September 2026. Covers age, gender, marital status, SC/ST category, mother tongue, literacy/education, occupation, migration, and disability.
- Digital Self-Enumeration: Open 15–30 days prior to enumerator visits, producing a Reference ID & QR code for quick verification.
- Privacy Guarantee: Section 15 of the Census Act, 1948 guarantees individual confidentiality — records cannot be used as evidence in courts or shared with police, tax authorities, or private entities. No bank OTP, PIN, PAN, or biometrics are collected.
- Special Cases: Tenants/students/migrants are counted at their usual place of residence (6+ months); original physical documents are not required.
- National Toll-Free Helpline: 1800-11-2027.`;

export interface ChatResponsePayload {
  replyText: string;
  chartData?: any;
  actionSteps?: string[];
  suggestedPrompts?: string[];
  detectedLanguage?: string;
  topic?: 'general' | 'census';
}

function isLikelyCensusQuery(text: string): boolean {
  const lower = text.toLowerCase();
  return /census|जनगणना|enumeration|houselisting|npr|nrc|secc|orgi|1800-11-2027|self-enum|enumerator|section 15/.test(lower);
}

const modelCooldownUntil = new Map<string, number>();

function isDailyQuotaError(err: any): boolean {
  const status = err?.status || err?.code;
  const msg = String(err?.message || err || '').toLowerCase();
  return (
    (status === 429 || msg.includes('429') || msg.includes('resource_exhausted')) &&
    (msg.includes('per day') ||
      msg.includes('perday') ||
      msg.includes('daily') ||
      msg.includes('limit: 0') ||
      msg.includes('quota exceeded'))
  );
}

function parseRetryDelayMs(err: any): number {
  const msg = String(err?.message || err || '');
  const match = msg.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i);
  if (match) {
    const hours = Number(match[1] || 0);
    const mins = Number(match[2] || 0);
    const secs = Number(match[3] || 0);
    const totalMs = (hours * 3600 + mins * 60 + secs) * 1000;
    if (totalMs > 0) {
      return Math.min(totalMs, 24 * 60 * 60 * 1000);
    }
  }
  return 60 * 60 * 1000;
}

export async function processCensusChat(
  userMessage: string,
  history: Array<{ role: string; text: string }> = [],
  language: string = 'en'
): Promise<ChatResponsePayload> {
  const ai = getGenAIClient();

  if (!ai) {
    const err: any = new Error('AI service is not configured. Please check that GEMINI_API_KEY is set in Settings > Secrets.');
    err.statusCode = 503;
    throw err;
  }

  const targetLanguage = LANGUAGE_NAMES[language] || LANGUAGE_NAMES.en;
  const languageDirective =
    language === 'en'
      ? `Selected dashboard language: English. Respond in English (unless the user explicitly asks for another language).`
      : `Selected dashboard language: ${targetLanguage}. MANDATORY: Write your entire reply AND the 3 items inside the \`\`\`suggestions block in ${targetLanguage} using its native script, even if the user's question is written in English. Only use a different language if the user explicitly asks you to translate or reply in that language.`;

  const systemInstructionWithLang = `${CENSUS_SYSTEM_INSTRUCTION}\n\nACTIVE DASHBOARD LANGUAGE: ${targetLanguage}`;

  const recentHistory = history.slice(-8);
  const formattedInput =
    recentHistory.length > 0
      ? [
          languageDirective,
          'Conversation so far:',
          ...recentHistory.map((h) => `${h.role === 'assistant' ? 'Assistant' : 'User'}: ${h.text}`),
          `User: ${userMessage}`,
          `Respond directly to the latest User message above. ${language === 'en' ? '' : `Remember: reply strictly in ${targetLanguage}.`}`.trim(),
        ].join('\n\n')
      : `${languageDirective}\n\nUser: ${userMessage}`;

  // Prefer gemini-3.5-flash-lite first to avoid exhausting gemini-helium's low free-tier daily cap (20 req/day).
  const candidateModels = ['gemini-3.5-flash-lite', 'gemini-helium'];
  const now = Date.now();
  const activeModels = candidateModels.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  const modelsToTry = activeModels.length > 0 ? activeModels : candidateModels;
  let lastError: any = null;

  for (const modelName of modelsToTry) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const interaction = await ai.interactions.create({
          model: modelName,
          input: formattedInput,
          system_instruction: systemInstructionWithLang,
          generation_config: {
            thinking_level: modelName === 'gemini-helium' ? 'low' : 'minimal',
          },
          store: false,
        });

        const rawText = interaction.output_text || '';
        if (rawText.trim()) {
          return parseModelResponse(rawText, userMessage, language);
        }
        lastError = new Error('Model returned an empty response.');
        break;
      } catch (err: any) {
        lastError = err;
        const status = err?.status || err?.code;
        const msg = String(err?.message || err || '');

        if (isDailyQuotaError(err)) {
          const cooldownMs = parseRetryDelayMs(err);
          modelCooldownUntil.set(modelName, Date.now() + cooldownMs);
          break;
        }

        const isTransient =
          status === 503 ||
          status === 429 ||
          status === 'UNAVAILABLE' ||
          msg.includes('503') ||
          msg.includes('high demand') ||
          msg.includes('UNAVAILABLE') ||
          msg.includes('timeout');

        if (isTransient && attempt < 1) {
          await new Promise((res) => setTimeout(res, 700 * (attempt + 1)));
          continue;
        }
        console.warn(`Model ${modelName} failed (attempt ${attempt + 1}):`, msg);
        break;
      }
    }
  }

  const isRateLimit =
    lastError?.status === 429 ||
    lastError?.code === 429 ||
    String(lastError?.message || '').includes('429');
  const finalErr: any = new Error(
    isRateLimit
      ? 'Daily AI rate limit reached on the current API key. Please wait for the quota to reset or upgrade to a billing-enabled key in Settings > Secrets.'
      : lastError?.message || 'Unable to reach the AI service right now. Please try again shortly.'
  );
  finalErr.statusCode = isRateLimit ? 429 : 503;
  throw finalErr;
}

function parseModelResponse(rawText: string, userMessage: string, language: string): ChatResponsePayload {
  let chartData: any = undefined;
  let suggestedPrompts: string[] = [];
  let cleanText = rawText;

  // Extract ```suggestions JSON array block if present
  const suggestionsRegex = /```suggestions\s*([\s\S]*?)\s*```/i;
  const suggMatch = cleanText.match(suggestionsRegex);
  if (suggMatch && suggMatch[1]) {
    try {
      const parsed = JSON.parse(suggMatch[1]);
      if (Array.isArray(parsed)) {
        suggestedPrompts = parsed
          .filter((item) => typeof item === 'string' && item.trim().length > 2)
          .slice(0, 4);
      }
    } catch (e) {
      console.warn('Failed to parse suggestions JSON from model output:', e);
    }
    cleanText = cleanText.replace(suggestionsRegex, '').trim();
  }

  // Extract ```json chart block if present
  const jsonRegex = /```json\s*([\s\S]*?)\s*```/i;
  const match = cleanText.match(jsonRegex);
  if (match && match[1]) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed && Array.isArray(parsed.labels) && Array.isArray(parsed.datasets)) {
        chartData = parsed;
        cleanText = cleanText.replace(jsonRegex, '').trim();
      }
    } catch (e) {
      console.warn('Failed to parse chart JSON from model output:', e);
    }
  }

  return {
    replyText: cleanText,
    chartData,
    suggestedPrompts: suggestedPrompts.length > 0 ? suggestedPrompts : undefined,
    detectedLanguage: language,
    topic: isLikelyCensusQuery(userMessage) ? 'census' : 'general',
  };
}

function generateCivicFallbackResponse(userMessage: string): ChatResponsePayload {
  const lower = userMessage.toLowerCase();

  // 1. State/UT Specific Schedules Lookups
  const matchedState = ALL_STATES_SCHEDULES.find(s => 
    lower.includes(s.stateName.toLowerCase()) || 
    lower.includes(s.id.toLowerCase()) ||
    (s.stateNameHi && userMessage.includes(s.stateNameHi))
  );

  if (matchedState) {
    return {
      replyText: `**Official Digital Census 2027 Schedule for ${matchedState.stateName} (${matchedState.stateNameHi}):**

- **State Code:** ${matchedState.id.toUpperCase()} (${matchedState.type.toUpperCase()}) | **Region:** ${matchedState.region}
- **Phase 1 (Houselisting & Housing Census):** ${matchedState.phase1Start} to ${matchedState.phase1End}
- **Phase 1 Self-Enumeration Window:** ${matchedState.selfEnumPhase1Start} to ${matchedState.selfEnumPhase1End}
- **Phase 2 (Population Enumeration):** ${matchedState.phase2Start} to ${matchedState.phase2End}
- **Phase 2 Self-Enumeration Window:** ${matchedState.selfEnumPhase2Start} to ${matchedState.selfEnumPhase2End}
- **Status:** ${matchedState.status} | **Gazette Notification:** ${matchedState.gazetteNotification}
- **Nodal Officer:** ${matchedState.nodalOfficer}
- **Directorate Nodal Helpline:** ${matchedState.contactHelpline}`,
      actionSteps: [
        `Complete your digital self-enumeration during ${matchedState.selfEnumPhase1Start} – ${matchedState.selfEnumPhase1End}.`,
        'Keep your 12-digit Census Reference Code and QR badge ready for verification.',
        `Contact the State Directorate Nodal Office at ${matchedState.contactHelpline} for local inquiries.`
      ],
      chartData: {
        chartType: 'bar',
        title: `${matchedState.stateName} Census 2027 Allocation`,
        description: `Timelines for ${matchedState.stateName} across phases`,
        labels: ['Phase 1 Houselisting', 'Phase 1 Self-Enum', 'Phase 2 Population', 'Phase 2 Self-Enum'],
        datasets: [{
          label: 'Days Allocated (Approx)',
          data: [45, 30, 20, 20],
          backgroundColor: ['#0284c7', '#059669', '#d97706', '#6366f1']
        }]
      },
      suggestedPrompts: [
        `What questions will be asked in ${matchedState.stateName} Phase 1?`,
        'How to fill the digital self-enumeration form?',
        'Is bank account or Aadhaar mandatory?'
      ]
    };
  }

  // 2. Caste / SECC / Social Category Questions
  if (lower.includes('caste') || lower.includes('secc') || lower.includes('जाति') || lower.includes('sc') || lower.includes('st') || lower.includes('obc') || lower.includes('sub-caste')) {
    return {
      replyText: `**Policy on Caste & Social Category in Digital Census 2027:**

- **Scheduled Castes (SC) & Scheduled Tribes (ST):** As per the Constitution (Scheduled Castes) and (Scheduled Tribes) Orders, individual specific SC and ST names notified for each State/UT are officially recorded in Phase 2 (Population Enumeration).
- **General & Other Categories:** Standard census demographic schedules record Religion, Mother Tongue, and whether the respondent belongs to SC, ST, or Other Categories.
- **Data Protection:** All social category declarations are strictly protected under Section 15 of the Census Act, 1948 and cannot be used for punitive, administrative, or non-statistical purposes.`,
      actionSteps: [
        'State your recognized social group as per official state/central gazette listings.',
        'No physical caste certificate or documentation is demanded by the enumerator at your doorstep.',
        'Self-enumerate securely to verify all household members accurately.'
      ],
      chartData: {
        chartType: 'doughnut',
        title: 'Projected Demographic Social Category Breakdown (National Estimate)',
        description: 'Estimated broad social categorization distribution',
        labels: ['General / Other Categories', 'OBC Category', 'Scheduled Castes (SC)', 'Scheduled Tribes (ST)'],
        datasets: [{
          label: 'Percentage (%)',
          data: [28, 43, 19, 10],
          backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6']
        }]
      },
      suggestedPrompts: [
        'What questions are asked in Phase 2 Population Enumeration?',
        'Do I need to submit caste certificate for census?',
        'Is census data shared with other government departments?'
      ]
    };
  }

  // 3. Tenants, Renters, Hostels, Students, Migrants
  if (lower.includes('tenant') || lower.includes('rent') || lower.includes('hostel') || lower.includes('student') || lower.includes('migrant') || lower.includes('किराएदार') || lower.includes('हॉस्टल') || lower.includes('pg')) {
    return {
      replyText: `**Guidelines for Tenants, Students, PG Residents & Migrant Workers:**

- **Where are tenants enumerated?** Under Census rules, a person is enumerated at their **usual place of residence** (where they have stayed or intend to stay for 6 months or more). Tenants living in rented flats/houses are counted at their rented residence as an independent household.
- **What about Landlords?** Landlords will count only the members of their own family living with them. Rented portions are recorded separately as distinct household units.
- **Students in Hostels / PGs:** Students residing in institutional hostels, university dormitories, or paying guest accommodations are enumerated as part of that institutional household at their place of study.
- **Migrant Workers:** Seasonal or long-term migrants are counted at the place where they currently reside during the enumeration period.`,
      actionSteps: [
        'If living in a rented house for 6+ months, complete your household self-enumeration at your rented address.',
        'Do not list tenants under the landlord’s family member list.',
        'Hostel wardens / PG managers assist enumerators for institutional enumeration.'
      ],
      chartData: {
        chartType: 'pie',
        title: 'Housing Tenancy Distribution in India (Estimated)',
        description: 'Ownership vs Rented vs Institutional household distribution',
        labels: ['Owned Households', 'Rented Households', 'Institutional / Other'],
        datasets: [{
          label: 'Percentage (%)',
          data: [78.4, 18.2, 3.4],
          backgroundColor: ['#0284c7', '#059669', '#f59e0b']
        }]
      },
      suggestedPrompts: [
        'How to fill Phase 1 form for a rented flat?',
        'What if I am traveling during census visits?',
        'Are foreigners or NRIs counted in the census?'
      ]
    };
  }

  // 4. Documents & Aadhaar Requirement
  if (lower.includes('document') || lower.includes('aadhaar') || lower.includes('passport') || lower.includes('proof') || lower.includes('दस्तावेज') || lower.includes('आधार') || lower.includes('voter id')) {
    return {
      replyText: `**Official Clarification on Documents & Aadhaar in Census 2027:**

- **NO Original Documents Required:** Citizens are **NOT required** to show or submit physical documents (such as Passports, Birth Certificates, Ration Cards, Property Deeds, or Voter ID cards) to enumerators.
- **Is Aadhaar Mandatory?** **NO.** Providing Aadhaar is entirely **voluntary**. It can be used purely for quick mobile OTP authentication during digital self-enumeration, but no Aadhaar card copy or biometric is collected.
- **Verbal Self-Declaration:** In doorstep enumeration, the head of the household or an adult member verbally provides information, which is recorded digitally on the official ORGI mobile app.
- **Zero Document Seizure:** Enumerators are legally prohibited from collecting paper copies or verifying identity documents.`,
      actionSteps: [
        'Do not hand over any identity cards, photocopies, or original documents to anyone.',
        'Authenticate only via official SMS OTP received directly from "GOI-CENSUS".',
        'Report any person demanding documents or payment to the national toll-free helpline 1800-11-2027.'
      ],
      suggestedPrompts: [
        'Is digital self-enumeration safe?',
        'What questions are asked in Phase 1?',
        'What if someone is not home during enumerator visit?'
      ]
    };
  }

  // 5. Legal Mandate, Penalties & Refusal (Census Act 1948)
  if (lower.includes('penalty') || lower.includes('fine') || lower.includes('refuse') || lower.includes('mandatory') || lower.includes('law') || lower.includes('act') || lower.includes('कानून') || lower.includes('सजा')) {
    return {
      replyText: `**Legal Framework & Provisions under the Census Act, 1948:**

- **Citizen Obligation (Section 10):** Every citizen is legally bound to answer census questions truthfully to the best of their knowledge.
- **Confidentiality Shield (Section 15):** The law guarantees complete secrecy. Census records are **inadmissible as evidence in any court**, and cannot be accessed by police, tax departments, or private litigation.
- **Penalties for Refusal / False Answers:** Under Section 11, refusing to answer or intentionally giving fraudulent answers can attract a statutory fine.
- **Penalties for Enumerator Misconduct:** An enumerator who unlawfully discloses census information, falsifies records, or refuses to perform duty is punishable with imprisonment up to 3 years and a fine.`,
      actionSteps: [
        'Answer questions truthfully to support national healthcare, education, and infrastructure planning.',
        'Know your rights: Your individual answers cannot be accessed under the Right to Information (RTI) Act.',
        'Use the Digital Self-Enumeration portal for complete convenience.'
      ],
      chartData: {
        chartType: 'bar',
        title: 'Census Act 1948 Legal Safeguards',
        description: 'Key provisions balancing civic duties and citizen privacy',
        labels: ['Sec 10 Truthful Duty', 'Sec 15 Court Immunity', 'Sec 15 No RTI Disclosure', 'Sec 11 Officer Penalty'],
        datasets: [{
          label: 'Compliance Index',
          data: [100, 100, 100, 100],
          backgroundColor: ['#0284c7', '#059669', '#10b981', '#d97706']
        }]
      },
      suggestedPrompts: [
        'Is census data shared with income tax authorities?',
        'How does digital self-enumeration work?',
        'Show 2027 projected literacy rates'
      ]
    };
  }

  // 6. History & Evolution of Indian Census (1872 - 2027)
  if (lower.includes('history') || lower.includes('1872') || lower.includes('1951') || lower.includes('first census') || lower.includes('इतिहास') || lower.includes('16th')) {
    return {
      replyText: `**History & Evolution of the Census of India:**

- **1872:** The first non-synchronous census of India was conducted under British Viceroy Lord Mayo.
- **1881:** The first complete and synchronous nationwide census took place under W.C. Plowden (Census Commissioner). Since 1881, the census has been conducted without interruption every 10 years.
- **1948:** Enactment of the **Census Act, 1948** as permanent legislation.
- **1951:** First Census of Independent India (7th synchronous census).
- **2011:** 15th Census of India (Population: 1.21 Billion, Literacy: 74.04%).
- **2027:** The **16th Census of India** and the **1st Fully Digital Census**, utilizing mobile applications, cloud databases, digital self-enumeration, and QR-coded authentication.`,
      actionSteps: [
        'India’s census is the largest administrative and statistical exercise in human history.',
        'Digital Census 2027 eliminates paper schedules, speeding up data publication by 3 years.',
        'Explore historical trends in the Analytics visualizer tab.'
      ],
      chartData: {
        chartType: 'line',
        title: 'India Population Growth (1951 to 2027 Projected in Billions)',
        description: 'Decadal census counts and 2027 projection',
        labels: ['1951', '1961', '1971', '1981', '1991', '2001', '2011', '2027 (P)'],
        datasets: [{
          label: 'Population (Billions)',
          data: [0.361, 0.439, 0.548, 0.683, 0.846, 1.028, 1.210, 1.458],
          backgroundColor: ['#0284c7', '#0284c7', '#0284c7', '#0284c7', '#0284c7', '#0284c7', '#0284c7', '#059669']
        }]
      },
      suggestedPrompts: [
        'Show literacy trends from 1951 to 2027',
        'What technology is used in Digital Census 2027?',
        'How do I complete self-enumeration?'
      ]
    };
  }

  // 7. General Questions / Broad Inquiries
  if (lower.includes('technology') || lower.includes('app') || lower.includes('software') || lower.includes('qr') || lower.includes('mobile')) {
    return {
      replyText: `**Technology Architecture of Digital Census 2027:**

- **Self-Enumeration Web Portal & App:** Accessible on Android, iOS, and Web with multi-factor OTP login and 16 Indian language interfaces.
- **Enumerator Mobile App (Houselisting & Population Modules):** Works in 100% offline mode with encrypted local SQLite storage, syncing only when an internet connection is available.
- **Geographic GIS Mapping:** Census Enumeration Blocks (EBs) are mapped using Geo-referenced boundary polygons to avoid duplication or missed households.
- **Instant QR Verification:** Citizens completing self-enumeration receive an encrypted 12-digit Reference Code and QR badge, allowing enumerators to verify the household in under 30 seconds.`,
      actionSteps: [
        'Download the official Census 2027 app only from Google Play Store or Apple App Store.',
        'Verify that the app publisher is "Office of the Registrar General of India (ORGI)".',
        'Save your QR code as a PDF or screenshot after completing the form.'
      ],
      suggestedPrompts: [
        'Start Phase 1 Self-Enumeration',
        'Check schedule for my state',
        'Is my data safe from cyber threats?'
      ]
    };
  }

  // Fallback default civic guidance
  return {
    replyText: `I am **CensusMitra AI (जनगणना मित्र)**, your 24/7 intelligent assistant for India's Digital Census 2027.

I can answer any question about:
1. **State & District Schedules:** Active dates, Gazette notifications, and district timelines for all 36 States/UTs.
2. **Self-Enumeration Portal:** Step-by-step guidance for Phase 1 (Housing & Amenities) and Phase 2 (Population Demographics).
3. **Data Confidentiality & Privacy:** Legal protections under Section 15 Census Act 1948 and Digital Personal Data Protection Act 2023.
4. **Fact-Checking & Scams:** Real-time debunking of WhatsApp rumors, fake enumerators, and financial phishing.
5. **Demographic Insights & Charts:** Literacy rates, sex ratios, urban-rural distribution, and decadal trends.
6. **General Inquiries:** Rules for tenants, students, migrants, caste/SECC, homeless enumeration, and technology.

Feel free to ask me any specific question in English, हिन्दी, मराठी, বাংলা, தமிழ், తెలుగు, ગુજરાતી, ಕನ್ನಡ, മലയാളം, ਪੰਜਾਬੀ, ଓଡ଼ିଆ, or any Indian language!`,
    actionSteps: [
      'Type any question above or click one of the suggested prompts.',
      'Check your state schedule in the State Schedules explorer tab.',
      'Start digital self-enumeration in the Self-Enumeration portal tab.'
    ],
    suggestedPrompts: [
      'What questions are asked in Phase 1 Housing Census?',
      'Check census schedule for Maharashtra and Uttar Pradesh',
      'Are tenants counted at rented flat or hometown?',
      'Is my bank account or PAN card requested?'
    ]
  };
}

/**
 * Transcribe recorded audio voice clips using Gemini 3.5 Transcribe (Interactions API, v1beta)
 */
export async function transcribeAudio(
  base64Audio: string,
  mimeType: string = 'audio/webm',
  language?: string
): Promise<{ transcript: string }> {
  const audioAi = getAudioGenAIClient();
  if (!audioAi) {
    const err: any = new Error('Voice transcription service is not configured. Please check GEMINI_API_KEY in Settings > Secrets.');
    err.statusCode = 503;
    throw err;
  }

  // Robustly strip any data URL prefix (including parameters like ;codecs=opus) and whitespace
  let cleanBase64 = base64Audio.trim();
  const base64MarkerIndex = cleanBase64.indexOf(';base64,');
  if (cleanBase64.startsWith('data:') && base64MarkerIndex !== -1) {
    cleanBase64 = cleanBase64.slice(base64MarkerIndex + ';base64,'.length);
  } else {
    cleanBase64 = cleanBase64.replace(/^data:[^,]*,/i, '');
  }
  cleanBase64 = cleanBase64.replace(/\s+/g, '');

  if (!cleanBase64) {
    const err: any = new Error('Audio clip was empty. Please try speaking again.');
    err.statusCode = 400;
    throw err;
  }

  // Normalize URL-safe base64 and ensure valid base64 padding
  cleanBase64 = cleanBase64.replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64)) {
    const err: any = new Error('Audio data format is invalid. Please try recording again.');
    err.statusCode = 400;
    throw err;
  }
  if (cleanBase64.length % 4 === 1) {
    const err: any = new Error('Audio recording was incomplete. Please try speaking again.');
    err.statusCode = 400;
    throw err;
  }
  if (cleanBase64.length % 4 !== 0) {
    cleanBase64 = cleanBase64.padEnd(cleanBase64.length + (4 - (cleanBase64.length % 4)), '=');
  }

  const normalizedMime = ((mimeType && mimeType.split(';')[0]) || 'audio/webm').trim().toLowerCase();
  const targetLangName = language && LANGUAGE_NAMES[language] ? LANGUAGE_NAMES[language] : '';
  const instruction = targetLangName
    ? `Transcribe this spoken audio accurately into plain text in its spoken language (preferred dashboard language: ${targetLangName}). Return only the transcribed text with no quotes or commentary.`
    : 'Transcribe this spoken audio accurately into plain text in its original spoken language. Return only the transcribed text with no quotes or commentary.';

  let lastError: any = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.5-transcribe',
        input: [
          {
            type: 'audio',
            mime_type: normalizedMime,
            data: cleanBase64,
          },
          {
            type: 'text',
            text: instruction,
          },
        ],
        store: false,
      });

      const transcript = (interaction.output_text || '').trim();
      return { transcript };
    } catch (err: any) {
      lastError = err;
      const status = err?.status || err?.code;
      const msg = String(err?.message || err || '');

      if (isDailyQuotaError(err)) {
        console.warn('Audio transcription daily quota reached:', msg);
        break;
      }

      const isTransient =
        status === 503 ||
        status === 429 ||
        msg.includes('503') ||
        msg.includes('high demand') ||
        msg.includes('UNAVAILABLE');

      if (isTransient && attempt < 1) {
        await new Promise((res) => setTimeout(res, 700));
        continue;
      }
      console.error('Audio transcription error in Gemini service:', msg);
      break;
    }
  }

  const isRateLimit =
    lastError?.status === 429 ||
    lastError?.code === 429 ||
    String(lastError?.message || '').includes('429');
  const finalErr: any = new Error(
    isRateLimit
      ? 'Daily voice transcription rate limit reached. Please wait for the quota to reset or upgrade your API key in Settings > Secrets.'
      : lastError?.message || 'Failed to transcribe audio clip.'
  );
  finalErr.statusCode = isRateLimit ? 429 : 502;
  throw finalErr;
}

/**
 * Generate speech audio from text using Gemini TTS
 */
export async function generateSpeechAudio(
  text: string,
  voiceName: string = 'Kore'
): Promise<{ audioBase64: string } | null> {
  const ai = getGenAIClient();
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: text.slice(0, 400) }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName || 'Kore' },
          },
        },
      },
    });

    const base64 = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64) {
      return { audioBase64: base64 };
    }
    return null;
  } catch (e: any) {
    console.warn('Gemini TTS generation fallback:', e.message);
    return null;
  }
}

