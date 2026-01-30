
import React from 'react';
import { AppView } from '../types';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0D0D0D] text-white pt-32 pb-12 relative overflow-hidden">
      {/* Decorative Video/Image Background for Footer */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
         <img src="https://framerusercontent.com/images/p4zEErKc2eQjC8MmUVOdfTpqxQE.jpg" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <img src="https://framerusercontent.com/images/32H3RhX6Z4I7BadkP74sgOIcDJA.svg" alt="Gymix" className="h-10 mb-8" />
            <p className="text-gray-500 mb-10 max-w-xs leading-relaxed">Transforming your journey into raw results. Gymix is the standard for high-performance fitness nodes.</p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-[#F97316] hover:text-black transition-all shadow-xl">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#F97316] mb-10">Quick Navigation</h4>
            <ul className="space-y-5">
              {['Home', 'About', 'Services', 'Pricing', 'AI Health'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate(item === 'AI Health' ? AppView.AiHub : item === 'Services' ? AppView.Classes : item.toUpperCase() as any)} 
                    className="text-gray-400 text-sm font-bold uppercase tracking-widest hover:text-[#F97316] transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#F97316] mb-10">Information</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#F97316]"><Phone size={18} /></div>
                <span className="text-sm font-bold">+1 (800) 123-4567</span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#F97316]"><Mail size={18} /></div>
                <span className="text-sm font-bold">info@gymix.com</span>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#F97316] mt-1"><MapPin size={18} /></div>
                <span className="text-sm font-bold max-w-[150px]">12/a, New Bustin Tower NYC, US</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#F97316] mb-10">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-8">Receive high-performance training protocols direct to your inbox.</p>
            <div className="relative group">
              <input type="email" placeholder="Your biometric email..." className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-6 py-4 text-sm focus:border-[#F97316] outline-none text-white transition-all" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#F97316] text-black p-2.5 rounded-lg hover:scale-105 transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-10">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">&copy; 2025 Gymix. Designed by @Templatemunk</p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-gray-600 text-[10px] font-black uppercase tracking-widest hover:text-[#F97316] transition-colors">Privacy Node</a>
            <a href="#" className="text-gray-600 text-[10px] font-black uppercase tracking-widest hover:text-[#F97316] transition-colors">Safety Protocol</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
