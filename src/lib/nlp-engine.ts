import { schemesData, type Scheme } from "./schemes-data";
import type { Translations } from "./i18n";

export type Domain = "Education" | "Agriculture" | "Women" | "Health" | "Employment" | "Senior Citizen";

export interface UserContext {
  domain: Domain | null;
  age: number | null;
  income: number | null;
  state: string | null;
  category: string | null;
  gender: string | null;
  occupation: string | null;
  education_level: string | null;
  has_land: boolean | null;
  collected_fields: string[];
}

export interface ChatResponse {
  message: string;
  schemes: Scheme[];
  newContext: UserContext;
}

const DOMAIN_KEYWORDS: Record<Domain, string[]> = {
  Education: ["education", "scholarship", "study", "college", "school", "university", "student", "exam", "degree", "course", "tuition", "learn", "academic", "शिक्षा", "छात्रवृत्ति", "कॉलेज", "स्कूल", "கல்வி", "உதவித்தொகை", "கல்லூரி", "பள்ளி", "విద్య", "స్కాలర్‌షిప్", "కాలేజీ", "పాఠశాల"],
  Agriculture: ["agriculture", "farming", "farmer", "crop", "kisan", "land", "harvest", "seed", "irrigation", "pesticide", "farm", "कृषि", "खेती", "किसान", "फसल", "விவசாயம்", "விவசாயி", "பயிர்", "వ్యవసాయం", "రైతు", "పంట"],
  Women: ["women", "woman", "girl", "female", "mahila", "lady", "mother", "maternity", "pregnancy", "beti", "महिला", "लड़की", "बेटी", "பெண்", "பெண்கள்", "மகளிர்", "మహిళ", "ఆడపిల్ల"],
  Health: ["health", "hospital", "medical", "medicine", "doctor", "treatment", "disease", "insurance", "ayushman", "clinic", "स्वास्थ्य", "अस्पताल", "चिकित्सा", "சுகாதாரம்", "மருத்துவமனை", "ఆరోగ్యం", "ఆసుపత్రి"],
  Employment: ["employment", "job", "work", "skill", "business", "loan", "startup", "career", "training", "mudra", "self-employed", "unemployed", "nrega", "रोजगार", "नौकरी", "कौशल", "வேலைவாய்ப்பு", "வேலை", "ఉపాధి", "ఉద్యోగం"],
  "Senior Citizen": ["senior", "old age", "pension", "elderly", "vayoshri", "retired", "retirement", "60 years", "70 years", "80 years", "वरिष्ठ", "पेंशन", "बुजुर्ग", "மூத்த குடிமக்கள்", "ஓய்வூதியம்", "సీనియర్", "పెన్షన్"],
};

const DOMAIN_REQUIRED_FIELDS: Record<Domain, string[]> = {
  Education: ["age", "state", "income", "category"],
  Agriculture: ["age", "state", "income", "has_land"],
  Women: ["age", "state", "income", "category", "occupation"],
  Health: ["age", "state", "income"],
  Employment: ["age", "state"],
  "Senior Citizen": ["age", "state", "income"],
};

const INDIAN_STATES = [
  "andhra pradesh", "arunachal pradesh", "assam", "bihar", "chhattisgarh",
  "goa", "gujarat", "haryana", "himachal pradesh", "jharkhand", "karnataka",
  "kerala", "madhya pradesh", "maharashtra", "manipur", "meghalaya", "mizoram",
  "nagaland", "odisha", "punjab", "rajasthan", "sikkim", "tamil nadu",
  "telangana", "tripura", "uttar pradesh", "uttarakhand", "west bengal",
  "delhi", "jammu and kashmir", "ladakh", "chandigarh", "puducherry",
  "andaman and nicobar", "dadra and nagar haveli", "daman and diu", "lakshadweep",
];

export function createEmptyContext(): UserContext {
  return {
    domain: null, age: null, income: null, state: null,
    category: null, gender: null, occupation: null,
    education_level: null, has_land: null, collected_fields: [],
  };
}

function detectDomain(message: string): Domain | null {
  const lower = message.toLowerCase();
  let bestDomain: Domain | null = null;
  let bestScore = 0;
  for (const [domain, keywords] of Object.entries(DOMAIN_KEYWORDS)) {
    const score = keywords.filter(k => lower.includes(k)).length;
    if (score > bestScore) {
      bestScore = score;
      bestDomain = domain as Domain;
    }
  }
  return bestScore > 0 ? bestDomain : null;
}

function extractAge(message: string): number | null {
  const patterns = [
    /(?:i am|i'm|my age is|age[:\s]*)\s*(\d{1,3})/i,
    /(\d{1,3})\s*(?:years?\s*old|yrs?\s*old|yo\b)/i,
    /\b(\d{1,3})\b/,
  ];
  for (const p of patterns) {
    const m = message.match(p);
    if (m) {
      const age = parseInt(m[1]);
      if (age >= 1 && age <= 120) return age;
    }
  }
  return null;
}

function extractIncome(message: string): number | null {
  const lower = message.toLowerCase().replace(/,/g, "");
  const lakhMatch = lower.match(/(\d+\.?\d*)\s*(?:lakh|lac|lakhs)/);
  if (lakhMatch) return parseFloat(lakhMatch[1]) * 100000;
  const croreMatch = lower.match(/(\d+\.?\d*)\s*(?:crore|cr)/);
  if (croreMatch) return parseFloat(croreMatch[1]) * 10000000;
  const kMatch = lower.match(/(\d+\.?\d*)\s*(?:k\b|thousand)/);
  if (kMatch) return parseFloat(kMatch[1]) * 1000;
  const numMatch = lower.match(/(?:income|salary|earning|earn)[:\s]*(?:rs\.?\s*)?(\d{4,})/);
  if (numMatch) return parseInt(numMatch[1]);
  const plainNum = lower.match(/(?:rs\.?\s*)?(\d{5,})/);
  if (plainNum) return parseInt(plainNum[1]);
  return null;
}

function extractState(message: string): string | null {
  const lower = message.toLowerCase();
  for (const state of INDIAN_STATES) {
    if (lower.includes(state)) return state.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
  }
  return null;
}

function extractCategory(message: string): string | null {
  const lower = message.toLowerCase();
  if (/\bsc\b|scheduled caste/.test(lower)) return "SC";
  if (/\bst\b|scheduled tribe/.test(lower)) return "ST";
  if (/\bobc\b|other backward/.test(lower)) return "OBC";
  if (/\bgeneral\b|unreserved/.test(lower)) return "General";
  return null;
}

function extractGender(message: string): string | null {
  const lower = message.toLowerCase();
  if (/\b(female|woman|girl|she|her|mahila)\b/.test(lower)) return "Female";
  if (/\b(male|man|boy|he|his)\b/.test(lower)) return "Male";
  return null;
}

function extractLand(message: string): boolean | null {
  const lower = message.toLowerCase();
  if (/\b(yes|have land|own land|have farm|i have|got land|हां|हाँ|ஆம்|అవును)\b/.test(lower)) return true;
  if (/\b(no land|don't have|no farm|don't own|नहीं|இல்லை|కాదు)\b/.test(lower)) return false;
  return null;
}

function extractAllFields(message: string, ctx: UserContext): UserContext {
  const newCtx = { ...ctx, collected_fields: [...ctx.collected_fields] };

  if (!ctx.age) {
    const age = extractAge(message);
    if (age) { newCtx.age = age; newCtx.collected_fields.push("age"); }
  }
  if (!ctx.income) {
    const income = extractIncome(message);
    if (income) { newCtx.income = income; newCtx.collected_fields.push("income"); }
  }
  if (!ctx.state) {
    const state = extractState(message);
    if (state) { newCtx.state = state; newCtx.collected_fields.push("state"); }
  }
  if (!ctx.category) {
    const cat = extractCategory(message);
    if (cat) { newCtx.category = cat; newCtx.collected_fields.push("category"); }
  }
  if (!ctx.gender) {
    const g = extractGender(message);
    if (g) { newCtx.gender = g; newCtx.collected_fields.push("gender"); }
  }
  if (ctx.has_land === null) {
    const land = extractLand(message);
    if (land !== null) { newCtx.has_land = land; newCtx.collected_fields.push("has_land"); }
  }
  return newCtx;
}

function filterSchemes(ctx: UserContext): Scheme[] {
  if (!ctx.domain) return [];
  return schemesData.filter(s => {
    if (s.domain !== ctx.domain) return false;
    const e = s.eligibility;
    if (ctx.age !== null) {
      if (e.min_age && ctx.age < e.min_age) return false;
      if (e.max_age && ctx.age > e.max_age) return false;
    }
    if (ctx.income !== null && e.max_income && ctx.income > e.max_income) return false;
    if (ctx.category && e.category && !e.category.includes(ctx.category)) return false;
    if (ctx.gender && e.gender && e.gender !== ctx.gender) return false;
    if (e.land_required && ctx.has_land === false) return false;
    return true;
  });
}

function isGreeting(message: string): boolean {
  return /^(hi|hello|hey|good morning|good evening|good afternoon|namaste|greetings|नमस्ते|வணக்கம்|హలో)\b/i.test(message.trim());
}

function isDirectSchemeRequest(message: string): boolean {
  return /\b(give|show|list|tell|get|find|what are|display|दिखाओ|बताओ|காட்டு|చూపించు)\b.*\b(scheme|schemes|योजना|योजनाएं|திட்டம்|திட்டங்கள்|పథకం|పథకాలు)\b/i.test(message) ||
         /\b(scheme|schemes|योजना|योजनाएं|திட்டம்|திட்டங்கள்|పథకం|పథకాలు)\b.*\b(give|show|list|tell|get|find|display|दिखाओ|बताओ|காட்டு|చూపించు)\b/i.test(message);
}

function getFieldQuestion(field: string, t: Translations): string {
  const map: Record<string, string> = {
    age: t.askAge,
    income: t.askIncome,
    state: t.askState,
    category: t.askCategory,
    gender: t.askGender,
    occupation: t.askOccupation,
    education_level: t.askEducation,
    has_land: t.askLand,
  };
  return map[field] || t.askAge;
}

export function processMessage(message: string, context: UserContext, t: Translations): ChatResponse {
  if (isGreeting(message) && !context.domain) {
    return {
      message: t.greetingResponse,
      schemes: [],
      newContext: context,
    };
  }

  let ctx = extractAllFields(message, context);

  const detectedDomain = detectDomain(message);
  if (detectedDomain && detectedDomain !== ctx.domain) {
    ctx = extractAllFields(message, createEmptyContext());
    ctx.domain = detectedDomain;
  } else if (!ctx.domain && detectedDomain) {
    ctx.domain = detectedDomain;
  }

  if (!ctx.domain) {
    return {
      message: t.askDomain,
      schemes: [],
      newContext: ctx,
    };
  }

  if (isDirectSchemeRequest(message)) {
    const allDomainSchemes = schemesData.filter(s => s.domain === ctx.domain);
    if (allDomainSchemes.length === 0) {
      return {
        message: t.noSchemesAvailable(ctx.domain),
        schemes: [],
        newContext: ctx,
      };
    }
    return {
      message: t.schemesFound(allDomainSchemes.length, ctx.domain),
      schemes: allDomainSchemes,
      newContext: ctx,
    };
  }

  const required = DOMAIN_REQUIRED_FIELDS[ctx.domain];
  const missing = required.filter(f => {
    if (f === "has_land") return ctx.has_land === null;
    return (ctx as any)[f] === null;
  });

  if (missing.length > 0) {
    const nextField = missing[0];
    return {
      message: getFieldQuestion(nextField, t),
      schemes: [],
      newContext: ctx,
    };
  }

  const eligible = filterSchemes(ctx);
  if (eligible.length === 0) {
    return {
      message: t.noMatch(ctx.domain),
      schemes: [],
      newContext: ctx,
    };
  }

  return {
    message: t.schemesMatched(eligible.length, ctx.domain),
    schemes: eligible,
    newContext: ctx,
  };
}
