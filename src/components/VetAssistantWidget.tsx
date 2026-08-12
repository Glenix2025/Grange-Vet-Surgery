import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { CLINIC_INFO } from '../data/knowledgeBase';

interface VetAssistantWidgetProps {
  onAskQuestion?: (prompt: string) => void;
}

export const VetAssistantWidget: React.FC<VetAssistantWidgetProps> = ({ onAskQuestion }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="my-6 flex flex-col items-center justify-center text-slate-800">
      <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl w-full px-4">
        
        {/* Dark Charcoal Speech Bubble Box */}
        <div className="relative bg-[#48504a] text-white p-5 rounded-2xl shadow-xl max-w-md w-full border border-slate-600/30">
          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-2.5 left-3 text-white/70 hover:text-white transition-colors"
            title="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Speech Bubble Arrow pointing right (on desktop) or down (on mobile) */}
          <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-12 border-l-[#48504a]" />
          <div className="block sm:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-12 border-t-[#48504a]" />

          {/* Main Bubble Content */}
          <div className="text-center space-y-1.5 pl-4 sm:pl-2">
            <p className="text-base sm:text-lg font-medium leading-snug text-white tracking-wide">
              Email us at{' '}
              <a 
                href={`mailto:${CLINIC_INFO.email}`} 
                className="text-[#F17C97] hover:underline font-semibold"
              >
                {CLINIC_INFO.email}
              </a>
              , or ask me a question, 24/7.
            </p>
          </div>
        </div>

        {/* Circular Avatar Speech Bubble with Vet & Dog illustration */}
        <div className="flex flex-col items-center shrink-0">
          <div 
            onClick={() => onAskQuestion?.("What are your opening hours and location?")}
            className="relative cursor-pointer group hover:scale-105 transition-transform"
            title="Click to ask Grange Vet assistant"
          >
            {/* Outer Circular Ring Avatar Container */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#5fa4a6] bg-white p-1 shadow-lg overflow-hidden flex items-center justify-center relative">
              <img
                src="/src/assets/images/vet_avatar_assistant_1786501135634.jpg"
                alt="Grange Vet Front-Desk Assistant"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Speech Tail on Avatar */}
            <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-[#5fa4a6] rounded-bl-xl rotate-45 -z-10" />
          </div>
        </div>

      </div>

      {/* Address line underneath, matching the original screenshot layout */}
      <div className="mt-3 text-center text-slate-600 font-medium text-sm sm:text-base flex items-center justify-center gap-1.5">
        <MapPin className="w-4 h-4 text-[#F17C97] shrink-0" />
        <span>{CLINIC_INFO.address}</span>
      </div>
    </div>
  );
};
