import React from 'react';

const Logo = ({
  className = "flex",
  textColor = "text-dark",
  subtext = "PINTURAS INDUSTRIALES",
  showText = true,
  subtextClassName = "",
}) => {
  return (
    <div className={`flex items-center gap-2 select-none group ${className}`}>
      
      {/* Official OXIDUR Symbol (Recreated as premium SVG) */}
      <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 relative">
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full drop-shadow-[0_4px_12px_rgba(224,123,42,0.2)] transition-transform duration-500 group-hover:scale-110" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Orange Circle with breakout path */}
          <path 
            d="M48 15 C28.67 15 13 30.67 13 50 C13 69.33 28.67 85 48 85 C67.33 85 83 69.33 83 50 C83 45 81.8 40.2 79.8 36" 
            stroke="#E07B2A" 
            strokeWidth="12" 
            strokeLinecap="round" 
            fill="none" 
          />
          
          {/* The Breakout 'Check' Stroke */}
          <path 
            d="M35 52 L48 65 L88 25" 
            stroke="#E07B2A" 
            strokeWidth="12" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            fill="none" 
          />
        </svg>
      </div>
      
      {/* Official Typography */}
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline">
            <span className={`text-2xl md:text-3xl font-black tracking-[-0.02em] uppercase ${textColor === 'text-dark' ? 'text-[#1A1A1A]' : textColor} leading-none`}>
               OXI<span className="text-primary">DUR</span>
            </span>
            <span className="text-primary text-[10px] md:text-xs ml-0.5 font-black">®</span>
          </div>
          <span
            className={`text-[8px] md:text-[9.5px] font-black uppercase tracking-[0.45em] text-gray-400 mt-1 opacity-90 whitespace-nowrap ${subtextClassName}`}
          >
             {subtext}
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
