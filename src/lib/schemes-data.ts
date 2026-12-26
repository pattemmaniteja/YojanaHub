export interface Scheme {
  id: string;
  scheme_name: string;
  domain: string;
  eligibility: {
    min_age?: number;
    max_age?: number;
    max_income?: number;
    gender?: string;
    category?: string[];
    states?: string[];
    occupation?: string[];
    education_level?: string[];
    land_required?: boolean;
  };
  benefits: string;
  documents: string[];
  steps: string[];
  official_link: string;
}

export const schemesData: Scheme[] = [
  // Education
  {
    id: "edu-1",
    scheme_name: "Post-Matric Scholarship for SC Students",
    domain: "Education",
    eligibility: { min_age: 16, max_age: 35, max_income: 250000, category: ["SC"] },
    benefits: "Full tuition fee waiver, monthly stipend of ₹1,000-₹3,000, book allowance",
    documents: ["Caste Certificate", "Income Certificate", "Previous Marksheet", "Aadhaar Card", "Bank Passbook"],
    steps: ["Visit National Scholarship Portal", "Register with valid email and mobile", "Fill application form", "Upload documents", "Submit and track status"],
    official_link: "https://scholarships.gov.in"
  },
  {
    id: "edu-2",
    scheme_name: "Central Sector Scholarship for College Students",
    domain: "Education",
    eligibility: { min_age: 17, max_age: 25, max_income: 800000 },
    benefits: "₹10,000-₹20,000 per annum for graduation, ₹20,000 for post-graduation",
    documents: ["Class 12 Marksheet", "Income Certificate", "Aadhaar Card", "Bank Account Details", "College Admission Proof"],
    steps: ["Apply on National Scholarship Portal", "Fill academic and personal details", "Upload required documents", "Verify through institute", "Receive scholarship to bank account"],
    official_link: "https://scholarships.gov.in"
  },
  {
    id: "edu-3",
    scheme_name: "PM Vidyalakshmi Education Loan",
    domain: "Education",
    eligibility: { min_age: 18, max_age: 35, max_income: 450000 },
    benefits: "Education loan up to ₹10 lakh with interest subsidy, no collateral required",
    documents: ["Admission Letter", "Income Certificate", "Aadhaar Card", "Academic Records", "Bank Statements"],
    steps: ["Register on Vidyalakshmi portal", "Search and compare loan offers", "Apply to selected banks", "Submit documents to bank", "Loan disbursed to institution"],
    official_link: "https://www.vidyalakshmi.co.in"
  },
  // Agriculture
  {
    id: "agri-1",
    scheme_name: "PM-KISAN Samman Nidhi",
    domain: "Agriculture",
    eligibility: { min_age: 18, max_income: 600000, land_required: true },
    benefits: "₹6,000 per year in 3 installments of ₹2,000 directly to bank account",
    documents: ["Aadhaar Card", "Land Records", "Bank Account Details", "State Domicile Certificate"],
    steps: ["Visit PM-KISAN official portal", "Click on New Farmer Registration", "Enter Aadhaar and state details", "Fill land and bank details", "Submit and verify through local authority"],
    official_link: "https://pmkisan.gov.in"
  },
  {
    id: "agri-2",
    scheme_name: "Pradhan Mantri Fasal Bima Yojana",
    domain: "Agriculture",
    eligibility: { min_age: 18, land_required: true },
    benefits: "Crop insurance coverage at 2% premium for Kharif, 1.5% for Rabi crops",
    documents: ["Land Records", "Aadhaar Card", "Bank Account", "Sowing Certificate", "Previous Season Records"],
    steps: ["Contact nearest bank branch or CSC", "Fill crop insurance application", "Pay nominal premium", "Get insurance certificate", "Claim in case of crop loss"],
    official_link: "https://pmfby.gov.in"
  },
  {
    id: "agri-3",
    scheme_name: "Kisan Credit Card Scheme",
    domain: "Agriculture",
    eligibility: { min_age: 18, max_age: 75, land_required: true },
    benefits: "Short-term credit up to ₹3 lakh at 4% interest rate with timely repayment",
    documents: ["Land Records", "Aadhaar Card", "PAN Card", "Passport Photo", "Bank Account Details"],
    steps: ["Visit nearest bank branch", "Submit KCC application form", "Provide land documents", "Bank verification", "KCC issued within 14 days"],
    official_link: "https://www.pmkisan.gov.in/KCC"
  },
  // Women
  {
    id: "women-1",
    scheme_name: "Beti Bachao Beti Padhao",
    domain: "Women",
    eligibility: { gender: "Female", max_age: 10 },
    benefits: "Financial support for girl child education, awareness campaigns, institutional support",
    documents: ["Birth Certificate", "Aadhaar Card", "Parent ID Proof", "Bank Account Details"],
    steps: ["Visit nearest Anganwadi or bank", "Open Sukanya Samriddhi Account", "Submit required documents", "Start regular deposits", "Avail benefits for education"],
    official_link: "https://wcd.nic.in/bbbp-schemes"
  },
  {
    id: "women-2",
    scheme_name: "Mahila Shakti Kendra",
    domain: "Women",
    eligibility: { gender: "Female", min_age: 18 },
    benefits: "Skill development, employment, digital literacy, health and nutrition support",
    documents: ["Aadhaar Card", "Address Proof", "Income Certificate", "Photograph"],
    steps: ["Contact nearest Mahila Shakti Kendra", "Register for available programs", "Attend training sessions", "Receive certification", "Access employment support"],
    official_link: "https://wcd.nic.in"
  },
  {
    id: "women-3",
    scheme_name: "Pradhan Mantri Matru Vandana Yojana",
    domain: "Women",
    eligibility: { gender: "Female", min_age: 19, max_age: 45, max_income: 800000 },
    benefits: "₹5,000 cash incentive for first live birth in three installments",
    documents: ["Aadhaar Card", "Bank Passbook", "MCP Card", "Pregnancy Proof", "ID Proof"],
    steps: ["Register at nearest Anganwadi Centre", "Fill PMMVY form", "Submit pregnancy documents", "Receive first installment", "Complete conditions for remaining installments"],
    official_link: "https://pmmvy.wcd.gov.in"
  },
  // Health
  {
    id: "health-1",
    scheme_name: "Ayushman Bharat - PM Jan Arogya Yojana",
    domain: "Health",
    eligibility: { max_income: 300000 },
    benefits: "Health insurance cover of ₹5 lakh per family per year for secondary and tertiary care",
    documents: ["Aadhaar Card", "Ration Card", "Income Certificate", "Family Details"],
    steps: ["Check eligibility on mera.pmjay.gov.in", "Visit nearest CSC or empanelled hospital", "Verify identity with Aadhaar", "Get Ayushman card", "Avail free treatment at empanelled hospitals"],
    official_link: "https://pmjay.gov.in"
  },
  {
    id: "health-2",
    scheme_name: "Janani Suraksha Yojana",
    domain: "Health",
    eligibility: { gender: "Female", min_age: 19, max_age: 45, max_income: 500000 },
    benefits: "₹1,400 (rural) / ₹1,000 (urban) cash assistance for institutional delivery",
    documents: ["Aadhaar Card", "BPL Card", "MCH Card", "Bank Account", "JSY Card"],
    steps: ["Register at nearest health centre during pregnancy", "Complete required ANC check-ups", "Deliver at government or accredited hospital", "Submit documents post delivery", "Receive cash benefit in bank account"],
    official_link: "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=309"
  },
  // Employment
  {
    id: "emp-1",
    scheme_name: "PM Mudra Yojana",
    domain: "Employment",
    eligibility: { min_age: 18 },
    benefits: "Loans up to ₹10 lakh: Shishu (₹50K), Kishore (₹5L), Tarun (₹10L) for business",
    documents: ["Aadhaar Card", "PAN Card", "Business Plan", "Address Proof", "Photographs"],
    steps: ["Visit any bank or NBFC", "Select Mudra loan category", "Submit application with business plan", "Bank processes application", "Loan sanctioned and disbursed"],
    official_link: "https://www.mudra.org.in"
  },
  {
    id: "emp-2",
    scheme_name: "PM Kaushal Vikas Yojana (PMKVY)",
    domain: "Employment",
    eligibility: { min_age: 15, max_age: 45 },
    benefits: "Free skill training, certification, placement support, ₹8,000 reward on certification",
    documents: ["Aadhaar Card", "Bank Account", "Education Certificate", "Photograph"],
    steps: ["Find nearest PMKVY training centre", "Enrol for desired skill course", "Complete training hours", "Pass assessment", "Receive certificate and placement support"],
    official_link: "https://pmkvyofficial.org"
  },
  {
    id: "emp-3",
    scheme_name: "MGNREGA - Mahatma Gandhi Employment Guarantee",
    domain: "Employment",
    eligibility: { min_age: 18 },
    benefits: "100 days guaranteed wage employment per household per year, ₹250-350/day",
    documents: ["Aadhaar Card", "Job Card", "Bank Account", "Photograph", "Address Proof"],
    steps: ["Apply for Job Card at Gram Panchayat", "Submit written application for work", "Receive dated receipt", "Report to allocated work site", "Receive wages in bank within 15 days"],
    official_link: "https://nrega.nic.in"
  },
  // Senior Citizen
  {
    id: "senior-1",
    scheme_name: "Indira Gandhi National Old Age Pension Scheme",
    domain: "Senior Citizen",
    eligibility: { min_age: 60, max_income: 200000 },
    benefits: "Monthly pension of ₹200 (60-79 years), ₹500 (80+ years) from Central Govt + State contribution",
    documents: ["Aadhaar Card", "Age Proof", "BPL Certificate", "Bank Account", "Photograph"],
    steps: ["Visit nearest Gram Panchayat or Municipal office", "Fill pension application form", "Submit age and income documents", "Verification by local authority", "Pension credited monthly to bank"],
    official_link: "https://nsap.nic.in"
  },
  {
    id: "senior-2",
    scheme_name: "Pradhan Mantri Vaya Vandana Yojana",
    domain: "Senior Citizen",
    eligibility: { min_age: 60 },
    benefits: "Guaranteed pension with 7.4% annual return, invest ₹1.5 lakh to ₹15 lakh",
    documents: ["Aadhaar Card", "PAN Card", "Age Proof", "Bank Account", "Photograph"],
    steps: ["Visit LIC office or apply online", "Choose pension mode (monthly/quarterly/yearly)", "Make lump sum investment", "Submit KYC documents", "Receive regular pension"],
    official_link: "https://www.licindia.in"
  },
  {
    id: "senior-3",
    scheme_name: "Rashtriya Vayoshri Yojana",
    domain: "Senior Citizen",
    eligibility: { min_age: 60, max_income: 200000 },
    benefits: "Free physical aids and assisted devices (walking sticks, spectacles, hearing aids)",
    documents: ["Aadhaar Card", "Age Proof", "BPL Certificate", "Medical Certificate", "Photograph"],
    steps: ["Contact District Social Welfare Office", "Register for distribution camp", "Attend medical assessment camp", "Receive prescribed aids", "Follow-up maintenance support"],
    official_link: "https://www.alimco.in/RVY.aspx"
  }
];
