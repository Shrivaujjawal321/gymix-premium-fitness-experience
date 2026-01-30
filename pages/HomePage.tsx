
import React from 'react';
import { AppView } from '../types';
import SectionLabel from '../components/SectionLabel';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { SERVICES, TRAINERS, BLOG_POSTS, PARTNER_LOGOS } from '../constants';
import { ArrowRight, Check, Star, Users, Award, Zap } from 'lucide-react';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 bg-[#0D0D0D]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://framerusercontent.com/images/kNGGyzd24Ef5n4ynawAFbhtM4So.jpg" 
            className="w-full h-full object-cover opacity-60"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F97316]/10 border border-[#F97316]/30 px-4 py-2 rounded-full mb-8">
               <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
               <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Join and Save 20%</span>
            </div>
            <h1 className="text-6xl md:text-[7rem] font-black uppercase leading-[0.85] mb-8 text-white">
              Transform <br /> <span className="text-[#F97316]">Energy</span> Into <br /> Power
            </h1>
            <p className="text-xl text-gray-400 mb-12 max-w-lg leading-relaxed">
              Unlock your elite potential with modern facilities, certified coaching, and a community that pushes limits.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={() => onNavigate(AppView.Contact)}
                className="bg-[#F97316] text-black px-12 py-5 rounded-xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-[#fb923c] transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(249,115,22,0.3)] group"
              >
                Get Started Now <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Partners */}
      <div className="bg-[#0D0D0D] py-16 border-y border-white/5 overflow-hidden">
        <div className="custom-marquee">
          <div className="marquee-content">
            {PARTNER_LOGOS.concat(PARTNER_LOGOS).map((logo, i) => (
              <img key={i} src={logo} alt="Partner" className="h-10 opacity-30 grayscale hover:opacity-100 transition-all cursor-pointer" />
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-24 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden">
            <img src="https://framerusercontent.com/images/91LBlyZnxU72bejmvL4YLnMpPDA.jpg" className="w-full" alt="About" />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-[#F97316] p-10 rounded-[2.5rem] shadow-2xl hidden md:block z-20">
             <h3 className="text-5xl font-black text-black leading-none">15+</h3>
             <p className="text-black font-bold uppercase text-xs tracking-widest mt-2">Years Of Experience</p>
          </div>
          <div className="absolute -top-8 -left-8 bg-white p-5 rounded-2xl shadow-2xl flex items-center gap-4 z-20">
             <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white" alt="" />
               ))}
             </div>
             <div>
               <p className="text-black text-sm font-black uppercase tracking-tighter">1k+ Reviews</p>
               <div className="flex text-[#F97316]"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
             </div>
          </div>
        </div>
        <div>
          <SectionLabel text="About us" />
          <h2 className="text-5xl md:text-6xl font-black uppercase mb-10 leading-tight">
            We believe fitness <br /> isn't just about <br /> lifting weights
          </h2>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl">
            From specialized strength training to wellness sessions, we focus on the holistic journey of transforming your energy into raw power. Our certified trainers work with you to craft unique paths.
          </p>
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#F97316]/20 flex items-center justify-center text-[#F97316] mt-1"><Check size={14} strokeWidth={4} /></div>
              <p className="text-white font-bold uppercase text-xs tracking-widest">Expert Trainers</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#F97316]/20 flex items-center justify-center text-[#F97316] mt-1"><Check size={14} strokeWidth={4} /></div>
              <p className="text-white font-bold uppercase text-xs tracking-widest">Modern Facilities</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate(AppView.About)}
            className="flex items-center gap-3 text-[#F97316] font-black uppercase text-sm tracking-[0.3em] hover:gap-5 transition-all"
          >
            Read More <ArrowRight size={22} />
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#141414]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <SectionLabel text="Our services" />
              <h2 className="text-5xl md:text-6xl font-black uppercase leading-tight">Where Strength <br /> Meets Power</h2>
            </div>
            <button onClick={() => onNavigate(AppView.Classes)} className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
              More Services <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-[#1A1A1A] p-10 rounded-[2.5rem] border border-white/5 hover:border-[#F97316]/50 transition-all group shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-[#0D0D0D] flex items-center justify-center mb-8 group-hover:bg-[#F97316] transition-colors">
                  <img src={service.icon} alt={service.title} className="w-8 h-8 group-hover:brightness-0 transition-all" />
                </div>
                <h3 className="text-2xl font-black uppercase mb-4 leading-tight">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">{service.description}</p>
                <button className="text-[#F97316] font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 group-hover:gap-3 transition-all">
                  View Details <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <SectionLabel text="Before After" className="justify-center" />
          <h2 className="text-5xl font-black uppercase mb-6 leading-tight">From Effort to Excellence</h2>
          <p className="text-gray-400">Witness the real transformations of our dedicated members.</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#141414] overflow-hidden relative">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionLabel text="Why choose us" />
            <h2 className="text-5xl md:text-6xl font-black uppercase mb-10 leading-tight">Transforming Lives <br /> Through Fitness</h2>
            <p className="text-gray-400 text-lg mb-12">We provide high-end training programs, medical-grade metrics tracking, and a premium environment designed for peak performance.</p>
            <div className="space-y-8">
              <div className="flex gap-6 items-center">
                <div className="w-20 h-20 rounded-full bg-[#F97316]/10 flex items-center justify-center text-[#F97316] shrink-0"><Users size={32} /></div>
                <div>
                   <h4 className="text-4xl font-black">50+</h4>
                   <p className="text-gray-500 font-bold uppercase text-xs tracking-widest mt-1">Certified Trainers</p>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-20 h-20 rounded-full bg-[#F97316]/10 flex items-center justify-center text-[#F97316] shrink-0"><Award size={32} /></div>
                <div>
                   <h4 className="text-4xl font-black">95%</h4>
                   <p className="text-gray-500 font-bold uppercase text-xs tracking-widest mt-1">Member Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-[4/5] rounded-[4rem] overflow-hidden border-8 border-white/5">
                <img src="https://framerusercontent.com/images/aZIgpAG1UkAMMXLwW9zbykpovMw.jpg" className="w-full h-full object-cover" alt="Why Choose Us" />
             </div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#F97316] rounded-full flex items-center justify-center blur-[80px] opacity-20 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <SectionLabel text="Our pricing" className="justify-center" />
            <h2 className="text-5xl font-black uppercase leading-tight">Exclusive Gym Packages</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-[#1A1A1A] rounded-[3rem] p-12 border border-white/5 flex flex-col hover:border-[#F97316]/30 transition-all">
               <h3 className="text-2xl font-black uppercase mb-2">Basic Plan</h3>
               <p className="text-[#F97316] font-bold uppercase text-xs tracking-widest mb-10">Free trial class included</p>
               <div className="flex items-baseline gap-2 mb-10">
                 <span className="text-7xl font-black">$50</span>
                 <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">/Month</span>
               </div>
               <ul className="space-y-6 mb-12 flex-grow">
                 {['Equipment access', '2 group classes/week', 'Locker room access', 'Metric tracking basics'].map((f, i) => (
                   <li key={i} className="flex items-center gap-4 text-sm font-medium text-gray-300">
                     <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[#F97316]"><Check size={14} /></div>
                     {f}
                   </li>
                 ))}
               </ul>
               <button className="w-full bg-white/5 border border-white/10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all">Join Now</button>
            </div>
            {/* Premium Plan */}
            <div className="bg-[#F97316] rounded-[3rem] p-12 border border-[#F97316]/20 flex flex-col shadow-[0_30px_60px_rgba(249,115,22,0.2)]">
               <h3 className="text-2xl font-black uppercase mb-2 text-black">Premium Plan</h3>
               <p className="text-black/60 font-bold uppercase text-xs tracking-widest mb-10">Annual membership discount</p>
               <div className="flex items-baseline gap-2 mb-10">
                 <span className="text-7xl font-black text-black">$120</span>
                 <span className="text-black/60 font-bold uppercase text-xs tracking-widest">/Month</span>
               </div>
               <ul className="space-y-6 mb-12 flex-grow">
                 {['Unlimited equipment access', 'All group classes', 'Sauna & Recovery access', 'Personal training (1/mo)', 'Full Metric Hub access'].map((f, i) => (
                   <li key={i} className="flex items-center gap-4 text-sm font-black uppercase tracking-tight text-black">
                     <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-[#F97316]"><Check size={14} /></div>
                     {f}
                   </li>
                 ))}
               </ul>
               <button className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:scale-105 transition-all">Join Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-24 bg-[#141414]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <SectionLabel text="Our Trainer" />
              <h2 className="text-5xl font-black uppercase leading-tight">Meet Our Expert <br /> Team Member</h2>
            </div>
            <button onClick={() => onNavigate(AppView.Blog)} className="text-[#F97316] font-black uppercase text-sm tracking-widest flex items-center gap-3 hover:gap-5 transition-all">
              More Trainers <ArrowRight size={22} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRAINERS.map((t) => (
              <div key={t.id} className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-6 border-4 border-white/5 relative">
                  <img src={t.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={t.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                     <div className="bg-[#F97316] w-full py-4 rounded-xl text-center text-black font-black uppercase tracking-widest text-xs">View Profile</div>
                  </div>
                </div>
                <h3 className="text-2xl font-black uppercase text-center">{t.name}</h3>
                <p className="text-[#F97316] font-bold uppercase text-xs tracking-widest text-center mt-1">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <SectionLabel text="Blog & News" />
              <h2 className="text-5xl font-black uppercase leading-tight">Take the First <br /> Step to Strength</h2>
            </div>
            <button onClick={() => onNavigate(AppView.Blog)} className="text-[#F97316] font-black uppercase text-sm tracking-widest flex items-center gap-3 hover:gap-5 transition-all">
              More News <ArrowRight size={22} />
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="group cursor-pointer">
                <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 border border-white/5 relative shadow-xl">
                  <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
                  <div className="absolute top-6 left-6 bg-[#F97316] text-black px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {post.date}
                  </div>
                </div>
                <h3 className="text-2xl font-black uppercase leading-tight group-hover:text-[#F97316] transition-colors mb-6">{post.title}</h3>
                <button className="flex items-center gap-3 text-white font-black uppercase text-[10px] tracking-widest hover:text-[#F97316] transition-all">
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 relative text-center">
        <div className="absolute inset-0 z-0">
          <img src="https://framerusercontent.com/images/qUpylwuthK39rTtyrZQPe5g2oQ.png" className="w-full h-full object-cover" alt="CTA" />
          <div className="absolute inset-0 bg-[#F97316]/10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionLabel text="Call to action" className="justify-center" />
          <h2 className="text-5xl md:text-8xl font-black uppercase text-white mb-12 leading-tight max-w-5xl mx-auto">Achieve Your Fitness Goals Now</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
             <button onClick={() => onNavigate(AppView.Contact)} className="bg-[#F97316] text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all">Join Us Today</button>
             <button onClick={() => onNavigate(AppView.AiHub)} className="bg-white text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all">Explore AI Health</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
