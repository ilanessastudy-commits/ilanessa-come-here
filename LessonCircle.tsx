import React from 'react';
import { Check, Lock } from 'lucide-react';

interface LessonCircleProps {
  number: number;
  status: 'completed' | 'current' | 'locked';
  onClick?: () => void;
}

const LessonCircle: React.FC<LessonCircleProps> = ({ number, status, onClick }) => {
  const getClassName = () => {
    switch (status) {
      case 'completed':
        return 'lesson-circle-completed cursor-pointer hover:scale-110';
      case 'current':
        return 'lesson-circle-current cursor-pointer hover:scale-110';
      case 'locked':
        return 'lesson-circle-locked cursor-not-allowed';
    }
  };

  const getContent = () => {
    switch (status) {
      case 'completed':
        return <Check size={24} strokeWidth={3} />;
      case 'current':
        return <span className="text-xl">{number}</span>;
      case 'locked':
        return <Lock size={20} />;
    }
  };

  return (
    <button
      className={getClassName()}
      onClick={status !== 'locked' ? onClick : undefined}
      disabled={status === 'locked'}
    >
      {getContent()}
    </button>
  );
};

export default LessonCircle;
