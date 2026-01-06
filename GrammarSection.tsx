import React, { useState } from 'react';
import { ChevronLeft, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import VideoPlayer from '@/components/VideoPlayer';
import QuizComponent, { QuizQuestion } from '@/components/QuizComponent';
import CapybaraWriting from '@/components/CapybaraWriting';
import LessonCircle from '@/components/LessonCircle';

interface GrammarLesson {
  id: number;
  title: string;
  titleKz: string;
  videoUrl?: string;
  questions: QuizQuestion[];
}

interface GrammarModule {
  id: number;
  title: string;
  titleKz: string;
  lessons: GrammarLesson[];
}

// Sample grammar modules data - 6 modules
const grammarModulesData: GrammarModule[] = [
  {
    id: 1,
    title: 'Начальный уровень 1',
    titleKz: 'Бастапқы деңгей 1',
    lessons: Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      title: `Урок ${i + 1}: Грамматика`,
      titleKz: `Сабақ ${i + 1}: Грамматика`,
      videoUrl: '',
      questions: [
        {
          id: `g1l${i + 1}q1`,
          type: 'multiple-choice' as const,
          question: 'Выберите правильный ответ',
          questionKz: 'Дұрыс жауапты таңдаңыз',
          options: ['Вариант A', 'Вариант B', 'Вариант C', 'Вариант D'],
          correctAnswer: 0,
        },
      ],
    })),
  },
  {
    id: 2,
    title: 'Начальный уровень 2',
    titleKz: 'Бастапқы деңгей 2',
    lessons: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      title: `Урок ${i + 1}`,
      titleKz: `Сабақ ${i + 1}`,
      videoUrl: '',
      questions: [
        {
          id: `g2l${i + 1}q1`,
          type: 'multiple-choice' as const,
          question: 'Тестовый вопрос',
          options: ['A', 'B', 'C', 'D'],
          correctAnswer: 0,
        },
      ],
    })),
  },
  {
    id: 3,
    title: 'Средний уровень 1',
    titleKz: 'Орта деңгей 1',
    lessons: Array.from({ length: 30 }, (_, i) => ({
      id: i + 1,
      title: `Урок ${i + 1}`,
      titleKz: `Сабақ ${i + 1}`,
      videoUrl: '',
      questions: [
        {
          id: `g3l${i + 1}q1`,
          type: 'multiple-choice' as const,
          question: 'Тестовый вопрос',
          options: ['A', 'B', 'C', 'D'],
          correctAnswer: 0,
        },
      ],
    })),
  },
  {
    id: 4,
    title: 'Средний уровень 2',
    titleKz: 'Орта деңгей 2',
    lessons: Array.from({ length: 22 }, (_, i) => ({
      id: i + 1,
      title: `Урок ${i + 1}`,
      titleKz: `Сабақ ${i + 1}`,
      videoUrl: '',
      questions: [
        {
          id: `g4l${i + 1}q1`,
          type: 'multiple-choice' as const,
          question: 'Тестовый вопрос',
          options: ['A', 'B', 'C', 'D'],
          correctAnswer: 0,
        },
      ],
    })),
  },
  {
    id: 5,
    title: 'Продвинутый уровень 1',
    titleKz: 'Жоғары деңгей 1',
    lessons: Array.from({ length: 28 }, (_, i) => ({
      id: i + 1,
      title: `Урок ${i + 1}`,
      titleKz: `Сабақ ${i + 1}`,
      videoUrl: '',
      questions: [
        {
          id: `g5l${i + 1}q1`,
          type: 'multiple-choice' as const,
          question: 'Тестовый вопрос',
          options: ['A', 'B', 'C', 'D'],
          correctAnswer: 0,
        },
      ],
    })),
  },
  {
    id: 6,
    title: 'Продвинутый уровень 2',
    titleKz: 'Жоғары деңгей 2',
    lessons: Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      title: `Урок ${i + 1}`,
      titleKz: `Сабақ ${i + 1}`,
      videoUrl: '',
      questions: [
        {
          id: `g6l${i + 1}q1`,
          type: 'multiple-choice' as const,
          question: 'Тестовый вопрос',
          options: ['A', 'B', 'C', 'D'],
          correctAnswer: 0,
        },
      ],
    })),
  },
];

type ViewState = 'modules' | 'lessons' | 'lesson' | 'quiz';

interface Props {
  onBack: () => void;
}

const GrammarSection: React.FC<Props> = ({ onBack }) => {
  const { language, t } = useLanguage();
  const { user, completeLesson, canRetakeTest, recordTestAttempt } = useUser();
  const [viewState, setViewState] = useState<ViewState>('modules');
  const [selectedModule, setSelectedModule] = useState<GrammarModule | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson | null>(null);
  const [waitMessage, setWaitMessage] = useState('');

  const getModuleStatus = (moduleId: number): 'completed' | 'current' | 'locked' => {
    const moduleKey = `grammar-module-${moduleId}`;
    const module = grammarModulesData.find(m => m.id === moduleId);
    if (!module) return 'locked';

    // Check if all lessons in module are completed
    const allCompleted = module.lessons.every(
      l => user.completedLessons.includes(`grammar-${moduleId}-${l.id}`)
    );
    if (allCompleted) return 'completed';

    // First module or previous module completed
    if (moduleId === 1) return 'current';
    const prevModule = grammarModulesData.find(m => m.id === moduleId - 1);
    if (prevModule) {
      const prevAllCompleted = prevModule.lessons.every(
        l => user.completedLessons.includes(`grammar-${moduleId - 1}-${l.id}`)
      );
      if (prevAllCompleted) return 'current';
    }

    // Check if any lesson in this module is started
    const anyStarted = module.lessons.some(
      l => user.completedLessons.includes(`grammar-${moduleId}-${l.id}`)
    );
    if (anyStarted) return 'current';

    return 'locked';
  };

  const getLessonStatus = (moduleId: number, lessonId: number): 'completed' | 'current' | 'locked' => {
    const lessonKey = `grammar-${moduleId}-${lessonId}`;
    if (user.completedLessons.includes(lessonKey)) {
      return 'completed';
    }
    // First lesson or previous completed
    if (lessonId === 1) return 'current';
    if (user.completedLessons.includes(`grammar-${moduleId}-${lessonId - 1}`)) {
      return 'current';
    }
    return 'locked';
  };

  const handleModuleClick = (module: GrammarModule) => {
    const status = getModuleStatus(module.id);
    if (status !== 'locked') {
      setSelectedModule(module);
      setViewState('lessons');
    }
  };

  const handleLessonClick = (lesson: GrammarLesson) => {
    if (!selectedModule) return;
    const status = getLessonStatus(selectedModule.id, lesson.id);
    if (status !== 'locked') {
      setSelectedLesson(lesson);
      setViewState('lesson');
    }
  };

  const handleStartQuiz = () => {
    if (selectedModule && selectedLesson) {
      const lessonKey = `grammar-${selectedModule.id}-${selectedLesson.id}`;
      if (!canRetakeTest(lessonKey)) {
        setWaitMessage(language === 'ru' 
          ? 'Повторить можно через 5 минут' 
          : 'Қайталау 5 минуттан кейін мүмкін');
        setTimeout(() => setWaitMessage(''), 3000);
        return;
      }
      setViewState('quiz');
    }
  };

  const handleQuizComplete = (score: number, passed: boolean) => {
    if (selectedModule && selectedLesson) {
      const lessonKey = `grammar-${selectedModule.id}-${selectedLesson.id}`;
      recordTestAttempt(lessonKey, passed);
      if (passed) {
        setViewState('lessons');
        setSelectedLesson(null);
      }
    }
  };

  const renderSnakePath = (items: any[], getStatus: (id: number) => 'completed' | 'current' | 'locked', onClick: (item: any) => void) => {
    const rows: any[][] = [];
    for (let i = 0; i < items.length; i += 3) {
      rows.push(items.slice(i, i + 3));
    }

    return (
      <div className="space-y-8 py-4">
        {rows.map((row, rowIndex) => {
          const isReversed = rowIndex % 2 === 1;
          const displayItems = isReversed ? [...row].reverse() : row;

          return (
            <div
              key={rowIndex}
              className={`flex ${isReversed ? 'justify-start' : 'justify-end'} gap-6 relative`}
            >
              {displayItems.map((item, index) => (
                <div key={item.id} className="relative">
                  <LessonCircle
                    number={item.id}
                    status={getStatus(item.id)}
                    onClick={() => onClick(item)}
                  />
                  {index < displayItems.length - 1 && (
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

  if (viewState === 'quiz' && selectedModule && selectedLesson) {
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

  if (viewState === 'lesson' && selectedModule && selectedLesson) {
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => {
                setViewState('lessons');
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
                {language === 'ru' ? selectedModule.title : selectedModule.titleKz}
              </p>
            </div>
          </div>

          <div className="flex justify-center mb-4">
            <CapybaraWriting size={100} />
          </div>

          <div className="mb-6 animate-fade-up">
            <VideoPlayer
              videoUrl={selectedLesson.videoUrl}
              title={language === 'ru' ? selectedLesson.title : selectedLesson.titleKz}
            />
          </div>

          {waitMessage && (
            <div className="bg-destructive/10 text-destructive p-3 rounded-xl mb-4 text-center text-sm">
              {waitMessage}
            </div>
          )}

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

  if (viewState === 'lessons' && selectedModule) {
    return (
      <div className="min-h-screen bg-background pb-24 pt-4 px-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => {
                setViewState('modules');
                setSelectedModule(null);
              }}
              className="p-2 rounded-xl bg-secondary hover:bg-accent transition-colors"
            >
              <ChevronLeft size={24} className="text-foreground" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {language === 'ru' ? selectedModule.title : selectedModule.titleKz}
              </h1>
              <p className="text-sm text-muted-foreground">
                {selectedModule.lessons.length} {language === 'ru' ? 'уроков' : 'сабақ'}
              </p>
            </div>
          </div>

          <div className="animate-fade-up">
            {renderSnakePath(
              selectedModule.lessons,
              (id) => getLessonStatus(selectedModule.id, id),
              handleLessonClick
            )}
          </div>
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
            <h1 className="text-xl font-bold text-foreground">{t('grammar')}</h1>
            <p className="text-sm text-muted-foreground">
              6 {language === 'ru' ? 'модулей' : 'модуль'}
            </p>
          </div>
        </div>

        <div className="animate-fade-up">
          {renderSnakePath(grammarModulesData, getModuleStatus, handleModuleClick)}
        </div>
      </div>
    </div>
  );
};

export default GrammarSection;
