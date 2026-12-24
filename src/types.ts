export type Language = 'uz' | 'ru' | 'en';
export type CourseId = 'python' | 'html' | 'javascript' | 'java' | 'csharp' | 'cpp';
export type ExperienceLevel = 'beginner' | 'some' | 'confident';
export type DailyGoal = 5 | 10 | 15;
export type ThemeMode = 'light' | 'dark';
export type AppTab = 'learn' | 'practice' | 'leaderboard' | 'shop' | 'profile';

export interface UserPreferences {
  language: Language;
  courseId: CourseId;
  experience: ExperienceLevel;
  dailyGoal: DailyGoal;
}

export interface CourseInfo {
  id: CourseId;
  title: string;
  short: string;
  accent: string;
  symbol: string;
  duration: string;
  level: string;
}
