import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  PawPrint, 
  User, 
  Bot, 
  RotateCcw, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Phone, 
  Sparkles,
  HelpCircle,
  AlertCircle,
  Clock,
  MapPin,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';
import { CLINIC_INFO, SUGGESTED_PROMPTS, FAQ_DATABASE } from '../data/knowledgeBase';

interface ChatWindowProps {
  initialQuestion?: string;
  onOpenFAQModal: () => void;
  onOpenEmergencyModal: () => void;
}

// Client-side knowledge base search engine for static hosting (e.g. GitHub Pages)
function findBestClientFAQMatch(query: string): string {
  const q = query.toLowerCase().trim();

  // 1. Direct intent matching for quick topic questions & common user prompts
  if (q.includes("bird") || q.includes("exotic") || q.includes("reptile") || q.includes("pocket pet")) {
    const faq = FAQ_DATABASE.find(f => f.id === 2 || f.question.toLowerCase().includes("birds"));
    if (faq) return faq.answer;
  }

  if (q.includes("book") || q.includes("appointment") || q.includes("schedule") || q.includes("consultation") || q.includes("reserve")) {
    const faq = FAQ_DATABASE.find(f => f.id === 3 || f.question.toLowerCase().includes("book"));
    if (faq) return faq.answer;
  }

  if (q.includes("hour") || q.includes("opening") || q.includes("open") || q.includes("when are you open") || q.includes("saturday") || q.includes("weekend") || q.includes("sunday")) {
    const faq = FAQ_DATABASE.find(f => f.id === 4 || f.question.toLowerCase().includes("hours"));
    if (faq) return faq.answer;
  }

  if (q.includes("where") || q.includes("located") || q.includes("address") || q.includes("location") || q.includes("find us") || q.includes("map") || q.includes("grange")) {
    const faq = FAQ_DATABASE.find(f => f.id === 5 || f.question.toLowerCase().includes("located"));
    if (faq) return faq.answer;
  }

  if (q.includes("emergency") || q.includes("urgent") || q.includes("after hours") || q.includes("critical")) {
    const faq = FAQ_DATABASE.find(f => f.id === 7 || f.question.toLowerCase().includes("emergency"));
    if (faq) return faq.answer;
  }

  if (q.includes("surgical") || q.includes("surgery") || q.includes("desex") || q.includes("spay") || q.includes("neuter") || q.includes("orthopaedic")) {
    const faq = FAQ_DATABASE.find(f => f.id === 18 || f.question.toLowerCase().includes("surgical"));
    if (faq) return faq.answer;
  }

  if (q.includes("house call") || q.includes("home visit") || q.includes("mobile")) {
    const faq = FAQ_DATABASE.find(f => f.id === 8 || f.question.toLowerCase().includes("house calls"));
    if (faq) return faq.answer;
  }

  if (q.includes("vet") || q.includes("doctor") || q.includes("paul") || q.includes("leanne") || q.includes("tina") || q.includes("who works") || q.includes("staff") || q.includes("team")) {
    const faq = FAQ_DATABASE.find(f => f.id === 9 || f.question.toLowerCase().includes("vets"));
    if (faq) return faq.answer;
  }

  if (q.includes("suburb") || q.includes("wilston") || q.includes("windsor") || q.includes("newmarket") || q.includes("kedron") || q.includes("stafford") || q.includes("lutwyche")) {
    const faq = FAQ_DATABASE.find(f => f.id === 6 || f.question.toLowerCase().includes("suburbs"));
    if (faq) return faq.answer;
  }

  if (q.includes("vaccin") || q.includes("shot") || q.includes("booster")) {
    const faq = FAQ_DATABASE.find(f => f.id === 11 || f.question.toLowerCase().includes("vaccination"));
    if (faq) return faq.answer;
  }

  if (q.includes("flea") || q.includes("tick") || q.includes("paralysis")) {
    const faq = FAQ_DATABASE.find(f => f.id === 12);
    if (faq) return faq.answer;
  }

  if (q.includes("worm") || q.includes("heartworm")) {
    const faq = FAQ_DATABASE.find(f => f.id === 13);
    if (faq) return faq.answer;
  }

  if (q.includes("microchip") || q.includes("chip")) {
    const faq = FAQ_DATABASE.find(f => f.id === 14);
    if (faq) return faq.answer;
  }

  if (q.includes("dent") || q.includes("teeth") || q.includes("clean")) {
    const faq = FAQ_DATABASE.find(f => f.id === 15);
    if (faq) return faq.answer;
  }

  if (q.includes("x-ray") || q.includes("xray") || q.includes("radiograph")) {
    const faq = FAQ_DATABASE.find(f => f.id === 16);
    if (faq) return faq.answer;
  }

  if (q.includes("groom") || q.includes("wash") || q.includes("nail") || q.includes("claw")) {
    const faq = FAQ_DATABASE.find(f => f.id === 19);
    if (faq) return faq.answer;
  }

  if (q.includes("board") || q.includes("diet") || q.includes("food") || q.includes("behavior") || q.includes("behaviour") || q.includes("nutrition")) {
    const faq = FAQ_DATABASE.find(f => f.id === 20);
    if (faq) return faq.answer;
  }

  if (q.includes("insur")) {
    const faq = FAQ_DATABASE.find(f => f.id === 21);
    if (faq) return faq.answer;
  }

  if (q.includes("pay") || q.includes("cost") || q.includes("price") || q.includes("card") || q.includes("eftpos")) {
    const faq = FAQ_DATABASE.find(f => f.id === 22);
    if (faq) return faq.answer;
  }

  if (q.includes("service") || q.includes("what do you do") || q.includes("offer")) {
    const faq = FAQ_DATABASE.find(f => f.id === 1);
    if (faq) return faq.answer;
  }

  // 2. Score-based keyword search across all 23 FAQs in knowledge base
  let bestMatch = null;
  let highestScore = 0;

  for (const faq of FAQ_DATABASE) {
    let score = 0;
    const faqQ = faq.question.toLowerCase();

    if (q.includes(faqQ) || faqQ.includes(q)) {
      score += 15;
    }

    for (const kw of faq.keywords) {
      if (q.includes(kw.toLowerCase())) {
        score += 3;
      }
    }

    if (q.includes(faq.category.toLowerCase())) {
      score += 2;
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  if (highestScore >= 2 && bestMatch) {
    return bestMatch.answer;
  }

  return "Thank you for reaching out to Grange Veterinary Surgery! For specific information regarding your pet's needs, please call us directly on 07 3856 2333 or email info@grangevet.com.au.";
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  initialQuestion, 
  onOpenFAQModal, 
  onOpenEmergencyModal 
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Hello! Welcome to Grange Veterinary Surgery in Brisbane. I'm your virtual front-desk assistant.\n\nHow can I help you and your pet today? You can ask me about our services, opening hours, location, bookings, surgical care, or general pet wellbeing!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Handle external question selection (e.g., from FAQ Modal)
  useEffect(() => {
    if (initialQuestion) {
      handleSendMessage(initialQuestion);
    }
  }, [initialQuestion]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle Speech Recognition (if browser supports it)
  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice input is not supported in this browser version. Please type your question.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-AU';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
        }
      };

      recognition.start();
    } catch (err) {
      console.error("Speech recognition error:", err);
      setIsListening(false);
    }
  };

  // Text-To-Speech (SpeechSynthesis)
  const handleToggleSpeak = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech is not supported in your browser.");
      return;
    }

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = 'en-AU';

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Copy message to clipboard
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Clear chat history
  const handleClearHistory = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setSpeakingId(null);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content: `Hello! Welcome back to Grange Veterinary Surgery. How can I help you and your pet today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Send Message Logic
  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    if (!textToSend) {
      setInput('');
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || "For anything specific to your pet, please call us on 07 3856 2333 or email info@grangevet.com.au.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: data.isFallback
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.log("Static host mode: querying client-side knowledge base:", error);
      const clientAnswer = findBestClientFAQMatch(query);
      
      const errorMessage: ChatMessage = {
        id: `assistant-faq-${Date.now()}`,
        role: 'assistant',
        content: clientAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: true
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl flex flex-col h-[650px] max-h-[80vh] overflow-hidden text-slate-800">
      
      {/* Chat Sub-Header / Reception Assistant Banner */}
      <div className="bg-[#16233A] border-b border-[#253859] p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-[#F17C97] flex items-center justify-center text-white shadow-md">
              <PawPrint className="w-6 h-6" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-[#16233A] rounded-full" title="Virtual Receptionist Online" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-white text-base">Grange Vet Assistant</h2>
              <span className="text-[10px] bg-[#223558] text-[#F17C97] font-semibold px-2 py-0.5 rounded-full border border-[#334b79]">
                Front Desk
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Ask about services, hours, surgical care, bookings & location
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleClearHistory}
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors text-xs flex items-center gap-1"
            title="Clear Chat History"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/80 scrollbar-thin scrollbar-thumb-slate-300">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar Icon */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 mt-1 shadow-xs ${
                  msg.role === 'user' 
                    ? 'bg-[#F17C97]' 
                    : 'bg-[#16233A] border border-[#2b3e63]'
                }`}
              >
                {msg.role === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <PawPrint className="w-4 h-4 text-[#F17C97]" />
                )}
              </div>

              {/* Message Content Bubble */}
              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 text-sm leading-relaxed space-y-2 shadow-xs ${
                  msg.role === 'user'
                    ? 'bg-[#F17C97] text-white rounded-tr-xs font-medium'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-xs shadow-xs'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">
                  {msg.content}
                </div>

                {/* Footer Controls for Assistant messages */}
                {msg.role === 'assistant' && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <span>{msg.timestamp}</span>
                      {msg.isFallback && (
                        <span className="text-[10px] bg-slate-100 text-[#F17C97] font-medium px-1.5 py-0.5 rounded-sm border border-slate-200">
                          Knowledge Base
                        </span>
                      )}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleToggleSpeak(msg.id, msg.content)}
                        className={`p-1.5 rounded-md hover:bg-slate-100 transition-colors ${
                          speakingId === msg.id ? 'text-[#F17C97]' : 'text-slate-400 hover:text-slate-700'
                        }`}
                        title={speakingId === msg.id ? "Stop Reading" : "Read Aloud"}
                      >
                        {speakingId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        title="Copy Answer"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-green-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {msg.role === 'user' && (
                  <div className="text-[10px] text-red-100 text-right opacity-90">
                    {msg.timestamp}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-[#16233A] border border-[#2b3e63] flex items-center justify-center text-[#F17C97]">
              <PawPrint className="w-4 h-4 animate-bounce" />
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3 text-xs text-slate-600 flex items-center gap-2 shadow-xs">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F17C97] animate-ping" />
              <span>Grange Vet assistant is checking clinic information...</span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Query Pills */}
      <div className="bg-slate-100 border-t border-slate-200 px-4 py-2.5">
        <div className="text-[11px] font-semibold text-slate-600 mb-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#F17C97]" />
            Quick Topic Questions:
          </span>
          <button
            onClick={onOpenFAQModal}
            className="text-[#F17C97] hover:underline text-[11px] font-semibold"
          >
            View All 23 FAQs →
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              disabled={isLoading}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors text-xs font-medium shadow-2xs disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box Bar */}
      <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleListening}
            className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
              isListening
                ? 'bg-red-500 text-white border-red-400 animate-pulse'
                : 'bg-slate-100 text-slate-600 border-slate-300 hover:text-slate-900 hover:bg-slate-200'
            }`}
            title={isListening ? "Listening... click to stop" : "Speak question"}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            placeholder="Ask about Grange Vet services, hours, location, emergency..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F17C97] focus:bg-white transition-colors disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-[#F17C97] hover:bg-[#e06b86] disabled:bg-slate-300 text-white p-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg disabled:cursor-not-allowed shrink-0 flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-2 flex flex-wrap items-center justify-between text-[11px] text-slate-500 px-1">
          <span>Phone bookings & enquiries: <strong className="text-slate-800">07 3856 2333</strong></span>
          <span className="hidden sm:inline">Inner Northside Brisbane • 12 Days Rd, Grange</span>
        </div>
      </div>

    </div>
  );
};
