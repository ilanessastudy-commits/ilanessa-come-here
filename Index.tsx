import React, { useState } from 'react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { UserProvider, useUser } from '@/contexts/UserContext';
import BottomNavigation from '@/components/BottomNavigation';
import HomePage from '@/pages/HomePage';
import LessonsPage from '@/pages/LessonsPage';
import CalendarPage from '@/pages/CalendarPage';
import RewardsPage from '@/pages/RewardsPage';
import HelpPage from '@/pages/HelpPage';
import LanguageSelectionPage from '@/pages/LanguageSelectionPage';
import RegistrationPage from '@/pages/RegistrationPage';

const AppContent: React.FC = () => {
  const { isOnboarded, setIsOnboarded, user } = useUser();
  const [activeTab, setActiveTab] = useState('home');
  const [onboardingStep, setOnboardingStep] = useState<'language' | 'register' | 'done'>(
    isOnboarded ? 'done' : 'language'
  );

  const handleStartLesson = () => setActiveTab('lessons');

  const handleLanguageSelected = () => setOnboardingStep('register');

  const handleRegistrationComplete = () => {
    setOnboardingStep('done');
    setIsOnboarded(true);
  };

  if (onboardingStep === 'language') {
    return <LanguageSelectionPage onLanguageSelected={handleLanguageSelected} />;
  }

  if (onboardingStep === 'register') {
    return <RegistrationPage onRegistrationComplete={handleRegistrationComplete} />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <HomePage onStartLesson={handleStartLesson} />;
      case 'lessons': return <LessonsPage />;
      case 'calendar': return <CalendarPage />;
      case 'rewards': return <RewardsPage />;
      case 'help': return <HelpPage />;
      default: return <HomePage onStartLesson={handleStartLesson} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderPage()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const Index: React.FC = () => (
  <LanguageProvider>
    <UserProvider>
      <AppContent />
    </UserProvider>
  </LanguageProvider>
);

export default Index;
