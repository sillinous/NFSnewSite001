import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const faqs = [
  {
    question: "What types of food products can you manufacture?",
    answer: "We specialize in bar production, with a variety of mixing capabilities, a slab line, and a horizontal flow wrapper able to produce, wrap, and package a variety of ready-to-eat bars."
  },
  {
    question: "What are your minimum order quantities (MOQs)?",
    answer: "We offer production with no minimum order quantities required. We embrace the entrepreneurial spirit of our clients and are perfectly positioned to help scale your business from pilot trials to full production."
  },
  {
    question: "What certifications does your facility hold?",
    answer: "National Foodworks is FSSC 22000 certified (audited by Merieux Nutrisciences - Silliker), FDA regulated, and up to ISO standards. Through our GMPs and FSP, we can run various certified products, including gluten free, kosher, non-GMO, organic, and more."
  },
  {
    question: "Can you help with recipe development and shelf-life testing?",
    answer: "Yes. When recipe or formulation help is needed, we have relationships with many outstanding food scientists and are happy to facilitate introductions for product formulation, shelf-life studies, and more."
  },
  {
    question: "Where are you located and what is your distribution reach?",
    answer: "We are located in Decatur, Illinois. Our location in the Midwest gives us excellent access to the interstate system, providing unparalleled access to raw materials and major distribution routes."
  }
];

const AccordionItem = ({ question, answer, isOpen, onClick }: { 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onClick: () => void;
  key?: React.Key;
}) => {
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-8 flex items-center justify-between text-left group transition-all"
      >
        <span className={cn(
          "text-xl font-medium transition-colors pr-8",
          isOpen ? "text-emerald-400" : "text-white/80 group-hover:text-white"
        )}>
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "p-2 rounded-full border transition-colors shrink-0",
            isOpen ? "border-emerald-500/50 text-emerald-400 bg-emerald-500/10" : "border-white/10 text-white/40 group-hover:border-white/30 group-hover:text-white"
          )}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 text-white/50 leading-relaxed font-light text-lg">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section id="faq" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-[0.2em] mb-6 backdrop-blur-sm">
            <HelpCircle className="w-4 h-4" />
            Common Questions
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter text-gradient">
            FREQUENTLY ASKED <span className="text-emerald-400 italic font-serif font-medium">QUESTIONS</span>
          </h2>
          <p className="text-white/50 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about partnering with National Foodworks.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
