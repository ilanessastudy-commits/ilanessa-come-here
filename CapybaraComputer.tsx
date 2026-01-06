import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

const CapybaraComputer: React.FC<Props> = ({ className = '', size = 120 }) => {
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
        {/* Computer Monitor */}
        <rect x="55" y="70" width="50" height="38" rx="3" fill="#2d2d2d" />
        <rect x="58" y="73" width="44" height="30" rx="2" fill="hsl(270, 60%, 45%)" />
        {/* Screen content */}
        <text x="70" y="92" fontSize="12" fill="white" fontWeight="bold">한글</text>
        {/* Monitor stand */}
        <rect x="75" y="108" width="10" height="8" fill="#2d2d2d" />
        <rect x="68" y="116" width="24" height="4" rx="1" fill="#3d3d3d" />
        
        {/* Keyboard */}
        <rect x="50" y="122" width="60" height="12" rx="2" fill="#4d4d4d" />
        <rect x="53" y="124" width="8" height="3" rx="1" fill="#6d6d6d" />
        <rect x="63" y="124" width="8" height="3" rx="1" fill="#6d6d6d" />
        <rect x="73" y="124" width="8" height="3" rx="1" fill="#6d6d6d" />
        <rect x="83" y="124" width="8" height="3" rx="1" fill="#6d6d6d" />
        <rect x="93" y="124" width="14" height="3" rx="1" fill="#6d6d6d" />
        <rect x="53" y="129" width="54" height="3" rx="1" fill="#6d6d6d" />
        
        {/* Body - behind computer */}
        <ellipse cx="80" cy="85" rx="32" ry="28" fill="#8B7355" />
        <ellipse cx="80" cy="90" rx="26" ry="22" fill="#9C8465" />
        
        {/* Head - peeking over monitor */}
        <ellipse cx="80" cy="50" rx="26" ry="22" fill="#8B7355" />
        
        {/* Ears */}
        <ellipse cx="58" cy="35" rx="7" ry="8" fill="#8B7355" />
        <ellipse cx="58" cy="35" rx="4" ry="5" fill="#D4A574" />
        <ellipse cx="102" cy="35" rx="7" ry="8" fill="#8B7355" />
        <ellipse cx="102" cy="35" rx="4" ry="5" fill="#D4A574" />
        
        {/* Snout */}
        <ellipse cx="80" cy="57" rx="15" ry="12" fill="#9C8465" />
        
        {/* Nose */}
        <ellipse cx="80" cy="52" rx="5" ry="3" fill="#5C4033" />
        
        {/* Eyes - focused on screen */}
        <circle cx="70" cy="44" r="4" fill="#2C1810" />
        <circle cx="90" cy="44" r="4" fill="#2C1810" />
        <circle cx="71" cy="43" r="1.5" fill="white" />
        <circle cx="91" cy="43" r="1.5" fill="white" />
        
        {/* Slight smile */}
        <path d="M76 60 Q80 63 84 60" stroke="#5C4033" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        
        {/* Paws on keyboard */}
        <ellipse cx="60" cy="122" rx="8" ry="5" fill="#8B7355" />
        <ellipse cx="100" cy="122" rx="8" ry="5" fill="#8B7355" />
      </svg>
    </div>
  );
};

export default CapybaraComputer;
