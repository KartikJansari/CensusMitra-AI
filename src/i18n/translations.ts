import { LanguageCode } from '../types/census';

export interface Translations {
  // App / Global
  skipToMain: string;
  footerTitle: string;
  footerSubtitle: string;
  auditSuiteFooter: string;
  confidentialAct: string;
  dpdpCompliant: string;
  tollFree: string;
  floatingAsk: string;

  // Navbar
  govBanner: string;
  helplineLabel: string;
  helplineCopied: string;
  confidentialShort: string;
  brandSubtitle: string;
  officialAi: string;
  encryptedBadge: string;
  auditBtnLong: string;
  auditBtnShort: string;
  navChat: string;
  navChatBadge: string;
  navSelfEnum: string;
  navSelfEnumBadge: string;
  navSchedules: string;
  navFactCheck: string;
  navAnalytics: string;

  // ChatAssistant
  chatTitle: string;
  chatSubtitle: string;
  newSession: string;
  youLabel: string;
  welcomeText: string;
  welcomePrompts: string[];
  followUpsLabel: string;
  copyLabel: string;
  copiedLabel: string;
  retryLabel: string;
  badgeGeneral: string;
  badgeCensus: string;
  thinkingText: string;
  quickHubLabel: string;
  quickSelfEnum: string;
  quickSchedules: string;
  quickFactCheck: string;
  quickAnalytics: string;
  chatPlaceholder: string;
  askAiBtn: string;
  actionStepsTitle: string;
  voiceStart: string;
  voiceStop: string;
  voiceCancel: string;
  voiceListening: string;
  voiceTranscribing: string;
  voiceErrorDenied: string;
  voiceErrorEmpty: string;
  voiceErrorUnsupported: string;
  voiceErrorGeneric: string;

  // ScheduleExplorer
  schedEyebrow: string;
  schedTitle: string;
  schedDesc: string;
  schedRefTitle: string;
  schedPhase1Ref: string;
  schedPhase2Ref: string;
  schedSearchPlaceholder: string;
  schedAllStatuses: string;
  schedStatusActiveSelf: string;
  schedStatusUpcoming: string;
  schedStatusActiveEnum: string;
  schedStatusCompleted: string;
  schedRegionLabel: string;
  schedPhase1Heading: string;
  schedPhase2Heading: string;
  schedOnlineSelfEnum: string;
  schedNodalHelpline: string;
  schedAskAbout: string;
  schedNoResults: string;
  schedResetFilters: string;
  schedAll: string;

  // FactCheckShield
  fcBadge: string;
  fcTitle: string;
  fcDesc: string;
  fcSidebarTitle: string;
  fcSidebarDesc: string;
  fcVerifierTitle: string;
  fcVerifierDesc: string;
  fcVerifierPlaceholder: string;
  fcVerifyBtn: string;
  fcVerifyingBtn: string;
  fcVerdictTitle: string;
  fcAskMore: string;
  fcSearchPlaceholder: string;
  fcCategoryLabel: string;
  fcVerdictPrefix: string;
  fcRumorLabel: string;
  fcFactLabel: string;
  fcLegalRefLabel: string;
  fcAskBtn: string;
  fcNoResults: string;
  fcClearFilters: string;

  // AnalyticsDashboard
  anEyebrow: string;
  anTitle: string;
  anDesc: string;
  anExportBtn: string;
  anPopLabel: string;
  anSexRatioLabel: string;
  anLiteracyLabel: string;
  anConnectivityLabel: string;
  anCookingFuelLabel: string;
  anTabAge: string;
  anTabLiteracy: string;
  anTabAmenities: string;
  anTabSexRatio: string;
  anAskChart: string;
  anInsightsTitle: string;
  anInsight1: string;
  anInsight2: string;
  anInsight3: string;

  // SelfEnumerationPortal
  seBadge: string;
  seTitle: string;
  seDesc: string;
  seLoadSample: string;
  seStep1Title: string;
  seStep1Desc: string;
  seStep2Title: string;
  seStep2Desc: string;
  seStep3Title: string;
  seStep3Desc: string;
  seStep4Title: string;
  seStep4Desc: string;
  seStep5Title: string;
  seStep5Desc: string;
  seErrorHeading: string;
  seStep1Heading: string;
  seStep2Heading: string;
  seStep3Heading: string;
  seStep4Heading: string;
  seNeedHelp: string;
  seAskGuide: string;
  seAddMember: string;
  sePrevious: string;
  seSaveContinue: string;
  seFinalize: string;
  sePrintSlip: string;
  seDownloadJson: string;
  seFillAnother: string;
  seBuildingNumber: string;
  seCensusHouseNumber: string;
  seStateLabel: string;
  seDistrictLabel: string;
  seSubDistrictLabel: string;
  seTownLabel: string;
  seWardLabel: string;
  sePincodeLabel: string;
  seHeadNameLabel: string;
  seMobileLabel: string;
  seEmailLabel: string;
  seHeadContactHeading: string;
  seWallMaterial: string;
  seRoofMaterial: string;
  seOwnershipStatus: string;
  seWaterSource: string;
  seLightingSource: string;
  seLatrineFacility: string;
  seCookingFuel: string;
  seDwellingRooms: string;
  seAssetsHeading: string;
  seMinMemberWarning: string;

  // Audit Modal
  auditTitle: string;
  auditSubtitle: string;
  auditRunAll: string;
  auditRunning: string;
  auditReset: string;
  auditTotal: string;
  auditPassed: string;
  auditFailed: string;
  auditScore: string;
  auditClose: string;
  auditRunSingle: string;
}

const en: Translations = {
  skipToMain: 'Skip to main content',
  footerTitle: 'Census of India 2027 | भारत की 16वीं डिजिटल जनगणना 2027',
  footerSubtitle: 'Office of the Registrar General & Census Commissioner • Ministry of Home Affairs, Govt. of India',
  auditSuiteFooter: 'Compliance & Quality Audit Suite (Alt+T)',
  confidentialAct: 'Census Act 1948 (Section 15 Confidentiality)',
  dpdpCompliant: 'DPDP Act 2023 Compliant',
  tollFree: 'National Toll-Free',
  floatingAsk: 'Ask CensusMitra AI',

  govBanner: 'Government of India — Office of the Registrar General & Census Commissioner',
  helplineLabel: 'Helpline',
  helplineCopied: 'Copied',
  confidentialShort: 'Census Act 1948 Confidential',
  brandSubtitle: 'Digital Self-Enumeration & Intelligent Citizen Portal',
  officialAi: 'AI Assistant',
  encryptedBadge: '256-bit Encrypted',
  auditBtnLong: 'Audit Suite (6 Parameters)',
  auditBtnShort: 'Audit',
  navChat: 'CensusMitra AI',
  navChatBadge: 'Ask Anything',
  navSelfEnum: 'Self-Enumeration',
  navSelfEnumBadge: 'Active',
  navSchedules: 'State Schedules',
  navFactCheck: 'Fact-Check & Privacy',
  navAnalytics: 'Census Visualizer',

  chatTitle: 'CensusMitra AI Assistant',
  chatSubtitle: 'Ask any question on any topic — science, coding, daily help, or Census 2027',
  newSession: 'New Session',
  youLabel: 'You',
  welcomeText:
    "Hello! I am **CensusMitra AI**, your multilingual AI assistant inside India's Digital Census 2027 portal.\n\nYou can ask me **anything** — not just Census questions! Ask about science, math, coding, writing, translation, travel, cooking, history, general knowledge, or Digital Census 2027 schedules, forms, and privacy rules.\n\nI will reply in your selected dashboard language.",
  welcomePrompts: [
    'Explain how solar panels work in simple words',
    'Give me a quick 15-minute vegetarian dinner recipe',
    'What is the Census 2027 schedule for Maharashtra?',
    'Show India 2027 projected literacy chart',
  ],
  followUpsLabel: 'Suggested Follow-ups:',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  retryLabel: 'Retry',
  badgeGeneral: 'AI Assistant Response',
  badgeCensus: 'Census 2027 Guidance',
  thinkingText: 'Thinking & generating your answer...',
  quickHubLabel: 'Quick Hub:',
  quickSelfEnum: 'Start Phase 1 Self-Enumeration',
  quickSchedules: 'State Schedules Directory',
  quickFactCheck: 'Fact-Check & Privacy Shield',
  quickAnalytics: '2027 Demographic Charts',
  chatPlaceholder: 'Ask anything — general questions, coding, recipes, translation, or Census 2027...',
  askAiBtn: 'Ask AI',
  actionStepsTitle: 'Key Highlights:',
  voiceStart: 'Voice input (speak to type)',
  voiceStop: 'Stop recording',
  voiceCancel: 'Cancel',
  voiceListening: 'Listening... Stops automatically when you pause',
  voiceTranscribing: 'Converting speech to text...',
  voiceErrorDenied: 'Microphone permission was denied. Please allow microphone access in your browser and try again.',
  voiceErrorEmpty: 'No speech was detected. Please speak clearly and try again.',
  voiceErrorUnsupported: 'Voice recording is not supported in this browser.',
  voiceErrorGeneric: 'Could not convert speech to text. Please try again.',

  schedEyebrow: 'Official Notification Timelines',
  schedTitle: 'State & Union Territory Census 2027 Schedule Directory',
  schedDesc: 'Official gazette notified schedules for Phase 1 (Houselisting & Housing Amenities) and Phase 2 (Population Enumeration) across India.',
  schedRefTitle: 'National Reference Timelines:',
  schedPhase1Ref: 'Phase 1: April – June 2026',
  schedPhase2Ref: 'Phase 2: Feb 9 – 28, 2027 (Revision: Mar 1–5)',
  schedSearchPlaceholder: 'Search by State / UT name or Nodal Officer...',
  schedAllStatuses: 'All Statuses',
  schedStatusActiveSelf: 'Active Self-Enumeration',
  schedStatusUpcoming: 'Upcoming Schedule',
  schedStatusActiveEnum: 'Enumerator Fieldwork Active',
  schedStatusCompleted: 'Phase Completed',
  schedRegionLabel: 'Region:',
  schedPhase1Heading: 'Phase 1 (Houselisting & Housing):',
  schedPhase2Heading: 'Phase 2 (Population Enumeration):',
  schedOnlineSelfEnum: 'Online Self-Enum:',
  schedNodalHelpline: 'Nodal Helpline:',
  schedAskAbout: 'Ask AI about',
  schedNoResults: 'No states or Union Territories matched your search filters.',
  schedResetFilters: 'Reset Filters',
  schedAll: 'All',

  fcBadge: 'Section 15, Census Act 1948 Protected',
  fcTitle: 'Anti-Misinformation Hub & Official Citizen Privacy Shield',
  fcDesc: "Official fact-checking center dispelling viral rumors, fraudulent messages, and clarifying statutory legal protections safeguarding every Indian citizen's census response.",
  fcSidebarTitle: 'Statutory Non-Disclosure',
  fcSidebarDesc: 'Census records cannot be inspected by Courts, Police, Income Tax, or private corporations. Anonymized statistical aggregates only.',
  fcVerifierTitle: 'Live AI Rumor & WhatsApp Forward Verifier',
  fcVerifierDesc: 'Paste any suspicious social media post, message, or question to get instant verification from CensusMitra AI',
  fcVerifierPlaceholder: "e.g. Will census enumerators ask for my bank OTP? Will I lose welfare if I don't fill Phase 1?",
  fcVerifyBtn: 'Verify Rumor',
  fcVerifyingBtn: 'Verifying...',
  fcVerdictTitle: 'CensusMitra AI Fact-Check Verdict',
  fcAskMore: 'Ask more in Chat →',
  fcSearchPlaceholder: 'Search myth or topic (e.g. Citizenship, Bank, Biometrics, Police, Taxes)...',
  fcCategoryLabel: 'Category:',
  fcVerdictPrefix: 'VERDICT:',
  fcRumorLabel: 'Viral Rumor / Misconception:',
  fcFactLabel: 'Official Verified Fact:',
  fcLegalRefLabel: 'Legal Reference:',
  fcAskBtn: 'Ask CensusMitra AI',
  fcNoResults: 'No fact-check entries matched your search.',
  fcClearFilters: 'Clear Filters',

  anEyebrow: 'Official Statistical Modeling & Visualizer',
  anTitle: 'India Digital Census 2027: Demographic & Amenities Intelligence',
  anDesc: "Comparative analysis of India's demographic transition, urbanization, human development indicators, and housing amenities (2011 Actual vs 2027 Projections).",
  anExportBtn: 'Export Projections Data',
  anPopLabel: 'Projected Population',
  anSexRatioLabel: 'Projected Sex Ratio',
  anLiteracyLabel: 'Estimated Literacy',
  anConnectivityLabel: 'Digital Connectivity',
  anCookingFuelLabel: 'Clean Cooking Fuel',
  anTabAge: 'Age Distribution & Youth Dividend',
  anTabLiteracy: 'Literacy Trajectory (1991–2027)',
  anTabAmenities: 'Housing Amenities (2011 vs 2027)',
  anTabSexRatio: 'Top States Sex Ratio',
  anAskChart: 'Ask AI to Analyze this Chart',
  anInsightsTitle: 'Key Demographic Insights for Policy Planning:',
  anInsight1: "Demographic Dividend Window: 65.6% of India's population is concentrated in the working-age bracket (15–59 years).",
  anInsight2: 'Narrowing Gender Literacy Gap: The male-female literacy differential is projected to decline from 16.3% in 2011 to 10.8% in 2027.',
  anInsight3: 'Digital First Infrastructure: Over 84% of households now possess internet access, enabling rapid digital self-enumeration.',

  seBadge: 'National Digital Self-Enumeration Portal',
  seTitle: 'Official Self-Enumeration Questionnaire (Phase 1 & Phase 2)',
  seDesc: 'Complete your household particulars online in 5 minutes. Obtain a verified QR-coded reference slip for rapid enumerator verification.',
  seLoadSample: 'Load Sample Data',
  seStep1Title: 'Household Details',
  seStep1Desc: 'Location & Identity',
  seStep2Title: 'Phase 1: Housing',
  seStep2Desc: 'Amenities & Assets',
  seStep3Title: 'Phase 2: Population',
  seStep3Desc: 'Member Demographics',
  seStep4Title: 'AI Verification',
  seStep4Desc: 'Cross-Rule Validation',
  seStep5Title: 'Digital Census Slip',
  seStep5Desc: 'Official QR & Receipt',
  seErrorHeading: 'Please correct the following before proceeding:',
  seStep1Heading: 'Step 1: Household Identification & Location',
  seStep2Heading: 'Step 2: Phase 1 — Housing Census & Household Amenities',
  seStep3Heading: 'Step 3: Phase 2 — Individual Population Enumeration',
  seStep4Heading: 'Step 4: CensusMitra AI Verification & Cross-Rule Audit',
  seNeedHelp: 'Need help?',
  seAskGuide: 'Ask AI Guide',
  seAddMember: 'Add Family Member',
  sePrevious: 'Previous',
  seSaveContinue: 'Save & Continue',
  seFinalize: 'Finalize & Generate Digital Slip',
  sePrintSlip: 'Print Acknowledgment Slip',
  seDownloadJson: 'Download Digital Record (JSON)',
  seFillAnother: 'Fill Another Household',
  seBuildingNumber: 'Building Number *',
  seCensusHouseNumber: 'Census House Number',
  seStateLabel: 'State / Union Territory *',
  seDistrictLabel: 'District *',
  seSubDistrictLabel: 'Sub-District / Tehsil / Taluka *',
  seTownLabel: 'Town / Village *',
  seWardLabel: 'Ward / Enumeration Block No.',
  sePincodeLabel: 'Pincode (6 digits) *',
  seHeadNameLabel: 'Name of Head of Household *',
  seMobileLabel: 'Mobile Number (for SMS confirmation) *',
  seEmailLabel: 'Email ID (Optional)',
  seHeadContactHeading: 'Head of Household & Contact',
  seWallMaterial: 'Predominant Wall Material',
  seRoofMaterial: 'Predominant Roof Material',
  seOwnershipStatus: 'Ownership Status',
  seWaterSource: 'Major Source of Drinking Water',
  seLightingSource: 'Main Source of Lighting',
  seLatrineFacility: 'Access to Latrine Facility',
  seCookingFuel: 'Main Fuel Used for Cooking',
  seDwellingRooms: 'Number of Dwelling Rooms',
  seAssetsHeading: 'Household Assets & Connectivity Checklist (Yes / No)',
  seMinMemberWarning: 'A household must have at least 1 member.',

  auditTitle: 'CensusMitra AI — Quality & Compliance Audit Suite',
  auditSubtitle: 'Automated parameter verification: Code Quality, Security, Efficiency, Testing, Accessibility & Alignment',
  auditRunAll: 'Run Full Automated Test Suite',
  auditRunning: 'Executing Benchmarks...',
  auditReset: 'Reset Results',
  auditTotal: 'Total',
  auditPassed: 'Passed',
  auditFailed: 'Failed',
  auditScore: 'Compliance Score',
  auditClose: 'Close Audit',
  auditRunSingle: 'Run',
};

const hi: Translations = {
  ...en,
  skipToMain: 'मुख्य सामग्री पर जाएं',
  footerTitle: 'भारत की 16वीं डिजिटल जनगणना 2027 | Census of India 2027',
  footerSubtitle: 'भारत के महारजिस्ट्रार एवं जनगणना आयुक्त कार्यालय • गृह मंत्रालय, भारत सरकार',
  auditSuiteFooter: 'अनुपालन एवं गुणवत्ता ऑडिट सूट (Alt+T)',
  confidentialAct: 'जनगणना अधिनियम 1948 (धारा 15 गोपनीयता)',
  dpdpCompliant: 'DPDP अधिनियम 2023 अनुरूप',
  tollFree: 'राष्ट्रीय टोल-फ्री',
  floatingAsk: 'जनगणना मित्र से पूछें',
  govBanner: 'भारत सरकार — महारजिस्ट्रार एवं जनगणना आयुक्त कार्यालय',
  helplineLabel: 'हेल्पलाइन',
  helplineCopied: 'कॉपी किया गया',
  confidentialShort: 'जनगणना अधिनियम 1948 गोपनीय',
  brandSubtitle: 'डिजिटल स्व-गणना एवं नागरिक सूचना पोर्टल',
  officialAi: 'AI सहायक',
  encryptedBadge: '256-बिट एन्क्रिप्टेड',
  auditBtnLong: 'ऑडिट सूट (6 मानक)',
  auditBtnShort: 'ऑडिट',
  navChat: 'जनगणना मित्र AI',
  navChatBadge: 'कुछ भी पूछें',
  navSelfEnum: 'स्व-गणना',
  navSelfEnumBadge: 'सक्रिय',
  navSchedules: 'राज्य शेड्यूल',
  navFactCheck: 'तथ्य-जांच एवं गोपनीयता',
  navAnalytics: 'जनगणना विज़ुअलाइज़र',
  chatTitle: 'जनगणना मित्र AI सहायक',
  chatSubtitle: 'किसी भी विषय पर कोई भी प्रश्न पूछें — विज्ञान, कोडिंग, सामान्य ज्ञान या जनगणना 2027',
  newSession: 'नया सत्र',
  youLabel: 'आप',
  welcomeText:
    'नमस्ते! मैं **जनगणना मित्र AI** हूँ, आपका बहुभाषी AI सहायक।\n\nआप मुझसे **किसी भी विषय पर कोई भी सवाल** पूछ सकते हैं — केवल जनगणना ही नहीं! विज्ञान, गणित, कोडिंग, लेखन, अनुवाद, यात्रा, रेसिपी, इतिहास, सामान्य ज्ञान या डिजिटल जनगणना 2027 से जुड़े सवाल पूछें।\n\nमैं आपकी चुनी हुई भाषा में जवाब दूँगा।',
  welcomePrompts: [
    'सोलर पैनल कैसे काम करते हैं, सरल शब्दों में समझाएं',
    '15 मिनट में बनने वाली आसान वेज रेसिपी बताएं',
    'महाराष्ट्र का जनगणना 2027 शेड्यूल क्या है?',
    '2027 की अनुमानित साक्षरता का चार्ट दिखाएं',
  ],
  followUpsLabel: 'सुझाए गए अगले प्रश्न:',
  copyLabel: 'कॉपी',
  copiedLabel: 'कॉपी हुआ',
  retryLabel: 'पुनः प्रयास करें',
  badgeGeneral: 'AI सहायक उत्तर',
  badgeCensus: 'जनगणना 2027 मार्गदर्शन',
  thinkingText: 'आपका उत्तर तैयार किया जा रहा है...',
  quickHubLabel: 'त्वरित केंद्र:',
  quickSelfEnum: 'चरण 1 स्व-गणना शुरू करें',
  quickSchedules: 'राज्य शेड्यूल निर्देशिका',
  quickFactCheck: 'तथ्य-जांच और गोपनीयता',
  quickAnalytics: '2027 जनसांख्यिकी चार्ट',
  chatPlaceholder: 'कुछ भी पूछें — सामान्य सवाल, कोडिंग, रेसिपी, अनुवाद या जनगणना 2027...',
  askAiBtn: 'AI से पूछें',
  voiceStart: 'बोलकर टाइप करें',
  voiceStop: 'रिकॉर्डिंग रोकें',
  voiceCancel: 'रद्द करें',
  voiceListening: 'सुन रहा हूँ... चुप होने पर अपने आप रुक जाएगा',
  voiceTranscribing: 'आवाज़ को टेक्स्ट में बदला जा रहा है...',
  voiceErrorDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र में अनुमति दें और फिर कोशिश करें।',
  voiceErrorEmpty: 'कोई आवाज़ नहीं मिली। कृपया स्पष्ट बोलें और पुनः प्रयास करें।',
  voiceErrorUnsupported: 'इस ब्राउज़र में वॉइस रिकॉर्डिंग समर्थित नहीं है।',
  voiceErrorGeneric: 'आवाज़ को टेक्स्ट में नहीं बदला जा सका। कृपया पुनः प्रयास करें।',
  schedTitle: 'राज्य एवं केंद्र शासित प्रदेश जनगणना 2027 शेड्यूल',
  schedDesc: 'चरण 1 (मकान सूचीकरण) और चरण 2 (जनसंख्या गणना) के आधिकारिक गजट शेड्यूल।',
  schedSearchPlaceholder: 'राज्य / केंद्र शासित प्रदेश या अधिकारी खोजें...',
  schedAllStatuses: 'सभी स्थितियाँ',
  schedRegionLabel: 'क्षेत्र:',
  schedPhase1Heading: 'चरण 1 (मकान सूचीकरण):',
  schedPhase2Heading: 'चरण 2 (जनसंख्या गणना):',
  schedAskAbout: 'AI से पूछें:',
  schedNoResults: 'आपकी खोज से कोई राज्य नहीं मिला।',
  schedResetFilters: 'फ़िल्टर रीसेट करें',
  schedAll: 'सभी',
  fcBadge: 'धारा 15, जनगणना अधिनियम 1948 द्वारा सुरक्षित',
  fcTitle: 'अफवाह-रोक केंद्र एवं नागरिक गोपनीयता कवच',
  fcDesc: 'वायरल अफवाहों और भ्रामक संदेशों की जांच करें और जानें कि कानून आपकी जनगणना जानकारी को कैसे सुरक्षित रखता है।',
  fcSidebarTitle: 'कानूनी गोपनीयता गारंटी',
  fcSidebarDesc: 'जनगणना रिकॉर्ड अदालत, पुलिस, आयकर विभाग या किसी निजी संस्था द्वारा नहीं देखे जा सकते। केवल अनाम सांख्यिकी आंकड़े जारी होते हैं।',
  fcVerifierTitle: 'लाइव AI अफवाह एवं व्हाट्सएप संदेश जांचकर्ता',
  fcVerifierDesc: 'किसी भी संदिग्ध संदेश, सोशल मीडिया पोस्ट या दावे को यहाँ पेस्ट करें और तुरंत तथ्य-जांच पाएं।',
  fcVerifierPlaceholder: 'जैसे: क्या जनगणना में बैंक OTP माँगा जाएगा? क्या Aadhaar अनिवार्य है?',
  fcVerifyBtn: 'जांचें',
  fcVerifyingBtn: 'जांच हो रही है...',
  fcVerdictTitle: 'जनगणना मित्र AI तथ्य-जांच निर्णय',
  fcAskMore: 'चैट में और पूछें →',
  fcSearchPlaceholder: 'अफवाह या विषय खोजें (जैसे बैंक, नागरिकता, आधार, पुलिस)...',
  fcCategoryLabel: 'श्रेणी:',
  fcVerdictPrefix: 'निर्णय:',
  fcRumorLabel: 'वायरल अफवाह:',
  fcFactLabel: 'आधिकारिक सत्य:',
  fcLegalRefLabel: 'कानूनी संदर्भ:',
  fcAskBtn: 'जनगणना मित्र से पूछें',
  fcNoResults: 'कोई परिणाम नहीं मिला।',
  fcClearFilters: 'फ़िल्टर साफ करें',
  anTitle: 'भारत डिजिटल जनगणना 2027: जनसांख्यिकी विश्लेषण',
  anExportBtn: 'डेटा डाउनलोड करें',
  anPopLabel: 'अनुमानित जनसंख्या',
  anSexRatioLabel: 'अनुमानित लिंगानुपात',
  anLiteracyLabel: 'अनुमानित साक्षरता',
  anConnectivityLabel: 'डिजिटल कनेक्टिविटी',
  anCookingFuelLabel: 'स्वच्छ रसोई ईंधन',
  anTabAge: 'आयु वितरण',
  anTabLiteracy: 'साक्षरता रुझान (1991–2027)',
  anTabAmenities: 'आवासीय सुविधाएँ',
  anTabSexRatio: 'शीर्ष राज्यों का लिंगानुपात',
  anAskChart: 'इस चार्ट का AI विश्लेषण करें',
  seTitle: 'आधिकारिक स्व-गणना प्रश्नावली (चरण 1 और चरण 2)',
  seLoadSample: 'नमूना डेटा लोड करें',
  seStep1Title: 'परिवार विवरण',
  seStep2Title: 'चरण 1: आवास',
  seStep3Title: 'चरण 2: जनसंख्या',
  seStep4Title: 'AI सत्यापन',
  seStep5Title: 'डिजिटल पर्ची',
  seBuildingNumber: 'भवन संख्या *',
  seCensusHouseNumber: 'जनगणना मकान संख्या',
  sePrevious: 'पिछला',
  seSaveContinue: 'सहेजें और आगे बढ़ें',
  seFinalize: 'अंतिम रूप दें और डिजिटल पर्ची बनाएं',
  seAddMember: 'परिवार का सदस्य जोड़ें',
  sePrintSlip: 'पर्ची प्रिंट करें',
  seDownloadJson: 'रिकॉर्ड डाउनलोड करें (JSON)',
  seFillAnother: 'अन्य परिवार भरें',
  seNeedHelp: 'मदद चाहिए?',
  seAskGuide: 'AI गाइड से पूछें',
  seMinMemberWarning: 'परिवार में कम से कम 1 सदस्य होना आवश्यक है।',
  auditRunAll: 'सभी परीक्षण चलाएं',
  auditReset: 'परिणाम रीसेट करें',
  auditClose: 'बंद करें',
  auditRunSingle: 'चलाएं',
};

const bn: Translations = {
  ...en,
  govBanner: 'ভারত সরকার — রেজিস্ট্রার জেনারেল ও সেন্সাস কমিশনার কার্যালয়',
  helplineLabel: 'হেল্পলাইন',
  brandSubtitle: 'ডিজিটাল স্ব-গণনা ও নাগরিক সহায়তা পোর্টাল',
  officialAi: 'AI সহায়ক',
  navChat: 'সেন্সাসমিত্র AI',
  navChatBadge: 'যেকোনো প্রশ্ন',
  navSelfEnum: 'স্ব-গণনা',
  navSelfEnumBadge: 'সক্রিয়',
  navSchedules: 'রাজ্য সময়সূচি',
  navFactCheck: 'তথ্য-যাচাই ও গোপনীয়তা',
  navAnalytics: 'জনগণনা চার্ট',
  chatTitle: 'সেন্সাসমিত্র AI সহায়ক',
  chatSubtitle: 'যেকোনো বিষয়ে প্রশ্ন করুন — বিজ্ঞান, কোডিং, সাধারণ জ্ঞান বা জনগণনা ২০২৭',
  newSession: 'নতুন সেশন',
  youLabel: 'আপনি',
  welcomeText:
    'নমস্কার! আমি **সেন্সাসমিত্র AI**, আপনার বহুভাষিক AI সহায়ক।\n\nআপনি আমাকে **যেকোনো বিষয়ে যেকোনো প্রশ্ন** করতে পারেন — বিজ্ঞান, গণিত, কোডিং, অনুবাদ, রান্না, ইতিহাস, সাধারণ জ্ঞান অথবা ডিজিটাল জনগণনা ২০২৭ সম্পর্কে। আমি আপনার নির্বাচিত বাংলা ভাষায় উত্তর দেব।',
  welcomePrompts: [
    'সোলার প্যানেল কীভাবে কাজ করে সহজভাবে বোঝান',
    '১৫ মিনিটে একটি সহজ নিরামিষ রান্নার রেসিপি দিন',
    'পশ্চিমবঙ্গের জনগণনা ২০২৭ সময়সূচি কী?',
    '২০২৭ সালের সাক্ষরতার চার্ট দেখান',
  ],
  followUpsLabel: 'প্রস্তাবিত পরবর্তী প্রশ্ন:',
  copyLabel: 'কপি',
  copiedLabel: 'কপি হয়েছে',
  retryLabel: 'আবার চেষ্টা করুন',
  badgeGeneral: 'AI উত্তর',
  badgeCensus: 'জনগণনা ২০২৭ নির্দেশিকা',
  thinkingText: 'আপনার উত্তর তৈরি হচ্ছে...',
  quickHubLabel: 'দ্রুত মেনু:',
  quickSelfEnum: 'ধাপ ১ স্ব-গণনা শুরু করুন',
  quickSchedules: 'রাজ্য সময়সূচি তালিকা',
  quickFactCheck: 'তথ্য-যাচাই ও গোপনীয়তা',
  quickAnalytics: '২০২৭ জনসংখ্যা চার্ট',
  chatPlaceholder: 'যেকোনো কিছু জিজ্ঞাসা করুন — সাধারণ প্রশ্ন, কোডিং, রেসিপি বা জনগণনা ২০২৭...',
  askAiBtn: 'AI কে জিজ্ঞাসা করুন',
  schedTitle: 'রাজ্য ও কেন্দ্রশাসিত অঞ্চল জনগণনা ২০২৭ সময়সূচি',
  schedSearchPlaceholder: 'রাজ্য বা আধিকারিকের নাম খুঁজুন...',
  schedAllStatuses: 'সব অবস্থা',
  schedRegionLabel: 'অঞ্চল:',
  schedAskAbout: 'জিজ্ঞাসা করুন:',
  schedResetFilters: 'ফিল্টার রিসেট',
  schedAll: 'সব',
  fcTitle: 'গুজব প্রতিরোধ ও নাগরিক গোপনীয়তা সুরক্ষা',
  fcVerifyBtn: 'যাচাই করুন',
  fcAskBtn: 'সেন্সাসমিত্র AI কে জিজ্ঞাসা করুন',
  anTitle: 'ভারত ডিজিটাল জনগণনা ২০২৭: জনসংখ্যা বিশ্লেষণ',
  anExportBtn: 'ডেটা ডাউনলোড',
  anAskChart: 'এই চার্ট বিশ্লেষণ করুন',
  seTitle: 'স্ব-গণনা ফর্ম (ধাপ ১ ও ধাপ ২)',
  seLoadSample: 'নমুনা ডেটা লোড',
  seBuildingNumber: 'ভবন নম্বর *',
  seCensusHouseNumber: 'জনগণনা বাড়ি নম্বর',
  sePrevious: 'পূর্ববর্তী',
  seSaveContinue: 'সংরক্ষণ ও পরবর্তী',
  seFinalize: 'চূড়ান্ত করুন ও স্লিপ তৈরি করুন',
  seAddMember: 'সদস্য যোগ করুন',
  floatingAsk: 'সেন্সাসমিত্র AI কে জিজ্ঞাসা করুন',
};

const mr: Translations = {
  ...en,
  govBanner: 'भारत सरकार — महापंजीयक आणि जनगणना आयुक्त कार्यालय',
  helplineLabel: 'हेल्पलाइन',
  brandSubtitle: 'डिजिटल स्व-गणना व नागरिक सेवा पोर्टल',
  officialAi: 'AI सहाय्यक',
  navChat: 'जनगणना मित्र AI',
  navChatBadge: 'काहीही विचारा',
  navSelfEnum: 'स्व-गणना',
  navSelfEnumBadge: 'सक्रिय',
  navSchedules: 'राज्य वेळापत्रक',
  navFactCheck: 'तथ्य-तपासणी व गोपनीयता',
  navAnalytics: 'जनगणना विश्लेषण',
  chatTitle: 'जनगणना मित्र AI सहाय्यक',
  chatSubtitle: 'कोणत्याही विषयावर प्रश्न विचारा — विज्ञान, कोडिंग, सामान्य ज्ञान किंवा जनगणना 2027',
  newSession: 'नवीन सत्र',
  youLabel: 'तुम्ही',
  welcomeText:
    'नमस्कार! मी **जनगणना मित्र AI** आहे, तुमचा बहुभाषिक AI सहाय्यक.\n\nतुम्ही मला **कोणत्याही विषयावर कोणताही प्रश्न** विचारू शकता — विज्ञान, गणित, कोडिंग, लेखन, भाषांतर, पाककृती, इतिहास, सामान्य ज्ञान किंवा डिजिटल जनगणना 2027 बाबत. मी तुमच्या निवडलेल्या मराठी भाषेत उत्तर देईन.',
  welcomePrompts: [
    'सौर पॅनेल कसे काम करतात ते सोप्या शब्दांत सांगा',
    '१५ मिनिटांत होणारी झटपट शाकाहारी रेसिपी सांगा',
    'महाराष्ट्राचे जनगणना २०२७ वेळापत्रक काय आहे?',
    '२०२७ च्या साक्षरतेचा चार्ट दाखवा',
  ],
  followUpsLabel: 'पुढील सुचवलेले प्रश्न:',
  copyLabel: 'कॉपी',
  copiedLabel: 'कॉपी झाले',
  retryLabel: 'पुन्हा प्रयत्न करा',
  badgeGeneral: 'AI उत्तर',
  badgeCensus: 'जनगणना 2027 मार्गदर्शन',
  thinkingText: 'तुमचे उत्तर तयार होत आहे...',
  quickHubLabel: 'त्वरित दुवे:',
  quickSelfEnum: 'टप्पा १ स्व-गणना सुरू करा',
  quickSchedules: 'राज्य वेळापत्रक यादी',
  quickFactCheck: 'तथ्य-तपासणी आणि गोपनीयता',
  quickAnalytics: '२०२७ लोकसंख्या चार्ट',
  chatPlaceholder: 'काहीही विचारा — सामान्य प्रश्न, कोडिंग, रेसिपी किंवा जनगणना २०२७...',
  askAiBtn: 'AI ला विचारा',
  schedTitle: 'राज्य आणि केंद्रशासित प्रदेश जनगणना 2027 वेळापत्रक',
  schedSearchPlaceholder: 'राज्य किंवा अधिकाऱ्याचे नाव शोधा...',
  schedAllStatuses: 'सर्व स्थिती',
  schedRegionLabel: 'विभाग:',
  schedAskAbout: 'याबद्दल विचारा:',
  schedResetFilters: 'फिल्टर रीसेट',
  schedAll: 'सर्व',
  fcTitle: 'अफवा-प्रतिबंध आणि नागरिक गोपनीयता कवच',
  fcVerifyBtn: 'तपासा',
  fcAskBtn: 'जनगणना मित्र AI ला विचारा',
  anTitle: 'भारत डिजिटल जनगणना 2027: विश्लेषण',
  anExportBtn: 'डेटा डाउनलोड करा',
  anAskChart: 'या चार्टचे विश्लेषण करा',
  seTitle: 'स्व-गणना प्रश्नावली (टप्पा १ आणि २)',
  seLoadSample: 'नमुना डेटा भरा',
  seBuildingNumber: 'इमारत क्रमांक *',
  seCensusHouseNumber: 'जनगणना घर क्रमांक',
  sePrevious: 'मागील',
  seSaveContinue: 'जतन करा आणि पुढे जा',
  seFinalize: 'पूर्ण करा आणि पावती मिळवा',
  seAddMember: 'कुटुंब सदस्य जोडा',
  floatingAsk: 'जनगणना मित्र AI ला विचारा',
};

const te: Translations = {
  ...en,
  govBanner: 'భారత ప్రభుత్వం — రిజిస్ట్రార్ జనరల్ మరియు జనాభా లెక్కల కమిషనర్ కార్యాలయం',
  helplineLabel: 'హెల్ప్‌లైన్',
  brandSubtitle: 'డిజిటల్ స్వయం-గణన మరియు పౌర సహాయ పోర్టల్',
  officialAi: 'AI సహాయకుడు',
  navChat: 'సెన్సస్‌మిత్ర AI',
  navChatBadge: 'ఏదైనా అడగండి',
  navSelfEnum: 'స్వయం-గణన',
  navSelfEnumBadge: 'సక్రియం',
  navSchedules: 'రాష్ట్ర షెడ్యూల్‌లు',
  navFactCheck: 'వాస్తవ-తనిఖీ & గోప్యత',
  navAnalytics: 'జనాభా విశ్లేషణ',
  chatTitle: 'సెన్సస్‌మిత్ర AI సహాయకుడు',
  chatSubtitle: 'ఏ అంశంపై అయినా ప్రశ్న అడగండి — సైన్స్, కోడింగ్, సాధారణ జ్ఞానం లేదా జనాభా లెక్కలు 2027',
  newSession: 'కొత్త సెషన్',
  youLabel: 'మీరు',
  welcomeText:
    'నమస్కారం! నేను **సెన్సస్‌మిత్ర AI**, మీ బహుభాషా AI సహాయకుడిని.\n\nమీరు నన్ను **ఏ విషయం గురించైనా** అడగవచ్చు — సైన్స్, కోడింగ్, అనువాదం, వంటకాలు, చరిత్ర, సాధారణ జ్ఞానం లేదా డిజిటల్ జనాభా లెక్కలు 2027 గురించి. నేను తెలుగులో సమాధానం ఇస్తాను.',
  welcomePrompts: [
    'సోలార్ ప్యానెల్స్ ఎలా పని చేస్తాయి?',
    '15 నిమిషాల్లో చేసే సులభమైన శాకాహార వంటకం చెప్పండి',
    'తెలంగాణ జనాభా లెక్కలు 2027 షెడ్యూల్ ఏమిటి?',
    '2027 అక్షరాస్యత చార్ట్ చూపించు',
  ],
  followUpsLabel: 'సూచించిన తదుపరి ప్రశ్నలు:',
  copyLabel: 'కాపీ',
  copiedLabel: 'కాపీ అయింది',
  retryLabel: 'మళ్ళీ ప్రయత్నించండి',
  badgeGeneral: 'AI సమాధానం',
  badgeCensus: 'జనాభా లెక్కల మార్గదర్శకం',
  thinkingText: 'సమాధానం సిద్ధమవుతోంది...',
  quickHubLabel: 'త్వరిత లింకులు:',
  quickSelfEnum: 'దశ 1 స్వయం-గణన ప్రారంభించండి',
  quickSchedules: 'రాష్ట్ర షెడ్యూల్‌ల జాబితా',
  quickFactCheck: 'వాస్తవ-తనిఖీ & గోప్యత',
  quickAnalytics: '2027 జనాభా చార్ట్‌లు',
  chatPlaceholder: 'ఏదైనా అడగండి — సాధారణ ప్రశ్నలు, కోడింగ్, వంటకాలు లేదా జనాభా లెక్కలు 2027...',
  askAiBtn: 'AI ని అడగండి',
  schedTitle: 'రాష్ట్ర & కేంద్రపాలిత ప్రాంతాల జనాభా లెక్కల 2027 షెడ్యూల్',
  schedSearchPlaceholder: 'రాష్ట్రం పేరు వెతకండి...',
  schedResetFilters: 'ఫిల్టర్లు రీసెట్',
  schedAll: 'అన్నీ',
  fcVerifyBtn: 'తనిఖీ చేయండి',
  anExportBtn: 'డేటా డౌన్‌లోడ్',
  seTitle: 'స్వయం-గణన ఫారమ్ (దశ 1 & దశ 2)',
  seLoadSample: 'నమూనా డేటా లోడ్',
  seBuildingNumber: 'భవన సంఖ్య *',
  sePrevious: 'మునుపటి',
  seSaveContinue: 'సేవ్ చేసి కొనసాగించండి',
  seAddMember: 'కుటుంబ సభ్యుడిని చేర్చండి',
  floatingAsk: 'సెన్సస్‌మిత్ర AI ని అడగండి',
};

const ta: Translations = {
  ...en,
  govBanner: 'இந்திய அரசு — பதிவாளர் ஜெனரல் மற்றும் மக்கள் தொகை கணக்கெடுப்பு ஆணையர் அலுவலகம்',
  helplineLabel: 'உதவி எண்',
  brandSubtitle: 'டிஜிட்டல் சுய-கணக்கெடுப்பு மற்றும் குடிமக்கள் தளம்',
  officialAi: 'AI உதவியாளர்',
  navChat: 'சென்சஸ்மித்ரா AI',
  navChatBadge: 'எதையும் கேளுங்கள்',
  navSelfEnum: 'சுய-கணக்கெடுப்பு',
  navSelfEnumBadge: 'செயலில்',
  navSchedules: 'மாநில அட்டவணைகள்',
  navFactCheck: 'உண்மை சரிபார்ப்பு & தனியுரிமை',
  navAnalytics: 'கணக்கெடுப்பு விளக்கப்படங்கள்',
  chatTitle: 'சென்சஸ்மித்ரா AI உதவியாளர்',
  chatSubtitle: 'எந்தத் தலைப்பிலும் கேளுங்கள் — அறிவியல், குறியீட்டு, பொது அறிவு அல்லது கணக்கெடுப்பு 2027',
  newSession: 'புதிய அமர்வு',
  youLabel: 'நீங்கள்',
  welcomeText:
    'வணக்கம்! நான் **சென்சஸ்மித்ரா AI**, உங்கள் பன்மொழி AI உதவியாளர்.\n\nநீங்கள் என்னிடம் **எந்தக் கேள்வியையும்** கேட்கலாம் — அறிவியல், கணிதம், கோடிங், மொழிபெயர்ப்பு, சமையல், வரலாறு, பொது அறிவு அல்லது டிஜிட்டல் கணக்கெடுப்பு 2027 பற்றி. நான் தமிழில் பதிலளிப்பேன்.',
  welcomePrompts: [
    'சோலார் பேனல்கள் எப்படி வேலை செய்கின்றன?',
    '15 நிமிடங்களில் செய்யக்கூடிய எளிய சைவ உணவு செய்முறை',
    'தமிழ்நாட்டின் 2027 கணக்கெடுப்பு அட்டவணை என்ன?',
    '2027 எழுத்தறிவு விளக்கப்படத்தைக் காட்டு',
  ],
  followUpsLabel: 'தொடர் கேள்விகள்:',
  copyLabel: 'நகலெடு',
  copiedLabel: 'நகலெடுக்கப்பட்டது',
  retryLabel: 'மீண்டும் முயற்சிக்கவும்',
  badgeGeneral: 'AI பதில்',
  badgeCensus: 'கணக்கெடுப்பு வழிகாட்டல்',
  thinkingText: 'பதில் உருவாக்கப்படுகிறது...',
  quickHubLabel: 'விரைவு இணைப்புகள்:',
  quickSelfEnum: 'கட்டம் 1 சுய-கணக்கெடுப்பு',
  quickSchedules: 'மாநில அட்டவணைகள்',
  quickFactCheck: 'உண்மை சரிபார்ப்பு',
  quickAnalytics: '2027 புள்ளிவிவரங்கள்',
  chatPlaceholder: 'எதையும் கேளுங்கள் — பொதுக் கேள்விகள், கோடிங், சமையல் அல்லது கணக்கெடுப்பு 2027...',
  askAiBtn: 'AI இடம் கேள்',
  schedTitle: 'மாநில & யூனியன் பிரதேச கணக்கெடுப்பு 2027 அட்டவணை',
  schedSearchPlaceholder: 'மாநிலம் பெயரைத் தேடுங்கள்...',
  schedResetFilters: 'வடிகட்டியை மீட்டமை',
  schedAll: 'அனைத்தும்',
  fcVerifyBtn: 'சரிபார்',
  anExportBtn: 'தரவைப் பதிவிறக்கு',
  seTitle: 'சுய-கணக்கெடுப்பு படிவம் (கட்டம் 1 & 2)',
  seLoadSample: 'மாதிரித் தரவு',
  seBuildingNumber: 'கட்டிட எண் *',
  sePrevious: 'முந்தையது',
  seSaveContinue: 'சேமித்து தொடரவும்',
  seAddMember: 'உறுப்பினரைச் சேர்',
  floatingAsk: 'சென்சஸ்மித்ரா AI இடம் கேள்',
};

const gu: Translations = {
  ...en,
  govBanner: 'ભારત સરકાર — રજિસ્ટ્રાર જનરલ અને વસ્તી ગણતરી કમિશનર કચેરી',
  helplineLabel: 'હેલ્પલાઇન',
  helplineCopied: 'કૉપિ થયું',
  confidentialShort: 'વસ્તી ગણતરી અધિનિયમ 1948 ગોપનીય',
  brandSubtitle: 'ડિજિટલ સ્વ-ગણતરી અને નાગરિક સહાય પોર્ટલ',
  officialAi: 'AI સહાયક',
  encryptedBadge: '256-બિટ એન્ક્રિપ્ટેડ',
  auditBtnLong: 'ઓડિટ સ્યુટ (6 માપદંડ)',
  auditBtnShort: 'ઓડિટ',
  navChat: 'જનગણના મિત્ર AI',
  navChatBadge: 'કંઈપણ પૂછો',
  navSelfEnum: 'સ્વ-ગણતરી',
  navSelfEnumBadge: 'સક્રિય',
  navSchedules: 'રાજ્ય સમયપત્રક',
  navFactCheck: 'તથ્ય-તપાસ અને ગોપનીયતા',
  navAnalytics: 'વસ્તી ગણતરી ચાર્ટ',
  chatTitle: 'જનગણના મિત્ર AI સહાયક',
  chatSubtitle: 'કોઈપણ વિષય પર પ્રશ્ન પૂછો — વિજ્ઞાન, કોડિંગ, સામાન્ય જ્ઞાન કે વસ્તી ગણતરી 2027',
  newSession: 'નવું સત્ર',
  youLabel: 'તમે',
  welcomeText:
    'નમસ્તે! હું **જનગણના મિત્ર AI** છું, તમારો બહુભાષી AI સહાયક.\n\nતમે મને **કોઈપણ વિષય પર કોઈપણ પ્રશ્ન** પૂછી શકો છો — ફક્ત વસ્તી ગણતરી જ નહીં! વિજ્ઞાન, ગણિત, કોડિંગ, અનુવાદ, રસોઈ, ઇતિહાસ, સામાન્ય જ્ઞાન અથવા ડિજિટલ વસ્તી ગણતરી 2027 વિશે પૂછો. હું તમારી પસંદ કરેલી ગુજરાતી ભાષામાં જવાબ આપીશ.',
  welcomePrompts: [
    'સોલર પેનલ કેવી રીતે કામ કરે છે તે સરળ ભાષામાં સમજાવો',
    '15 મિનિટમાં બની જાય તેવી સરળ શાકાહારી રેસીપી આપો',
    'ગુજરાતનું વસ્તી ગણતરી 2027 સમયપત્રક શું છે?',
    '2027 ની અંદાજિત સાક્ષરતાનો ચાર્ટ બતાવો',
  ],
  followUpsLabel: 'આગળના સૂચવેલા પ્રશ્નો:',
  copyLabel: 'કૉપિ',
  copiedLabel: 'કૉપિ થયું',
  retryLabel: 'ફરી પ્રયાસ કરો',
  badgeGeneral: 'AI સહાયક જવાબ',
  badgeCensus: 'વસ્તી ગણતરી 2027 માર્ગદર્શન',
  thinkingText: 'તમારો જવાબ તૈયાર થઈ રહ્યો છે...',
  quickHubLabel: 'ઝડપી લિંક:',
  quickSelfEnum: 'તબક્કો 1 સ્વ-ગણતરી શરૂ કરો',
  quickSchedules: 'રાજ્ય સમયપત્રક સૂચિ',
  quickFactCheck: 'તથ્ય-તપાસ અને ગોપનીયતા',
  quickAnalytics: '2027 વસ્તી વિષયક ચાર્ટ',
  chatPlaceholder: 'કંઈપણ પૂછો — સામાન્ય પ્રશ્નો, કોડિંગ, રેસીપી, અનુવાદ કે વસ્તી ગણતરી 2027...',
  askAiBtn: 'AI ને પૂછો',
  voiceStart: 'બોલીને લખો',
  voiceStop: 'રેકોર્ડિંગ રોકો',
  voiceCancel: 'રદ કરો',
  voiceListening: 'સાંભળી રહ્યો છું... બોલવાનું બંધ કરતા આપમેળે અટકી જશે',
  voiceTranscribing: 'અવાજને ટેક્સ્ટમાં ફેરવી રહ્યા છીએ...',
  voiceErrorDenied: 'માઇક્રોફોનની પરવાનગી મળી નથી. કૃપા કરીને બ્રાઉઝરમાં પરવાનગી આપો અને ફરી પ્રયાસ કરો.',
  voiceErrorEmpty: 'કોઈ અવાજ મળ્યો નથી. કૃપા કરીને સ્પષ્ટ બોલો અને ફરી પ્રયાસ કરો.',
  voiceErrorUnsupported: 'આ બ્રાઉઝરમાં વોઇસ રેકોર્ડિંગ સપોર્ટેડ નથી.',
  voiceErrorGeneric: 'અવાજને ટેક્સ્ટમાં ફેરવી શકાયો નથી. કૃપા કરીને ફરી પ્રયાસ કરો.',
  schedTitle: 'રાજ્ય અને કેન્દ્રશાસિત પ્રદેશ વસ્તી ગણતરી 2027 સમયપત્રક',
  schedSearchPlaceholder: 'રાજ્ય અથવા અધિકારીનું નામ શોધો...',
  schedAllStatuses: 'બધી સ્થિતિ',
  schedRegionLabel: 'વિસ્તાર:',
  schedAskAbout: 'આના વિશે પૂછો:',
  schedResetFilters: 'ફિલ્ટર રીસેટ કરો',
  schedAll: 'બધા',
  fcBadge: 'કલમ 15, વસ્તી ગણતરી અધિનિયમ 1948 સુરક્ષિત',
  fcTitle: 'અફવા-નિવારણ કેન્દ્ર અને નાગરિક ગોપનીયતા કવચ',
  fcDesc: 'વાયરલ અફવાઓ અને ભ્રામક સંદેશાઓની ચકાસણી કરો અને જાણો કે કાયદો તમારી માહિતીને કેવી રીતે સુરક્ષિત રાખે છે.',
  fcSidebarTitle: 'કાનૂની ગોપનીયતા ખાતરી',
  fcSidebarDesc: 'વસ્તી ગણતરીના રેકોર્ડ કોર્ટ, પોલીસ, આવકવેરા વિભાગ કે કોઈ ખાનગી સંસ્થા જોઈ શકતી નથી.',
  fcVerifierTitle: 'લાઈવ AI અફવા અને વોટ્સએપ સંદેશ ચકાસનાર',
  fcVerifierDesc: 'કોઈપણ શંકાસ્પદ સંદેશ કે દાવો અહીં પેસ્ટ કરો અને તરત તથ્ય-તપાસ મેળવો.',
  fcVerifierPlaceholder: 'જેમ કે: શું વસ્તી ગણતરીમાં બેંક OTP માંગવામાં આવશે?',
  fcVerifyBtn: 'ચકાસો',
  fcVerifyingBtn: 'ચકાસણી ચાલુ છે...',
  fcVerdictTitle: 'જનગણના મિત્ર AI તથ્ય-તપાસ નિર્ણય',
  fcAskMore: 'ચેટમાં વધુ પૂછો →',
  fcSearchPlaceholder: 'અફવા અથવા વિષય શોધો...',
  fcCategoryLabel: 'શ્રેણી:',
  fcVerdictPrefix: 'નિર્ણય:',
  fcRumorLabel: 'વાયરલ અફવા:',
  fcFactLabel: 'સત્તાવાર સત્ય:',
  fcLegalRefLabel: 'કાનૂની સંદર્ભ:',
  fcAskBtn: 'જનગણના મિત્ર AI ને પૂછો',
  fcNoResults: 'કોઈ પરિણામ મળ્યું નથી.',
  fcClearFilters: 'ફિલ્ટર સાફ કરો',
  anTitle: 'ભારત ડિજિટલ વસ્તી ગણતરી 2027: વિશ્લેષણ',
  anExportBtn: 'ડેટા ડાઉનલોડ કરો',
  anPopLabel: 'અંદાજિત વસ્તી',
  anSexRatioLabel: 'અંદાજિત લિંગ પ્રમાણ',
  anLiteracyLabel: 'અંદાજિત સાક્ષરતા',
  anConnectivityLabel: 'ડિજિટલ કનેક્ટિવિટી',
  anCookingFuelLabel: 'સ્વચ્છ રસોઈ ઇંધણ',
  anAskChart: 'આ ચાર્ટનું AI વિશ્લેષણ કરો',
  seTitle: 'અધિકૃત સ્વ-ગણતરી ફોર્મ (તબક્કો 1 અને 2)',
  seLoadSample: 'નમૂના ડેટા લોડ કરો',
  seBuildingNumber: 'બિલ્ડિંગ નંબર *',
  seCensusHouseNumber: 'મકાન નંબર',
  sePrevious: 'પાછલું',
  seSaveContinue: 'સાચવો અને આગળ વધો',
  seFinalize: 'પૂર્ણ કરો અને સ્લિપ બનાવો',
  seAddMember: 'કુટુંબના સભ્ય ઉમેરો',
  floatingAsk: 'જનગણના મિત્ર AI ને પૂછો',
  footerTitle: 'ભારતની 16મી ડિજિટલ વસ્તી ગણતરી 2027 | Census of India 2027',
  auditRunAll: 'બધા ટેસ્ટ ચલાવો',
  auditReset: 'રીસેટ કરો',
  auditClose: 'બંધ કરો',
};

const kn: Translations = {
  ...en,
  govBanner: 'ಭಾರತ ಸರ್ಕಾರ — ರಿಜಿಸ್ಟ್ರಾರ್ ಜನರಲ್ ಮತ್ತು ಜನಗಣತಿ ಆಯುಕ್ತರ ಕಚೇರಿ',
  helplineLabel: 'ಸಹಾಯವಾಣಿ',
  brandSubtitle: 'ಡಿಜಿಟಲ್ ಸ್ವ-ಗಣತಿ ಮತ್ತು ನಾಗರಿಕ ಸಹಾಯ ಪೋರ್ಟಲ್',
  officialAi: 'AI ಸಹಾಯಕ',
  navChat: 'ಜನಗಣತಿ ಮಿತ್ರ AI',
  navChatBadge: 'ಏನಾದರೂ ಕೇಳಿ',
  navSelfEnum: 'ಸ್ವ-ಗಣತಿ',
  navSelfEnumBadge: 'ಸಕ್ರಿಯ',
  navSchedules: 'ರಾಜ್ಯ ವೇಳಾಪಟ್ಟಿ',
  navFactCheck: 'ಸತ್ಯ-ಪರಿಶೀಲನೆ & ಗೌಪ್ಯತೆ',
  navAnalytics: 'ಜನಗಣತಿ ಚಾರ್ಟ್‌ಗಳು',
  chatTitle: 'ಜನಗಣತಿ ಮಿತ್ರ AI ಸಹಾಯಕ',
  chatSubtitle: 'ಯಾವುದೇ ವಿಷಯದ ಬಗ್ಗೆ ಕೇಳಿ — ವಿಜ್ಞಾನ, ಕೋಡಿಂಗ್, ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಅಥವಾ ಜನಗಣತಿ 2027',
  newSession: 'ಹೊಸ ಸೆಷನ್',
  youLabel: 'ನೀವು',
  welcomeText:
    'ನಮಸ್ಕಾರ! ನಾನು **ಜನಗಣತಿ ಮಿತ್ರ AI**, ನಿಮ್ಮ ಬಹುಭಾಷಾ AI ಸಹಾಯಕ.\n\nನೀವು ನನ್ನನ್ನು **ಯಾವುದೇ ವಿಷಯದ ಬಗ್ಗೆ** ಕೇಳಬಹುದು — ವಿಜ್ಞಾನ, ಕೋಡಿಂಗ್, ಅನುವಾದ, ಅಡುಗೆ, ಇತಿಹಾಸ, ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಅಥವಾ ಡಿಜಿಟಲ್ ಜನಗಣತಿ 2027. ನಾನು ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇನೆ.',
  welcomePrompts: [
    'ಸೌರ ಫಲಕಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ?',
    '15 ನಿಮಿಷಗಳಲ್ಲಿ ಮಾಡಬಹುದಾದ ಸುಲಭ ಸಸ್ಯಾಹಾರಿ ರೆಸಿಪಿ',
    'ಕರ್ನಾಟಕದ ಜನಗಣತಿ 2027 ವೇಳಾಪಟ್ಟಿ ಏನು?',
    '2027 ಸಾಕ್ಷರತಾ ಚಾರ್ಟ್ ತೋರಿಸಿ',
  ],
  followUpsLabel: 'ಸೂಚಿಸಿದ ಮುಂದಿನ ಪ್ರಶ್ನೆಗಳು:',
  copyLabel: 'ನಕಲಿಸಿ',
  copiedLabel: 'ನಕಲಿಸಲಾಗಿದೆ',
  retryLabel: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  badgeGeneral: 'AI ಉತ್ತರ',
  badgeCensus: 'ಜನಗಣತಿ ಮಾರ್ಗದರ್ಶನ',
  thinkingText: 'ಉತ್ತರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
  chatPlaceholder: 'ಏನಾದರೂ ಕೇಳಿ — ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು, ಕೋಡಿಂಗ್, ರೆಸಿಪಿ ಅಥವಾ ಜನಗಣತಿ 2027...',
  askAiBtn: 'AI ಕೇಳಿ',
  schedTitle: 'ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ ಜನಗಣತಿ 2027 ವೇಳಾಪಟ್ಟಿ',
  schedResetFilters: 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
  schedAll: 'ಎಲ್ಲಾ',
  floatingAsk: 'ಜನಗಣತಿ ಮಿತ್ರ AI ಕೇಳಿ',
};

const ml: Translations = {
  ...en,
  govBanner: 'ഭാരത സർക്കാർ — രജിസ്ട്രാർ ജനറൽ & സെൻസസ് കമ്മീഷണർ ഓഫീസ്',
  helplineLabel: 'ഹെൽപ്‌ലൈൻ',
  brandSubtitle: 'ഡിജിറ്റൽ സ്വയം-എണ്ണൽ & പൗര സഹായ പോർട്ടൽ',
  officialAi: 'AI സഹായി',
  navChat: 'സെൻസസ്‌മിത്ര AI',
  navChatBadge: 'എന്തും ചോദിക്കാം',
  navSelfEnum: 'സ്വയം-എണ്ണൽ',
  navSelfEnumBadge: 'സജീവം',
  navSchedules: 'സംസ്ഥാന ഷെഡ്യൂൾ',
  navFactCheck: 'വസ്തുതാ പരിശോധന & സ്വകാര്യത',
  navAnalytics: 'സെൻസസ് ചാർട്ടുകൾ',
  chatTitle: 'സെൻസസ്‌മിത്ര AI സഹായി',
  chatSubtitle: 'ഏത് വിഷയത്തിലും ചോദിക്കുക — ശാസ്ത്രം, കോഡിംഗ്, പൊതുവിജ്ഞാനം അല്ലെങ്കിൽ സെൻസസ് 2027',
  newSession: 'പുതിയ സെഷൻ',
  youLabel: 'നിങ്ങൾ',
  welcomeText:
    'നമസ്കാരം! ഞാൻ **സെൻസസ്‌മിത്ര AI**, നിങ്ങളുടെ ബഹുഭാഷാ AI സഹായി.\n\nനിങ്ങൾക്ക് എന്നോട് **എന്തും ചോദിക്കാം** — ശാസ്ത്രം, കോഡിംഗ്, വിവർത്തനം, പാചകം, ചരിത്രം, പൊതുവിജ്ഞാനം അല്ലെങ്കിൽ ഡിജിറ്റൽ സെൻസസ് 2027. ഞാൻ മലയാളത്തിൽ മറുപടി നൽകാം.',
  welcomePrompts: [
    'സോളാർ പാനലുകൾ എങ്ങനെ പ്രവർത്തിക്കുന്നു?',
    '15 മിനിറ്റിൽ തയ്യാറാക്കാവുന്ന എളുപ്പമുള്ള വെജ് റെസിപ്പി',
    'കേരളത്തിലെ 2027 സെൻസസ് ഷെഡ്യൂൾ എന്താണ്?',
    '2027 സാക്ഷരതാ ചാർട്ട് കാണിക്കുക',
  ],
  followUpsLabel: 'അടുത്ത ചോദ്യങ്ങൾ:',
  copyLabel: 'കോപ്പി',
  copiedLabel: 'കോപ്പി ചെയ്തു',
  retryLabel: 'വീണ്ടും ശ്രമിക്കുക',
  badgeGeneral: 'AI മറുപടി',
  badgeCensus: 'സെൻസസ് മാർഗ്ഗനിർദ്ദേശം',
  thinkingText: 'ഉത്തരം തയ്യാറാക്കുന്നു...',
  chatPlaceholder: 'എന്തും ചോദിക്കുക — പൊതുചോദ്യങ്ങൾ, കോഡിംഗ്, പാചകം അല്ലെങ്കിൽ സെൻസസ് 2027...',
  askAiBtn: 'AI യോട് ചോദിക്കുക',
  schedTitle: 'സംസ്ഥാന & കേന്ദ്രഭരണ പ്രദേശ സെൻസസ് 2027 ഷെഡ്യൂൾ',
  schedResetFilters: 'ഫിൽട്ടർ റീസെറ്റ്',
  schedAll: 'എല്ലാം',
  floatingAsk: 'സെൻസസ്‌മിത്ര AI യോട് ചോദിക്കുക',
};

const pa: Translations = {
  ...en,
  govBanner: 'ਭਾਰਤ ਸਰਕਾਰ — ਰਜਿਸਟਰਾਰ ਜਨਰਲ ਅਤੇ ਜਨਗਣਨਾ ਕਮਿਸ਼ਨਰ ਦਫ਼ਤਰ',
  helplineLabel: 'ਹੈਲਪਲਾਈਨ',
  brandSubtitle: 'ਡਿਜੀਟਲ ਸਵੈ-ਗਣਨਾ ਅਤੇ ਨਾਗਰਿਕ ਸਹਾਇਤਾ ਪੋਰਟਲ',
  officialAi: 'AI ਸਹਾਇਕ',
  navChat: 'ਜਨਗਣਨਾ ਮਿੱਤਰ AI',
  navChatBadge: 'ਕੁਝ ਵੀ ਪੁੱਛੋ',
  navSelfEnum: 'ਸਵੈ-ਗਣਨਾ',
  navSelfEnumBadge: 'ਸਰਗਰਮ',
  navSchedules: 'ਰਾਜ ਸਮਾਂ-ਸਾਰਣੀ',
  navFactCheck: 'ਤੱਥ-ਜਾਂਚ ਤੇ ਨਿੱਜਤਾ',
  navAnalytics: 'ਜਨਗਣਨਾ ਚਾਰਟ',
  chatTitle: 'ਜਨਗਣਨਾ ਮਿੱਤਰ AI ਸਹਾਇਕ',
  chatSubtitle: 'ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਬਾਰੇ ਪੁੱਛੋ — ਵਿਗਿਆਨ, ਕੋਡਿੰਗ, ਆਮ ਗਿਆਨ ਜਾਂ ਜਨਗਣਨਾ 2027',
  newSession: 'ਨਵਾਂ ਸੈਸ਼ਨ',
  youLabel: 'ਤੁਸੀਂ',
  welcomeText:
    'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ **ਜਨਗਣਨਾ ਮਿੱਤਰ AI** ਹਾਂ, ਤੁਹਾਡਾ ਬਹੁ-ਭਾਸ਼ਾਈ AI ਸਹਾਇਕ।\n\nਤੁਸੀਂ ਮੈਨੂੰ **ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਬਾਰੇ ਕੋਈ ਵੀ ਸਵਾਲ** ਪੁੱਛ ਸਕਦੇ ਹੋ — ਵਿਗਿਆਨ, ਕੋਡਿੰਗ, ਅਨੁਵਾਦ, ਪਕਵਾਨ, ਇਤਿਹਾਸ, ਆਮ ਗਿਆਨ ਜਾਂ ਡਿਜੀਟਲ ਜਨਗਣਨਾ 2027। ਮੈਂ ਪੰਜਾਬੀ ਵਿੱਚ ਜਵਾਬ ਦੇਵਾਂਗਾ।',
  welcomePrompts: [
    'ਸੋਲਰ ਪੈਨਲ ਕਿਵੇਂ ਕੰਮ ਕਰਦੇ ਹਨ?',
    '15 ਮਿੰਟ ਵਿੱਚ ਬਣਨ ਵਾਲੀ ਸੌਖੀ ਸ਼ਾਕਾਹਾਰੀ ਰੈਸਿਪੀ',
    'ਪੰਜਾਬ ਦਾ 2027 ਜਨਗਣਨਾ ਸ਼ਡਿਊਲ ਕੀ ਹੈ?',
    '2027 ਸਾਖਰਤਾ ਦਾ ਚਾਰਟ ਦਿਖਾਓ',
  ],
  followUpsLabel: 'ਅਗਲੇ ਸੁਝਾਏ ਸਵਾਲ:',
  copyLabel: 'ਕਾਪੀ',
  copiedLabel: 'ਕਾਪੀ ਹੋਇਆ',
  retryLabel: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  badgeGeneral: 'AI ਜਵਾਬ',
  badgeCensus: 'ਜਨਗਣਨਾ 2027 ਸਲਾਹ',
  thinkingText: 'ਜਵਾਬ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...',
  chatPlaceholder: 'ਕੁਝ ਵੀ ਪੁੱਛੋ — ਆਮ ਸਵਾਲ, ਕੋਡਿੰਗ, ਰੈਸਿਪੀ ਜਾਂ ਜਨਗਣਨਾ 2027...',
  askAiBtn: 'AI ਨੂੰ ਪੁੱਛੋ',
  schedTitle: 'ਰਾਜ ਅਤੇ ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼ ਜਨਗਣਨਾ 2027 ਸਮਾਂ-ਸਾਰਣੀ',
  schedResetFilters: 'ਫਿਲਟਰ ਰੀਸੈਟ',
  schedAll: 'ਸਾਰੇ',
  floatingAsk: 'ਜਨਗਣਨਾ ਮਿੱਤਰ AI ਨੂੰ ਪੁੱਛੋ',
};

const or: Translations = {
  ...en,
  govBanner: 'ଭାରତ ସରକାର — ରେଜିଷ୍ଟ୍ରାର ଜେନେରାଲ୍ ଓ ଜନଗଣନା କମିଶନର କାର୍ଯ୍ୟାଳୟ',
  helplineLabel: 'ହେଲ୍ପଲାଇନ୍',
  brandSubtitle: 'ଡିଜିଟାଲ୍ ସ୍ୱୟଂ-ଗଣନା ଓ ନାଗରିକ ସହାୟତା ପୋର୍ଟାଲ୍',
  officialAi: 'AI ସହାୟକ',
  navChat: 'ଜନଗଣନା ମିତ୍ର AI',
  navChatBadge: 'ଯାହା ବି ପଚାରନ୍ତୁ',
  navSelfEnum: 'ସ୍ୱୟଂ-ଗଣନା',
  navSelfEnumBadge: 'ସକ୍ରିୟ',
  navSchedules: 'ରାଜ୍ୟ ସମୟସୂଚୀ',
  navFactCheck: 'ତଥ୍ୟ-ଯାଞ୍ଚ ଓ ଗୋପନୀୟତା',
  navAnalytics: 'ଜନଗଣନା ଚାର୍ଟ',
  chatTitle: 'ଜନଗଣନା ମିତ୍ର AI ସହାୟକ',
  chatSubtitle: 'ଯେକୌଣସି ବିଷୟରେ ପଚାରନ୍ତୁ — ବିଜ୍ଞାନ, କୋଡିଂ, ସାଧାରଣ ଜ୍ଞାନ ବା ଜନଗଣନା ୨୦୨୭',
  newSession: 'ନୂଆ ସେସନ୍',
  youLabel: 'ଆପଣ',
  welcomeText:
    'ନମସ୍କାର! ମୁଁ **ଜନଗଣନା ମିତ୍ର AI**, ଆପଣଙ୍କର ବହୁଭାଷୀ AI ସହାୟକ।\n\nଆପଣ ମୋତେ **ଯେକୌଣସି ପ୍ରଶ୍ନ** ପଚାରିପାରିବେ — ବିଜ୍ଞାନ, କୋଡିଂ, ଅନୁବାଦ, ରୋଷେଇ, ଇତିହାସ, ସାଧାରଣ ଜ୍ଞାନ କିମ୍ବା ଡିଜିଟାଲ୍ ଜନଗଣନା ୨୦୨୭। ମୁଁ ଓଡ଼ିଆରେ ଉତ୍ତର ଦେବି।',
  welcomePrompts: [
    'ସୋଲାର ପ୍ୟାନେଲ କିପରି କାମ କରେ?',
    '୧୫ ମିନିଟରେ ଏକ ସହଜ ନିରାମିଷ ରେସିପି ଦିଅନ୍ତୁ',
    'ଓଡ଼ିଶାର ୨୦୨୭ ଜନଗଣନା ସମୟସୂଚୀ କ’ଣ?',
    '୨୦୨୭ ସାକ୍ଷରତା ଚାର୍ଟ ଦେଖାନ୍ତୁ',
  ],
  followUpsLabel: 'ପରବର୍ତ୍ତୀ ପ୍ରଶ୍ନ:',
  copyLabel: 'କପି',
  copiedLabel: 'କପି ହେଲା',
  retryLabel: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
  badgeGeneral: 'AI ଉତ୍ତର',
  badgeCensus: 'ଜନଗଣନା ମାର୍ଗଦର୍ଶନ',
  thinkingText: 'ଉତ୍ତର ପ୍ରସ୍ତୁତ ହେଉଛି...',
  chatPlaceholder: 'ଯାହା ବି ପଚାରନ୍ତୁ — ସାଧାରଣ ପ୍ରଶ୍ନ, କୋଡିଂ, ରେସିପି ବା ଜନଗଣନା ୨୦୨୭...',
  askAiBtn: 'AI କୁ ପଚାରନ୍ତୁ',
  schedTitle: 'ରାଜ୍ୟ ଓ କେନ୍ଦ୍ରଶାସିତ ଅଞ୍ଚଳ ଜନଗଣନା ୨୦୨୭ ସମୟସୂଚୀ',
  schedResetFilters: 'ଫିଲ୍ଟର୍ ରିସେଟ୍',
  schedAll: 'ସମସ୍ତ',
  floatingAsk: 'ଜନଗଣନା ମିତ୍ର AI କୁ ପଚାରନ୍ତୁ',
};

const as: Translations = {
  ...en,
  govBanner: 'ভাৰত চৰকাৰ — পঞ্জীয়ক প্ৰধান আৰু লোকপিয়ল আয়ুক্তৰ কাৰ্যালয়',
  helplineLabel: 'হেল্পলাইন',
  brandSubtitle: 'ডিজিটেল স্ব-গণনা আৰু নাগৰিক সহায়তা পৰ্টেল',
  officialAi: 'AI সহায়ক',
  navChat: 'জনগণনা মিত্ৰ AI',
  navChatBadge: 'যিকোনো প্ৰশ্ন',
  navSelfEnum: 'স্ব-গণনা',
  navSelfEnumBadge: 'সক্ৰিয়',
  navSchedules: 'ৰাজ্য সময়সূচী',
  navFactCheck: 'তথ্য-পৰীক্ষা আৰু গোপনীয়তা',
  navAnalytics: 'লোকপিয়ল চাৰ্ট',
  chatTitle: 'জনগণনা মিত্ৰ AI সহায়ক',
  chatSubtitle: 'যিকোনো বিষয়ত প্ৰশ্ন সোধক — বিজ্ঞান, ক’ডিং, সাধাৰণ জ্ঞান বা লোকপিয়ল ২০২৭',
  newSession: 'নতুন ছেছন',
  youLabel: 'আপুনি',
  welcomeText:
    'নমস্কাৰ! মই **জনগণনা মিত্ৰ AI**, আপোনাৰ বহুভাষিক AI সহায়ক।\n\nআপুনি মোক **যিকোনো প্ৰশ্ন** সুধিব পাৰে — বিজ্ঞান, ক’ডিং, অনুবাদ, ৰন্ধা-বঢ়া, ইতিহাস, সাধাৰণ জ্ঞান বা ডিজিটেল লোকপিয়ল ২০২৭। মই অসমীয়াত উত্তৰ দিম।',
  welcomePrompts: [
    'ছ’লাৰ পেনেল কেনেকৈ কাম কৰে?',
    '১৫ মিনিটত এটা সহজ নিৰামিষ ৰেচিপি দিয়ক',
    'অসমৰ ২০২৭ লোকপিয়লৰ সময়সূচী কি?',
    '২০২৭ সাক্ষৰতাৰ চাৰ্ট দেখুৱাওক',
  ],
  followUpsLabel: 'পৰৱৰ্তী প্ৰশ্নসমূহ:',
  copyLabel: 'কপি',
  copiedLabel: 'কপি হ’ল',
  retryLabel: 'পুনৰ চেষ্টা কৰক',
  badgeGeneral: 'AI উত্তৰ',
  badgeCensus: 'লোকপিয়ল নিৰ্দেশনা',
  thinkingText: 'উত্তৰ প্ৰস্তুত হৈ আছে...',
  chatPlaceholder: 'যিকোনো কথা সোধক — সাধাৰণ প্ৰশ্ন, ক’ডিং, ৰেচিপি বা লোকপিয়ল ২০২৭...',
  askAiBtn: 'AI ক সোধক',
  schedTitle: 'ৰাজ্য আৰু কেন্দ্ৰীয় শাসিত অঞ্চল লোকপিয়ল ২০২৭ সময়সূচী',
  schedResetFilters: 'ফিল্টাৰ ৰিছেট',
  schedAll: 'সকলো',
  floatingAsk: 'জনগণনা মিত্ৰ AI ক সোধক',
};

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en,
  hi,
  bn,
  mr,
  te,
  ta,
  gu,
  kn,
  ml,
  pa,
  or,
  as,
};

export function getTranslations(lang: LanguageCode): Translations {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
