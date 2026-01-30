
import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionLabel text="What We Offer" className="justify-center" />
          <h1 className="text-6xl font-black uppercase mb-8 leading-tight">Elite Fitness Solutions</h1>
          <p className="text-xl text-gray-400 leading-relaxed">From strength training to mindfulness, our diverse range of services ensures a comprehensive approach to your health journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-[#141414] rounded-[32px] p-12 border border-white/5 hover:border-[#F97316]/30 transition-all flex flex-col md:flex-row gap-8 group">
              <div className="w-20 h-20 rounded-2xl bg-[#F97316] flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                <img src={service.icon} alt={service.title} className="w-10 h-10 brightness-0" />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase mb-4">{service.title}</h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">{service.description} We offer specialized schedules and personal tracking metrics for this program.</p>
                <button className="flex items-center gap-2 text-[#F97316] font-bold uppercase tracking-widest hover:gap-4 transition-all">
                  Learn More <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#1A1A1A] rounded-[40px] p-12 md:p-20 text-center border border-white/5 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 pointer-events-none">
             <img src="https://framerusercontent.com/images/OfRDITZjs5LYKbFbxHGDY1yOps.jpg" className="w-full h-full object-cover" alt="" />
           </div>
           <div className="relative z-10">
             <h2 className="text-4xl font-black uppercase mb-6">Need a custom training program?</h2>
             <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">Our head coaches can design a 12-week program specifically tailored to your body type and performance goals.</p>
             <button className="bg-[#F97316] text-black px-12 py-5 rounded-2xl font-black uppercase text-lg hover:scale-105 transition-all">Talk To A Coach</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
