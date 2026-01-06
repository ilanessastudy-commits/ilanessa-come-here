import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserData {
  isRegistered: boolean;
  languageLocked: boolean;
  username: string;
  email: string;
  completedLessons: string[];
  lastTestAttempts: Record<string, number>;
  learnedWords: string[];
  points: number;
  streak: number;
}

interface UserContextType {
  user: UserData;
  setUser: (user: UserData) => void;
  isOnboarded: boolean;
  setIsOnboarded: (value: boolean) => void;
  completeLesson: (lessonId: string) => void;
  canRetakeTest: (lessonId: string) => boolean;
  recordTestAttempt: (lessonId: string, passed: boolean) => void;
  markWordLearned: (wordId: string) => void;
  addPoints: (amount: number) => void;
}

const defaultUser: UserData = {
  isRegistered: false,
  languageLocked: false,
  username: '',
  email: '',
  completedLessons: [],
  lastTestAttempts: {},
  learnedWords: [],
  points: 0,
  streak: 0,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserData>(() => {
    const saved = localStorage.getItem('koreanAppUser');
    return saved ? JSON.parse(saved) : defaultUser;
  });
  
  const [isOnboarded, setIsOnboarded] = useState(() => {
    return localStorage.getItem('koreanAppOnboarded') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('koreanAppUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('koreanAppOnboarded', String(isOnboarded));
  }, [isOnboarded]);

  const completeLesson = (lessonId: string) => {
    if (!user.completedLessons.includes(lessonId)) {
      setUser({
        ...user,
        completedLessons: [...user.completedLessons, lessonId],
        points: user.points + 50,
      });
    }
  };

  const canRetakeTest = (lessonId: string): boolean => {
    const lastAttempt = user.lastTestAttempts[lessonId];
    if (!lastAttempt) return true;
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    return lastAttempt < fiveMinutesAgo;
  };

  const recordTestAttempt = (lessonId: string, passed: boolean) => {
    setUser({
      ...user,
      lastTestAttempts: {
        ...user.lastTestAttempts,
        [lessonId]: Date.now(),
      },
      completedLessons: passed && !user.completedLessons.includes(lessonId)
        ? [...user.completedLessons, lessonId]
        : user.completedLessons,
      points: passed ? user.points + 50 : user.points,
    });
  };

  const markWordLearned = (wordId: string) => {
    if (!user.learnedWords.includes(wordId)) {
      setUser({
        ...user,
        learnedWords: [...user.learnedWords, wordId],
        points: user.points + 5,
      });
    }
  };

  const addPoints = (amount: number) => {
    setUser({
      ...user,
      points: user.points + amount,
    });
  };

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      isOnboarded,
      setIsOnboarded,
      completeLesson,
      canRetakeTest,
      recordTestAttempt,
      markWordLearned,
      addPoints,
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
