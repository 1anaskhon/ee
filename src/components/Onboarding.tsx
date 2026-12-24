import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Code2, Globe2, Sparkles } from 'lucide-react';
import { Mascot } from './Mascot';
import { courses } from '../data/courses';
import { t } from '../data/translations';
import type { CourseId, DailyGoal, ExperienceLevel, Language, UserPreferences } from '../types';

interface OnboardingProps {
  onComplete: (preferences: UserPreferences) => void;
  initialLanguage: Language;
}

const languageOptions: { id: Language; native: string; english: string; mark: string }[] = [
  { id: 'uz', native: 'O‘zbekcha', english: 'Uzbek', mark: 'UZ' },
  { id: 'ru', native: 'Русский', english: 'Russian', mark: 'RU' },
  { id: 'en', native: 'English', english: 'English', mark: 'EN' },
];

export function Onboarding({ onComplete, initialLanguage }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [courseId, setCourseId] = useState<CourseId>('python');
  const [experience, setExperience] = useState<ExperienceLevel>('beginner');
  const [dailyGoal, setDailyGoal] = useState<DailyGoal>(5);

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  const steps = [t(language, 'stepLanguage'), t(language, 'stepCourse'), t(language, 'stepExperience'), t(language, 'stepGoal')];
  const canContinue = step === 0 || step === 1 || step === 2 || step === 3;
  const finish = () => onComplete({ language, courseId, experience, dailyGoal });

  return (
    <div className="onboarding-shell">
      <div className="onboarding-topline">
        <div className="brand-lockup"><div className="brand-mark"><Code2 size={19} /></div><div><span className="brand-name">swallow</span><span className="brand-tagline">LEARN. CODE. CREATE.</span></div></div>
        <div className="onboarding-step-count">{step + 1}<span> / 4</span></div>
      </div>
      <div className="onboarding-progress"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
      <div className="onboarding-grid">
        <section className="onboarding-story">
          <div className="story-eyebrow"><Sparkles size={15} /> {t(language, 'beginner')} · 5 {t(language, 'minutes')} {t(language, 'perDay')}</div>
          <h1>{t(language, 'onboardingTitle')}</h1>
          <p>{t(language, 'onboardingText')}</p>
          <div className="story-mascot-wrap"><div className="story-glow" /><Mascot mood={step === 2 ? 'thinking' : 'greeting'} size={310} className="story-mascot" /></div>
          <div className="story-speech"><span className="speech-dot" />{t(language, 'mascotGreeting')}</div>
          <div className="story-pattern" aria-hidden="true">✳　◇　✳　◇　✳</div>
        </section>

        <section className="onboarding-card">
          <div className="step-kicker">0{step + 1} — {steps[step]}</div>
          {step === 0 && <>
            <h2>{t(language, 'stepLanguage')}</h2><p className="step-description">{t(language, 'selectLanguage')}</p>
            <div className="language-choice-list">
              {languageOptions.map((option) => <button key={option.id} className={`language-choice ${language === option.id ? 'selected' : ''}`} onClick={() => setLanguage(option.id)}>
                <span className="language-mark">{option.mark}</span><span className="language-copy"><strong>{option.native}</strong><small>{option.english}</small></span><span className="choice-check">{language === option.id && <Check size={16} />}</span>
              </button>)}
            </div>
          </>}
          {step === 1 && <>
            <h2>{t(language, 'selectCourse')}</h2><p className="step-description">{t(language, 'stepCourse')}</p>
            <div className="course-choice-grid">
              {courses.map((course) => <button key={course.id} onClick={() => setCourseId(course.id)} className={`course-choice ${courseId === course.id ? 'selected' : ''}`}>
                <span className="course-symbol" style={{ background: `${course.accent}18`, color: course.accent }}>{course.short}</span><strong>{course.title}</strong><small>{t(language, 'courseLevel')}</small>
                <span className="choice-check">{courseId === course.id && <Check size={16} />}</span>
              </button>)}
            </div>
          </>}
          {step === 2 && <>
            <h2>{t(language, 'stepExperience')}</h2><p className="step-description">{t(language, 'experiencePrompt')}</p>
            <div className="stacked-options">
              {([{ id: 'beginner', key: 'expBeginner', icon: '01' }, { id: 'some', key: 'expSome', icon: '02' }, { id: 'confident', key: 'expConfident', icon: '03' }] as const).map((item) => <button key={item.id} onClick={() => setExperience(item.id)} className={`wide-choice ${experience === item.id ? 'selected' : ''}`}><span className="option-index">{item.icon}</span><strong>{t(language, item.key)}</strong><span className="choice-check">{experience === item.id && <Check size={16} />}</span></button>)}
            </div>
          </>}
          {step === 3 && <>
            <h2>{t(language, 'stepGoal')}</h2><p className="step-description">{t(language, 'goalPrompt')}</p>
            <div className="goal-options">
              {([5, 10, 15] as DailyGoal[]).map((goal) => <button key={goal} onClick={() => setDailyGoal(goal)} className={`goal-choice ${dailyGoal === goal ? 'selected' : ''}`}><span className="goal-number">{goal}</span><span>{t(language, `goal${goal}` as 'goal5' | 'goal10' | 'goal15')}</span><span className="choice-check">{dailyGoal === goal && <Check size={16} />}</span></button>)}
            </div>
            <div className="goal-note"><Globe2 size={17} /><span>{t(language, 'goalNote')}</span></div>
            <div className="summary-strip"><span>{courses.find((course) => course.id === courseId)?.title}</span><span>{dailyGoal} {t(language, 'minutes')} {t(language, 'perDay')}</span></div>
          </>}
          <div className="onboarding-actions">
            {step > 0 ? <button className="button-secondary" onClick={() => setStep((value) => value - 1)}><ArrowLeft size={17} />{t(language, 'back')}</button> : <span />}
            {step < 3 ? <button disabled={!canContinue} className="button-primary" onClick={() => setStep((value) => value + 1)}>{t(language, 'next')}<ArrowRight size={17} /></button> : <button className="button-primary" onClick={finish}>{t(language, 'finish')}<Sparkles size={17} /></button>}
          </div>
        </section>
      </div>
      <div className="onboarding-footer"><span>SWALLOW © 2026</span><span>{steps.map((label, index) => <i key={label} className={index === step ? 'active' : ''} />)}</span><span>UZBEKISTAN · {t(language, 'madeToLearn')}</span></div>
    </div>
  );
}
