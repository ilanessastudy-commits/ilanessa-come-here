import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const MotivationalText: React.FC = () => {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const motivations = [
    'motivation1',
    'motivation2',
    'motivation3',
    'motivation4',
    'motivation5',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % motivations.length);
        setIsAnimating(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, [motivations.length]);

  return (
    <div className="text-center py-4">
      <p 
        className={`text-lg font-semibold text-primary transition-all duration-300 ${
          isAnimating ? 'opacity-0 transform translate-y-2' : 'opacity-100 transform translate-y-0'
        }`}
      >
        {t(motivations[currentIndex])}
      </p>
    </div>
  );
};

export default MotivationalText;
