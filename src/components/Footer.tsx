import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0F2E33] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <span className="text-3xl font-bold tracking-tighter mb-6 block">medy</span>
            <div className="bg-white/10 p-4 rounded-2xl inline-block mb-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Trustpilot_logo.svg/1200px-Trustpilot_logo.svg.png" 
                alt="Trustpilot"
                className="h-6 invert brightness-0"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-white/40 leading-relaxed">
              © 2026 Medy Health Ltd. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Treatments</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Finasteride</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Propecia</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Minoxidil</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Combination Plan</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Help</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Reviews</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Contact us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-[#4ADE80] transition-colors">Returns Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 text-center">
          <p className="text-[10px] text-white/30 max-w-4xl mx-auto leading-relaxed">
            Medy is a trading name of Medy Health Ltd. Registered in England and Wales. 
            Company number: 12345678. Registered office: 123 Health Street, London, UK. 
            Our pharmacy is registered with the General Pharmaceutical Council (GPhC) with registration number 9876543.
            Finasteride is a prescription-only medication. You must complete a consultation with our clinicians before it can be prescribed.
          </p>
        </div>
      </div>
    </footer>
  );
}
