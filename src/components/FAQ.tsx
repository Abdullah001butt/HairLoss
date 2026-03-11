import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    q: "When will I see results?",
    a: "Most men start to see a difference after 3-6 months of consistent use. Maximum results are typically seen after 12 months of treatment."
  },
  {
    q: "What happens if I stop treatment?",
    a: "If you stop treatment, the hair you have regrown or maintained will likely be lost over the next 6-12 months as DHT levels return to normal."
  },
  {
    q: "Does Finasteride have side effects?",
    a: "Like all medications, Finasteride can have side effects, though they are rare (affecting less than 2% of men). These can include decreased libido or erectile dysfunction. Most side effects resolve if treatment is stopped."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="max-w-3xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-[#0F2E33]/10 rounded-3xl overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-6 flex items-center justify-between text-left bg-[#0F2E33] text-white"
            >
              <span className="font-bold">{faq.q}</span>
              {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-6 text-[#0F2E33]/70 leading-relaxed bg-white">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      
      <p className="text-center text-sm text-gray-400 mt-12">
        Contact us if you have more questions.
      </p>
    </section>
  );
}
