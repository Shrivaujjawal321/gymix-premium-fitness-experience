
import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, Search } from 'lucide-react';

const BlogPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionLabel text="Our Journal" className="justify-center" />
          <h1 className="text-6xl font-black uppercase serif mb-8 leading-tight">Fitness Insights & Wellness Wisdom</h1>
          <div className="relative max-w-xl mx-auto mt-10">
            <input type="text" placeholder="Search articles..." className="w-full bg-[#F5F0E8] border-none rounded-full py-4 px-8 pr-16 focus:ring-2 focus:ring-[#C4A052] outline-none transition-all font-medium text-[#1A1A1A]" />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 border border-[#C4A052]/10 relative shadow-sm">
                <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
                <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">
                  {post.date}
                </div>
              </div>
              <h3 className="text-3xl font-black uppercase serif mb-4 group-hover:text-[#C4A052] transition-colors">{post.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6">{post.excerpt}</p>
              <button className="text-[#C4A052] font-black uppercase text-xs tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                Read Article <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
