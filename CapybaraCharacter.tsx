import React from 'react';

const CapybaraCharacter: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-6">
      <div className="animate-float">
        <svg
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Book */}
          <rect x="35" y="95" width="50" height="35" rx="3" fill="hsl(270, 60%, 45%)" />
          <rect x="37" y="97" width="23" height="31" rx="2" fill="hsl(270, 50%, 90%)" />
          <rect x="62" y="97" width="21" height="31" rx="2" fill="hsl(270, 40%, 95%)" />
          <line x1="42" y1="105" x2="55" y2="105" stroke="hsl(270, 30%, 70%)" strokeWidth="2" />
          <line x1="42" y1="112" x2="53" y2="112" stroke="hsl(270, 30%, 70%)" strokeWidth="2" />
          <line x1="42" y1="119" x2="55" y2="119" stroke="hsl(270, 30%, 70%)" strokeWidth="2" />
          <text x="67" y="115" fontSize="10" fill="hsl(270, 60%, 45%)" fontWeight="bold">한</text>
          
          {/* Body */}
          <ellipse cx="80" cy="85" rx="38" ry="32" fill="#8B7355" />
          <ellipse cx="80" cy="90" rx="32" ry="25" fill="#9C8465" />
          
          {/* Head */}
          <ellipse cx="80" cy="50" rx="30" ry="26" fill="#8B7355" />
          
          {/* Ears */}
          <ellipse cx="55" cy="32" rx="8" ry="10" fill="#8B7355" />
          <ellipse cx="55" cy="32" rx="5" ry="7" fill="#D4A574" />
          <ellipse cx="105" cy="32" rx="8" ry="10" fill="#8B7355" />
          <ellipse cx="105" cy="32" rx="5" ry="7" fill="#D4A574" />
          
          {/* Snout */}
          <ellipse cx="80" cy="58" rx="18" ry="14" fill="#9C8465" />
          
          {/* Nose */}
          <ellipse cx="80" cy="52" rx="6" ry="4" fill="#5C4033" />
          
          {/* Eyes */}
          <circle cx="68" cy="42" r="5" fill="#2C1810" />
          <circle cx="92" cy="42" r="5" fill="#2C1810" />
          <circle cx="69" cy="41" r="2" fill="white" />
          <circle cx="93" cy="41" r="2" fill="white" />
          
          {/* Blush */}
          <ellipse cx="58" cy="52" rx="6" ry="3" fill="#FFB6C1" opacity="0.5" />
          <ellipse cx="102" cy="52" rx="6" ry="3" fill="#FFB6C1" opacity="0.5" />
          
          {/* Mouth */}
          <path d="M75 62 Q80 66 85 62" stroke="#5C4033" strokeWidth="2" fill="none" strokeLinecap="round" />
          
          {/* Hands holding book */}
          <ellipse cx="50" cy="100" rx="10" ry="8" fill="#8B7355" />
          <ellipse cx="90" cy="102" rx="10" ry="8" fill="#8B7355" />
          
          {/* Feet */}
          <ellipse cx="60" cy="120" rx="12" ry="6" fill="#6B5344" />
          <ellipse cx="100" cy="120" rx="12" ry="6" fill="#6B5344" />
        </svg>
      </div>
    </div>
  );
};

export default CapybaraCharacter;
