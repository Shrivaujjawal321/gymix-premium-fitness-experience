
import React from 'react';

interface SectionLabelProps {
  text: string;
  icon?: string;
  className?: string;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ text, icon, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 mb-6 ${className}`}>
      <div className="w-3 h-3 bg-[#F97316] rotate-45" />
      <span className="text-[#F97316] text-xs font-black uppercase tracking-[0.4em] leading-none">{text}</span>
      <div className="w-12 h-[1px] bg-[#F97316]/20" />
    </div>
  );
};

export default SectionLabel;
