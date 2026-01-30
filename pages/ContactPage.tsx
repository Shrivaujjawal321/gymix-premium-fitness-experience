
import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <SectionLabel text="Get in Touch" className="justify-center" />
          <h1 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] mb-8">Ready to <br /> Start?</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
           {[
             { icon: Mail, label: 'Email Support', val: 'info@gymix.com' },
             { icon: Phone, label: 'Phone Line', val: '+1 (800) 123-4567' },
             { icon: MapPin, label: 'Facility Address', val: '12/A, Booton Tower, NYC' }
           ].map((card, i) => (
             <div key={i} className="bg-[#1A1A1A] p-10 rounded-3xl border border-white/5 hover:border-[#F97316]/30 transition-all text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#0D0D0D] flex items-center justify-center mx-auto mb-6 text-[#F97316] shadow-xl">
                  <card.icon size={28} />
                </div>
                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500 mb-2">{card.label}</h4>
                <p className="text-xl font-black uppercase">{card.val}</p>
             </div>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="bg-[#141414] p-12 rounded-[3rem] border border-white/5 shadow-2xl">
            <h2 className="text-4xl font-black uppercase mb-10 leading-tight">Have questions or <br /> want to join?</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input type="text" className="bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5 focus:border-[#F97316] outline-none text-white font-bold" placeholder="First Name" />
                <input type="text" className="bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5 focus:border-[#F97316] outline-none text-white font-bold" placeholder="Last Name" />
              </div>
              <input type="email" className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5 focus:border-[#F97316] outline-none text-white font-bold" placeholder="Email Address" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <select className="bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5 focus:border-[#F97316] outline-none text-gray-400 font-bold appearance-none">
                  <option>Select Plan</option>
                  <option>Basic Plan ($50)</option>
                  <option>Premium Plan ($120)</option>
                </select>
                <input type="date" className="bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5 focus:border-[#F97316] outline-none text-gray-400 font-bold" />
              </div>
              <textarea rows={4} className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5 focus:border-[#F97316] outline-none text-white font-bold resize-none" placeholder="Tell us about your fitness goals..." />
              <button className="w-full bg-[#F97316] text-black py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#fb923c] transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 shadow-xl">
                Book Your Spot <Send size={20} />
              </button>
            </form>
          </div>

          <div className="space-y-12">
             <div className="aspect-square rounded-[4rem] overflow-hidden border-8 border-white/5 relative">
                <img src="https://framerusercontent.com/images/V4kKNzbTYivArQPLYJwruuxDfO0.png" className="w-full h-full object-cover" alt="Join Gymix" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-16">
                   <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 w-full">
                      <h4 className="text-2xl font-black uppercase mb-2">Join the Elite</h4>
                      <p className="text-gray-300 text-sm">Members get full access to AI health insights and 24/7 training facilities.</p>
                   </div>
                </div>
             </div>
             
             <div className="bg-[#F97316] p-10 rounded-[3rem] text-black flex items-center justify-between group cursor-pointer hover:scale-[1.02] transition-all">
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-1">Emergency Call</h4>
                   <p className="text-3xl font-black">+1 (800) 123-4567</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-[#F97316] group-hover:rotate-12 transition-transform shadow-xl">
                   <Phone size={32} />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
