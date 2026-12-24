import type { CourseInfo } from '../types';

export const courses: CourseInfo[] = [
  { id: 'python', title: 'Python', short: 'PY', accent: '#3776AB', symbol: '⌘', duration: '5 min', level: 'Boshlang‘ich' },
  { id: 'html', title: 'HTML & CSS', short: '</>', accent: '#D96B42', symbol: '◇', duration: '5 min', level: 'Boshlang‘ich' },
  { id: 'javascript', title: 'JavaScript', short: 'JS', accent: '#D2A526', symbol: '✳', duration: '5 min', level: 'Boshlang‘ich' },
  { id: 'java', title: 'Java', short: 'J', accent: '#B94F46', symbol: '♨', duration: '5 min', level: 'Boshlang‘ich' },
  { id: 'csharp', title: 'C#', short: 'C#', accent: '#7953A6', symbol: '#', duration: '5 min', level: 'Boshlang‘ich' },
  { id: 'cpp', title: 'C++', short: 'C++', accent: '#4B70AE', symbol: '＋', duration: '5 min', level: 'Boshlang‘ich' },
];

export const cities = [
  { name: 'Samarqand', subtitle: 'Dasturlashga ilk qadam', status: 'current' },
  { name: 'Buxoro', subtitle: 'O‘zgaruvchilar olami', status: 'locked' },
  { name: 'Xiva', subtitle: 'Shartlar va mantiq', status: 'locked' },
  { name: 'Shahrisabz', subtitle: 'Takrorlash san’ati', status: 'locked' },
  { name: 'Toshkent', subtitle: 'Katta loyihalar sari', status: 'locked' },
] as const;
