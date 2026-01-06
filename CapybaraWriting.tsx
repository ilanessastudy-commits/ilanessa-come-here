import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

const CapybaraWriting: React.FC<Props> = ({ className = '', size = 120 }) => {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Desk */}
        <rect x="20" y="110" width="120" height="8" rx="2" fill="hsl(270, 40%, 35%)" />
        <rect x="25" y="118" width="10" height="20" fill="hsl(270, 40%, 30%)" />
        <rect x="125" y="118" width="10" height="20" fill="hsl(270, 40%, 30%)" />
        
        {/* Paper */}
        <rect x="50" y="90" width="45" height="35" rx="2" fill="white" />
        <line x1="55" y1="98" x2="85" y2="98" stroke="hsl(270, 30%, 80%)" strokeWidth="1" />
        <line x1="55" y1="105" x2="80" y2="105" stroke="hsl(270, 30%, 80%)" strokeWidth="1" />
        <line x1="55" y1="112" x2="82" y2="112" stroke="hsl(270, 30%, 80%)" strokeWidth="1" />
        
        {/* Pencil in hand */}
        <rect x="88" y="85" width="4" height="30" rx="1" fill="#f1c40f" transform="rotate(25, 90, 100)" />
        <polygon points="92,115 90,122 94,122" fill="#ffd8a8" transform="rotate(25, 90, 100)" />
        
        {/* Body */}
        <ellipse cx="80" cy="75" rx="32" ry="28" fill="#8B7355" />
        <ellipse cx="80" cy="80" rx="26" ry="22" fill="#9C8465" />
        
        {/* Head - looking down at paper */}
        <ellipse cx="80" cy="45" rx="26" ry="22" fill="#8B7355" />
        
        {/* Ears */}
        <ellipse cx="58" cy="30" rx="7" ry="8" fill="#8B7355" />
        <ellipse cx="58" cy="30" rx="4" ry="5" fill="#D4A574" />
        <ellipse cx="102" cy="30" rx="7" ry="8" fill="#8B7355" />
        <ellipse cx="102" cy="30" rx="4" ry="5" fill="#D4A574" />
        
        {/* Snout */}
        <ellipse cx="80" cy="52" rx="15" ry="12" fill="#9C8465" />
        
        {/* Nose */}
        <ellipse cx="80" cy="47" rx="5" ry="3" fill="#5C4033" />
        
        {/* Eyes - focused/looking down */}
        <ellipse cx="70" cy="40" rx="4" ry="3" fill="#2C1810" />
        <ellipse cx="90" cy="40" rx="4" ry="3" fill="#2C1810" />
        <circle cx="71" cy="39" r="1.5" fill="white" />
        <circle cx="91" cy="39" r="1.5" fill="white" />
        
        {/* Concentrated expression */}
        <path d="M77 55 Q80 57 83 55" stroke="#5C4033" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        
        {/* Arms on desk */}
        <ellipse cx="55" cy="95" rx="10" ry="7" fill="#8B7355" />
        <ellipse cx="95" cy="92" rx="10" ry="7" fill="#8B7355" />
      </svg>
    </div>
  );
};

export default CapybaraWriting;
