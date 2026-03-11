import React from 'react';
import { motion } from 'motion/react';

const stages = [
  { label: "Stage 1", desc: "No visible hair loss", progress: 5 },
  { label: "Stage 2", desc: "Receding hairline", progress: 25 },
  { label: "Stage 3", desc: "Deepening recession", progress: 50 },
  { label: "Stage 4", desc: "Vertex thinning", progress: 75 },
  { label: "Stage 5", desc: "Severe hair loss", progress: 95 }
];

export default function NorwoodScale() {
  return (
    <section className="bg-[#0F2E33] py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Understanding male pattern baldness</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="text-xl font-bold mb-8">Norwood Scale</h3>
            <p className="text-sm text-white/60 mb-10">The standard for diagnosing male pattern baldness.</p>
            
            <div className="space-y-6">
              {stages.map((stage, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <span className="font-bold">{stage.label}</span>
                    </div>
                    <span className="text-xs text-white/40">{stage.desc}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stage.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full bg-[#4ADE80]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="rounded-[40px] overflow-hidden aspect-video shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                alt="Men discussing"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6">You're not alone</h3>
              <ul className="space-y-4 text-white/70">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] mt-2 shrink-0" />
                  <p>Male pattern baldness is the most common cause of hair loss in men.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] mt-2 shrink-0" />
                  <p>It affects approximately 50% of men over the age of 50.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] mt-2 shrink-0" />
                  <p>Early intervention is key to maintaining your existing hair.</p>
                </li>
              </ul>
              
              <p className="mt-8 text-sm text-white/50 leading-relaxed italic">
                "Hair loss can be a difficult thing to face, but with modern treatments, 
                it's something you can take control of. Our goal is to make these treatments 
                accessible and easy to manage."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
