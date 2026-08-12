import { ClinicInfo, FAQItem } from '../types';

export const CLINIC_INFO: ClinicInfo = {
  name: "Grange Veterinary Surgery",
  brandSub: "vetsurgery",
  tagline: "We care for your pets",
  phone: "0738562333",
  phoneFormatted: "07 3856 2333",
  email: "info@grangevet.com.au",
  address: "12 Days Road, Grange, QLD 4051",
  locationArea: "Brisbane's inner northside",
  yearEstablished: 1987,
  vets: [
    "Dr Paul MacGinley (Practice Owner & Chief Veterinary Surgeon)",
    "Dr Leanne Litzow (Practice Owner & Chief Veterinary Surgeon)",
    "Dr Tina Miller (Veterinarian)"
  ],
  hours: {
    weekdays: "Monday to Friday 8:00 AM – 5:00 PM",
    saturday: "Saturday 8:00 AM – 12:00 PM",
    sunday: "Closed Sundays"
  },
  emergencies: {
    afterHoursPrimary: "0419 787 922 (emergencies only)",
    afterHoursSecondary: "3359 0777"
  },
  suburbsServiced: [
    "Wilston",
    "Windsor",
    "Newmarket",
    "Alderley",
    "Albion",
    "Lutwyche",
    "Kedron",
    "Enoggera",
    "Herston",
    "Kelvin Grove",
    "Stafford",
    "Gordon Park",
    "Ashgrove",
    "Gaythorne",
    "Bowen Hills"
  ]
};

export const FAQ_DATABASE: FAQItem[] = [
  {
    id: 1,
    category: 'Services',
    question: "What services does Grange Veterinary Surgery offer?",
    answer: "We offer full veterinary services and pet care for dogs, cats, birds, and other exotic pets, covering healthcare, surgical procedures, and general wellbeing services.",
    keywords: ["services", "offer", "care", "dogs", "cats", "birds", "exotic", "healthcare", "surgery", "wellbeing"]
  },
  {
    id: 2,
    category: 'Services',
    question: "Do you treat pets other than cats and dogs?",
    answer: "Yes — while dogs and cats are our main focus, we also treat birds and other exotic pets.",
    keywords: ["other pets", "birds", "exotic", "reptiles", "pocket pets", "cats", "dogs"]
  },
  {
    id: 3,
    category: 'Contact & Hours',
    question: "How do I book an appointment?",
    answer: "Appointments are booked by phone. Please call us directly on 07 3856 2333 during our opening hours.",
    keywords: ["book", "appointment", "schedule", "phone", "call", "reserve", "consultation"]
  },
  {
    id: 4,
    category: 'Contact & Hours',
    question: "What are your opening hours?",
    answer: "Our opening hours are Monday to Friday 8:00 AM–5:00 PM, Saturday 8:00 AM–12:00 PM, and closed on Sundays.",
    keywords: ["hours", "opening", "open", "weekend", "saturday", "sunday", "times"]
  },
  {
    id: 5,
    category: 'Contact & Hours',
    question: "Where are you located?",
    answer: "We are located at 12 Days Road, Grange, QLD 4051, on Brisbane's inner northside.",
    keywords: ["located", "address", "where", "location", "find us", "map", "grange", "brisbane"]
  },
  {
    id: 6,
    category: 'Contact & Hours',
    question: "What suburbs do you service?",
    answer: "We service Wilston, Windsor, Newmarket, Alderley, Albion, Lutwyche, Kedron, Enoggera, Herston, Kelvin Grove, Stafford, Gordon Park, Ashgrove, Gaythorne, and Bowen Hills — though pets from any area of Brisbane are always welcome!",
    keywords: ["suburbs", "service area", "location", "wilston", "windsor", "newmarket", "alderley", "albion", "lutwyche", "kedron", "enoggera", "herston", "stafford", "ashgrove"]
  },
  {
    id: 7,
    category: 'Contact & Hours',
    question: "Do you offer emergency care?",
    answer: "Yes, we provide emergency procedures during clinic hours. For after-hours emergencies, please contact 0419 787 922 (emergencies only) or 3359 0777.",
    keywords: ["emergency", "after hours", "urgent", "critical", "0419 787 922", "3359 0777"]
  },
  {
    id: 8,
    category: 'Services',
    question: "Do you offer house calls?",
    answer: "Yes, we are happy to perform house calls and home visits for your convenience and peace of mind.",
    keywords: ["house calls", "home visits", "vet visit home", "mobile"]
  },
  {
    id: 9,
    category: 'General',
    question: "Who are the vets at the clinic?",
    answer: "Our practice owners and chief veterinary surgeons are Dr Paul MacGinley and Dr Leanne Litzow, who established the clinic at its current location and work full-time here. Dr Tina Miller is also an integral part of our veterinary team.",
    keywords: ["vets", "doctors", "paul macginley", "leanne litzow", "tina miller", "surgeons", "staff", "team"]
  },
  {
    id: 10,
    category: 'General',
    question: "How long has the clinic been operating?",
    answer: "Grange Veterinary Surgery has been operating since 1987 at the exact same location on 12 Days Road, Grange.",
    keywords: ["operating", "how long", "history", "established", "1987", "years"]
  },
  {
    id: 11,
    category: 'Services',
    question: "Do you offer vaccinations?",
    answer: "Yes, we provide both cat vaccination and dog vaccination services tailored to your pet's life stage.",
    keywords: ["vaccinations", "vaccine", "booster", "shots", "cat vaccination", "dog vaccination"]
  },
  {
    id: 12,
    category: 'Pet Care',
    question: "Do you offer flea and tick control?",
    answer: "Yes, flea and tick control products are available at the clinic, along with personalized flea and paralysis tick prevention advice.",
    keywords: ["flea", "tick", "paralysis tick", "control", "prevention", "tablets", "spot on"]
  },
  {
    id: 13,
    category: 'Pet Care',
    question: "Do you treat intestinal worms and heartworm?",
    answer: "Yes, we provide effective intestinal worm treatments and comprehensive heartworm prevention options.",
    keywords: ["worms", "intestinal worms", "heartworm", "deworming", "prevention"]
  },
  {
    id: 14,
    category: 'Services',
    question: "Do you offer microchipping?",
    answer: "Yes, we provide microchipping services for pets to ensure safe identification.",
    keywords: ["microchip", "microchipping", "id", "identification", "registration"]
  },
  {
    id: 15,
    category: 'Surgical',
    question: "Do you offer dental care?",
    answer: "Yes, we offer both general dental check-ups / cleaning and dental surgical procedures.",
    keywords: ["dental", "teeth", "dentistry", "cleaning", "dental surgery", "breath"]
  },
  {
    id: 16,
    category: 'Services',
    question: "Do you offer radiography (x-rays)?",
    answer: "Yes, we have on-site radiography (x-ray) capabilities for fast diagnostic imaging.",
    keywords: ["radiography", "x-ray", "xrays", "imaging", "diagnostics"]
  },
  {
    id: 17,
    category: 'Services',
    question: "Do you handle specialist referrals and clinical pathology?",
    answer: "Yes, we handle both specialist referrals to expert veterinary consultants and in-house/laboratory clinical pathology (lab work).",
    keywords: ["specialist", "referrals", "pathology", "blood work", "lab work", "testing"]
  },
  {
    id: 18,
    category: 'Surgical',
    question: "What surgical services do you provide?",
    answer: "We provide desexing, orthopaedic surgery, soft tissue surgery, ophthalmic (eye) surgery, dental surgery, emergency surgical procedures, and mite-related treatments.",
    keywords: ["surgical", "surgery", "desexing", "spay", "neuter", "orthopaedic", "soft tissue", "eye", "ophthalmic"]
  },
  {
    id: 19,
    category: 'Pet Care',
    question: "Do you offer grooming and nail clipping?",
    answer: "Yes, washing and grooming services as well as nail clipping are available for your pets.",
    keywords: ["grooming", "wash", "washing", "nail clipping", "claws", "coat"]
  },
  {
    id: 20,
    category: 'Pet Care',
    question: "Do you offer boarding, behavioural, or nutritional advice?",
    answer: "Yes, we provide professional boarding advice, behavioural advice, and nutritional advice for both dogs and cats.",
    keywords: ["boarding", "behavioural", "behavior", "nutritional", "food", "diet", "advice"]
  },
  {
    id: 21,
    category: 'Policies',
    question: "Is pet insurance accepted?",
    answer: "We can provide general advice on choosing pet insurance and helping you find a policy that suits your pet. [NOTE: Source site states we 'accept claims from all pet insurers' — please confirm directly with our clinic staff before finalizing policy details].",
    keywords: ["insurance", "pet insurance", "claims", "rebate", "policy"]
  },
  {
    id: 22,
    category: 'Policies',
    question: "What payment methods do you accept?",
    answer: "Payment options can be confirmed directly with our reception team by phone on 07 3856 2333. [NOTE: Exact accepted payment methods pending publication on site].",
    keywords: ["payment", "methods", "pay", "credit card", "eftpos", "cash", "cost"]
  },
  {
    id: 23,
    category: 'Contact & Hours',
    question: "How do I register a new pet or update my details?",
    answer: "You can register a new pet or update your contact details by calling the clinic directly on 07 3856 2333, or via the 'Register a Pet' / 'Update Your Details' forms on our website.",
    keywords: ["register", "new pet", "update details", "contact details", "address change", "sign up"]
  }
];

export const SUGGESTED_PROMPTS = [
  "What are your opening hours?",
  "Where is the clinic located?",
  "How do I book an appointment?",
  "What surgical services do you offer?",
  "Do you treat birds & exotic pets?",
  "What should I do in an emergency?",
  "Who are the veterinarians here?",
  "Do you offer house calls?"
];
