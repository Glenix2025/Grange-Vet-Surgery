export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isFallback?: boolean;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: 'General' | 'Services' | 'Surgical' | 'Contact & Hours' | 'Pet Care' | 'Policies';
  keywords: string[];
}

export interface ClinicInfo {
  name: string;
  brandSub: string;
  tagline: string;
  phone: string;
  phoneFormatted: string;
  email: string;
  address: string;
  locationArea: string;
  yearEstablished: number;
  vets: string[];
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  emergencies: {
    afterHoursPrimary: string;
    afterHoursSecondary: string;
  };
  suburbsServiced: string[];
}
