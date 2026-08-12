import React, { useState } from 'react';
import { MapPin, Phone, Clock, UserCheck, Stethoscope, ChevronDown, ChevronUp, Home, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/knowledgeBase';

export const LocationCard: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 text-slate-800 shadow-sm space-y-3">
      {/* Primary Summary Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-[#F17C97]/15 p-2.5 rounded-xl border border-[#F17C97]/30 shrink-0">
            <MapPin className="w-5 h-5 text-[#F17C97]" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <span>{CLINIC_INFO.name}</span>
              <span className="text-[10px] bg-slate-100 text-[#F17C97] font-semibold px-2 py-0.5 rounded-full border border-slate-200">
                Est. {CLINIC_INFO.yearEstablished}
              </span>
            </h3>
            <p className="text-xs text-slate-600">
              {CLINIC_INFO.address} ({CLINIC_INFO.locationArea})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="flex items-center gap-1.5 bg-[#F17C97] hover:bg-[#e06b86] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-xs"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>07 3856 2333</span>
          </a>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-xs text-slate-700 font-medium px-2.5 py-1.5 rounded-lg border border-slate-300 transition-colors"
          >
            <span>{isExpanded ? 'Hide Details' : 'Clinic Info & Suburbs'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs animate-in fade-in duration-200">
          
          {/* Key Vets & Staff */}
          <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <h4 className="font-bold text-[#F17C97] flex items-center gap-1.5 text-xs">
              <Stethoscope className="w-3.5 h-3.5" />
              Chief Veterinary Surgeons
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Dr Paul MacGinley & Dr Leanne Litzow (Practice Owners) & Dr Tina Miller. Full-time experienced team caring for dogs, cats, birds & exotic pets.
            </p>
          </div>

          {/* Suburbs Serviced */}
          <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <h4 className="font-bold text-[#F17C97] flex items-center gap-1.5 text-xs">
              <Home className="w-3.5 h-3.5" />
              Serviced Suburbs & House Calls
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Wilston, Windsor, Newmarket, Alderley, Albion, Lutwyche, Kedron, Enoggera, Herston, Kelvin Grove, Stafford, Gordon Park, Ashgrove, Gaythorne, Bowen Hills. House calls available!
            </p>
          </div>

          {/* Operating Hours */}
          <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <h4 className="font-bold text-[#F17C97] flex items-center gap-1.5 text-xs">
              <Clock className="w-3.5 h-3.5" />
              Opening Hours & Booking
            </h4>
            <div className="text-slate-600 space-y-0.5">
              <div>• Mon–Fri: 8:00 AM – 5:00 PM</div>
              <div>• Sat: 8:00 AM – 12:00 PM</div>
              <div>• Appointments booked by phone: 07 3856 2333</div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
