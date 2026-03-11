import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-[#0F2E33] rounded-[60px] p-12 md:p-24 text-center text-white relative overflow-hidden"
      >
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to get <span className="text-[#4ADE80]">started?</span>
          </h2>
          <p className="text-white/60 mb-12 max-w-xl mx-auto text-lg">
            Take the first step towards reclaiming your confidence. Complete our free online consultation today.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#4ADE80]" />
              <span>Clinical review</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#4ADE80]" />
              <span>Fast delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#4ADE80]" />
              <span>Expert guidance</span>
            </div>
          </div>

          <button className="bg-[#4ADE80] text-[#0F2E33] font-bold px-12 py-5 rounded-full hover:bg-[#3ecb70] transition-all shadow-xl shadow-[#4ADE80]/20 text-lg">
            Start your free consultation
          </button>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#4ADE80]/5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4ADE80]/5 rounded-full blur-3xl -ml-48 -mb-48" />
      </motion.div>
    </section>
  );
}
