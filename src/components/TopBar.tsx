import { Moon, Sun, ChevronDown, Globe2 } from 'lucide-react';
import type { Language, ThemeMode } from '../types';
import { t } from '../data/translations';

interface TopBarProps { language: Language; theme: ThemeMode; onLanguage: (language: Language) => void; onTheme: () => void; }
const languages: { id: Language; label: string }[] = [{ id: 'uz', label: 'UZ' }, { id: 'ru', label: 'RU' }, { id: 'en', label: 'EN' }];

export function TopBar({ language, theme, onLanguage, onTheme }: TopBarProps) {
  return <header className="topbar">
    <div className="breadcrumb"><span>SWALLOW</span><i>/</i><strong>{t(language, 'home')}</strong></div>
    <div className="topbar-actions">
      <label className="language-select-wrap"><Globe2 size={16}/><select aria-label={t(language, 'language')} value={language} onChange={(event) => onLanguage(event.target.value as Language)}>{languages.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select><ChevronDown size={14}/></label>
      <button className="theme-toggle" aria-label={t(language, 'appearance')} onClick={onTheme}>{theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}</button>
      <div className="avatar-chip">A</div>
    </div>
  </header>;
}
