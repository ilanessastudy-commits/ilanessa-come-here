import React, { useState } from 'react';
import { Check, X, ChevronRight, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import CapybaraCongrats from './CapybaraCongrats';

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'write-answer';
  question: string;
  questionKz?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation?: string;
}

interface Props {
  questions: QuizQuestion[];
  onComplete: (score: number, passed: boolean) => void;
  passingScore?: number;
  canRetake?: boolean;
  retakeWaitTime?: number;
}

const QuizComponent: React.FC<Props> = ({
  questions,
  onComplete,
  passingScore = 50,
  canRetake = true,
  retakeWaitTime = 0,
}) => {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [writtenAnswer, setWrittenAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const score = Math.round((correctAnswers / questions.length) * 100);
  const passed = score >= passingScore;

  const translations = {
    ru: {
      question: 'Вопрос',
      of: 'из',
      checkAnswer: 'Проверить',
      next: 'Дальше',
      correct: 'Правильно!',
      incorrect: 'Неправильно',
      yourAnswer: 'Ваш ответ',
      correctAnswer: 'Правильный ответ',
      quizComplete: 'Тест завершён!',
      yourScore: 'Ваш результат',
      passed: 'Поздравляем! Вы прошли тест!',
      failed: 'К сожалению, вы не прошли тест.',
      tryAgainIn: 'Повторить можно через',
      minutes: 'минут',
      continue: 'Продолжить',
      retry: 'Попробовать снова',
      writeAnswer: 'Введите ответ...',
    },
    kz: {
      question: 'Сұрақ',
      of: '/',
      checkAnswer: 'Тексеру',
      next: 'Келесі',
      correct: 'Дұрыс!',
      incorrect: 'Қате',
      yourAnswer: 'Сіздің жауабыңыз',
      correctAnswer: 'Дұрыс жауап',
      quizComplete: 'Тест аяқталды!',
      yourScore: 'Сіздің нәтижеңіз',
      passed: 'Құттықтаймыз! Сіз тестті өттіңіз!',
      failed: 'Өкінішке орай, сіз тестті өте алмадыңыз.',
      tryAgainIn: 'Қайталау мүмкіндігі',
      minutes: 'минуттан кейін',
      continue: 'Жалғастыру',
      retry: 'Қайталап көру',
      writeAnswer: 'Жауапты жазыңыз...',
    },
  };

  const tr = translations[language];

  const handleCheckAnswer = () => {
    let correct = false;
    
    if (currentQuestion.type === 'multiple-choice') {
      correct = selectedAnswer === currentQuestion.correctAnswer;
    } else {
      correct = writtenAnswer.toLowerCase().trim() === String(currentQuestion.correctAnswer).toLowerCase().trim();
    }

    setIsCorrect(correct);
    if (correct) {
      setCorrectAnswers(prev => prev + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setWrittenAnswer('');
      setShowResult(false);
    } else {
      setQuizCompleted(true);
      onComplete(score, passed);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setWrittenAnswer('');
    setShowResult(false);
    setCorrectAnswers(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    return (
      <div className="bg-card rounded-2xl p-6 shadow-card animate-fade-up">
        {passed ? (
          <CapybaraCongrats message={tr.passed} />
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">😢</div>
            <h3 className="text-xl font-bold text-foreground mb-2">{tr.quizComplete}</h3>
            <p className="text-muted-foreground mb-4">{tr.failed}</p>
          </div>
        )}

        <div className="text-center my-6">
          <p className="text-muted-foreground">{tr.yourScore}</p>
          <p className={`text-4xl font-bold ${passed ? 'text-primary' : 'text-destructive'}`}>
            {score}%
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {correctAnswers} / {questions.length}
          </p>
        </div>

        <div className="flex gap-3">
          {canRetake && !passed && (
            <button
              onClick={handleRetry}
              className="flex-1 bg-secondary text-secondary-foreground py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors"
            >
              <RotateCcw size={18} />
              {tr.retry}
            </button>
          )}
          <button
            onClick={() => onComplete(score, passed)}
            className="flex-1 gradient-primary text-primary-foreground py-3 rounded-xl font-medium flex items-center justify-center gap-2 shadow-glow hover:scale-[1.02] transition-all"
          >
            {tr.continue}
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl p-6 shadow-card animate-fade-up">
      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground">
          {tr.question} {currentIndex + 1} {tr.of} {questions.length}
        </span>
        <div className="flex-1 mx-4 h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full gradient-primary transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <h3 className="text-lg font-bold text-foreground mb-6">
        {language === 'kz' && currentQuestion.questionKz ? currentQuestion.questionKz : currentQuestion.question}
      </h3>

      {/* Answer options */}
      {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showResult && setSelectedAnswer(index)}
              disabled={showResult}
              className={`w-full p-4 rounded-xl text-left transition-all duration-200 border-2 ${
                showResult
                  ? index === currentQuestion.correctAnswer
                    ? 'border-green-500 bg-green-500/10'
                    : selectedAnswer === index
                    ? 'border-destructive bg-destructive/10'
                    : 'border-border bg-card'
                  : selectedAnswer === index
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{option}</span>
                {showResult && index === currentQuestion.correctAnswer && (
                  <Check className="text-green-500" size={20} />
                )}
                {showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                  <X className="text-destructive" size={20} />
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Write answer */}
      {currentQuestion.type === 'write-answer' && (
        <div className="mb-6">
          <input
            type="text"
            value={writtenAnswer}
            onChange={(e) => setWrittenAnswer(e.target.value)}
            disabled={showResult}
            placeholder={tr.writeAnswer}
            className="w-full bg-secondary border-2 border-border rounded-xl py-4 px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all"
          />
          {showResult && (
            <div className={`mt-3 p-3 rounded-xl ${isCorrect ? 'bg-green-500/10' : 'bg-destructive/10'}`}>
              <p className={`text-sm ${isCorrect ? 'text-green-600' : 'text-destructive'}`}>
                {isCorrect ? tr.correct : `${tr.correctAnswer}: ${currentQuestion.correctAnswer}`}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Result feedback */}
      {showResult && currentQuestion.type === 'multiple-choice' && (
        <div className={`p-4 rounded-xl mb-4 ${isCorrect ? 'bg-green-500/10' : 'bg-destructive/10'}`}>
          <p className={`font-bold ${isCorrect ? 'text-green-600' : 'text-destructive'}`}>
            {isCorrect ? tr.correct : tr.incorrect}
          </p>
          {currentQuestion.explanation && (
            <p className="text-sm text-muted-foreground mt-1">{currentQuestion.explanation}</p>
          )}
        </div>
      )}

      {/* Action button */}
      {!showResult ? (
        <button
          onClick={handleCheckAnswer}
          disabled={currentQuestion.type === 'multiple-choice' ? selectedAnswer === null : !writtenAnswer.trim()}
          className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {tr.checkAnswer}
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
        >
          {currentIndex < questions.length - 1 ? tr.next : tr.continue}
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
};

export default QuizComponent;
