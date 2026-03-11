import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="bg-[#0F2E33] text-white text-[10px] py-2 text-center font-medium tracking-wide">
        GET 10% OFF YOUR FIRST ORDER WITH CODE: WELCOME10
      </div>
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter text-[#0F2E33]">medy</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#0F2E33]">
          <a href="#" className="hover:opacity-70 transition-opacity">Treatments</a>
          <a href="#" className="hover:opacity-70 transition-opacity">How it works</a>
          <a href="#" className="hover:opacity-70 transition-opacity">Reviews</a>
          <a href="#" className="hover:opacity-70 transition-opacity">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block text-sm font-semibold px-6 py-2.5 rounded-full border border-[#0F2E33]/10 hover:bg-[#0F2E33]/5 transition-colors">
            Login
          </button>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <a href="#" className="text-lg font-medium">Treatments</a>
          <a href="#" className="text-lg font-medium">How it works</a>
          <a href="#" className="text-lg font-medium">Reviews</a>
          <a href="#" className="text-lg font-medium">FAQ</a>
          <button className="w-full py-3 rounded-full bg-[#0F2E33] text-white font-semibold">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}
