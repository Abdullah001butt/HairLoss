import React from 'react';
import { Pill, Droplets, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function TreatmentInfo() {
  return (
    <section className="bg-[#0F2E33] py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">How treatments work</h2>
          <p className="text-white/60">Two powerful approaches, one goal: keep your hair</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 p-10 rounded-[40px] border border-white/10"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#4ADE80]/10 flex items-center justify-center text-[#4ADE80] mb-8">
              <Pill size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Finasteride</h3>
            <p className="text-white/60 leading-relaxed mb-8">
              Works by blocking the production of DHT, the hormone responsible for shrinking hair follicles in men with male pattern baldness.
            </p>
            <div className="bg-white/5 p-4 rounded-2xl">
              <p className="text-xs font-bold text-[#4ADE80] uppercase tracking-wider mb-1">The Result</p>
              <p className="text-sm">Stops hair loss and promotes regrowth in 9/10 men.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 p-10 rounded-[40px] border border-white/10"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#4ADE80]/10 flex items-center justify-center text-[#4ADE80] mb-8">
              <Droplets size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Minoxidil</h3>
            <p className="text-white/60 leading-relaxed mb-8">
              A topical solution that increases blood flow to the hair follicles, providing them with more nutrients and oxygen to stimulate growth.
            </p>
            <div className="bg-white/5 p-4 rounded-2xl">
              <p className="text-xs font-bold text-[#4ADE80] uppercase tracking-wider mb-1">The Result</p>
              <p className="text-sm">Revitalizes follicles and increases hair density.</p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#4ADE80] p-12 rounded-[40px] text-[#0F2E33] text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Combination therapy: Maximum effectiveness</h3>
          <p className="text-[#0F2E33]/70 mb-10 max-w-2xl mx-auto font-medium">
            Studies show that using both treatments together is more effective than using either alone. 
            Up to 94% of men see results with combination therapy.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 size={20} />
              <span>Clinically proven</span>
            </div>
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 size={20} />
              <span>Expert recommended</span>
            </div>
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 size={20} />
              <span>Best results</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
