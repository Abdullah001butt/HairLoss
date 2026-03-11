import React from 'react';
import { motion } from 'motion/react';

const plans = [
  {
    name: "Finasteride",
    dose: "1mg",
    desc: "Daily tablet for preventing further hair loss and stimulating regrowth.",
    price: "£13.99",
    period: "Monthly",
    oldPrice: "£5",
    accent: "bg-[#0F2E33]",
    textColor: "text-white"
  },
  {
    name: "Propecia",
    dose: "1mg",
    desc: "Branded Finasteride tablet, clinically proven to stop hair loss in 90% of men.",
    price: "£37.50",
    period: "Monthly",
    accent: "bg-[#0F2E33]",
    textColor: "text-white"
  },
  {
    name: "Minoxidil",
    dose: "5%",
    desc: "Topical solution applied directly to the scalp to boost blood flow.",
    price: "£69.99",
    period: "Every 3 Months",
    accent: "bg-[#0F2E33]",
    textColor: "text-white"
  },
  {
    name: "Combination Plan",
    dose: "Finasteride + Minoxidil",
    desc: "Maximum effectiveness by combining both treatments for the best results.",
    price: "£31.99",
    period: "Monthly",
    accent: "bg-[#4ADE80]",
    textColor: "text-[#0F2E33]",
    popular: true
  }
];

export default function Pricing() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Your treatment options</h2>
        <p className="text-[#0F2E33]/60">We deliver proven treatments - for a good different lifestyle.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {plans.map((plan, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`${plan.accent} ${plan.textColor} p-8 rounded-[32px] flex flex-col justify-between relative overflow-hidden group hover:shadow-2xl transition-all duration-500`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-[#0F2E33] text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-xl">
                MOST POPULAR
              </div>
            )}
            <div>
              <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
              <p className="text-xs opacity-60 font-medium mb-6">{plan.dose}</p>
              <p className="text-sm opacity-80 leading-relaxed mb-8">
                {plan.desc}
              </p>
            </div>
            
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                {plan.oldPrice && <span className="text-sm line-through opacity-40">{plan.oldPrice}</span>}
                <span className="text-3xl font-bold">{plan.price}</span>
              </div>
              <p className="text-[11px] opacity-60 font-semibold mb-6 uppercase tracking-wider">{plan.period}</p>
              <button className={`w-full py-3.5 rounded-full font-bold text-sm transition-all ${plan.popular ? 'bg-[#0F2E33] text-white' : 'bg-[#4ADE80] text-[#0F2E33]'}`}>
                Start Assessment
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <p className="text-center text-[11px] text-gray-400 mt-12 max-w-2xl mx-auto">
        Finasteride is for men over 18. You must complete a health questionnaire to ensure it's safe for you. 
        Prices include prescription and delivery.
      </p>
    </section>
  );
}
