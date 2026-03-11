import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { value: "83%", label: "of men saw hair regrowth with Finasteride" },
  { value: "66%", label: "of men saw significant improvement in density" },
  { value: "18", label: "months of clinical trials proving effectiveness" }
];

export default function ClinicalStats() {
  return (
    <section className="bg-[#0F2E33] py-24 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Clinical evidence</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 p-12 rounded-[40px] text-center border border-white/10"
            >
              <div className="text-6xl font-bold text-[#4ADE80] mb-6">{stat.value}</div>
              <p className="text-sm text-white/60 font-medium leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
