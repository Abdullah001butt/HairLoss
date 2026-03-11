import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    title: "Online Consultation",
    desc: "Complete a quick, free health questionnaire to help our clinicians understand your hair loss.",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Clinical Review",
    desc: "Our clinicians review your answers and prescribe the most suitable treatment for you.",
    img: "https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Discreet Delivery",
    desc: "Your treatment is shipped for free in plain, discreet packaging directly to your door.",
    img: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=400"
  }
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">How it works</h2>
        <p className="text-[#0F2E33]/60">Three simple steps to start your treatment</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="group relative rounded-[32px] overflow-hidden aspect-[4/5] shadow-xl"
          >
            <img 
              src={step.img} 
              alt={step.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2E33] via-[#0F2E33]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
