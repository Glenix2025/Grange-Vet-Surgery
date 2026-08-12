import React, { useState } from 'react';
import { X, Search, HelpCircle, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';
import { FAQ_DATABASE } from '../data/knowledgeBase';
import { FAQItem } from '../types';

interface FAQModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectQuestion: (question: string) => void;
}

export const FAQModal: React.FC<FAQModalProps> = ({ isOpen, onClose, onSelectQuestion }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const categories = ['All', 'Services', 'Surgical', 'Contact & Hours', 'Pet Care', 'Policies', 'General'];

  const filteredFAQs = FAQ_DATABASE.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.keywords.some(kw => kw.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 text-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-[#F17C97]/15 p-2 rounded-lg border border-[#F17C97]/30">
              <BookOpen className="w-5 h-5 text-[#F17C97]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                Knowledge Base & Official FAQs
              </h2>
              <p className="text-xs text-slate-500">
                Official information for Grange Veterinary Surgery (23 topics)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="p-4 border-b border-slate-200 space-y-3 bg-slate-100/70">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search services, hours, surgical care, vets, emergency..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#F17C97]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-semibold ${
                  selectedCategory === cat
                    ? 'bg-[#F17C97] text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1 bg-slate-50">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <HelpCircle className="w-10 h-10 mx-auto text-slate-400" />
              <p className="text-base font-medium">No FAQs match your search</p>
              <p className="text-xs">
                Try searching for keywords like 'surgery', 'hours', 'booking', or 'vets'.
              </p>
            </div>
          ) : (
            filteredFAQs.map((faq: FAQItem) => (
              <div
                key={faq.id}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 hover:border-[#F17C97]/50 shadow-2xs transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-[#F17C97] px-2 py-0.5 rounded-md border border-slate-200">
                        {faq.category}
                      </span>
                      <span className="text-xs text-slate-400">FAQ #{faq.id}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {faq.question}
                    </h3>
                  </div>

                  <button
                    onClick={() => {
                      onSelectQuestion(faq.question);
                      onClose();
                    }}
                    className="flex items-center gap-1 bg-[#F17C97]/15 hover:bg-[#F17C97] text-[#F17C97] hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#F17C97]/30 transition-all shrink-0"
                  >
                    <span>Ask Chat</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
                  {faq.answer}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filteredFAQs.length} of 23 official knowledge base entries</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg transition-colors font-medium"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
