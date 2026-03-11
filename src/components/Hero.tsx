import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
            Hair loss<br />treatment<br />that works
          </h1>
          <p className="text-lg text-[#0F2E33]/70 mb-8 max-w-md leading-relaxed">
            Stop hair loss. Promote regrowth. UK licensed, clinically proven treatments delivered to your door.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button className="bg-[#4ADE80] text-[#0F2E33] font-bold px-8 py-4 rounded-full hover:bg-[#3ecb70] transition-all shadow-lg shadow-[#4ADE80]/20">
              Start your free consultation
            </button>
            <button className="bg-white text-[#0F2E33] font-bold px-8 py-4 rounded-full border border-[#0F2E33]/10 hover:bg-gray-50 transition-all">
              See Pricing
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#4ADE80" color="#4ADE80" />
              ))}
            </div>
            <span className="text-sm font-medium">Trustpilot</span>
            <span className="text-sm text-gray-400">| 4.8/5.0</span>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">
            *Based on 10,000+ reviews
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden aspect-[4/5] md:aspect-square shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
              alt="Happy man with healthy hair"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2E33]/40 to-transparent" />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#4ADE80]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#0F2E33]/5 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
