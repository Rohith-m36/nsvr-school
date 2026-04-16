import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "te";

interface Translations {
  [key: string]: { en: string; te: string };
}

const translations: Translations = {
  // Navbar
  home: { en: "Home", te: "హోమ్" },
  about: { en: "About", te: "గురించి" },
  academics: { en: "Academics", te: "విద్యాసంబంధ" },
  gallery: { en: "Gallery", te: "గ్యాలరీ" },
  contact: { en: "Contact", te: "సంప్రదించండి" },
  callNow: { en: "Call Now", te: "కాల్ చేయండి" },

  // Admission Alert
  admissionAlertText: { en: "🎓 Admission Open for 2026-27 | Nursery to VII Classes | Enroll Now!", te: "🎓 2026-27 ప్రవేశాలు తెరిచి ఉన్నాయి | నర్సరీ నుండి VII తరగతి వరకు | ఇప్పుడే చేరండి!" },

  // Hero
  admissionsOpen: { en: "Admissions Open 2026–27 | Nursery to VII", te: "ప్రవేశాలు తెరిచి ఉన్నాయి 2026–27 | నర్సరీ నుండి VII" },
  heroTitle1: { en: "Building Strong Foundations for", te: "ప్రకాశవంతమైన భవిష్యత్తు కోసం" },
  heroTitle2: { en: "Bright Futures", te: "బలమైన పునాదులు" },
  heroDesc: { en: "English-medium education with a focus on discipline, moral values, and competitive exam preparation in Kondur.", te: "క్రమశిక్షణ, నైతిక విలువలు మరియు పోటీ పరీక్ష తయారీపై దృష్టి సారించిన ఆంగ్ల మాధ్యమ విద్య కొండూర్‌లో." },
  admissionOpen: { en: "Admission Open", te: "ప్రవేశం తెరిచి ఉంది" },
  enquiryNow: { en: "Enquiry Now", te: "ఇప్పుడు విచారించండి" },

  // Stats
  students: { en: "Students", te: "విద్యార్థులు" },
  teachers: { en: "Teachers", te: "ఉపాధ్యాయులు" },
  yearsExp: { en: "Years Experience", te: "సంవత్సరాల అనుభవం" },
  foundationFocus: { en: "Foundation Focus", te: "పునాది దృష్టి" },

  // Why Trust Us
  whyParents: { en: "Why Parents", te: "తల్లిదండ్రులు ఎందుకు" },
  trustUs: { en: "Trust Us", te: "మమ్మల్ని నమ్ముతారు" },
  trustSubtitle: { en: "We provide a nurturing environment where every child can thrive and reach their full potential.", te: "ప్రతి బిడ్డ అభివృద్ధి చెందగల పోషణ వాతావరణాన్ని మేము అందిస్తాము." },
  individualAttention: { en: "Individual Attention", te: "వ్యక్తిగత శ్రద్ధ" },
  individualAttentionDesc: { en: "Small class sizes ensure every child gets personal care and guidance from our teachers.", te: "చిన్న తరగతి పరిమాణాలు ప్రతి బిడ్డకు వ్యక్తిగత సంరక్షణను నిర్ధారిస్తాయి." },
  strongBasics: { en: "Strong Basics", te: "బలమైన పునాదులు" },
  strongBasicsDesc: { en: "We build rock-solid foundations in reading, writing, and arithmetic from day one.", te: "మేము మొదటి రోజు నుండి చదవడం, రాయడం మరియు అంకగణితంలో పునాదులను నిర్మిస్తాము." },
  englishComm: { en: "English Communication", te: "ఆంగ్ల సంభాషణ" },
  englishCommDesc: { en: "Focused English speaking practice to build confidence and fluency in students.", te: "విద్యార్థులలో ఆత్మవిశ్వాసం మరియు నిపుణతను పెంచడానికి ఆంగ్ల మాట్లాడే అభ్యాసం." },
  disciplineLearning: { en: "Discipline-Based Learning", te: "క్రమశిక్షణ ఆధారిత అభ్యాసం" },
  disciplineLearningDesc: { en: "Structured environment that instills discipline, responsibility, and respect.", te: "క్రమశిక్షణ, బాధ్యత మరియు గౌరవాన్ని నేర్పించే నిర్మాణాత్మక వాతావరణం." },
  competitiveExamPrep: { en: "Competitive Exam Prep", te: "పోటీ పరీక్ష తయారీ" },
  competitiveExamPrepDesc: { en: "Foundation training for Navodaya, Sainik School, and Gurukul entrance exams.", te: "నవోదయ, సైనిక్ స్కూల్ మరియు గురుకుల ప్రవేశ పరీక్షల కోసం తయారీ." },
  safeEnvironment: { en: "Safe Environment", te: "సురక్షిత వాతావరణం" },
  safeEnvironmentDesc: { en: "Secure campus with caring staff ensuring your child's safety at all times.", te: "మీ బిడ్డ భద్రతను నిర్ధారించే సురక్షిత ప్రాంగణం." },

  // Testimonials
  whatParents: { en: "What Parents", te: "తల్లిదండ్రులు" },
  sayAboutUs: { en: "Say About Us", te: "మా గురించి చెప్తారు" },
  testimonialSubtitle: { en: "Hear from the families whose children are thriving at NSVR Public School.", te: "NSVR పబ్లిక్ స్కూల్‌లో అభివృద్ధి చెందుతున్న కుటుంబాల నుండి వినండి." },

  // Student Development
  howWe: { en: "How We", te: "మేము ఎలా" },
  developStudents: { en: "Develop Students", te: "విద్యార్థులను అభివృద్ధి చేస్తాము" },
  devSubtitle: { en: "Our holistic approach ensures every child grows academically, socially, and morally.", te: "మా సమగ్ర విధానం ప్రతి బిడ్డ విద్యాపరంగా, సామాజికంగా మరియు నైతికంగా ఎదగడాన్ని నిర్ధారిస్తుంది." },
  readingSkills: { en: "Reading Skills", te: "చదివే నైపుణ్యాలు" },
  readingSkillsDesc: { en: "Daily reading practice to build fluency and comprehension", te: "ధారాళత మరియు అవగాహనను పెంచడానికి రోజువారీ పఠన అభ్యాసం" },
  writingSkills: { en: "Writing Skills", te: "రాయడం నైపుణ్యాలు" },
  writingSkillsDesc: { en: "Structured writing exercises for clarity and expression", te: "స్పష్టత మరియు వ్యక్తీకరణ కోసం నిర్మాణాత్మక రాయడం వ్యాయామాలు" },
  speakingSkills: { en: "Speaking Skills", te: "మాట్లాడే నైపుణ్యాలు" },
  speakingSkillsDesc: { en: "English communication practice in a supportive environment", te: "సహాయక వాతావరణంలో ఆంగ్ల సంభాషణ అభ్యాసం" },
  moralValues: { en: "Moral Values", te: "నైతిక విలువలు" },
  moralValuesDesc: { en: "Character education integrated into daily learning", te: "రోజువారీ అభ్యాసంలో విలీనమైన వ్యక్తిత్వ విద్య" },
  confidenceBuilding: { en: "Confidence Building", te: "ఆత్మవిశ్వాసం పెంపు" },
  confidenceBuildingDesc: { en: "Activities designed to bring out the best in every child", te: "ప్రతి బిడ్డలో ఉత్తమమైనదాన్ని తీసుకురావడానికి రూపొందించిన కార్యకలాపాలు" },

  // Daily Practice
  ourDaily: { en: "Our Daily", te: "మా రోజువారీ" },
  practiceMethod: { en: "Practice Method", te: "అభ్యాస పద్ధతి" },
  dailySubtitle: { en: "Consistent daily practice is the key to building strong foundations.", te: "స్థిరమైన రోజువారీ అభ్యాసం బలమైన పునాదులను నిర్మించడానికి కీలకం." },
  readingPractice: { en: "Reading Practice", te: "పఠన అభ్యాసం" },
  readingPracticeDesc: { en: "Daily guided reading sessions to improve literacy and vocabulary", te: "అక్షరాస్యత మరియు పదజాలాన్ని మెరుగుపరచడానికి రోజువారీ పఠన సెషన్లు" },
  writingPractice: { en: "Writing Practice", te: "రాయడం అభ్యాసం" },
  writingPracticeDesc: { en: "Handwriting, dictation, and creative writing exercises every day", te: "రోజూ చేతిరాత, డిక్టేషన్ మరియు సృజనాత్మక రాయడం వ్యాయామాలు" },
  speakingPractice: { en: "Speaking Practice", te: "మాట్లాడే అభ్యాసం" },
  speakingPracticeDesc: { en: "English conversation, recitation, and public speaking activities", te: "ఆంగ్ల సంభాషణ, పఠనం మరియు బహిరంగ ప్రసంగ కార్యకలాపాలు" },
  conceptReinforcement: { en: "Concept Reinforcement", te: "భావన బలపరచడం" },
  conceptReinforcementDesc: { en: "Revision and practice to solidify concepts and build mastery", te: "భావనలను బలపరచడానికి మరియు నైపుణ్యాన్ని పెంచడానికి పునఃసమీక్ష మరియు అభ్యాసం" },

  // Competitive Prep
  foundationFor: { en: "Foundation for", te: "పోటీ పాఠశాలల కోసం" },
  competitiveSchools: { en: "Competitive Schools", te: "పునాది" },
  compSubtitle: { en: "We prepare students from the grassroots level for India's top competitive school entrance exams.", te: "భారతదేశంలోని అగ్ర పోటీ పాఠశాల ప్రవేశ పరీక్షల కోసం విద్యార్థులను తయారు చేస్తాము." },
  navodayaPrep: { en: "Navodaya Preparation", te: "నవోదయ తయారీ" },
  navodayaPrepDesc: { en: "Focused training for JNV entrance examinations", te: "JNV ప్రవేశ పరీక్షల కోసం కేంద్రీకృత శిక్షణ" },
  sainikPrep: { en: "Sainik School Preparation", te: "సైనిక్ స్కూల్ తయారీ" },
  sainikPrepDesc: { en: "Comprehensive coaching for Sainik School admissions", te: "సైనిక్ స్కూల్ ప్రవేశాల కోసం సమగ్ర కోచింగ్" },
  gurukulPrep: { en: "Gurukul Entrance Preparation", te: "గురుకుల ప్రవేశ తయారీ" },
  gurukulPrepDesc: { en: "Structured syllabus coverage for Gurukul exams", te: "గురుకుల పరీక్షల కోసం నిర్మాణాత్మక సిలబస్ కవరేజ్" },
  conceptStrengthening: { en: "Concept Strengthening", te: "భావన బలపరచడం" },
  conceptStrengtheningDesc: { en: "Deep understanding of fundamentals for exam success", te: "పరీక్ష విజయం కోసం ప్రాథమికాల లోతైన అవగాహన" },

  // Admission Banner
  limitedSeats: { en: "Limited Seats Available", te: "పరిమిత సీట్లు అందుబాటులో ఉన్నాయి" },
  admissions2026: { en: "Admissions Open 2026–27", te: "ప్రవేశాలు 2026–27 తెరిచి ఉన్నాయి" },
  admissionDesc: { en: "Enroll your child in Kondur's most trusted English-medium school. Nursery to VII Classes. Don't miss this opportunity!", te: "కొండూర్ లోని అత్యంత విశ్వసనీయ ఆంగ్ల మాధ్యమ పాఠశాలలో మీ బిడ్డను చేర్పించండి! నర్సరీ నుండి VII తరగతి వరకు." },
  applyNow: { en: "Apply Now", te: "ఇప్పుడు దరఖాస్తు చేయండి" },
  whatsappEnquiry: { en: "WhatsApp Enquiry", te: "WhatsApp విచారణ" },

  // Leadership
  our: { en: "Our", te: "మా" },
  leadership: { en: "Leadership", te: "నాయకత్వం" },
  leadershipSubtitle: { en: "Guided by experienced and passionate educators dedicated to student success.", te: "విద్యార్థుల విజయానికి అంకితమైన అనుభవజ్ఞులైన మరియు అభిరుచి గల విద్యావేత్తల మార్గదర్శకత్వం." },
  principalName: { en: "A. Ramu", te: "ఎ. రాము" },
  principalRole: { en: "Principal", te: "ప్రిన్సిపాల్" },
  principalMsg: { en: "We believe every child has potential. Our mission is to nurture talent with discipline, values, and strong academics.", te: "ప్రతి బిడ్డకు సామర్థ్యం ఉందని మేము నమ్ముతాము. క్రమశిక్షణ, విలువలు మరియు బలమైన విద్యతో ప్రతిభను పెంపొందించడం మా లక్ష్యం." },
  correspondentName: { en: "A. Swarupa", te: "టి. స్వరూప" },
  correspondentRole: { en: "Correspondent", te: "కరస్పాండెంట్" },
  correspondentMsg: { en: "Quality education should reach every village. We are committed to providing urban-level education in Kondur.", te: "నాణ్యమైన విద్య ప్రతి గ్రామానికి చేరాలి. కొండూర్‌లో నగర-స్థాయి విద్యను అందించడానికి మేము కట్టుబడి ఉన్నాము." },

  // Achievers
  proudMoment: { en: "Proud Moment", te: "గర్వకారణం" },
  achievers: { en: "Achievers", te: "విజేతలు" },
  achieversSubtitle: { en: "Celebrating our students who secured admissions in top competitive schools.", te: "అగ్ర పోటీ పాఠశాలల్లో ప్రవేశం పొందిన మా విద్యార్థులను అభినందిస్తున్నాము." },
  selectedStudents: { en: "Selected Students - Gurukulam & Navodaya", te: "ఎంపికైన విద్యార్థులు - గురుకులం & నవోదయ" },

  // Gallery
  school: { en: "School", te: "పాఠశాల" },
  galleryTitle: { en: "Gallery", te: "గ్యాలరీ" },
  gallerySubtitle: { en: "A glimpse into the vibrant life at NSVR Public School.", te: "NSVR పబ్లిక్ స్కూల్‌లో జీవంతమైన జీవితంలోకి ఒక చూపు." },
  all: { en: "All", te: "అన్నీ" },
  events: { en: "Events", te: "ఈవెంట్లు" },
  classroom: { en: "Classroom", te: "తరగతి గది" },
  activities: { en: "Activities", te: "కార్యకలాపాలు" },

  // Contact
  getIn: { en: "Get In", te: "సంప్రదించండి" },
  touch: { en: "Touch", te: "" },
  contactSubtitle: { en: "Have questions? We'd love to hear from you. Reach out or visit us!", te: "ప్రశ్నలు ఉన్నాయా? మాకు సంప్రదించండి లేదా సందర్శించండి!" },
  sendEnquiry: { en: "Send an Enquiry", te: "విచారణ పంపండి" },
  yourName: { en: "Your Name", te: "మీ పేరు" },
  phoneNumber: { en: "Phone Number", te: "ఫోన్ నంబర్" },
  yourMessage: { en: "Your Message", te: "మీ సందేశం" },
  sendViaWhatsApp: { en: "Send via WhatsApp", te: "WhatsApp ద్వారా పంపండి" },
  bookVisit: { en: "Book School Visit", te: "పాఠశాల సందర్శన బుక్ చేయండి" },
  phoneWhatsApp: { en: "Phone / WhatsApp", te: "ఫోన్ / WhatsApp" },
  address: { en: "Address", te: "చిరునామా" },
  email: { en: "Email", te: "ఇమెయిల్" },

  // Footer
  quickLinks: { en: "Quick Links", te: "త్వరిత లింక్‌లు" },
  contactUs: { en: "Contact Us", te: "మమ్మల్ని సంప్రదించండి" },
  footerDesc: { en: "English-medium education with a focus on discipline, moral values, and competitive exam preparation.", te: "క్రమశిక్షణ, నైతిక విలువలు మరియు పోటీ పరీక్ష తయారీపై దృష్టి సారించిన ఆంగ్ల మాధ్యమ విద్య." },
  allRights: { en: "All rights reserved.", te: "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి." },
  nurseryToVii: { en: "Nursery to VII Classes", te: "నర్సరీ నుండి VII తరగతి వరకు" },
  moralEducation: { en: "Moral Education", te: "నైతిక విద్య" },
  activityBasedLearning: { en: "Activity-Based Learning", te: "కార్యకలాపాల ఆధారిత అభ్యాసం" },
  englishCommunication: { en: "English Communication", te: "ఆంగ్ల సంభాషణ" },
  competitiveExamPrepShort: { en: "Competitive Exam Prep", te: "పోటీ పరీక్ష తయారీ" },
};

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = (key: string) => translations[key]?.[lang] || key;
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLanguage = () => useContext(LangContext);
