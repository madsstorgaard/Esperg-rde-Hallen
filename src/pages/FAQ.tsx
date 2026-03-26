import React from 'react';
import { storageService } from '@/src/storageService';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export function FAQ() {
  const faqs = storageService.getFAQ();
  const [openId, setOpenId] = React.useState<string | null>(null);

  return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Ofte stillede spørgsmål</h1>
        <p className="text-gray-500">Find svar på de mest almindelige spørgsmål om leje af Hallen.</p>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq) => (
          <div 
            key={faq.id} 
            className="border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-sm"
          >
            <button 
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold text-gray-900">{faq.question}</span>
              {openId === faq.id ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            {openId === faq.id && (
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
