import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    text: "I've been on Finasteride for about 10 months and honestly noticed no side effects at all.",
    author: "James, 32"
  },
  {
    text: "Just finished my first few months and I'm happy with the effect. My hair looks great and everything is back to normal.",
    author: "Mark, 28"
  },
  {
    text: "I noticed a huge spike in regrowth - my hair line is back to normal after 3 months!",
    author: "Alex, 35"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-[#FDFCFB] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Real results</h2>
          <div className="flex justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="#4ADE80" color="#4ADE80" />
            ))}
          </div>
          <p className="text-sm font-medium">Rated Excellent on Trustpilot</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[32px] shadow-sm border border-[#0F2E33]/5 flex flex-col justify-between"
            >
              <p className="text-lg font-medium leading-relaxed italic text-[#0F2E33]/80">
                "{t.text}"
              </p>
              <p className="mt-8 font-bold text-sm">{t.author}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-2 h-2 rounded-full bg-[#4ADE80]" />
          <div className="w-2 h-2 rounded-full bg-gray-200" />
          <div className="w-2 h-2 rounded-full bg-gray-200" />
        </div>
      </div>
    </section>
  );
}
