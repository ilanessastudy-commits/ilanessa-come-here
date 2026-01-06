import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

const CapybaraKorean: React.FC<Props> = ({ className = '', size = 140 }) => {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div className="animate-float" style={{ animationDelay: '0.5s' }}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Korean Gat Hat */}
          <ellipse cx="80" cy="32" rx="40" ry="6" fill="#1a1a1a" />
          <ellipse cx="80" cy="20" rx="18" ry="14" fill="#1a1a1a" />
          <ellipse cx="80" cy="20" rx="12" ry="10" fill="#2d2d2d" />
          
          {/* Body */}
          <ellipse cx="80" cy="95" rx="38" ry="32" fill="#8B7355" />
          <ellipse cx="80" cy="100" rx="32" ry="25" fill="#9C8465" />
          
          {/* Hanbok (Korean traditional dress) */}
          <path d="M55 75 L80 70 L105 75 L105 115 L80 120 L55 115 Z" fill="hsl(270, 60%, 45%)" />
          <path d="M60 78 L80 74 L100 78 L100 112 L80 116 L60 112 Z" fill="hsl(270, 60%, 55%)" />
          {/* Collar */}
          <path d="M65 75 L80 70 L95 75 L85 85 L80 82 L75 85 Z" fill="white" />
          {/* Ribbon */}
          <path d="M78 85 L75 100 L73 95" stroke="hsl(350, 70%, 50%)" strokeWidth="3" fill="none" />
          <path d="M82 85 L85 100 L87 95" stroke="hsl(350, 70%, 50%)" strokeWidth="3" fill="none" />
          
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
          
          {/* Happy smile */}
          <path d="M73 67 Q80 73 87 67" stroke="#5C4033" strokeWidth="2" fill="none" strokeLinecap="round" />
          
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

export default CapybaraKorean;
