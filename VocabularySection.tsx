import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import FlashCard, { FlashCardData } from '@/components/FlashCard';
import QuizComponent, { QuizQuestion } from '@/components/QuizComponent';
import CapybaraCongrats from '@/components/CapybaraCongrats';

interface VocabularyCategory {
  id: string;
  title: string;
  titleKz: string;
  cards: FlashCardData[];
}

const vocabularyData: VocabularyCategory[] = [
  {
    id: 'greetings',
    title: 'Приветствия',
    titleKz: 'Сәлемдесу',
    cards: [
      { id: 'g1', wordRu: 'Привет', wordKz: 'Сәлем', wordKorean: '안녕', romanization: 'annyeong' },
      { id: 'g2', wordRu: 'Здравствуйте', wordKz: 'Сәлеметсіз бе', wordKorean: '안녕하세요', romanization: 'annyeonghaseyo' },
      { id: 'g3', wordRu: 'Доброе утро', wordKz: 'Қайырлы таң', wordKorean: '좋은 아침', romanization: 'joeun achim' },
      { id: 'g4', wordRu: 'Добрый день', wordKz: 'Қайырлы күн', wordKorean: '좋은 오후', romanization: 'joeun ohu' },
      { id: 'g5', wordRu: 'До свидания', wordKz: 'Сау болыңыз', wordKorean: '안녕히 가세요', romanization: 'annyeonghi gaseyo' },
      { id: 'g6', wordRu: 'Спасибо', wordKz: 'Рахмет', wordKorean: '감사합니다', romanization: 'gamsahamnida' },
      { id: 'g7', wordRu: 'Пожалуйста', wordKz: 'Өтінемін', wordKorean: '천만에요', romanization: 'cheonmaneyo' },
      { id: 'g8', wordRu: 'Извините', wordKz: 'Кешіріңіз', wordKorean: '죄송합니다', romanization: 'joesonghamnida' },
    ],
  },
  {
    id: 'numbers',
    title: 'Числа',
    titleKz: 'Сандар',
    cards: [
      { id: 'n1', wordRu: 'Один', wordKz: 'Бір', wordKorean: '하나', romanization: 'hana' },
      { id: 'n2', wordRu: 'Два', wordKz: 'Екі', wordKorean: '둘', romanization: 'dul' },
      { id: 'n3', wordRu: 'Три', wordKz: 'Үш', wordKorean: '셋', romanization: 'set' },
      { id: 'n4', wordRu: 'Четыре', wordKz: 'Төрт', wordKorean: '넷', romanization: 'net' },
      { id: 'n5', wordRu: 'Пять', wordKz: 'Бес', wordKorean: '다섯', romanization: 'daseot' },
      { id: 'n6', wordRu: 'Шесть', wordKz: 'Алты', wordKorean: '여섯', romanization: 'yeoseot' },
      { id: 'n7', wordRu: 'Семь', wordKz: 'Жеті', wordKorean: '일곱', romanization: 'ilgop' },
      { id: 'n8', wordRu: 'Восемь', wordKz: 'Сегіз', wordKorean: '여덟', romanization: 'yeodeol' },
      { id: 'n9', wordRu: 'Девять', wordKz: 'Тоғыз', wordKorean: '아홉', romanization: 'ahop' },
      { id: 'n10', wordRu: 'Десять', wordKz: 'Он', wordKorean: '열', romanization: 'yeol' },
    ],
  },
  {
    id: 'family',
    title: 'Семья',
    titleKz: 'Отбасы',
    cards: [
      { id: 'f1', wordRu: 'Мама', wordKz: 'Ана', wordKorean: '엄마', romanization: 'eomma' },
      { id: 'f2', wordRu: 'Папа', wordKz: 'Әке', wordKorean: '아빠', romanization: 'appa' },
      { id: 'f3', wordRu: 'Старший брат (для девушки)', wordKz: 'Ағай', wordKorean: '오빠', romanization: 'oppa' },
      { id: 'f4', wordRu: 'Старшая сестра (для парня)', wordKz: 'Әпке', wordKorean: '누나', romanization: 'nuna' },
      { id: 'f5', wordRu: 'Младший брат/сестра', wordKz: 'Кіші бауыр', wordKorean: '동생', romanization: 'dongsaeng' },
      { id: 'f6', wordRu: 'Бабушка', wordKz: 'Әже', wordKorean: '할머니', romanization: 'halmeoni' },
      { id: 'f7', wordRu: 'Дедушка', wordKz: 'Ата', wordKorean: '할아버지', romanization: 'harabeoji' },
    ],
  },
  {
    id: 'food',
    title: 'Еда',
    titleKz: 'Тамақ',
    cards: [
      { id: 'fo1', wordRu: 'Рис', wordKz: 'Күріш', wordKorean: '밥', romanization: 'bap' },
      { id: 'fo2', wordRu: 'Кимчи', wordKz: 'Кимчи', wordKorean: '김치', romanization: 'gimchi' },
      { id: 'fo3', wordRu: 'Мясо', wordKz: 'Ет', wordKorean: '고기', romanization: 'gogi' },
      { id: 'fo4', wordRu: 'Вода', wordKz: 'Су', wordKorean: '물', romanization: 'mul' },
      { id: 'fo5', wordRu: 'Чай', wordKz: 'Шай', wordKorean: '차', romanization: 'cha' },
      { id: 'fo6', wordRu: 'Кофе', wordKz: 'Кофе', wordKorean: '커피', romanization: 'keopi' },
    ],
  },
  {
    id: 'colors',
    title: 'Цвета',
    titleKz: 'Түстер',
    cards: [
      { id: 'c1', wordRu: 'Красный', wordKz: 'Қызыл', wordKorean: '빨간색', romanization: 'ppalgansaek' },
      { id: 'c2', wordRu: 'Синий', wordKz: 'Көк', wordKorean: '파란색', romanization: 'paransaek' },
      { id: 'c3', wordRu: 'Жёлтый', wordKz: 'Сары', wordKorean: '노란색', romanization: 'noransaek' },
      { id: 'c4', wordRu: 'Зелёный', wordKz: 'Жасыл', wordKorean: '초록색', romanization: 'choroksaek' },
      { id: 'c5', wordRu: 'Белый', wordKz: 'Ақ', wordKorean: '하얀색', romanization: 'hayansaek' },
      { id: 'c6', wordRu: 'Чёрный', wordKz: 'Қара', wordKorean: '검은색', romanization: 'geomeunsaek' },
    ],
  },
];

type ViewState = 'categories' | 'cards' | 'quiz' | 'complete';

interface Props {
  onBack: () => void;
}

const VocabularySection: React.FC<Props> = ({ onBack }) => {
  const { language, t } = useLanguage();
  const { user, markWordLearned, addPoints } = useUser();
  const [viewState, setViewState] = useState<ViewState>('categories');
  const [selectedCategory, setSelectedCategory] = useState<VocabularyCategory | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [knownCards, setKnownCards] = useState<string[]>([]);
  const [unknownCards, setUnknownCards] = useState<string[]>([]);

  const getCategoryProgress = (category: VocabularyCategory) => {
    const learned = category.cards.filter(c => user.learnedWords.includes(c.id)).length;
    return { learned, total: category.cards.length };
  };

  const handleCategoryClick = (category: VocabularyCategory) => {
    setSelectedCategory(category);
    setCurrentCardIndex(0);
    setKnownCards([]);
    setUnknownCards([]);
    setViewState('cards');
  };

  const handleKnown = () => {
    if (!selectedCategory) return;
    const card = selectedCategory.cards[currentCardIndex];
    setKnownCards(prev => [...prev, card.id]);
    markWordLearned(card.id);
    moveToNextCard();
  };

  const handleUnknown = () => {
    if (!selectedCategory) return;
    const card = selectedCategory.cards[currentCardIndex];
    setUnknownCards(prev => [...prev, card.id]);
    moveToNextCard();
  };

  const moveToNextCard = () => {
    if (!selectedCategory) return;
    if (currentCardIndex < selectedCategory.cards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      // All cards reviewed, start quiz
      setViewState('quiz');
    }
  };

  const generateQuizQuestions = (): QuizQuestion[] => {
    if (!selectedCategory) return [];
    
    return selectedCategory.cards.slice(0, 5).map((card, index) => {
      const wrongOptions = selectedCategory.cards
        .filter(c => c.id !== card.id)
        .slice(0, 3)
        .map(c => c.wordKorean);
      
      const options = [card.wordKorean, ...wrongOptions].sort(() => Math.random() - 0.5);
      const correctIndex = options.indexOf(card.wordKorean);

      return {
        id: `vocab-${card.id}`,
        type: 'multiple-choice' as const,
        question: `Как по-корейски "${language === 'ru' ? card.wordRu : card.wordKz}"?`,
        questionKz: `"${card.wordKz}" корей тілінде қалай?`,
        options,
        correctAnswer: correctIndex,
      };
    });
  };

  const handleQuizComplete = (score: number, passed: boolean) => {
    if (passed) {
      addPoints(20);
    }
    setViewState('complete');
  };

  const handleFinish = () => {
    setViewState('categories');
    setSelectedCategory(null);
    setCurrentCardIndex(0);
    setKnownCards([]);
    setUnknownCards([]);
  };

  if (viewState === 'complete') {
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto text-center">
          <CapybaraCongrats message={language === 'ru' ? 'Отлично!' : 'Керемет!'} />
          
          <div className="bg-card rounded-2xl p-6 shadow-card mt-6">
            <h3 className="font-bold text-lg text-foreground mb-4">
              {language === 'ru' ? 'Результаты' : 'Нәтижелер'}
            </h3>
            <div className="flex justify-around">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-500">{knownCards.length}</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ru' ? 'Знаю' : 'Білемін'}
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-destructive">{unknownCards.length}</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ru' ? 'Повторить' : 'Қайталау'}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleFinish}
            className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-6"
          >
            {language === 'ru' ? 'Продолжить' : 'Жалғастыру'}
          </button>
        </div>
      </div>
    );
  }

  if (viewState === 'quiz' && selectedCategory) {
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setViewState('complete')}
              className="p-2 rounded-xl bg-secondary hover:bg-accent transition-colors"
            >
              <ChevronLeft size={24} className="text-foreground" />
            </button>
            <h1 className="text-xl font-bold text-foreground">
              {language === 'ru' ? 'Мини-тест' : 'Мини-тест'}
            </h1>
          </div>

          <QuizComponent
            questions={generateQuizQuestions()}
            onComplete={handleQuizComplete}
            passingScore={60}
          />
        </div>
      </div>
    );
  }

  if (viewState === 'cards' && selectedCategory) {
    const currentCard = selectedCategory.cards[currentCardIndex];
    
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => {
                setViewState('categories');
                setSelectedCategory(null);
              }}
              className="p-2 rounded-xl bg-secondary hover:bg-accent transition-colors"
            >
              <ChevronLeft size={24} className="text-foreground" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-foreground">
                {language === 'ru' ? selectedCategory.title : selectedCategory.titleKz}
              </h1>
              <p className="text-sm text-muted-foreground">
                {currentCardIndex + 1} / {selectedCategory.cards.length}
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-secondary rounded-full overflow-hidden mb-8">
            <div
              className="h-full gradient-primary transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / selectedCategory.cards.length) * 100}%` }}
            />
          </div>

          <FlashCard
            card={currentCard}
            onKnown={handleKnown}
            onUnknown={handleUnknown}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-4 px-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-secondary hover:bg-accent transition-colors"
          >
            <ChevronLeft size={24} className="text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-foreground">{t('vocabulary')}</h1>
            <p className="text-sm text-muted-foreground">
              {language === 'ru' ? 'Учите слова с карточками' : 'Сөздерді карточкалармен үйреніңіз'}
            </p>
          </div>
        </div>

        <div className="space-y-3 animate-fade-up">
          {vocabularyData.map((category) => {
            const progress = getCategoryProgress(category);
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category)}
                className="w-full bg-card rounded-xl p-4 shadow-soft hover:shadow-card transition-all duration-200 text-left"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-foreground">
                      {language === 'ru' ? category.title : category.titleKz}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.cards.length} {language === 'ru' ? 'карточек' : 'карточка'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">
                      {progress.learned}/{progress.total}
                    </span>
                    <ChevronRight size={20} className="text-muted-foreground" />
                  </div>
                </div>
                <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-primary transition-all duration-500"
                    style={{ width: `${(progress.learned / progress.total) * 100}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VocabularySection;
