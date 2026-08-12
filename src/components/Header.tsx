import React from 'react';
import { PawPrint, Phone, MapPin, Clock, HelpCircle, AlertCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/knowledgeBase';

interface HeaderProps {
  onOpenFAQModal: () => void;
  onOpenEmergencyModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenFAQModal, onOpenEmergencyModal }) => {
  return (
    <header className="bg-white text-slate-800 border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      {/* Top Notification Bar for Emergencies & Quick Phone */}
      <div className="bg-[#16233A] px-4 py-1.5 text-xs text-slate-200 border-b border-[#223558]">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F17C97]" />
              {CLINIC_INFO.address}
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#F17C97]" />
              Mon–Fri 8am–5pm | Sat 8am–12pm
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenEmergencyModal}
              className="flex items-center gap-1 text-[#F17C97] hover:text-[#f89bb0] font-semibold transition-colors text-xs"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              After-Hours Emergency
            </button>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center gap-1.5 bg-[#F17C97] hover:bg-[#e06b86] text-white font-semibold px-2.5 py-0.5 rounded-full transition-colors text-xs shadow-xs"
            >
              <Phone className="w-3 h-3" />
              <span>{CLINIC_INFO.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <div className="bg-[#F17C97] p-2.5 rounded-2xl shadow-sm flex items-center justify-center">
            <PawPrint className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold tracking-[0.2em] text-[#16233A] text-2xl sm:text-3xl uppercase font-sans">
                GRANGE
              </span>
              <span className="text-slate-400 font-light text-lg sm:text-xl tracking-wide">
                | {CLINIC_INFO.brandSub}
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#F17C97] font-bold mt-0.5">
              "{CLINIC_INFO.tagline}"
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenFAQModal}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#16233A] px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors border border-slate-300"
            title="Browse full knowledge base of 23 FAQs"
          >
            <HelpCircle className="w-4 h-4 text-[#F17C97]" />
            <span>Knowledge Base (23 FAQs)</span>
          </button>

          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="flex items-center gap-2 bg-[#F17C97] hover:bg-[#e06b86] text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Phone className="w-4 h-4" />
            <span>Call Reception</span>
          </a>
        </div>
      </div>
    </header>
  );
};
