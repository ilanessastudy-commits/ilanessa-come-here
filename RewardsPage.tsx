import React from 'react';
import { Trophy, Flame, Star, BookOpen, Target, Award, Zap, Crown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Achievement {
  id: string;
  icon: React.ReactNode;
  titleKey: string;
  description: string;
  earned: boolean;
  progress?: number;
  total?: number;
}

const RewardsPage: React.FC = () => {
  const { t, language } = useLanguage();

  const achievements: Achievement[] = [
    {
      id: 'first-lesson',
      icon: <BookOpen size={24} />,
      titleKey: 'firstLesson',
      description: language === 'ru' ? 'Завершите свой первый урок' : 'Алғашқы сабағыңызды аяқтаңыз',
      earned: true,
    },
    {
      id: 'week-streak',
      icon: <Flame size={24} />,
      titleKey: 'weekStreak',
      description: language === 'ru' ? 'Учитесь 7 дней подряд' : '7 күн қатарынан оқыңыз',
      earned: true,
    },
    {
      id: 'month-streak',
      icon: <Crown size={24} />,
      titleKey: 'monthStreak',
      description: language === 'ru' ? 'Учитесь 30 дней подряд' : '30 күн қатарынан оқыңыз',
      earned: false,
      progress: 7,
      total: 30,
    },
    {
      id: 'hangul-master',
      icon: <Star size={24} />,
      titleKey: 'hangulMaster',
      description: language === 'ru' ? 'Завершите все уроки Хангыля' : 'Барлық Хангыль сабақтарын аяқтаңыз',
      earned: false,
      progress: 2,
      total: 6,
    },
    {
      id: 'vocabulary-100',
      icon: <Target size={24} />,
      titleKey: language === 'ru' ? '100 слов' : '100 сөз',
      description: language === 'ru' ? 'Выучите 100 корейских слов' : '100 корей сөзін үйреніңіз',
      earned: false,
      progress: 15,
      total: 100,
    },
    {
      id: 'speed-learner',
      icon: <Zap size={24} />,
      titleKey: language === 'ru' ? 'Быстрый ученик' : 'Жылдам оқушы',
      description: language === 'ru' ? 'Завершите 5 уроков за день' : 'Бір күнде 5 сабақты аяқтаңыз',
      earned: false,
    },
  ];

  const totalPoints = 450;
  const currentStreak = 7;

  return (
    <div className="min-h-screen bg-background pb-24 pt-4 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold text-foreground mb-6">{t('rewards')}</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-card rounded-2xl p-4 shadow-card animate-fade-up">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl gradient-primary">
                <Trophy size={24} className="text-primary-foreground" />
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{totalPoints}</p>
            <p className="text-sm text-muted-foreground">{t('totalPoints')}</p>
          </div>

          <div className="bg-card rounded-2xl p-4 shadow-card animate-fade-up delay-100" style={{ animationFillMode: 'forwards' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl gradient-primary">
                <Flame size={24} className="text-primary-foreground" />
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{currentStreak}</p>
            <p className="text-sm text-muted-foreground">{t('daysStreak')}</p>
          </div>
        </div>

        {/* Achievements */}
        <h2 className="text-lg font-bold text-foreground mb-3">{t('achievements')}</h2>
        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className={`bg-card rounded-2xl p-4 shadow-soft transition-all duration-200 animate-fade-up ${
                achievement.earned ? '' : 'opacity-75'
              }`}
              style={{ animationDelay: `${(index + 2) * 100}ms`, animationFillMode: 'forwards' }}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${achievement.earned ? 'gradient-primary' : 'bg-secondary'}`}>
                  <div className={achievement.earned ? 'text-primary-foreground' : 'text-muted-foreground'}>
                    {achievement.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-foreground">
                      {typeof achievement.titleKey === 'string' && achievement.titleKey.includes(' ') 
                        ? achievement.titleKey 
                        : t(achievement.titleKey)}
                    </h3>
                    {achievement.earned && (
                      <Award size={16} className="text-primary" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  
                  {achievement.progress !== undefined && achievement.total !== undefined && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">
                          {achievement.progress}/{achievement.total}
                        </span>
                        <span className="text-primary font-medium">
                          {Math.round((achievement.progress / achievement.total) * 100)}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full gradient-primary rounded-full transition-all duration-500"
                          style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;
