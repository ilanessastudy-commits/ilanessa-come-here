import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import CapybaraKazakh from '@/components/CapybaraKazakh';
import CapybaraKorean from '@/components/CapybaraKorean';
import { User, Mail, Lock, Phone } from 'lucide-react';

interface Props {
  onRegistrationComplete: () => void;
}

const RegistrationPage: React.FC<Props> = ({ onRegistrationComplete }) => {
  const { language, t } = useLanguage();
  const { setUser, user } = useUser();
  const [formData, setFormData] = useState({
    username: '',
    emailOrPhone: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const translations = {
    ru: {
      title: 'Создать аккаунт',
      subtitle: 'Начните изучать корейский!',
      username: 'Имя пользователя',
      emailOrPhone: 'Email или номер телефона',
      password: 'Пароль',
      register: 'Зарегистрироваться',
      usernameError: 'Введите имя пользователя',
      emailError: 'Введите email или номер телефона',
      passwordError: 'Пароль должен быть не менее 6 символов',
    },
    kz: {
      title: 'Тіркелу',
      subtitle: 'Корей тілін үйренуді бастаңыз!',
      username: 'Пайдаланушы аты',
      emailOrPhone: 'Email немесе телефон нөмірі',
      password: 'Құпия сөз',
      register: 'Тіркелу',
      usernameError: 'Пайдаланушы атын енгізіңіз',
      emailError: 'Email немесе телефон нөмірін енгізіңіз',
      passwordError: 'Құпия сөз кемінде 6 таңбадан тұруы керек',
    },
  };

  const tr = translations[language];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.username.trim()) {
      newErrors.username = tr.usernameError;
    }
    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = tr.emailError;
    }
    if (formData.password.length < 6) {
      newErrors.password = tr.passwordError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setUser({
        ...user,
        isRegistered: true,
        username: formData.username,
        email: formData.emailOrPhone,
        languageLocked: true,
      });
      onRegistrationComplete();
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-8">
      <div className="max-w-md w-full">
        {/* Capybaras */}
        <div className="flex justify-center items-end gap-2 mb-6 animate-fade-up">
          <CapybaraKazakh size={80} />
          <CapybaraKorean size={80} />
        </div>

        {/* Title */}
        <div className="text-center mb-8 animate-fade-up delay-100">
          <h1 className="text-2xl font-bold text-foreground mb-2">{tr.title}</h1>
          <p className="text-muted-foreground">{tr.subtitle}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 animate-fade-up delay-200">
          {/* Username */}
          <div>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder={tr.username}
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                className={`w-full bg-card border ${errors.username ? 'border-destructive' : 'border-border'} rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
              />
            </div>
            {errors.username && (
              <p className="text-destructive text-sm mt-1 ml-2">{errors.username}</p>
            )}
          </div>

          {/* Email or Phone */}
          <div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder={tr.emailOrPhone}
                value={formData.emailOrPhone}
                onChange={(e) => handleChange('emailOrPhone', e.target.value)}
                className={`w-full bg-card border ${errors.emailOrPhone ? 'border-destructive' : 'border-border'} rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
              />
            </div>
            {errors.emailOrPhone && (
              <p className="text-destructive text-sm mt-1 ml-2">{errors.emailOrPhone}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="password"
                placeholder={tr.password}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className={`w-full bg-card border ${errors.password ? 'border-destructive' : 'border-border'} rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
              />
            </div>
            {errors.password && (
              <p className="text-destructive text-sm mt-1 ml-2">{errors.password}</p>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-6"
          >
            {tr.register}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;
