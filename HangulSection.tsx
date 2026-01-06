import React, { useState } from 'react';
import { ChevronLeft, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import VideoPlayer from '@/components/VideoPlayer';
import QuizComponent, { QuizQuestion } from '@/components/QuizComponent';
import CapybaraWriting from '@/components/CapybaraWriting';
import LessonCircle from '@/components/LessonCircle';

interface HangulLesson {
  id: number;
  title: string;
  titleKz: string;
  videoUrl?: string;
  questions: QuizQuestion[];
}

// Sample hangul lessons data - 11 lessons
const hangulLessonsData: HangulLesson[] = [
  {
    id: 1,
    title: 'Введение в Хангыль',
    titleKz: 'Хангыльге кіріспе',
    videoUrl: '',
    questions: [
      {
        id: 'h1q1',
        type: 'multiple-choice',
        question: 'Как называется корейский алфавит?',
        questionKz: 'Корей әліпбиі қалай аталады?',
        options: ['Катакана', 'Хангыль', 'Хирагана', 'Кандзи'],
        correctAnswer: 1,
      },
      {
        id: 'h1q2',
        type: 'multiple-choice',
        question: 'Сколько гласных в корейском алфавите?',
        questionKz: 'Корей әліпбиінде қанша дауысты дыбыс бар?',
        options: ['10', '14', '21', '24'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 2,
    title: 'Базовые гласные (ㅏ, ㅓ, ㅗ, ㅜ)',
    titleKz: 'Негізгі дауыстылар (ㅏ, ㅓ, ㅗ, ㅜ)',
    videoUrl: '',
    questions: [
      {
        id: 'h2q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㅏ?',
        questionKz: 'ㅏ әрпі қандай дыбысты білдіреді?',
        options: ['о', 'у', 'а', 'э'],
        correctAnswer: 2,
      },
      {
        id: 'h2q2',
        type: 'write-answer',
        question: 'Напишите романизацию буквы ㅗ',
        questionKz: 'ㅗ әрпінің романизациясын жазыңыз',
        correctAnswer: 'o',
      },
    ],
  },
  {
    id: 3,
    title: 'Дополнительные гласные (ㅡ, ㅣ)',
    titleKz: 'Қосымша дауыстылар (ㅡ, ㅣ)',
    videoUrl: '',
    questions: [
      {
        id: 'h3q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㅣ?',
        questionKz: 'ㅣ әрпі қандай дыбысты білдіреді?',
        options: ['а', 'и', 'у', 'о'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 4,
    title: 'Составные гласные (ㅑ, ㅕ, ㅛ, ㅠ)',
    titleKz: 'Құрама дауыстылар (ㅑ, ㅕ, ㅛ, ㅠ)',
    videoUrl: '',
    questions: [
      {
        id: 'h4q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㅑ?',
        options: ['я', 'ё', 'ю', 'йо'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 5,
    title: 'Базовые согласные (ㄱ, ㄴ, ㄷ, ㄹ)',
    titleKz: 'Негізгі дауыссыздар (ㄱ, ㄴ, ㄷ, ㄹ)',
    videoUrl: '',
    questions: [
      {
        id: 'h5q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㄱ?',
        options: ['н', 'г/к', 'д/т', 'р/л'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 6,
    title: 'Согласные (ㅁ, ㅂ, ㅅ, ㅇ)',
    titleKz: 'Дауыссыздар (ㅁ, ㅂ, ㅅ, ㅇ)',
    videoUrl: '',
    questions: [
      {
        id: 'h6q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㅁ?',
        options: ['б/п', 'с', 'м', 'нг'],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: 7,
    title: 'Согласные (ㅈ, ㅊ, ㅋ, ㅌ)',
    titleKz: 'Дауыссыздар (ㅈ, ㅊ, ㅋ, ㅌ)',
    videoUrl: '',
    questions: [
      {
        id: 'h7q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㅈ?',
        options: ['ч', 'дж', 'к', 'т'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 8,
    title: 'Согласные (ㅍ, ㅎ)',
    titleKz: 'Дауыссыздар (ㅍ, ㅎ)',
    videoUrl: '',
    questions: [
      {
        id: 'h8q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает буква ㅎ?',
        options: ['п', 'х', 'ф', 'к'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 9,
    title: 'Двойные согласные (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ)',
    titleKz: 'Қос дауыссыздар (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ)',
    videoUrl: '',
    questions: [
      {
        id: 'h9q1',
        type: 'multiple-choice',
        question: 'Чем отличаются двойные согласные?',
        options: ['Длиннее', 'Сильнее и напряженнее', 'Тише', 'Мягче'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 10,
    title: 'Составные гласные (часть 2)',
    titleKz: 'Құрама дауыстылар (2-бөлім)',
    videoUrl: '',
    questions: [
      {
        id: 'h10q1',
        type: 'multiple-choice',
        question: 'Какой звук обозначает ㅐ?',
        options: ['э', 'е', 'и', 'о'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 11,
    title: 'Структура слога и бачим',
    titleKz: 'Буын құрылымы және патчим',
    videoUrl: '',
    questions: [
      {
        id: 'h11q1',
        type: 'multiple-choice',
        question: 'Что такое 받침 (бачим)?',
        options: ['Начальная согласная', 'Финальная согласная', 'Гласная', 'Слог'],
        correctAnswer: 1,
      },
    ],
  },
];

type ViewState = 'list' | 'lesson' | 'quiz';

interface Props {
  onBack: () => void;
}

const HangulSection: React.FC<Props> = ({ onBack }) => {
  const { language, t } = useLanguage();
  const { user, completeLesson, canRetakeTest, recordTestAttempt } = useUser();
  const [viewState, setViewState] = useState<ViewState>('list');
  const [selectedLesson, setSelectedLesson] = useState<HangulLesson | null>(null);

  const getLessonStatus = (lessonId: number): 'completed' | 'current' | 'locked' => {
    const lessonKey = `hangul-${lessonId}`;
    if (user.completedLessons.includes(lessonKey)) {
      return 'completed';
    }
    // First uncompleted lesson is current
    const firstUncompleted = hangulLessonsData.find(
      l => !user.completedLessons.includes(`hangul-${l.id}`)
    );
    if (firstUncompleted?.id === lessonId) {
      return 'current';
    }
    // Check if previous lesson is completed
    if (lessonId === 1 || user.completedLessons.includes(`hangul-${lessonId - 1}`)) {
      return 'current';
    }
    return 'locked';
  };

  const handleLessonClick = (lesson: HangulLesson) => {
    const status = getLessonStatus(lesson.id);
    if (status !== 'locked') {
      setSelectedLesson(lesson);
      setViewState('lesson');
    }
  };

  const handleStartQuiz = () => {
    if (selectedLesson) {
      const lessonKey = `hangul-${selectedLesson.id}`;
      if (!canRetakeTest(lessonKey)) {
        // Show message about waiting
        return;
      }
      setViewState('quiz');
    }
  };

  const handleQuizComplete = (score: number, passed: boolean) => {
    if (selectedLesson) {
      const lessonKey = `hangul-${selectedLesson.id}`;
      recordTestAttempt(lessonKey, passed);
      if (passed) {
        setViewState('list');
        setSelectedLesson(null);
      }
    }
  };

  const renderSnakePath = () => {
    const rows: HangulLesson[][] = [];
    for (let i = 0; i < hangulLessonsData.length; i += 3) {
      rows.push(hangulLessonsData.slice(i, i + 3));
    }

    return (
      <div className="space-y-8 py-4">
        {rows.map((row, rowIndex) => {
          const isReversed = rowIndex % 2 === 1;
          const items = isReversed ? [...row].reverse() : row;

          return (
            <div
              key={rowIndex}
              className={`flex ${isReversed ? 'justify-start' : 'justify-end'} gap-6 relative`}
            >
              {items.map((lesson, index) => (
                <div key={lesson.id} className="relative">
                  <LessonCircle
                    number={lesson.id}
                    status={getLessonStatus(lesson.id)}
                    onClick={() => handleLessonClick(lesson)}
                  />
                  {index < items.length - 1 && (
                    <div className="absolute top-1/2 -translate-y-1/2 right-full w-6 h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    );
  };

  if (viewState === 'quiz' && selectedLesson) {
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setViewState('lesson')}
              className="p-2 rounded-xl bg-secondary hover:bg-accent transition-colors"
            >
              <ChevronLeft size={24} className="text-foreground" />
            </button>
            <h1 className="text-xl font-bold text-foreground">
              {language === 'ru' ? 'Тест' : 'Тест'}
            </h1>
          </div>

          <QuizComponent
            questions={selectedLesson.questions}
            onComplete={handleQuizComplete}
            passingScore={50}
          />
        </div>
      </div>
    );
  }

  if (viewState === 'lesson' && selectedLesson) {
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => {
                setViewState('list');
                setSelectedLesson(null);
              }}
              className="p-2 rounded-xl bg-secondary hover:bg-accent transition-colors"
            >
              <ChevronLeft size={24} className="text-foreground" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {language === 'ru' ? selectedLesson.title : selectedLesson.titleKz}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t('lesson')} {selectedLesson.id}
              </p>
            </div>
          </div>

          {/* Capybara */}
          <div className="flex justify-center mb-4">
            <CapybaraWriting size={100} />
          </div>

          {/* Video Player */}
          <div className="mb-6 animate-fade-up">
            <VideoPlayer
              videoUrl={selectedLesson.videoUrl}
              title={language === 'ru' ? selectedLesson.title : selectedLesson.titleKz}
            />
          </div>

          {/* Start Quiz Button */}
          <button
            onClick={handleStartQuiz}
            className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 animate-fade-up delay-200"
          >
            <Play size={20} />
            {language === 'ru' ? 'Начать тест' : 'Тестті бастау'}
          </button>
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
            <h1 className="text-xl font-bold text-foreground">{t('hangul')}</h1>
            <p className="text-sm text-muted-foreground">
              {language === 'ru' ? 'Корейский алфавит' : 'Корей әліпбиі'}
            </p>
          </div>
        </div>

        <div className="animate-fade-up">
          {renderSnakePath()}
        </div>
      </div>
    </div>
  );
};

export default HangulSection;
