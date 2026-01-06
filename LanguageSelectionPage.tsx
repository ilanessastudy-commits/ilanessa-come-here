import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import CapybaraKazakh from '@/components/CapybaraKazakh';
import CapybaraKorean from '@/components/CapybaraKorean';

interface Props {
  onLanguageSelected: () => void;
}

const LanguageSelectionPage: React.FC<Props> = ({ onLanguageSelected }) => {
  const { setLanguage } = useLanguage();

  const handleSelectLanguage = (lang: 'ru' | 'kz') => {
    setLanguage(lang);
    localStorage.setItem('koreanAppLanguageLocked', 'true');
    onLanguageSelected();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-8">
      <div className="max-w-md w-full text-center">
        {/* Title */}
        <h1 className="text-3xl font-bold text-foreground mb-2 animate-fade-up">
          Добро пожаловать!
        </h1>
        <h2 className="text-xl text-primary font-medium mb-6 animate-fade-up delay-100">
          Қош келдіңіз!
        </h2>

        {/* Capybaras */}
        <div className="flex justify-center items-end gap-2 mb-8 animate-fade-up delay-200">
          <CapybaraKazakh size={120} />
          <CapybaraKorean size={120} />
        </div>

        {/* Subtitle */}
        <p className="text-muted-foreground mb-8 animate-fade-up delay-300">
          Выберите язык обучения
        </p>

        {/* Language buttons */}
        <div className="space-y-4 mb-6 animate-fade-up delay-400">
          <button
            onClick={() => handleSelectLanguage('ru')}
            className="w-full bg-card hover:bg-accent rounded-2xl p-5 shadow-card hover:shadow-glow transition-all duration-200 flex items-center gap-4"
          >
            <span className="text-4xl">🇷🇺</span>
            <div className="text-left flex-1">
              <p className="text-lg font-bold text-foreground">Русский</p>
              <p className="text-sm text-muted-foreground">Russian</p>
            </div>
          </button>

          <button
            onClick={() => handleSelectLanguage('kz')}
            className="w-full bg-card hover:bg-accent rounded-2xl p-5 shadow-card hover:shadow-glow transition-all duration-200 flex items-center gap-4"
          >
            <span className="text-4xl">🇰🇿</span>
            <div className="text-left flex-1">
              <p className="text-lg font-bold text-foreground">Қазақша</p>
              <p className="text-sm text-muted-foreground">Kazakh</p>
            </div>
          </button>
        </div>

        {/* Warning */}
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 animate-fade-up delay-500">
          <p className="text-sm text-destructive/80">
            ⚠️ Выбранный язык нельзя будет изменить позже
          </p>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionPage;
