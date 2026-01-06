import React from 'react';
import { Home, BookOpen, Calendar, Trophy, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface NavItem {
  id: string;
  labelKey: string;
  icon: React.ReactNode;
}

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { id: 'home', labelKey: 'home', icon: <Home size={22} /> },
    { id: 'lessons', labelKey: 'lessons', icon: <BookOpen size={22} /> },
    { id: 'calendar', labelKey: 'calendar', icon: <Calendar size={22} /> },
    { id: 'rewards', labelKey: 'rewards', icon: <Trophy size={22} /> },
    { id: 'help', labelKey: 'help', icon: <HelpCircle size={22} /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-card z-50">
      <div className="max-w-md mx-auto flex items-center justify-around py-2 px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={activeTab === item.id ? 'nav-item-active' : 'nav-item-inactive'}
          >
            {item.icon}
            <span className="text-xs font-medium">{t(item.labelKey)}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
