import React, { useState } from 'react';
import { ChevronDown, BookOpen, Calendar, Save, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CapybaraComputer from '@/components/CapybaraComputer';

interface HelpItem {
  id: string;
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
}

const HelpPage: React.FC = () => {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const helpItems: HelpItem[] = [
    {
      id: 'start',
      icon: <BookOpen size={22} />,
      titleKey: 'howToStart',
      descKey: 'howToStartDesc',
    },
    {
      id: 'calendar',
      icon: <Calendar size={22} />,
      titleKey: 'howCalendarWorks',
      descKey: 'howCalendarWorksDesc',
    },
    {
      id: 'progress',
      icon: <Save size={22} />,
      titleKey: 'howProgressSaved',
      descKey: 'howProgressSavedDesc',
    },
    {
      id: 'support',
      icon: <MessageCircle size={22} />,
      titleKey: 'contactSupport',
      descKey: 'contactSupportDesc',
    },
  ];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-4 px-4">
      <div className="max-w-md mx-auto">
        {/* Header with Capybara */}
        <div className="flex items-center gap-4 mb-6">
          <CapybaraComputer size={80} />
          <h1 className="text-2xl font-bold text-foreground">{t('help')}</h1>
        </div>

        {/* Help Items */}
        <div className="space-y-3">
          {helpItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-card rounded-2xl shadow-soft overflow-hidden animate-fade-up"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              <button
                onClick={() => toggleExpand(item.id)}
                className="w-full p-4 flex items-center gap-4 hover:bg-accent/50 transition-colors"
              >
                <div className="p-2 rounded-xl bg-accent">
                  <div className="text-primary">{item.icon}</div>
                </div>
                <span className="flex-1 text-left font-medium text-foreground">
                  {t(item.titleKey)}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-muted-foreground transition-transform duration-200 ${
                    expandedId === item.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  expandedId === item.id ? 'max-h-40' : 'max-h-0'
                }`}
              >
                <div className="px-4 pb-4 pt-0">
                  <div className="pl-14">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {t(item.descKey)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* App Info */}
        <div className="mt-8 text-center animate-fade-up delay-500" style={{ animationFillMode: 'forwards' }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full">
            <span className="text-2xl">🇰🇷</span>
            <span className="text-sm font-medium text-muted-foreground">Korean Learning App v1.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
