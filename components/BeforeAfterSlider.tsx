
import React, { useState, useRef } from 'react';

const BeforeAfterSlider: React.FC = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const relativeX = x - rect.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
    setPosition(percentage);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[16/10] rounded-[3rem] overflow-hidden cursor-ew-resize select-none border-8 border-white/5 shadow-2xl"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e)}
      onTouchMove={handleMove}
      onMouseDown={handleMove}
    >
      {/* After Image */}
      <img 
        src="https://framerusercontent.com/images/UyMAi8cJ3wvrpplMmd1XCtpQnM.jpg" 
        alt="After" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Before Image */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img 
          src="https://framerusercontent.com/images/TycNWddsDEVPWmMzkkVc8i1YIk.jpg" 
          alt="Before" 
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${100 / (position / 100)}%` }}
        />
        <div className="absolute top-8 left-8 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 text-white">Initial State</div>
      </div>
      
      <div className="absolute top-8 right-8 bg-[#F97316] px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-black shadow-xl">Final Form</div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-[#F97316] cursor-ew-resize flex items-center justify-center"
        style={{ left: `${position}%` }}
      >
        <div className="w-12 h-12 bg-[#F97316] rounded-2xl flex items-center justify-center shadow-2xl border-4 border-[#0D0D0D] rotate-45 transform transition-transform hover:scale-110">
          <div className="flex gap-1 -rotate-45">
             <div className="w-1 h-3 bg-black rounded-full" />
             <div className="w-1 h-3 bg-black rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
