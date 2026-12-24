import { BookOpen, Crown, Dumbbell, ShoppingBag, UserRound, Code2, Sparkles } from 'lucide-react';
import type { AppTab, Language } from '../types';
import { t } from '../data/translations';
import { Mascot } from './Mascot';

interface SidebarProps { activeTab: AppTab; onChange: (tab: AppTab) => void; language: Language; }
const navItems = [
  { id: 'learn', key: 'navLearn', icon: BookOpen },
  { id: 'practice', key: 'navPractice', icon: Dumbbell },
  { id: 'leaderboard', key: 'navLeaderboard', icon: Crown },
  { id: 'shop', key: 'navShop', icon: ShoppingBag },
  { id: 'profile', key: 'navProfile', icon: UserRound },
] as const;

export function Sidebar({ activeTab, onChange, language }: SidebarProps) {
  return <aside className="sidebar">
    <div className="brand-lockup sidebar-brand"><div className="brand-mark"><Code2 size={19} /></div><div><span className="brand-name">swallow</span><span className="brand-tagline">LEARN. CODE. CREATE.</span></div></div>
    <div className="sidebar-label">{t(language, 'learningSpace')}</div>
    <nav className="sidebar-nav" aria-label="Main navigation">
      {navItems.map(({ id, key, icon: Icon }) => <button key={id} onClick={() => onChange(id)} className={`nav-link ${activeTab === id ? 'active' : ''}`}><Icon size={19} strokeWidth={2.1} /><span>{t(language, key)}</span>{activeTab === id && <span className="nav-active-dot" />}</button>)}
    </nav>
    <div className="sidebar-bottom-card"><div className="sidebar-mascot"><Mascot mood="happy" size={112} /></div><div className="sidebar-card-title">{t(language, 'smallStepsLine')}</div><div className="sidebar-card-caption">{t(language, 'dailyCodeLine')}</div><div className="sidebar-ornament"><Sparkles size={15}/></div></div>
    <div className="sidebar-version"><span className="status-dot" /> SWALLOW · {t(language, 'phaseOne')}</div>
  </aside>;
}
