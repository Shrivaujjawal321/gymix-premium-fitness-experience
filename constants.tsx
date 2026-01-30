
import { Service, Trainer, BlogPost, ClassItem } from './types';

export const COLORS = {
  bgPrimary: '#0D0D0D',
  bgSecondary: '#1A1A1A',
  bgCard: '#141414',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  accentPrimary: '#F97316',
  accentSecondary: '#FB923C',
};

export const SERVICES: Service[] = [
  {
    id: 'personal-training',
    title: 'Personal Training',
    description: "Fitness is more than just working out—it's about maintaining consistency and power.",
    icon: 'https://framerusercontent.com/images/qkokqInpLa05pwUUEWs87a3a6Q.svg',
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    description: 'Transform your body and health with our expert-guided program and metrics.',
    icon: 'https://framerusercontent.com/images/BhUPmWcBdY8XQSzxnkFceMMqU4.svg',
  },
  {
    id: 'yoga',
    title: 'Yoga & Flexibility',
    description: 'Experience the energy and community of our dynamic mindfulness group sessions.',
    icon: 'https://framerusercontent.com/images/Cw1Yc7ynA82pJjKT7gJY1AW5izw.svg',
  },
  {
    id: 'fitness-classes',
    title: 'Fitness Classes',
    description: 'Our body fitness classes combine strength training, movements, and HIIT.',
    icon: 'https://framerusercontent.com/images/zLRFK05Yi28ZF3vHLN6AO1Z0CI.svg',
  },
];

// Added missing CLASSES constant to resolve import errors in ClassesPage.tsx
export const CLASSES: ClassItem[] = [
  {
    id: '1',
    title: 'HIIT Performance',
    level: 'Advanced',
    intensity: 'High',
    description: 'A high-octane circuit designed to push your cardiovascular limits and maximize fat oxidation.',
    image: 'https://framerusercontent.com/images/kNGGyzd24Ef5n4ynawAFbhtM4So.jpg',
  },
  {
    id: '2',
    title: 'Strength Node',
    level: 'Intermediate',
    intensity: 'High',
    description: 'Focused on compound lifts and progressive overload to build raw physical power and structural integrity.',
    image: 'https://framerusercontent.com/images/91LBlyZnxU72bejmvL4YLnMpPDA.jpg',
  },
  {
    id: '3',
    title: 'Mobility Flow',
    level: 'Beginner',
    intensity: 'Low',
    description: 'Enhance your range of motion and recovery through targeted dynamic stretching and yoga principles.',
    image: 'https://framerusercontent.com/images/aZIgpAG1UkAMMXLwW9zbykpovMw.jpg',
  },
  {
    id: '4',
    title: 'Functional Core',
    level: 'All Levels',
    intensity: 'Medium',
    description: 'Strengthen the foundation of your performance with functional movements targeting deep core muscles.',
    image: 'https://framerusercontent.com/images/OfRDITZjs5LYKbFbxHGDY1yOps.jpg',
  }
];

export const TRAINERS: Trainer[] = [
  { id: '1', name: 'Brett Rubio', role: 'Instructor', image: 'https://framerusercontent.com/images/HYdXyKYGR3XGHw9x63LGHy0kXK4.jpg' },
  { id: '2', name: 'Robin Griffin', role: 'Co-Founder', image: 'https://framerusercontent.com/images/5FkXtt6kxG1UcbqqAeL7toj07Q.jpg' },
  { id: '3', name: 'John Smith', role: 'Founder', image: 'https://framerusercontent.com/images/WJCNX2vl9SLeuF3sGK18xytaQAs.jpg' },
  { id: '4', name: 'Alex Kent', role: 'Instructor', image: 'https://framerusercontent.com/images/3neIXHJIfd1Y4mW43hGeWh6WPA.jpg' },
];

export const BLOG_POSTS: BlogPost[] = [
  { id: '1', title: 'We are dedicated to helping every member', date: 'Apr 8, 2025', excerpt: 'Our mission is to ensure results for every dedicated athlete.', image: 'https://framerusercontent.com/images/46uIZKo016XJ6tF20EkVqsJnnk.jpg' },
  { id: '2', title: '5 Best Home Workouts for Beginners', date: 'Apr 21, 2025', excerpt: 'Start your fitness journey from the comfort of your home.', image: 'https://framerusercontent.com/images/58bYIMs8gjEE4cuW19EkrR54vI.jpg' },
  { id: '3', title: 'The Ultimate Guide to Nutrition', date: 'Feb 18, 2025', excerpt: 'Fueling your body is 70% of the battle for peak health.', image: 'https://framerusercontent.com/images/707Lu8gMiuy88rncspQzh9KQA.jpg' },
];

export const PARTNER_LOGOS = [
  'https://framerusercontent.com/images/TlygYw56HLKdtbibdk2dbyoos.svg',
  'https://framerusercontent.com/images/AG9vkMM0UQRnl2DobpPmxw4ABN8.svg',
  'https://framerusercontent.com/images/TlygYw56HLKdtbibdk2dbyoos.svg',
  'https://framerusercontent.com/images/AG9vkMM0UQRnl2DobpPmxw4ABN8.svg',
];
