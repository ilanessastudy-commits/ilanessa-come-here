import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Clock, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface DayData {
  lessons: number;
  minutes: number;
  points: number;
}

const CalendarPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const monthNames = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];

  const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  // Mock activity data
  const activityData: Record<number, DayData> = {
    1: { lessons: 2, minutes: 30, points: 50 },
    2: { lessons: 1, minutes: 15, points: 25 },
    3: { lessons: 3, minutes: 45, points: 75 },
  };

  const today = 3; // Current day for demo

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const day = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    return day === 0 ? 6 : day - 1; // Convert to Monday-first
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  const renderDayCell = (day: number) => {
    const hasActivity = activityData[day];
    const isToday = day === today;
    const isSelected = day === selectedDay;

    let className = 'calendar-day-inactive';
    if (hasActivity && !isToday) className = 'calendar-day-active';
    if (isToday) className = 'calendar-day-today';
    if (isSelected) className += ' ring-2 ring-primary ring-offset-2';

    return (
      <button
        key={day}
        className={className}
        onClick={() => setSelectedDay(day)}
      >
        {day}
      </button>
    );
  };

  const selectedDayData = selectedDay ? activityData[selectedDay] : null;

  return (
    <div className="min-h-screen bg-background pb-24 pt-4 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold text-foreground mb-6">{t('calendar')}</h1>

        {/* Calendar Card */}
        <div className="bg-card rounded-2xl p-4 shadow-card mb-4 animate-fade-up">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={previousMonth}
              className="p-2 rounded-xl hover:bg-accent transition-colors"
            >
              <ChevronLeft size={20} className="text-foreground" />
            </button>
            <h2 className="text-lg font-bold text-foreground">
              {t(monthNames[currentDate.getMonth()])} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={nextMonth}
              className="p-2 rounded-xl hover:bg-accent transition-colors"
            >
              <ChevronRight size={20} className="text-foreground" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekdays.map((day) => (
              <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                {t(day)}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before the first */}
            {Array.from({ length: firstDay }, (_, i) => (
              <div key={`empty-${i}`} className="calendar-day-empty" />
            ))}
            
            {/* Day cells */}
            {Array.from({ length: daysInMonth }, (_, i) => renderDayCell(i + 1))}
          </div>
        </div>

        {/* Selected Day Details */}
        <div className="bg-card rounded-2xl p-4 shadow-card animate-fade-up delay-100" style={{ animationFillMode: 'forwards' }}>
          {selectedDay ? (
            selectedDayData ? (
              <div className="space-y-4">
                <h3 className="font-bold text-foreground text-center">
                  {selectedDay} {t(monthNames[currentDate.getMonth()])}
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-accent rounded-xl p-3 text-center">
                    <BookOpen size={20} className="mx-auto mb-1 text-primary" />
                    <p className="text-lg font-bold text-foreground">{selectedDayData.lessons}</p>
                    <p className="text-xs text-muted-foreground">{t('lessonsThisDay')}</p>
                  </div>
                  <div className="bg-accent rounded-xl p-3 text-center">
                    <Clock size={20} className="mx-auto mb-1 text-primary" />
                    <p className="text-lg font-bold text-foreground">{selectedDayData.minutes}</p>
                    <p className="text-xs text-muted-foreground">{t('minutesLearned')}</p>
                  </div>
                  <div className="bg-accent rounded-xl p-3 text-center">
                    <Sparkles size={20} className="mx-auto mb-1 text-primary" />
                    <p className="text-lg font-bold text-foreground">{selectedDayData.points}</p>
                    <p className="text-xs text-muted-foreground">{t('pointsEarned')}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted-foreground">{t('noLessonsThisDay')}</p>
              </div>
            )
          ) : (
            <div className="text-center py-4">
              <p className="text-muted-foreground">
                {language === 'ru' ? 'Выберите день для просмотра деталей' : 'Мәліметтерді көру үшін күнді таңдаңыз'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
