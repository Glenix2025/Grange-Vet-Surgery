import React, { useState } from 'react';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { LocationCard } from './components/LocationCard';
import { FAQModal } from './components/FAQModal';
import { EmergencyModal } from './components/EmergencyModal';
import { ClinicFooter } from './components/ClinicFooter';
import { VetAssistantWidget } from './components/VetAssistantWidget';
import { CLINIC_INFO } from './data/knowledgeBase';
import { Heart, Stethoscope, PhoneCall, ShieldAlert } from 'lucide-react';

export default function App() {
  const [isFAQModalOpen, setIsFAQModalOpen] = useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<string | undefined>(undefined);

  const handleSelectQuestion = (q: string) => {
    setSelectedQuestion(q);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-[#F17C97] selection:text-white">
      {/* Top Header */}
      <Header
        onOpenFAQModal={() => setIsFAQModalOpen(true)}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
        
        {/* Intro Tagline Section */}
        <section className="text-center space-y-2 py-2">
          <div className="inline-flex items-center gap-2 bg-slate-200/80 text-[#F17C97] border border-slate-300 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-2xs">
            <Heart className="w-3.5 h-3.5 fill-[#F17C97]" />
            <span>Grange Veterinary Surgery • Brisbane, QLD</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Welcome to Grange Veterinary Surgery
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            We care for your pets — ask our front-desk assistant anything below regarding services, hours, surgical care, bookings, or location.
          </p>
        </section>

        {/* Vet Assistant Prompt Widget (matching user's uploaded banner screenshot) */}
        <VetAssistantWidget onAskQuestion={handleSelectQuestion} />

        {/* Quick Location & Clinic Info Banner */}
        <LocationCard />

        {/* Main Chat Interface */}
        <section className="relative">
          <ChatWindow
            initialQuestion={selectedQuestion}
            onOpenFAQModal={() => setIsFAQModalOpen(true)}
            onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
          />
        </section>

        {/* Quick Highlights Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
          <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-1.5 flex items-start gap-3 shadow-xs">
            <div className="bg-[#F17C97]/15 p-2 rounded-lg text-[#F17C97] shrink-0">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Full Veterinary & Surgical Care</h3>
              <p className="text-slate-600 leading-relaxed">
                Desexing, orthopaedic, soft tissue, eye & dental surgery for dogs, cats, birds & exotic pets.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-1.5 flex items-start gap-3 shadow-xs">
            <div className="bg-[#F17C97]/15 p-2 rounded-lg text-[#F17C97] shrink-0">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Phone Appointments & House Calls</h3>
              <p className="text-slate-600 leading-relaxed">
                Call 07 3856 2333 during open hours. We are also happy to arrange house calls & home visits.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-1.5 flex items-start gap-3 shadow-xs">
            <div className="bg-[#F17C97]/15 p-2 rounded-lg text-[#F17C97] shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Emergency Procedures</h3>
              <p className="text-slate-600 leading-relaxed">
                Emergency procedures during open hours & 24/7 after-hours emergency contact lines available.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Modals */}
      <FAQModal
        isOpen={isFAQModalOpen}
        onClose={() => setIsFAQModalOpen(false)}
        onSelectQuestion={handleSelectQuestion}
      />

      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />

      {/* Clinic Footer */}
      <ClinicFooter
        onOpenFAQModal={() => setIsFAQModalOpen(true)}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
      />
    </div>
  );
}
