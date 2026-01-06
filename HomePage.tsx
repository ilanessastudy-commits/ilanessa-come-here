import React from 'react';
import { BookOpen, Flame, Sparkles, Clock, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CapybaraKazakh from '@/components/CapybaraKazakh';
import CapybaraKorean from '@/components/CapybaraKorean';
import MotivationalText from '@/components/MotivationalText';
import StatCard from '@/components/StatCard';
interface HomePageProps {
  onStartLesson: () => void;
}
const HomePage: React.FC<HomePageProps> = ({
  onStartLesson
}) => {
  const {
    t
  } = useLanguage();
  const stats = [{
    icon: <BookOpen size={20} />,
    value: 12,
    label: t('lessonsCompleted'),
    delay: 0
  }, {
    icon: <Flame size={20} />,
    value: 7,
    label: t('daysStreak'),
    delay: 100
  }, {
    icon: <Sparkles size={20} />,
    value: 450,
    label: t('points'),
    delay: 200
  }, {
    icon: <Clock size={20} />,
    value: 45,
    label: t('learningTime'),
    suffix: ' мин',
    delay: 300
  }];
  const recentActivities = [{
    type: 'lesson',
    title: 'Хангыль: Урок 3',
    time: '2 часа назад'
  }, {
    type: 'vocabulary',
    title: 'Приветствия: 10 слов',
    time: 'Вчера'
  }];
  return <div className="min-h-screen bg-background pb-24 pt-4 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-4 animate-fade-up">
          <h1 className="text-2xl font-bold text-foreground">{t('greeting')}</h1>
          <p className="text-muted-foreground text-sm">​Ilanessa와 함께 한국어 배우기 </p>
        </div>

        {/* Two Capybaras */}
        <div className="flex justify-center items-end gap-2 mb-4 animate-fade-up delay-100">
          <CapybaraKazakh size={100} />
          <CapybaraKorean size={100} />
        </div>

        {/* Motivational Text */}
        <div className="animate-fade-up delay-200" style={{
        animationFillMode: 'forwards'
      }}>
          <MotivationalText />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {stats.map((stat, index) => <StatCard key={index} icon={stat.icon} value={stat.value} label={stat.label} suffix={stat.suffix} delay={stat.delay + 300} />)}
        </div>

        {/* Start Lesson Button */}
        <button onClick={onStartLesson} className="w-full gradient-primary text-primary-foreground py-4 rounded-2xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mb-6 animate-fade-up delay-500" style={{
        animationFillMode: 'forwards'
      }}>
          {t('startLesson')}
        </button>

        {/* Recent Activity */}
        <div className="animate-fade-up delay-600" style={{
        animationFillMode: 'forwards'
      }}>
          <h2 className="text-lg font-bold text-foreground mb-3">{t('recentActivity')}</h2>
          
          {recentActivities.length > 0 ? <div className="space-y-2">
              {recentActivities.map((activity, index) => <div key={index} className="bg-card rounded-xl p-4 flex items-center justify-between shadow-soft hover:shadow-card transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent">
                      <BookOpen size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-muted-foreground" />
                </div>)}
            </div> : <div className="bg-card rounded-xl p-6 text-center shadow-soft">
              <p className="text-muted-foreground">{t('noActivity')}</p>
            </div>}
        </div>
      </div>
    </div>;
};
export default HomePage;