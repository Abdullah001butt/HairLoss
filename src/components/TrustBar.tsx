import React from 'react';
import { ShieldCheck, Clock, Truck, Lock } from 'lucide-react';

const trustItems = [
  { icon: ShieldCheck, text: "UK Registered", sub: "Pharmacy (GPhC)" },
  { icon: Clock, text: "18+ Online Care", sub: "From experts" },
  { icon: Truck, text: "Free Delivery", sub: "Next day" },
  { icon: Lock, text: "100% Discreet", sub: "Plain packaging" },
];

export default function TrustBar() {
  return (
    <div className="bg-white border-y border-[#0F2E33]/5 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustItems.map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#4ADE80]/10 flex items-center justify-center text-[#4ADE80]">
                <item.icon size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F2E33]">{item.text}</p>
                <p className="text-[11px] text-[#0F2E33]/50 uppercase tracking-wider font-semibold">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
