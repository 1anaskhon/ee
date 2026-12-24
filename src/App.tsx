import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Clock3, Code2, Flame,
  Gem, LockKeyhole, Moon, Play, Settings2, ShieldCheck, Sparkles, Sun,
  Trophy, Zap,
} from 'lucide-react';
import { Mascot } from './components/Mascot';
import { Onboarding } from './components/Onboarding';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { cities, courses } from './data/courses';
import { t } from './data/translations';
import type { AppTab, CourseId, Language, ThemeMode, UserPreferences } from './types';

const PREFS_KEY = 'swallow.preferences.v1';
const DONE_KEY = 'swallow.onboarding.done';
const THEME_KEY = 'swallow.theme.v1';

const defaultPreferences: UserPreferences = { language: 'uz', courseId: 'python', experience: 'beginner', dailyGoal: 5 };

function readPreferences(): UserPreferences {
  try {
    const stored = localStorage.getItem(PREFS_KEY);
    return stored ? { ...defaultPreferences, ...JSON.parse(stored) } : defaultPreferences;
  } catch { return defaultPreferences; }
}

function App() {
  const [preferences, setPreferences] = useState<UserPreferences>(readPreferences);
  const [hasOnboarded, setHasOnboarded] = useState(() => localStorage.getItem(DONE_KEY) === 'true');
  const [activeTab, setActiveTab] = useState<AppTab>('learn');
  const [theme, setTheme] = useState<ThemeMode>(() => (localStorage.getItem(THEME_KEY) as ThemeMode) || 'light');
  const [coursePickerOpen, setCoursePickerOpen] = useState(false);
  const [toast, setToast] = useState('');

  const language = preferences.language;
  const selectedCourse = useMemo(() => courses.find((course) => course.id === preferences.courseId) ?? courses[0], [preferences.courseId]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute('content', theme === 'light' ? '#FBF5E9' : '#111A2B');
  }, [theme]);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const savePreferences = (next: UserPreferences) => {
    setPreferences(next);
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  };
  const completeOnboarding = (next: UserPreferences) => {
    savePreferences(next);
    localStorage.setItem(DONE_KEY, 'true');
    setHasOnboarded(true);
    setActiveTab('learn');
  };
  const changeLanguage = (nextLanguage: Language) => {
    savePreferences({ ...preferences, language: nextLanguage });
    setToast(t(nextLanguage, 'changeSaved'));
  };
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
  };
  const chooseCourse = (courseId: CourseId) => {
    savePreferences({ ...preferences, courseId });
    setCoursePickerOpen(false);
    setToast(t(language, 'courseSelected'));
  };

  if (!hasOnboarded) return <Onboarding onComplete={completeOnboarding} initialLanguage={language} />;

  return <div className="app-shell">
    <Sidebar activeTab={activeTab} onChange={setActiveTab} language={language} />
    <main className="main-area">
      <TopBar language={language} theme={theme} onLanguage={changeLanguage} onTheme={toggleTheme} />
      <div className="page-content">
        {activeTab === 'learn' && <LearnPage language={language} preferences={preferences} course={selectedCourse} onChooseCourse={() => setCoursePickerOpen(true)} onOpenNext={() => setToast(t(language, 'comingSoon'))} />}
        {activeTab === 'practice' && <ComingSoonPage language={language} title={t(language, 'practiceTitle')} description={t(language, 'practiceText')} icon="practice" />}
        {activeTab === 'leaderboard' && <LeaderboardPage language={language} />}
        {activeTab === 'shop' && <ShopPage language={language} />}
        {activeTab === 'profile' && <ProfilePage language={language} theme={theme} onLanguage={changeLanguage} onTheme={toggleTheme} onRestart={() => { localStorage.removeItem(DONE_KEY); setHasOnboarded(false); }} preferences={preferences} />}
      </div>
      <MobileNav activeTab={activeTab} onChange={setActiveTab} language={language} />
    </main>
    {coursePickerOpen && <CoursePicker language={language} selected={preferences.courseId} onChoose={chooseCourse} onClose={() => setCoursePickerOpen(false)} />}
    {toast && <div className="toast-message"><Check size={16}/>{toast}</div>}
  </div>;
}

function PageHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <div className="page-heading"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>;
}

function LearnPage({ language, preferences, course, onChooseCourse, onOpenNext }: { language: Language; preferences: UserPreferences; course: (typeof courses)[number]; onChooseCourse: () => void; onOpenNext: () => void }) {
  const completed = 0;
  return <>
    <div className="welcome-row">
      <div><div className="eyebrow welcome-eyebrow">{t(language, 'todayJourney')}</div><h1>{t(language, 'greeting')}</h1><p>{t(language, 'welcome')}</p></div>
      <div className="welcome-stamp"><span>UZ</span><i>✳</i></div>
    </div>

    <section className="stats-grid" aria-label="Learning stats">
      <StatCard icon={<Flame size={19}/>} number="0" label={t(language, 'streak')} accent="orange" detail={t(language, 'todayStart')} />
      <StatCard icon={<Zap size={19}/>} number="0" label={t(language, 'xp')} accent="gold" detail={t(language, 'yourProgressShort')} />
      <StatCard icon={<AnorIcon size={19}/>} number="5" label={t(language, 'lives')} accent="berry" detail={t(language, 'fullSupply')} />
      <StatCard icon={<Sparkles size={19}/>} number="0" label={t(language, 'coins')} accent="teal" detail={t(language, 'readyToEarn')} />
    </section>

    <section className="hero-card">
      <div className="hero-pattern" aria-hidden="true"><span>◇</span><span>✳</span><span>◇</span><span>✳</span></div>
      <div className="hero-content">
        <div className="hero-overline"><span className="hero-overline-dot" /> {t(language, 'keepGoing')}</div>
        <h2>{t(language, 'heroTitle')}</h2>
        <p>{t(language, 'heroText')}</p>
        <button className="hero-cta" onClick={onOpenNext}><span><Play size={15} fill="currentColor" /></span>{t(language, 'startJourney')}<ArrowRight size={17}/></button>
        <div className="hero-footnote"><Clock3 size={14}/> {preferences.dailyGoal} {t(language, 'minutes')} <i /> <ShieldCheck size={14}/> {t(language, 'beginnerFriendly')}</div>
      </div>
      <div className="hero-art"><div className="hero-art-ring"/><div className="hero-mascot-shadow"/><Mascot mood="celebrating" size={282} className="hero-mascot"/><div className="hero-art-spark spark-one">✦</div><div className="hero-art-spark spark-two">✳</div></div>
      <div className="hero-number">01 <span>/ 05</span></div>
    </section>

    <section className="course-overview">
      <div className="section-title-row">
        <div><div className="eyebrow">{t(language, 'personalCurriculum')}</div><h2>{t(language, 'currentCourse')}</h2></div>
        <button className="text-button" onClick={onChooseCourse}>{t(language, 'chooseCourse')} <ChevronRight size={17}/></button>
      </div>
      <div className="course-card">
        <div className="course-logo" style={{ background: `${course.accent}16`, color: course.accent }}>{course.short}</div>
        <div className="course-card-copy"><div className="course-card-topline"><strong>{course.title}</strong><span className="course-tag">{t(language, 'beginner')}</span></div><p>{t(language, 'courseDescription')}</p><div className="course-progress-track"><span style={{ width: `${completed}%` }}/></div><small>{completed} / 5 {t(language, 'lessons')} · {t(language, 'completed')}</small></div>
        <button className="course-arrow" aria-label={t(language, 'chooseCourse')} onClick={onChooseCourse}><ArrowRight size={19}/></button>
      </div>
    </section>

    <section className="silk-road-section">
      <div className="section-title-row path-title-row"><div><div className="eyebrow">{t(language, 'knowledgeJourney')}</div><h2>{t(language, 'yourPath')}</h2><p>{t(language, 'pathSubtitle')}</p></div><div className="path-progress-pill"><span>0%</span> {t(language, 'completed')}</div></div>
      <div className="silk-road-map">
        <div className="map-route" />
        {cities.map((city, index) => <div className={`city-stop ${index === 0 ? 'active' : 'locked'}`} key={city.name}>
          <div className="city-node-wrap"><div className="city-node"><span>{index === 0 ? '✳' : <LockKeyhole size={18}/>}</span></div><span className="city-node-number">0{index + 1}</span></div>
          <div className="city-copy"><strong>{city.name}</strong><span>{index === 0 ? t(language, 'current') : t(language, 'cityLocked')}</span></div>
        </div>)}
      </div>
    </section>
    <div className="dashboard-bottom-note"><Mascot mood="thinking" size={72}/><div><strong>{t(language, 'mascotThinking')}</strong><span>— Qaldirg‘och</span></div><Sparkles size={20}/></div>
  </>;
}

function StatCard({ icon, number, label, accent, detail }: { icon: ReactNode; number: string; label: string; accent: string; detail: string }) {
  return <div className={`stat-card stat-${accent}`}><div className="stat-icon">{icon}</div><div className="stat-number">{number}{accent === 'berry' && <span className="life-pips">{Array.from({ length: 5 }, (_, index) => <AnorIcon key={index} size={9} />)}</span>}</div><div className="stat-label">{label}</div><div className="stat-detail">{detail}</div></div>;
}

function AnorIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5 7.7 2.8 11 4.1 12 1.8l1.4 2.4 3.1-1.3-1 3.1c3.2 1.5 5 4.1 5 7.2a8.1 8.1 0 0 1-16.2 0c0-3.2 1.5-5.8 4.7-7.7Z" fill="#B8324A" stroke="#8F243B" strokeWidth="1.2" strokeLinejoin="round"/><path d="M9 9.2c-1.5 1.2-2.1 2.8-1.8 4.9M13.5 8.5c2.1 1.3 3.1 3.1 2.8 5.3" fill="none" stroke="#F58A91" strokeWidth="1.3" strokeLinecap="round"/></svg>;
}

function ComingSoonPage({ language, title, description, icon }: { language: Language; title: string; description: string; icon: 'practice' | 'shop' }) {
  return <div className="secondary-page"><PageHeading eyebrow={t(language, 'secondaryEyebrow')} title={title} subtitle={description}/><div className="coming-panel"><div className="coming-orbit"><div className="coming-icon">{icon === 'practice' ? <Code2 size={35}/> : <Sparkles size={35}/>}</div><div className="orbit-dot dot-a"/><div className="orbit-dot dot-b"/><div className="orbit-dot dot-c"/></div><div className="coming-copy"><span className="coming-badge"><Sparkles size={13}/> {t(language, 'comingSoon')}</span><h2>{language === 'uz' ? 'Har bir narsa o‘z vaqtida.' : language === 'ru' ? 'Всему своё время.' : 'Everything in its own time.'}</h2><p>{language === 'uz' ? 'Bu bo‘lim keyingi ishlab chiqish bosqichida to‘liq ishga tushadi. Hozircha o‘rganish xaritasidan foydalanishingiz mumkin.' : language === 'ru' ? 'Этот раздел станет полностью доступен на следующем этапе разработки. Пока можно исследовать учебную карту.' : 'This section will become fully available in the next development phase. For now, explore your learning map.'}</p><div className="coming-meta"><span><Check size={14}/> {language === 'uz' ? 'Interfeys tayyor' : language === 'ru' ? 'Интерфейс готов' : 'Interface ready'}</span><span><Clock3 size={14}/> {t(language, 'phaseTwoPlus')}</span></div></div><Mascot mood="thinking" size={190} className="coming-mascot"/></div></div>;
}

function LeaderboardPage({ language }: { language: Language }) {
  const leagueText = t(language, 'leagueSteps');
  const description = t(language, 'leagueDescription');
  return <div className="secondary-page"><PageHeading eyebrow={t(language, 'communityEyebrow')} title={t(language, 'leaderboardTitle')} subtitle={t(language, 'leaderboardText')}/><div className="league-feature"><div className="league-medal"><Trophy size={42}/><span>01</span></div><div><div className="eyebrow">{t(language, 'firstLeague')}</div><h2>Clay League</h2><p>{description}</p></div><div className="league-score"><strong>0</strong><span>XP</span></div></div><div className="league-tiers"><div className="eyebrow">{leagueText}</div><div className="tier-list">{['Clay', 'Silk', 'Silver', 'Gold', 'Lapis'].map((tier, index) => <div className={`tier-item tier-${index}`} key={tier}><span className="tier-medal">{['C', 'S', 'Ag', 'Au', 'L'][index]}</span><strong>{tier}</strong><span>{index === 0 ? '01' : `0${index + 1}`}</span></div>)}</div></div></div>;
}

function ShopPage({ language }: { language: Language }) {
  const items = [
    { title: language === 'uz' ? 'Chust do‘ppisi' : language === 'ru' ? 'Чустская доппи' : 'Chust do‘ppi', subtitle: language === 'uz' ? 'An’anaviy naqsh' : language === 'ru' ? 'Традиционный узор' : 'Traditional pattern', price: '120', symbol: '✳' },
    { title: language === 'uz' ? 'Atlas chopon' : language === 'ru' ? 'Атласный чапан' : 'Atlas chapan', subtitle: language === 'uz' ? 'Bayramona libos' : language === 'ru' ? 'Праздничный наряд' : 'Festive outfit', price: '240', symbol: '◇' },
    { title: language === 'uz' ? 'Anor qalqoni' : language === 'ru' ? 'Гранатовый щит' : 'Pomegranate shield', subtitle: language === 'uz' ? 'Qo‘shimcha imkoniyat' : language === 'ru' ? 'Дополнительная возможность' : 'A little extra help', price: '90', symbol: '❋' },
  ];
  return <div className="secondary-page"><PageHeading eyebrow={t(language, 'shopEyebrow')} title={t(language, 'shopTitle')} subtitle={t(language, 'shopText')}/><div className="shop-balance"><div className="shop-coin"><Sparkles size={19}/></div><div><span>{t(language, 'coins')}</span><strong>0 <small>{t(language, 'tangaLabel')}</small></strong></div><div className="shop-balance-note">{t(language, 'shopCollect')}</div></div><div className="shop-grid">{items.map((item, index) => <div className="shop-item" key={item.title}><div className={`shop-art shop-art-${index}`}><span>{item.symbol}</span><i>✳</i><i>◇</i></div><div className="shop-item-copy"><strong>{item.title}</strong><span>{item.subtitle}</span><div className="shop-item-price"><Sparkles size={14}/>{item.price} {t(language, 'tangaLabel')} <small>{t(language, 'comingSoon')}</small></div></div></div>)}</div></div>;
}

function ProfilePage({ language, theme, onLanguage, onTheme, onRestart, preferences }: { language: Language; theme: ThemeMode; onLanguage: (language: Language) => void; onTheme: () => void; onRestart: () => void; preferences: UserPreferences }) {
  const languages: { id: Language; label: string }[] = [{ id: 'uz', label: 'O‘zbekcha' }, { id: 'ru', label: 'Русский' }, { id: 'en', label: 'English' }];
  return <div className="secondary-page"><PageHeading eyebrow={t(language, 'profileEyebrow')} title={t(language, 'profileTitle')} subtitle={t(language, 'profileText')}/><div className="profile-card"><div className="profile-avatar"><span>A</span><i>✳</i></div><div className="profile-identity"><h2>{t(language, 'welcomeBack')}</h2><p>{t(language, 'noAccount')}</p><span className="guest-tag"><ShieldCheck size={13}/> {t(language, 'guestProfile')}</span></div><div className="profile-level"><span>{t(language, 'levelLabel')}</span><strong>01</strong></div></div><div className="settings-panel"><div className="settings-heading"><Settings2 size={19}/><h3>{t(language, 'appSettings')}</h3></div><div className="setting-row"><div className="setting-icon"><GlobeIcon/></div><div className="setting-copy"><strong>{t(language, 'language')}</strong><span>{t(language, 'languageHelp')}</span></div><select value={language} onChange={(event) => onLanguage(event.target.value as Language)}>{languages.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div><div className="setting-row"><div className="setting-icon">{theme === 'light' ? <Sun size={18}/> : <Moon size={18}/>}</div><div className="setting-copy"><strong>{t(language, 'appearance')}</strong><span>{theme === 'light' ? t(language, 'light') : t(language, 'dark')}</span></div><button className="setting-action" onClick={onTheme}>{theme === 'light' ? t(language, 'dark') : t(language, 'light')} <ArrowRight size={15}/></button></div><div className="setting-row"><div className="setting-icon"><Clock3 size={18}/></div><div className="setting-copy"><strong>{t(language, 'dailyProgress')}</strong><span>{preferences.dailyGoal} {t(language, 'minutes')} {t(language, 'perDay')}</span></div><span className="setting-static">{preferences.dailyGoal} {t(language, 'minutesShort')}</span></div></div><button className="restart-onboarding" onClick={onRestart}><CircleHelp size={17}/>{t(language, 'restart')}<ArrowRight size={16}/></button><div className="profile-footnote">SWALLOW · BUILD 0.1.0 · {t(language, 'phaseOne')}</div></div>;
}

function GlobeIcon() { return <Sparkles size={18}/>; }

function MobileNav({ activeTab, onChange, language }: { activeTab: AppTab; onChange: (tab: AppTab) => void; language: Language }) {
  const items = [
    { id: 'learn', key: 'navLearn', icon: BookOpen }, { id: 'practice', key: 'navPractice', icon: Code2 }, { id: 'leaderboard', key: 'navLeaderboard', icon: Trophy }, { id: 'shop', key: 'navShop', icon: Gem }, { id: 'profile', key: 'navProfile', icon: Settings2 },
  ] as const;
  return <nav className="mobile-nav" aria-label={t(language, 'mobileNavigation')}>{items.map(({ id, key, icon: Icon }) => <button key={id} onClick={() => onChange(id)} className={activeTab === id ? 'active' : ''}><Icon size={20}/><span>{t(language, key)}</span></button>)}</nav>;
}

function CoursePicker({ language, selected, onChoose, onClose }: { language: Language; selected: CourseId; onChoose: (course: CourseId) => void; onClose: () => void }) {
  return <div className="modal-backdrop" onClick={onClose}><div className="course-picker-modal" onClick={(event) => event.stopPropagation()}><div className="modal-header"><div><div className="eyebrow">{t(language, 'chooseNextSkill')}</div><h2>{t(language, 'selectCourse')}</h2></div><button className="modal-close" onClick={onClose}>×</button></div><div className="modal-course-grid">{courses.map((course) => <button key={course.id} onClick={() => onChoose(course.id)} className={`modal-course ${selected === course.id ? 'selected' : ''}`}><span className="course-symbol" style={{ background: `${course.accent}16`, color: course.accent }}>{course.short}</span><strong>{course.title}</strong><span>{t(language, 'beginner')}</span>{selected === course.id && <Check className="modal-course-check" size={17}/>}</button>)}</div></div></div>;
}

export default App;
