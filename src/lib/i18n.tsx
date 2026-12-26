import React, { createContext, useContext, useState, type ReactNode } from "react";

export type Language = "en" | "hi" | "ta" | "te";

export const LANGUAGES: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు" },
];

const translations = {
  en: {
    // Landing
    appName: "YojanaHub",
    appTagline: "Discover government schemes you're eligible for — powered by AI.",
    createAccount: "Create Account",
    startChatting: "Start Chatting",
    alreadyHaveAccount: "Already have an account?",
    login: "Login",

    // Navbar
    chat: "Chat",
    savedSchemes: "Saved Schemes",
    logout: "Logout",
    signUp: "Sign Up",
    hi: "Hi",

    // Login
    welcomeBack: "Welcome Back",
    loginSubtitle: "Login to access your YojanaHub dashboard",
    email: "Email",
    password: "Password",
    loggingIn: "Logging in...",
    invalidCredentials: "Invalid email or password",
    welcomeBackToast: "Welcome back!",
    dontHaveAccount: "Don't have an account?",

    // Signup
    createAccountTitle: "Create Account",
    signupSubtitle: "Join YojanaHub and discover schemes you qualify for",
    fullName: "Full Name",
    yourName: "Your name",
    minPassword: "Min 6 characters",
    creating: "Creating...",
    accountCreated: "Account created!",
    emailRegistered: "Email already registered",
    passwordTooShort: "Password must be at least 6 characters",

    // Chat
    typeMessage: "Type your message...",
    reset: "Reset",
    domain: "Domain",
    age: "Age",
    income: "Income",
    state: "State",
    category: "Category",
    gender: "Gender",
    land: "Land",
    yes: "Yes",
    no: "No",

    // Chat bot messages
    welcomeMessage: "Hello! Welcome to YojanaHub. 🙏\n\nI can help you find government welfare schemes. Which area are you interested in?\n\n• Education\n• Agriculture\n• Women\n• Health\n• Employment\n• Senior Citizen\n\nTell me about your needs, and I'll find the best schemes for you!",
    greetingResponse: "Hello! Welcome to YojanaHub. 🙏\n\nI can help you find government welfare schemes. Which area are you interested in?\n\n• Education\n• Agriculture\n• Women\n• Health\n• Employment\n• Senior Citizen\n\nPlease tell me about your needs, and I'll find the best schemes for you.",
    askDomain: "I'd love to help! Could you tell me which area you're interested in?\n\n• Education\n• Agriculture\n• Women\n• Health\n• Employment\n• Senior Citizen",
    contextCleared: "Context cleared! Which area would you like to explore now?",
    noSchemesAvailable: (domain: string) => `No ${domain} schemes are available at the moment. Would you like to explore another area?`,
    schemesFound: (count: number, domain: string) => `Here are all **${count} ${domain} scheme${count > 1 ? "s" : ""}**:`,
    schemesMatched: (count: number, domain: string) => `I found **${count} ${domain} scheme${count > 1 ? "s" : ""}** matching your profile:`,
    noMatch: (domain: string) => `I couldn't find any ${domain} schemes matching your profile. You may try a different domain or adjust your details.\n\nWould you like to explore another area?`,

    // Field questions
    askAge: "What is your age?",
    askIncome: "What is your annual family income?",
    askState: "Which state do you live in?",
    askCategory: "What is your social category? (General, SC, ST, OBC)",
    askGender: "What is your gender?",
    askOccupation: "What is your current occupation?",
    askEducation: "What is your education level?",
    askLand: "Do you own agricultural land?",

    // Saved Schemes
    savedSchemesTitle: "Saved Schemes",
    schemeSaved: (count: number) => `${count} scheme${count !== 1 ? "s" : ""} saved`,
    noSavedSchemes: "No saved schemes yet",
    noSavedDesc: "Chat with our AI to discover schemes, then save the ones you like!",
  },
  hi: {
    appName: "YojanaHub",
    appTagline: "सरकारी योजनाओं की खोज करें जिनके लिए आप पात्र हैं — AI द्वारा संचालित।",
    createAccount: "खाता बनाएं",
    startChatting: "चैट शुरू करें",
    alreadyHaveAccount: "पहले से खाता है?",
    login: "लॉग इन",

    chat: "चैट",
    savedSchemes: "सहेजी गई योजनाएं",
    logout: "लॉग आउट",
    signUp: "साइन अप",
    hi: "नमस्ते",

    welcomeBack: "वापस स्वागत है",
    loginSubtitle: "अपने YojanaHub डैशबोर्ड तक पहुंचने के लिए लॉगिन करें",
    email: "ईमेल",
    password: "पासवर्ड",
    loggingIn: "लॉग इन हो रहा है...",
    invalidCredentials: "अमान्य ईमेल या पासवर्ड",
    welcomeBackToast: "वापस स्वागत है!",
    dontHaveAccount: "खाता नहीं है?",

    createAccountTitle: "खाता बनाएं",
    signupSubtitle: "YojanaHub से जुड़ें और पात्र योजनाएं खोजें",
    fullName: "पूरा नाम",
    yourName: "आपका नाम",
    minPassword: "कम से कम 6 अक्षर",
    creating: "बन रहा है...",
    accountCreated: "खाता बनाया गया!",
    emailRegistered: "ईमेल पहले से पंजीकृत है",
    passwordTooShort: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए",

    typeMessage: "अपना संदेश लिखें...",
    reset: "रीसेट",
    domain: "क्षेत्र",
    age: "उम्र",
    income: "आय",
    state: "राज्य",
    category: "श्रेणी",
    gender: "लिंग",
    land: "भूमि",
    yes: "हां",
    no: "नहीं",

    welcomeMessage: "नमस्ते! YojanaHub में आपका स्वागत है। 🙏\n\nमैं आपको सरकारी कल्याणकारी योजनाएं खोजने में मदद कर सकता हूं। आप किस क्षेत्र में रुचि रखते हैं?\n\n• शिक्षा\n• कृषि\n• महिला\n• स्वास्थ्य\n• रोजगार\n• वरिष्ठ नागरिक\n\nअपनी जरूरतें बताएं, मैं आपके लिए सबसे अच्छी योजनाएं खोजूंगा!",
    greetingResponse: "नमस्ते! YojanaHub में आपका स्वागत है। 🙏\n\nमैं आपको सरकारी कल्याणकारी योजनाएं खोजने में मदद कर सकता हूं। आप किस क्षेत्र में रुचि रखते हैं?\n\n• शिक्षा\n• कृषि\n• महिला\n• स्वास्थ्य\n• रोजगार\n• वरिष्ठ नागरिक\n\nकृपया अपनी जरूरतें बताएं।",
    askDomain: "मैं मदद करना चाहूंगा! कृपया बताएं आप किस क्षेत्र में रुचि रखते हैं?\n\n• शिक्षा\n• कृषि\n• महिला\n• स्वास्थ्य\n• रोजगार\n• वरिष्ठ नागरिक",
    contextCleared: "जानकारी मिटा दी गई! अब कौन सा क्षेत्र देखना चाहेंगे?",
    noSchemesAvailable: (domain: string) => `इस समय कोई ${domain} योजना उपलब्ध नहीं है। क्या आप कोई अन्य क्षेत्र देखना चाहेंगे?`,
    schemesFound: (count: number, domain: string) => `यहां सभी **${count} ${domain} योजनाएं** हैं:`,
    schemesMatched: (count: number, domain: string) => `आपकी प्रोफाइल से मिलती **${count} ${domain} योजनाएं** मिलीं:`,
    noMatch: (domain: string) => `आपकी प्रोफाइल से मिलती कोई ${domain} योजना नहीं मिली। कृपया कोई अन्य क्षेत्र आज़माएं।\n\nक्या आप कोई अन्य क्षेत्र देखना चाहेंगे?`,

    askAge: "आपकी उम्र क्या है?",
    askIncome: "आपकी वार्षिक पारिवारिक आय कितनी है?",
    askState: "आप किस राज्य में रहते हैं?",
    askCategory: "आपकी सामाजिक श्रेणी क्या है? (सामान्य, SC, ST, OBC)",
    askGender: "आपका लिंग क्या है?",
    askOccupation: "आपका वर्तमान व्यवसाय क्या है?",
    askEducation: "आपकी शिक्षा का स्तर क्या है?",
    askLand: "क्या आपके पास कृषि भूमि है?",

    savedSchemesTitle: "सहेजी गई योजनाएं",
    schemeSaved: (count: number) => `${count} योजना${count !== 1 ? "एं" : ""} सहेजी गई`,
    noSavedSchemes: "अभी तक कोई योजना सहेजी नहीं गई",
    noSavedDesc: "हमारे AI से चैट करें योजनाएं खोजने के लिए, फिर पसंदीदा सहेजें!",
  },
  ta: {
    appName: "YojanaHub",
    appTagline: "நீங்கள் தகுதியான அரசு திட்டங்களைக் கண்டறியுங்கள் — AI மூலம்.",
    createAccount: "கணக்கை உருவாக்கு",
    startChatting: "அரட்டை தொடங்கு",
    alreadyHaveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    login: "உள்நுழை",

    chat: "அரட்டை",
    savedSchemes: "சேமித்த திட்டங்கள்",
    logout: "வெளியேறு",
    signUp: "பதிவு செய்",
    hi: "வணக்கம்",

    welcomeBack: "மீண்டும் வரவேற்கிறோம்",
    loginSubtitle: "உங்கள் YojanaHub டாஷ்போர்டை அணுக உள்நுழையுங்கள்",
    email: "மின்னஞ்சல்",
    password: "கடவுச்சொல்",
    loggingIn: "உள்நுழைகிறது...",
    invalidCredentials: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்",
    welcomeBackToast: "மீண்டும் வரவேற்கிறோம்!",
    dontHaveAccount: "கணக்கு இல்லையா?",

    createAccountTitle: "கணக்கை உருவாக்கு",
    signupSubtitle: "YojanaHub-ல் சேர்ந்து தகுதியான திட்டங்களைக் கண்டறியுங்கள்",
    fullName: "முழு பெயர்",
    yourName: "உங்கள் பெயர்",
    minPassword: "குறைந்தது 6 எழுத்துகள்",
    creating: "உருவாக்குகிறது...",
    accountCreated: "கணக்கு உருவாக்கப்பட்டது!",
    emailRegistered: "மின்னஞ்சல் ஏற்கனவே பதிவுசெய்யப்பட்டுள்ளது",
    passwordTooShort: "கடவுச்சொல் குறைந்தது 6 எழுத்துகளாக இருக்க வேண்டும்",

    typeMessage: "உங்கள் செய்தியை தட்டச்சு செய்யுங்கள்...",
    reset: "மீட்டமை",
    domain: "துறை",
    age: "வயது",
    income: "வருமானம்",
    state: "மாநிலம்",
    category: "பிரிவு",
    gender: "பாலினம்",
    land: "நிலம்",
    yes: "ஆம்",
    no: "இல்லை",

    welcomeMessage: "வணக்கம்! YojanaHub-க்கு வரவேற்கிறோம். 🙏\n\nஅரசு நலத்திட்டங்களைக் கண்டறிய நான் உதவ முடியும். எந்தத் துறையில் ஆர்வமாக உள்ளீர்கள்?\n\n• கல்வி\n• விவசாயம்\n• பெண்கள்\n• சுகாதாரம்\n• வேலைவாய்ப்பு\n• மூத்த குடிமக்கள்\n\nஉங்கள் தேவைகளைப் பற்றி சொல்லுங்கள்!",
    greetingResponse: "வணக்கம்! YojanaHub-க்கு வரவேற்கிறோம். 🙏\n\nஅரசு நலத்திட்டங்களைக் கண்டறிய நான் உதவ முடியும். எந்தத் துறையில் ஆர்வமாக உள்ளீர்கள்?\n\n• கல்வி\n• விவசாயம்\n• பெண்கள்\n• சுகாதாரம்\n• வேலைவாய்ப்பு\n• மூத்த குடிமக்கள்",
    askDomain: "நான் உதவ விரும்புகிறேன்! எந்தத் துறையில் ஆர்வமாக உள்ளீர்கள்?\n\n• கல்வி\n• விவசாயம்\n• பெண்கள்\n• சுகாதாரம்\n• வேலைவாய்ப்பு\n• மூத்த குடிமக்கள்",
    contextCleared: "தகவல் அழிக்கப்பட்டது! இப்போது எந்தத் துறையை ஆராய விரும்புகிறீர்கள்?",
    noSchemesAvailable: (domain: string) => `தற்போது ${domain} திட்டங்கள் எதுவும் கிடைக்கவில்லை. வேறு துறையை ஆராய விரும்புகிறீர்களா?`,
    schemesFound: (count: number, domain: string) => `இதோ அனைத்து **${count} ${domain} திட்டங்கள்**:`,
    schemesMatched: (count: number, domain: string) => `உங்கள் சுயவிவரத்துடன் பொருந்தும் **${count} ${domain} திட்டங்கள்** கண்டறியப்பட்டன:`,
    noMatch: (domain: string) => `உங்கள் சுயவிவரத்துடன் பொருந்தும் ${domain} திட்டங்கள் எதுவும் கிடைக்கவில்லை.\n\nவேறு துறையை ஆராய விரும்புகிறீர்களா?`,

    askAge: "உங்கள் வயது என்ன?",
    askIncome: "உங்கள் ஆண்டு குடும்ப வருமானம் எவ்வளவு?",
    askState: "நீங்கள் எந்த மாநிலத்தில் வசிக்கிறீர்கள்?",
    askCategory: "உங்கள் சமூகப் பிரிவு என்ன? (பொது, SC, ST, OBC)",
    askGender: "உங்கள் பாலினம் என்ன?",
    askOccupation: "உங்கள் தற்போதைய தொழில் என்ன?",
    askEducation: "உங்கள் கல்வி நிலை என்ன?",
    askLand: "உங்களிடம் விவசாய நிலம் உள்ளதா?",

    savedSchemesTitle: "சேமித்த திட்டங்கள்",
    schemeSaved: (count: number) => `${count} திட்டம்${count !== 1 ? "கள்" : ""} சேமிக்கப்பட்டது`,
    noSavedSchemes: "இன்னும் திட்டங்கள் சேமிக்கப்படவில்லை",
    noSavedDesc: "திட்டங்களைக் கண்டறிய எங்கள் AI-உடன் அரட்டை அடியுங்கள், பிறகு பிடித்தவற்றை சேமியுங்கள்!",
  },
  te: {
    appName: "YojanaHub",
    appTagline: "మీరు అర్హత ఉన్న ప్రభుత్వ పథకాలను కనుగొనండి — AI ద్వారా.",
    createAccount: "ఖాతా సృష్టించు",
    startChatting: "చాట్ ప్రారంభించు",
    alreadyHaveAccount: "ఇప్పటికే ఖాతా ఉందా?",
    login: "లాగిన్",

    chat: "చాట్",
    savedSchemes: "సేవ్ చేసిన పథకాలు",
    logout: "లాగ్అవుట్",
    signUp: "సైన్ అప్",
    hi: "హలో",

    welcomeBack: "తిరిగి స్వాగతం",
    loginSubtitle: "మీ YojanaHub డాష్‌బోర్డ్‌ను యాక్సెస్ చేయడానికి లాగిన్ చేయండి",
    email: "ఈమెయిల్",
    password: "పాస్‌వర్డ్",
    loggingIn: "లాగిన్ అవుతోంది...",
    invalidCredentials: "చెల్లని ఈమెయిల్ లేదా పాస్‌వర్డ్",
    welcomeBackToast: "తిరిగి స్వాగతం!",
    dontHaveAccount: "ఖాతా లేదా?",

    createAccountTitle: "ఖాతా సృష్టించు",
    signupSubtitle: "YojanaHub లో చేరి మీకు అర్హత ఉన్న పథకాలను కనుగొనండి",
    fullName: "పూర్తి పేరు",
    yourName: "మీ పేరు",
    minPassword: "కనీసం 6 అక్షరాలు",
    creating: "సృష్టిస్తోంది...",
    accountCreated: "ఖాతా సృష్టించబడింది!",
    emailRegistered: "ఈమెయిల్ ఇప్పటికే నమోదు చేయబడింది",
    passwordTooShort: "పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి",

    typeMessage: "మీ సందేశాన్ని టైప్ చేయండి...",
    reset: "రీసెట్",
    domain: "రంగం",
    age: "వయస్సు",
    income: "ఆదాయం",
    state: "రాష్ట్రం",
    category: "వర్గం",
    gender: "లింగం",
    land: "భూమి",
    yes: "అవును",
    no: "కాదు",

    welcomeMessage: "హలో! YojanaHub కు స్వాగతం. 🙏\n\nప్రభుత్వ సంక్షేమ పథకాలను కనుగొనడంలో నేను మీకు సహాయం చేయగలను. మీకు ఏ రంగంలో ఆసక్తి ఉంది?\n\n• విద్య\n• వ్యవసాయం\n• మహిళలు\n• ఆరోగ్యం\n• ఉపాధి\n• సీనియర్ సిటిజన్\n\nమీ అవసరాలను చెప్పండి!",
    greetingResponse: "హలో! YojanaHub కు స్వాగతం. 🙏\n\nప్రభుత్వ సంక్షేమ పథకాలను కనుగొనడంలో నేను మీకు సహాయం చేయగలను. మీకు ఏ రంగంలో ఆసక్తి ఉంది?\n\n• విద్య\n• వ్యవసాయం\n• మహిళలు\n• ఆరోగ్యం\n• ఉపాధి\n• సీనియర్ సిటిజన్",
    askDomain: "నేను సహాయం చేయాలనుకుంటున్నాను! మీకు ఏ రంగంలో ఆసక్తి ఉంది?\n\n• విద్య\n• వ్యవసాయం\n• మహిళలు\n• ఆరోగ్యం\n• ఉపాధి\n• సీనియర్ సిటిజన్",
    contextCleared: "సమాచారం తొలగించబడింది! ఇప్పుడు ఏ రంగాన్ని అన్వేషించాలనుకుంటున్నారు?",
    noSchemesAvailable: (domain: string) => `ప్రస్తుతం ${domain} పథకాలు అందుబాటులో లేవు. మరొక రంగాన్ని అన్వేషించాలనుకుంటున్నారా?`,
    schemesFound: (count: number, domain: string) => `ఇవి అన్ని **${count} ${domain} పథకాలు**:`,
    schemesMatched: (count: number, domain: string) => `మీ ప్రొఫైల్‌తో సరిపోలే **${count} ${domain} పథకాలు** కనుగొనబడ్డాయి:`,
    noMatch: (domain: string) => `మీ ప్రొఫైల్‌తో సరిపోలే ${domain} పథకాలు కనుగొనబడలేదు.\n\nమరొక రంగాన్ని అన్వేషించాలనుకుంటున్నారా?`,

    askAge: "మీ వయస్సు ఎంత?",
    askIncome: "మీ వార్షిక కుటుంబ ఆదాయం ఎంత?",
    askState: "మీరు ఏ రాష్ట్రంలో నివసిస్తున్నారు?",
    askCategory: "మీ సామాజిక వర్గం ఏమిటి? (జనరల్, SC, ST, OBC)",
    askGender: "మీ లింగం ఏమిటి?",
    askOccupation: "మీ ప్రస్తుత వృత్తి ఏమిటి?",
    askEducation: "మీ విద్యా స్థాయి ఏమిటి?",
    askLand: "మీకు వ్యవసాయ భూమి ఉందా?",

    savedSchemesTitle: "సేవ్ చేసిన పథకాలు",
    schemeSaved: (count: number) => `${count} పథకం${count !== 1 ? "లు" : ""} సేవ్ చేయబడ్డాయి`,
    noSavedSchemes: "ఇంకా పథకాలు సేవ్ చేయబడలేదు",
    noSavedDesc: "పథకాలను కనుగొనడానికి మా AI తో చాట్ చేయండి, తర్వాత ఇష్టమైనవి సేవ్ చేయండి!",
  },
} as const;

export type Translations = typeof translations.en;

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    const stored = localStorage.getItem("schemeflow_lang");
    return (stored as Language) || "en";
  });

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("schemeflow_lang", newLang);
  };

  const t = translations[lang] as Translations;

  return (
    <I18nContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
