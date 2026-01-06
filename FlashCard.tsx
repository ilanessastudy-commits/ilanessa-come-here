import React, { useState } from 'react';
import { Volume2, Check, X, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export interface FlashCardData {
  id: string;
  wordRu: string;
  wordKz: string;
  wordKorean: string;
  romanization: string;
  audioUrl?: string;
}

interface Props {
  card: FlashCardData;
  onKnown: () => void;
  onUnknown: () => void;
  showButtons?: boolean;
}

const FlashCard: React.FC<Props> = ({ card, onKnown, onUnknown, showButtons = true }) => {
  const { language } = useLanguage();
  const [isFlipped, setIsFlipped] = useState(false);

  const frontWord = language === 'ru' ? card.wordRu : card.wordKz;

  const playAudio = () => {
    if (card.audioUrl) {
      const audio = new Audio(card.audioUrl);
      audio.play();
    } else {
      // Use browser's speech synthesis as fallback
      const utterance = new SpeechSynthesisUtterance(card.wordKorean);
      utterance.lang = 'ko-KR';
      speechSynthesis.speak(utterance);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Card container with perspective */}
      <div 
        className="relative h-64 cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={handleFlip}
      >
        <div
          className={`absolute inset-0 transition-transform duration-500`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front side */}
          <div
            className="absolute inset-0 bg-card rounded-2xl shadow-card border-2 border-primary/20 flex flex-col items-center justify-center p-6"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <p className="text-sm text-muted-foreground mb-2">
              {language === 'ru' ? 'Русский' : 'Қазақша'}
            </p>
            <p className="text-3xl font-bold text-foreground text-center">
              {frontWord}
            </p>
            <p className="text-sm text-primary mt-4">Нажмите, чтобы перевернуть</p>
          </div>

          {/* Back side */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl shadow-card border-2 border-primary/30 flex flex-col items-center justify-center p-6"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <p className="text-sm text-muted-foreground mb-2">한국어</p>
            <p className="text-4xl font-bold text-primary mb-2">
              {card.wordKorean}
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              [{card.romanization}]
            </p>
            
            {/* Audio button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                playAudio();
              }}
              className="p-3 rounded-full bg-primary text-primary-foreground shadow-glow hover:scale-110 transition-all"
            >
              <Volume2 size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      {showButtons && isFlipped && (
        <div className="flex gap-4 mt-6 animate-fade-up">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped(false);
              onUnknown();
            }}
            className="flex-1 bg-destructive/10 text-destructive border-2 border-destructive/30 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-destructive/20 transition-all"
          >
            <X size={20} />
            {language === 'ru' ? 'Не знаю' : 'Білмеймін'}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped(false);
              onKnown();
            }}
            className="flex-1 bg-green-500/10 text-green-600 border-2 border-green-500/30 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-500/20 transition-all"
          >
            <Check size={20} />
            {language === 'ru' ? 'Знаю' : 'Білемін'}
          </button>
        </div>
      )}

      {/* Flip hint when not flipped */}
      {!isFlipped && (
        <div className="flex justify-center mt-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <RotateCcw size={16} />
            <span>{language === 'ru' ? 'Нажмите на карточку' : 'Карточканы басыңыз'}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashCard;
