
import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { CLASSES } from '../constants';
import { Clock, Info } from 'lucide-react';

const ClassesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionLabel text="Our Classes" className="justify-center" />
          <h1 className="text-6xl font-black uppercase serif mb-8 leading-tight">Diverse Classes for Every Enthusiast</h1>
          <p className="text-xl text-gray-500">From high-intensity circuits to mindful practices, find your perfect fit.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {CLASSES.map((c) => (
            <div key={c.id} className="bg-[#F5F0E8] rounded-[2.5rem] overflow-hidden border border-[#C4A052]/10 group">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img src={c.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={c.title} />
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-[#C4A052] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{c.level}</span>
                  <span className="bg-black/60 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{c.intensity} Intensity</span>
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-3xl font-black uppercase serif mb-4">{c.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-8">{c.description}</p>
                <div className="flex flex-wrap gap-8 pt-8 border-t border-[#C4A052]/20">
                   <div className="flex items-center gap-2 text-[#1A1A1A]">
                     <Clock size={18} className="text-[#C4A052]" />
                     <span className="text-xs font-black uppercase tracking-wider">60 Min Sessions</span>
                   </div>
                   <div className="flex items-center gap-2 text-[#1A1A1A]">
                     <Info size={18} className="text-[#C4A052]" />
                     <span className="text-xs font-black uppercase tracking-wider">Towel Included</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassesPage;
