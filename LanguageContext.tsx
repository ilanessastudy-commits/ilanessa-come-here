import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ru' | 'kz';

interface Translations {
  [key: string]: {
    ru: string;
    kz: string;
  };
}

const translations: Translations = {
  // Navigation
  home: { ru: 'Главная', kz: 'Басты бет' },
  lessons: { ru: 'Уроки', kz: 'Сабақтар' },
  calendar: { ru: 'Календарь', kz: 'Күнтізбе' },
  rewards: { ru: 'Награды', kz: 'Марапаттар' },
  help: { ru: 'Справка', kz: 'Анықтама' },
  
  // Home page
  greeting: { ru: 'Привет!', kz: 'Сәлем!' },
  startLesson: { ru: 'Начать урок корейского языка', kz: 'Корей тілі сабағын бастау' },
  lessonsCompleted: { ru: 'Пройдено уроков', kz: 'Өтілген сабақтар' },
  daysStreak: { ru: 'Дней подряд', kz: 'Күн қатарынан' },
  points: { ru: 'Баллы', kz: 'Ұпайлар' },
  learningTime: { ru: 'Время обучения', kz: 'Оқу уақыты' },
  recentActivity: { ru: 'Недавняя активность', kz: 'Соңғы белсенділік' },
  noActivity: { ru: 'Пока нет активности. Начните свой первый урок!', kz: 'Әзірге белсенділік жоқ. Алғашқы сабағыңызды бастаңыз!' },
  
  // Motivational phrases
  motivation1: { ru: 'У тебя всё получится! 화이팅!', kz: 'Сен бәрін істей аласың! 화이팅!' },
  motivation2: { ru: 'Каждый день — шаг к мечте!', kz: 'Әр күн — арманға қадам!' },
  motivation3: { ru: 'Ты делаешь отличные успехи!', kz: 'Сен керемет жетістіктерге жетудесің!' },
  motivation4: { ru: 'Продолжай в том же духе!', kz: 'Осылай жалғастыр!' },
  motivation5: { ru: 'Корейский язык — это красиво!', kz: 'Корей тілі — бұл әдемі!' },
  
  // Lessons
  hangul: { ru: 'Хангыль', kz: 'Хангыль' },
  grammar: { ru: 'Грамматика', kz: 'Грамматика' },
  vocabulary: { ru: 'Слова и выражения', kz: 'Сөздер мен сөз тіркестері' },
  lesson: { ru: 'Урок', kz: 'Сабақ' },
  module: { ru: 'Модуль', kz: 'Модуль' },
  
  // Calendar
  noLessonsThisDay: { ru: 'В этот день уроки не проводились', kz: 'Бұл күні сабақтар өткізілмеді' },
  lessonsThisDay: { ru: 'уроков', kz: 'сабақ' },
  minutesLearned: { ru: 'мин', kz: 'мин' },
  pointsEarned: { ru: 'баллов', kz: 'ұпай' },
  
  // Rewards
  achievements: { ru: 'Достижения', kz: 'Жетістіктер' },
  streaks: { ru: 'Серии', kz: 'Сериялар' },
  totalPoints: { ru: 'Всего баллов', kz: 'Барлық ұпайлар' },
  firstLesson: { ru: 'Первый урок', kz: 'Алғашқы сабақ' },
  weekStreak: { ru: 'Неделя подряд', kz: 'Апта қатарынан' },
  monthStreak: { ru: 'Месяц подряд', kz: 'Ай қатарынан' },
  hangulMaster: { ru: 'Мастер Хангыля', kz: 'Хангыль шебері' },
  
  // Help
  howToStart: { ru: 'Как начать обучение', kz: 'Оқуды қалай бастау керек' },
  howCalendarWorks: { ru: 'Как работает календарь', kz: 'Күнтізбе қалай жұмыс істейді' },
  howProgressSaved: { ru: 'Как сохраняется прогресс', kz: 'Прогресс қалай сақталады' },
  contactSupport: { ru: 'Связаться с поддержкой', kz: 'Қолдау қызметіне хабарласу' },
  
  howToStartDesc: { 
    ru: 'Выберите раздел "Уроки" и начните с изучения Хангыля — корейского алфавита. Это основа для дальнейшего обучения.', 
    kz: 'Сабақтар бөлімін таңдап, Хангыльді — корей әліпбиін үйренуден бастаңыз. Бұл одан әрі оқудың негізі.' 
  },
  howCalendarWorksDesc: { 
    ru: 'Календарь показывает вашу активность за месяц. Фиолетовым отмечены дни, когда вы занимались. Нажмите на день, чтобы увидеть детали.', 
    kz: 'Күнтізбе айдағы белсенділігіңізді көрсетеді. Сіз оқыған күндер күлгін түспен белгіленген. Мәліметтерді көру үшін күнді басыңыз.' 
  },
  howProgressSavedDesc: { 
    ru: 'Ваш прогресс сохраняется автоматически после каждого урока. Статистика обновляется в реальном времени.', 
    kz: 'Сіздің прогресіңіз әр сабақтан кейін автоматты түрде сақталады. Статистика нақты уақытта жаңартылады.' 
  },
  contactSupportDesc: { 
    ru: 'Если у вас есть вопросы или предложения, напишите нам на support@koreanapp.kz', 
    kz: 'Сұрақтарыңыз немесе ұсыныстарыңыз болса, support@koreanapp.kz мекенжайына жазыңыз' 
  },

  // Months
  january: { ru: 'Январь', kz: 'Қаңтар' },
  february: { ru: 'Февраль', kz: 'Ақпан' },
  march: { ru: 'Март', kz: 'Наурыз' },
  april: { ru: 'Апрель', kz: 'Сәуір' },
  may: { ru: 'Май', kz: 'Мамыр' },
  june: { ru: 'Июнь', kz: 'Маусым' },
  july: { ru: 'Июль', kz: 'Шілде' },
  august: { ru: 'Август', kz: 'Тамыз' },
  september: { ru: 'Сентябрь', kz: 'Қыркүйек' },
  october: { ru: 'Октябрь', kz: 'Қазан' },
  november: { ru: 'Ноябрь', kz: 'Қараша' },
  december: { ru: 'Декабрь', kz: 'Желтоқсан' },

  // Weekdays
  mon: { ru: 'Пн', kz: 'Дс' },
  tue: { ru: 'Вт', kz: 'Сс' },
  wed: { ru: 'Ср', kz: 'Ср' },
  thu: { ru: 'Чт', kz: 'Бс' },
  fri: { ru: 'Пт', kz: 'Жм' },
  sat: { ru: 'Сб', kz: 'Сн' },
  sun: { ru: 'Вс', kz: 'Жс' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
