import React from 'react';
import { Phone, Mail, MapPin, Clock, Heart, Award, Shield, PawPrint } from 'lucide-react';
import { CLINIC_INFO } from '../data/knowledgeBase';

interface ClinicFooterProps {
  onOpenFAQModal: () => void;
  onOpenEmergencyModal: () => void;
}

export const ClinicFooter: React.FC<ClinicFooterProps> = ({ onOpenFAQModal, onOpenEmergencyModal }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      {/* Top Footer Banner */}
      <div className="bg-slate-950 py-8 px-4 border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-xs">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-2.5 md:col-span-1">
            <div className="flex items-center gap-2">
              <PawPrint className="w-5 h-5 text-[#F17C97]" />
              <span className="font-extrabold tracking-widest text-white text-base">GRANGE</span>
              <span className="text-slate-400 font-light">| vetsurgery</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Caring for Brisbane's pets at 12 Days Road, Grange since 1987. Owned and operated by Dr Paul MacGinley and Dr Leanne Litzow.
            </p>
            <div className="flex items-center gap-1.5 text-[#F17C97] font-semibold text-[11px]">
              <Award className="w-3.5 h-3.5" />
              <span>35+ Years Serving Inner Northside</span>
            </div>
          </div>

          {/* Col 2: Contact & Location */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm tracking-wide uppercase border-b border-slate-800 pb-1">
              Contact & Location
            </h4>
            <ul className="space-y-1.5">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F17C97] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F17C97] shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-white transition-colors font-medium text-white">
                  {CLINIC_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F17C97] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Emergency */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm tracking-wide uppercase border-b border-slate-800 pb-1">
              Opening Hours
            </h4>
            <ul className="space-y-1 text-slate-300">
              <li className="flex items-center justify-between">
                <span>Monday – Friday:</span>
                <span className="font-medium text-white">8:00 AM – 5:00 PM</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Saturday:</span>
                <span className="font-medium text-white">8:00 AM – 12:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-slate-400">
                <span>Sunday & Public Hols:</span>
                <span className="text-red-400 font-medium">Closed</span>
              </li>
            </ul>
            <button
              onClick={onOpenEmergencyModal}
              className="text-[#F17C97] hover:underline font-semibold flex items-center gap-1 mt-1 text-xs"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>After-Hours Emergency Contacts</span>
            </button>
          </div>

          {/* Col 4: Suburbs Serviced */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm tracking-wide uppercase border-b border-slate-800 pb-1">
              Serviced Suburbs
            </h4>
            <p className="text-[11px] text-slate-300 leading-snug">
              Wilston, Windsor, Newmarket, Alderley, Albion, Lutwyche, Kedron, Enoggera, Herston, Kelvin Grove, Stafford, Gordon Park, Ashgrove, Gaythorne, Bowen Hills.
            </p>
            <p className="text-[10px] text-slate-400 italic">
              Pets from any area of Brisbane are always welcome. House calls available.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Legal / Copyright Strip */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div>
          © {new Date().getFullYear()} Grange Veterinary Surgery. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onOpenFAQModal} className="hover:text-white transition-colors">
            23 Knowledge Base FAQs
          </button>
          <span className="text-slate-600">•</span>
          <button onClick={onOpenEmergencyModal} className="hover:text-white transition-colors">
            Emergency Care
          </button>
        </div>
      </div>
    </footer>
  );
};
