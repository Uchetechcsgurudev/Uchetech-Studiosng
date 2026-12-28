import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: "How long does a typical project take?",
    answer: "A standard branding and website project usually takes between 4 to 8 weeks, depending on the complexity. We provide a detailed timeline during our discovery call."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, we typically structure payments in a 50/30/20 format (Deposit, Milestone, Launch). We can also discuss custom payment plans for larger projects."
  },
  {
    question: "Will I be able to update my website myself?",
    answer: "Absolutely. We build all our websites with user-friendly CMS (Content Management Systems) and provide a 1-hour training session so you can manage your content with confidence."
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, we offer maintenance and support packages to ensure your digital assets remain secure, fast, and up-to-date as your business scales."
  },
  {
    question: "Can you help with my social media management?",
    answer: "While our core focus is on branding and engineering, we offer content strategy and template design. For full-service social media management, we have trusted partners we can recommend."
  }
];

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-[#FF4D4D] font-bold uppercase tracking-widest text-sm mb-4">
            <HelpCircle size={16} /> Got Questions?
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-6">
            Frequently <span className="text-[#FF4D4D]">Asked</span> Questions
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Everything you need to know about working with Uchetech Studiosng.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <div 
                key={index}
                className={`rounded-3xl border transition-all duration-300 ${
                  isActive ? 'bg-brand-red/5 border-brand-red/30 shadow-xl' : 'bg-gray-50 border-gray-100'
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full p-5 flex items-center justify-between text-left"
                >
                  <span className={`text-xl font-bold transition-colors ${isActive ? 'text-[#FF4D4D]' : 'text-brand-dark'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isActive ? 'bg-brand-red text-white rotate-180' : 'bg-brand-red/10 text-brand-red'
                  }`}>
                    {isActive ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-gray-600 leading-relaxed text-lg">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
