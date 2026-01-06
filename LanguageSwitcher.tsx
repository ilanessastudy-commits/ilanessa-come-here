import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-secondary rounded-xl p-1">
      <button
        onClick={() => setLanguage('ru')}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
          language === 'ru'
            ? 'bg-primary text-primary-foreground shadow-soft'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        🇷🇺 RU
      </button>
      <button
        onClick={() => setLanguage('kz')}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
          language === 'kz'
            ? 'bg-primary text-primary-foreground shadow-soft'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        🇰🇿 KZ
      </button>
    </div>
  );
};

export default LanguageSwitcher;
