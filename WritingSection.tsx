import React, { useState } from 'react';
import { ChevronLeft, Pencil } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CapybaraWriting from '@/components/CapybaraWriting';
import LessonCircle from '@/components/LessonCircle';

interface WritingLesson {
  id: number;
  title: string;
  titleKz: string;
  character: string;
  strokeOrder: string[];
}

const writingLessonsData: WritingLesson[] = [
  { id: 1, title: 'ㅏ - А', titleKz: 'ㅏ - А', character: 'ㅏ', strokeOrder: ['|', '―'] },
  { id: 2, title: 'ㅓ - О', titleKz: 'ㅓ - О', character: 'ㅓ', strokeOrder: ['―', '|'] },
  { id: 3, title: 'ㅗ - О', titleKz: 'ㅗ - О', character: 'ㅗ', strokeOrder: ['―', '|'] },
  { id: 4, title: 'ㅜ - У', titleKz: 'ㅜ - У', character: 'ㅜ', strokeOrder: ['|', '―'] },
  { id: 5, title: 'ㅡ - Ы', titleKz: 'ㅡ - Ы', character: 'ㅡ', strokeOrder: ['―'] },
  { id: 6, title: 'ㅣ - И', titleKz: 'ㅣ - И', character: 'ㅣ', strokeOrder: ['|'] },
  { id: 7, title: 'ㄱ - К/Г', titleKz: 'ㄱ - К/Г', character: 'ㄱ', strokeOrder: ['―', '|'] },
  { id: 8, title: 'ㄴ - Н', titleKz: 'ㄴ - Н', character: 'ㄴ', strokeOrder: ['|', '―'] },
  { id: 9, title: 'ㄷ - Т/Д', titleKz: 'ㄷ - Т/Д', character: 'ㄷ', strokeOrder: ['―', '|', '―'] },
  { id: 10, title: 'ㄹ - Р/Л', titleKz: 'ㄹ - Р/Л', character: 'ㄹ', strokeOrder: ['―', '|', '―', '|'] },
];

type ViewState = 'list' | 'practice';

interface Props {
  onBack: () => void;
}

const WritingSection: React.FC<Props> = ({ onBack }) => {
  const { language } = useLanguage();
  const [viewState, setViewState] = useState<ViewState>('list');
  const [selectedLesson, setSelectedLesson] = useState<WritingLesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  const getLessonStatus = (lessonId: number): 'completed' | 'current' | 'locked' => {
    if (completedLessons.includes(lessonId)) return 'completed';
    if (lessonId === 1 || completedLessons.includes(lessonId - 1)) return 'current';
    return 'locked';
  };

  const handleLessonClick = (lesson: WritingLesson) => {
    const status = getLessonStatus(lesson.id);
    if (status !== 'locked') {
      setSelectedLesson(lesson);
      setViewState('practice');
    }
  };

  const handleComplete = () => {
    if (selectedLesson && !completedLessons.includes(selectedLesson.id)) {
      setCompletedLessons(prev => [...prev, selectedLesson.id]);
    }
    setViewState('list');
    setSelectedLesson(null);
  };

  const renderSnakePath = () => {
    const rows: WritingLesson[][] = [];
    for (let i = 0; i < writingLessonsData.length; i += 3) {
      rows.push(writingLessonsData.slice(i, i + 3));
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

  if (viewState === 'practice' && selectedLesson) {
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
                {language === 'ru' ? 'Пропись' : 'Жазу'}
              </p>
            </div>
          </div>

          <div className="flex justify-center mb-6">
            <CapybaraWriting size={80} />
          </div>

          {/* Character display */}
          <div className="bg-card rounded-2xl p-8 shadow-card mb-6 text-center">
            <p className="text-9xl font-bold text-primary mb-4">{selectedLesson.character}</p>
            <p className="text-muted-foreground">
              {language === 'ru' ? 'Повторите символ' : 'Символды қайталаңыз'}
            </p>
          </div>

          {/* Practice area */}
          <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Pencil size={20} className="text-primary" />
              <p className="font-medium text-foreground">
                {language === 'ru' ? 'Область для практики' : 'Жаттығу аймағы'}
              </p>
            </div>
            <div className="h-40 border-2 border-dashed border-primary/30 rounded-xl flex items-center justify-center">
              <p className="text-muted-foreground text-sm">
                {language === 'ru' 
                  ? 'Нарисуйте символ пальцем или стилусом' 
                  : 'Саусағыңызбен немесе стилуспен символ салыңыз'}
              </p>
            </div>
          </div>

          <button
            onClick={handleComplete}
            className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            {language === 'ru' ? 'Завершить' : 'Аяқтау'}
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
            <h1 className="text-xl font-bold text-foreground">
              {language === 'ru' ? 'Пропись' : 'Жазу'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {language === 'ru' ? 'Практика написания' : 'Жазу практикасы'}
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

export default WritingSection;
