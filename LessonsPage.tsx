import React, { useState } from 'react';
import { Languages, BookOpen, MessageSquare, Pencil } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import HangulSection from '@/components/lessons/HangulSection';
import GrammarSection from '@/components/lessons/GrammarSection';
import VocabularySection from '@/components/lessons/VocabularySection';
import WritingSection from '@/components/lessons/WritingSection';

type LessonSection = 'main' | 'hangul' | 'grammar' | 'vocabulary' | 'writing';

const LessonsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeSection, setActiveSection] = useState<LessonSection>('main');

  const sections = [
    { id: 'hangul', icon: Languages, title: t('hangul'), desc: language === 'ru' ? '11 уроков • Корейский алфавит' : '11 сабақ • Корей әліпбиі', progress: 18 },
    { id: 'grammar', icon: BookOpen, title: t('grammar'), desc: language === 'ru' ? '6 модулей • 150 тем' : '6 модуль • 150 тақырып', progress: 10 },
    { id: 'vocabulary', icon: MessageSquare, title: t('vocabulary'), desc: language === 'ru' ? 'Карточки со словами' : 'Сөз карточкалары', progress: 15 },
    { id: 'writing', icon: Pencil, title: language === 'ru' ? 'Пропись' : 'Жазу', desc: language === 'ru' ? 'Практика написания' : 'Жазу практикасы', progress: 5 },
  ];

  if (activeSection === 'hangul') return <HangulSection onBack={() => setActiveSection('main')} />;
  if (activeSection === 'grammar') return <GrammarSection onBack={() => setActiveSection('main')} />;
  if (activeSection === 'vocabulary') return <VocabularySection onBack={() => setActiveSection('main')} />;
  if (activeSection === 'writing') return <WritingSection onBack={() => setActiveSection('main')} />;

  return (
    <div className="min-h-screen bg-background pb-24 pt-4 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">{t('lessons')}</h1>
        <div className="space-y-4">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as LessonSection)}
              className="w-full bg-card rounded-2xl p-5 shadow-card hover:shadow-glow hover:scale-[1.01] transition-all duration-200 text-left animate-fade-up"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl gradient-primary">
                  <section.icon size={28} className="text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground">{section.title}</h3>
                  <p className="text-sm text-muted-foreground">{section.desc}</p>
                  <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full gradient-primary rounded-full" style={{ width: `${section.progress}%` }} />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonsPage;
