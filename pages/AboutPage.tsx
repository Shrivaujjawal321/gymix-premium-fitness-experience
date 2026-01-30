
import React, { useState } from 'react';
import SectionLabel from '../components/SectionLabel';
import { Check, Target, Eye } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');

  return (
    <div className="pt-32 pb-24 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <SectionLabel text="About Gymix" className="justify-center" />
          <h1 className="text-6xl md:text-8xl font-black uppercase mb-8 leading-[0.9]">Elevating Power <br /> Since 2012</h1>
          <p className="text-xl text-gray-400 leading-relaxed">Gymix was founded with a single mission: to create a space where people of all fitness levels can transform energy into power.</p>
        </div>

        {/* History Timeline */}
        <div className="mb-32 grid grid-cols-1 md:grid-cols-4 gap-8">
           {[
             { year: '2012', title: 'The Spark', text: 'Founded with a passion for high-intensity wellness in a small local center.' },
             { year: '2014', title: 'The Expansion', text: 'Moved into our flagship 20,000 sq ft facility with custom-built equipment.' },
             { year: '2018', title: 'The Tech Integration', text: 'Launched Gymix AI and metric-hub for advanced athlete tracking.' },
             { year: '2025', title: 'The Future', text: 'Redefining fitness through mental resilience and raw physical power.' }
           ].map((step, i) => (
             <div key={i} className="bg-[#1A1A1A] p-8 rounded-3xl border border-white/5 relative group hover:border-[#F97316]/30 transition-all">
                <span className="text-6xl font-black text-white/5 absolute top-4 right-4 group-hover:text-[#F97316]/10 transition-colors">{step.year}</span>
                <div className="w-12 h-1 bg-[#F97316] mb-6" />
                <h3 className="text-2xl font-black uppercase mb-4">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.text}</p>
             </div>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative">
             <img src="https://framerusercontent.com/images/91LBlyZnxU72bejmvL4YLnMpPDA.jpg" className="rounded-[3rem] w-full" alt="About Main" />
             <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#F97316] rounded-full blur-[100px] opacity-20 pointer-events-none" />
          </div>
          <div>
            <div className="flex gap-4 mb-10 p-2 bg-[#1A1A1A] rounded-2xl border border-white/5">
               <button 
                 onClick={() => setActiveTab('mission')}
                 className={`flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all ${activeTab === 'mission' ? 'bg-[#F97316] text-black' : 'text-white'}`}
               >
                 <Target size={16} /> Our Mission
               </button>
               <button 
                 onClick={() => setActiveTab('vision')}
                 className={`flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all ${activeTab === 'vision' ? 'bg-[#F97316] text-black' : 'text-white'}`}
               >
                 <Eye size={16} /> Our Vision
               </button>
            </div>
            
            <div className="min-h-[250px]">
              {activeTab === 'mission' ? (
                <div className="animate-in fade-in duration-500">
                  <h2 className="text-4xl font-black uppercase mb-8">Empowering The <br /> Human Machine</h2>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">Our mission is to create inspiring, flexible, and community-driven fitness environments where individuals can collaborate with their inner strength to succeed. We remove traditional barriers by offering modern technology solutions.</p>
                  <ul className="space-y-4">
                    {['24/7 Elite Access', 'Professional Support', 'Custom Metrics Tracking'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white font-bold uppercase text-xs tracking-widest">
                        <Check size={16} className="text-[#F97316]" strokeWidth={4} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="animate-in fade-in duration-500">
                  <h2 className="text-4xl font-black uppercase mb-8">Redefining The <br /> Global Standard</h2>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">We envision a world where every gym experience is personalized by AI and certified human coaching. Gymix aims to be the leading node in global human performance development.</p>
                  <ul className="space-y-4">
                    {['Global Node Network', 'Next-Gen Metric Tech', 'Universal Access Models'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white font-bold uppercase text-xs tracking-widest">
                        <Check size={16} className="text-[#F97316]" strokeWidth={4} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
