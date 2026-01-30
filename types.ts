
export enum AppView {
  Home = 'HOME',
  About = 'ABOUT',
  Classes = 'CLASSES',
  Pricing = 'PRICING',
  Blog = 'BLOG',
  Contact = 'CONTACT',
  AiHub = 'AI_HUB',
  AdminLogin = 'ADMIN_LOGIN',
  Admin = 'ADMIN'
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  specialties?: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ClassItem {
  id: string;
  title: string;
  level: string;
  intensity: string;
  description: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
}
