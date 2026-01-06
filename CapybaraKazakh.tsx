import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

const CapybaraKazakh: React.FC<Props> = ({ className = '', size = 140 }) => {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div className="animate-float">
        <svg
          width={size}
          height={size}
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Kazakh Hat (Takiya) */}
          <ellipse cx="80" cy="28" rx="35" ry="10" fill="#1a5f7a" />
          <path d="M45 28 L80 5 L115 28" fill="#1a5f7a" />
          <path d="M50 28 L80 10 L110 28" fill="#2980b9" />
          {/* Gold ornament */}
          <circle cx="80" cy="22" r="4" fill="#f1c40f" />
          <path d="M72 18 L80 12 L88 18" stroke="#f1c40f" strokeWidth="2" fill="none" />
          
          {/* Body */}
          <ellipse cx="80" cy="95" rx="38" ry="32" fill="#8B7355" />
          <ellipse cx="80" cy="100" rx="32" ry="25" fill="#9C8465" />
          
          {/* Kazakh vest pattern */}
          <path d="M55 75 L80 70 L105 75 L105 115 L80 120 L55 115 Z" fill="#c0392b" opacity="0.8" />
          <path d="M65 80 L80 78 L95 80 L95 110 L80 112 L65 110 Z" fill="#e74c3c" opacity="0.6" />
          {/* Gold embroidery */}
          <path d="M70 85 L80 82 L90 85" stroke="#f1c40f" strokeWidth="1.5" fill="none" />
          <path d="M70 95 L80 92 L90 95" stroke="#f1c40f" strokeWidth="1.5" fill="none" />
          <circle cx="80" cy="88" r="2" fill="#f1c40f" />
          
          {/* Head */}
          <ellipse cx="80" cy="55" rx="30" ry="26" fill="#8B7355" />
          
          {/* Ears */}
          <ellipse cx="55" cy="38" rx="8" ry="10" fill="#8B7355" />
          <ellipse cx="55" cy="38" rx="5" ry="7" fill="#D4A574" />
          <ellipse cx="105" cy="38" rx="8" ry="10" fill="#8B7355" />
          <ellipse cx="105" cy="38" rx="5" ry="7" fill="#D4A574" />
          
          {/* Snout */}
          <ellipse cx="80" cy="63" rx="18" ry="14" fill="#9C8465" />
          
          {/* Nose */}
          <ellipse cx="80" cy="57" rx="6" ry="4" fill="#5C4033" />
          
          {/* Eyes */}
          <circle cx="68" cy="47" r="5" fill="#2C1810" />
          <circle cx="92" cy="47" r="5" fill="#2C1810" />
          <circle cx="69" cy="46" r="2" fill="white" />
          <circle cx="93" cy="46" r="2" fill="white" />
          
          {/* Blush */}
          <ellipse cx="58" cy="57" rx="6" ry="3" fill="#FFB6C1" opacity="0.5" />
          <ellipse cx="102" cy="57" rx="6" ry="3" fill="#FFB6C1" opacity="0.5" />
          
          {/* Mouth */}
          <path d="M75 67 Q80 71 85 67" stroke="#5C4033" strokeWidth="2" fill="none" strokeLinecap="round" />
          
          {/* Hands */}
          <ellipse cx="50" cy="105" rx="10" ry="8" fill="#8B7355" />
          <ellipse cx="110" cy="105" rx="10" ry="8" fill="#8B7355" />
          
          {/* Feet */}
          <ellipse cx="60" cy="130" rx="12" ry="6" fill="#6B5344" />
          <ellipse cx="100" cy="130" rx="12" ry="6" fill="#6B5344" />
        </svg>
      </div>
    </div>
  );
};

export default CapybaraKazakh;
