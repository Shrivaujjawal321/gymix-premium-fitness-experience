
import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { Check } from 'lucide-react';

const PricingPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#F5F0E8]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionLabel text="Pricing Plans" className="justify-center" />
          <h1 className="text-6xl font-black uppercase serif mb-8 leading-tight">Choose the Path to Your Peak Potential</h1>
          <p className="text-xl text-gray-500">Transparent pricing designed for every fitness level and goal.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { 
              title: 'Peak Essentials', 
              price: '49', 
              desc: 'Elevate your fitness journey',
              features: ['State-of-the-art facilities', 'Standard equipment', 'Group classes', 'Fitness assessments'] 
            },
            { 
              title: 'Peak Plus', 
              price: '69', 
              popular: true, 
              desc: 'Take your commitment up a notch',
              features: ['All Essentials', 'Priority class access', 'Free PT session', 'Locker room access', 'Sauna Access'] 
            },
            { 
              title: 'Peak Premium', 
              price: '99', 
              desc: 'The epitome of fitness luxury',
              features: ['All Plus', 'Unlimited specialty programs', 'Exclusive events', 'Towel service', 'Personal Nutrition Coach'] 
            },
          ].map((plan, i) => (
            <div key={i} className={`bg-white rounded-[2.5rem] p-12 border transition-all flex flex-col ${plan.popular ? 'border-[#C4A052] shadow-2xl scale-105 z-10' : 'border-[#C4A052]/10 shadow-sm'}`}>
              {plan.popular && <span className="bg-[#C4A052] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full self-center mb-8">Most Popular</span>}
              <h3 className="text-2xl font-black uppercase mb-2 serif text-[#1A1A1A]">{plan.title}</h3>
              <p className="text-gray-400 text-xs font-bold uppercase mb-8 tracking-wider">{plan.desc}</p>
              <div className="flex items-baseline justify-center gap-1 mb-10">
                <span className="text-6xl font-black serif text-[#1A1A1A]">${plan.price}</span>
                <span className="text-gray-400 font-bold uppercase text-[10px]">/Month</span>
              </div>
              <ul className="space-y-5 mb-12 flex-grow text-left">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-4 text-sm text-[#1A1A1A] font-medium">
                    <Check size={18} className="text-[#C4A052] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-5 rounded-full font-black uppercase text-xs tracking-widest transition-all ${plan.popular ? 'bg-[#C4A052] text-white hover:bg-[#a38342]' : 'border border-[#C4A052]/20 text-[#C4A052] hover:bg-[#C4A052] hover:text-white'}`}>Subscribe Now</button>
            </div>
          ))}
        </div>

        <div className="mt-20 max-w-3xl mx-auto bg-white rounded-3xl p-10 shadow-sm border border-[#C4A052]/10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="text-center md:text-left">
             <h4 className="text-2xl font-black uppercase serif mb-2">Single Session</h4>
             <p className="text-gray-500 text-sm">Just visiting or want to try once? No commitment.</p>
           </div>
           <div className="text-center">
             <span className="text-5xl font-black serif text-[#C4A052]">$20</span>
             <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">One-Time</p>
           </div>
           <button className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 transition-all">Book Pass</button>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
