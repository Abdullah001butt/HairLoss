import React from 'react';
import { motion } from 'motion/react';

const timelineSteps = [
  { month: "Month 1", desc: "Treatment begins. You may notice some initial shedding as new hair grows." },
  { month: "Month 3", desc: "Shedding stops. Hair follicles begin to strengthen and thicken." },
  { month: "Month 6", desc: "Visible regrowth. You'll start to see new hair appearing in thinning areas." },
  { month: "Month 9", desc: "Fuller hair. Noticeable improvement in density and overall hair health." },
  { month: "Month 12", desc: "Maximum results. Maintain treatment to keep your new hair growth." }
];

export default function Timeline() {
  return (
    <section className="bg-[#0F2E33] py-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">What to expect with Finasteride:</h2>
          <p className="text-white/60">Your treatment timeline</p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-10 left-0 w-full h-0.5 bg-white/10 hidden md:block" />
          
          <div className="grid md:grid-cols-5 gap-12 relative z-10">
            {timelineSteps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full border-2 border-[#4ADE80] bg-[#0F2E33] flex items-center justify-center mx-auto mb-6 text-[#4ADE80] font-bold text-xl shadow-[0_0_20px_rgba(74,222,128,0.2)]">
                  {i + 1}
                </div>
                <h3 className="font-bold mb-3 text-[#4ADE80]">{step.month}</h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
