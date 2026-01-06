import React from 'react';

interface Props {
  message?: string;
  className?: string;
}

const CapybaraCongrats: React.FC<Props> = ({ message = 'Молодец!', className = '' }) => {
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className="relative">
        {/* Confetti */}
        <div className="absolute -top-4 -left-4 text-2xl animate-bounce">🎉</div>
        <div className="absolute -top-4 -right-4 text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>✨</div>
        
        <svg
          width="100"
          height="100"
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg animate-pulse-soft"
        >
          {/* Body */}
          <ellipse cx="80" cy="95" rx="35" ry="30" fill="#8B7355" />
          <ellipse cx="80" cy="100" rx="28" ry="23" fill="#9C8465" />
          
          {/* Head */}
          <ellipse cx="80" cy="55" rx="28" ry="24" fill="#8B7355" />
          
          {/* Ears */}
          <ellipse cx="56" cy="38" rx="7" ry="9" fill="#8B7355" />
          <ellipse cx="56" cy="38" rx="4" ry="6" fill="#D4A574" />
          <ellipse cx="104" cy="38" rx="7" ry="9" fill="#8B7355" />
          <ellipse cx="104" cy="38" rx="4" ry="6" fill="#D4A574" />
          
          {/* Snout */}
          <ellipse cx="80" cy="62" rx="16" ry="12" fill="#9C8465" />
          
          {/* Nose */}
          <ellipse cx="80" cy="56" rx="5" ry="3" fill="#5C4033" />
          
          {/* Happy closed eyes */}
          <path d="M65 48 Q70 44 75 48" stroke="#2C1810" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M85 48 Q90 44 95 48" stroke="#2C1810" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          
          {/* Big happy blush */}
          <ellipse cx="58" cy="55" rx="7" ry="4" fill="#FFB6C1" opacity="0.6" />
          <ellipse cx="102" cy="55" rx="7" ry="4" fill="#FFB6C1" opacity="0.6" />
          
          {/* Big smile */}
          <path d="M70 65 Q80 75 90 65" stroke="#5C4033" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          
          {/* Raised paws celebrating */}
          <ellipse cx="45" cy="80" rx="10" ry="8" fill="#8B7355" />
          <ellipse cx="115" cy="80" rx="10" ry="8" fill="#8B7355" />
          
          {/* Stars around */}
          <text x="35" y="50" fontSize="14" fill="hsl(270, 60%, 55%)">★</text>
          <text x="115" y="50" fontSize="14" fill="hsl(270, 60%, 55%)">★</text>
          
          {/* Feet */}
          <ellipse cx="60" cy="130" rx="11" ry="5" fill="#6B5344" />
          <ellipse cx="100" cy="130" rx="11" ry="5" fill="#6B5344" />
        </svg>
      </div>
      
      <div className="bg-primary/10 rounded-2xl px-4 py-2 text-center">
        <p className="text-primary font-bold text-lg">{message}</p>
        <p className="text-primary/70 text-sm">Ты справился! 🎉</p>
      </div>
    </div>
  );
};

export default CapybaraCongrats;
