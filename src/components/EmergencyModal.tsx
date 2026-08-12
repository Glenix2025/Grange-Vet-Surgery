import React from 'react';
import { X, Phone, AlertTriangle, Clock, MapPin, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/knowledgeBase';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border-2 border-red-500 text-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Emergency Header */}
        <div className="bg-red-600 p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-6 h-6 text-yellow-300 animate-pulse" />
            <div>
              <h2 className="text-lg font-bold">Emergency Care & After-Hours</h2>
              <p className="text-xs text-red-100">Grange Veterinary Surgery Emergency Contacts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4 text-sm bg-white">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
              <Phone className="w-4 h-4 text-[#F17C97]" />
              In-Clinic Hours Emergency
            </h3>
            <p className="text-xs text-slate-600">
              During clinic opening hours, we provide urgent emergency procedures. Please call us immediately before arriving so our surgical team can prepare:
            </p>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center justify-center gap-2 w-full bg-[#F17C97] hover:bg-[#e06b86] text-white font-bold py-2.5 px-4 rounded-xl text-base transition-colors shadow-md"
            >
              <Phone className="w-4 h-4" />
              Call Clinic: {CLINIC_INFO.phoneFormatted}
            </a>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <h3 className="font-bold text-red-700 flex items-center gap-2 text-base">
              <Clock className="w-4 h-4 text-red-600" />
              After-Hours Emergency Contacts
            </h3>
            <p className="text-xs text-slate-600">
              For urgent after-hours veterinary emergencies, please contact either of the following numbers:
            </p>
            <div className="space-y-2">
              <a
                href="tel:0419787922"
                className="flex items-center justify-between bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 p-3 rounded-xl transition-colors shadow-2xs"
              >
                <div>
                  <div className="font-bold text-base text-[#F17C97]">0419 787 922</div>
                  <div className="text-[11px] text-slate-500">Primary After-Hours (Emergencies Only)</div>
                </div>
                <Phone className="w-4 h-4 text-[#F17C97]" />
              </a>

              <a
                href="tel:033590777"
                className="flex items-center justify-between bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 p-3 rounded-xl transition-colors shadow-2xs"
              >
                <div>
                  <div className="font-bold text-base text-slate-800">3359 0777</div>
                  <div className="text-[11px] text-slate-500">Secondary Emergency Service</div>
                </div>
                <Phone className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-100 p-3 rounded-xl border border-slate-200">
            <MapPin className="w-4 h-4 text-[#F17C97] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-900">Clinic Address:</span> {CLINIC_INFO.address}
              <p className="text-[11px] text-slate-500 mt-0.5">Inner Northside Brisbane (Grange QLD 4051)</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs rounded-xl transition-colors"
          >
            Close Emergency Panel
          </button>
        </div>

      </div>
    </div>
  );
};
