import { 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  Plane, 
  CheckCircle2, 
  Globe2, 
  Smartphone, 
  MonitorPlay,
  Building2,
  Users,
  Languages,
  Stethoscope,
  UtensilsCrossed,
  Sprout,
  Brush,
  Hotel,
  Glasses,
  BrainCircuit
} from 'lucide-react';
import { NavItem, Course, ARVRFeature, Testimonial, Stat, Partner } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Courses', href: '#courses' },
  { label: 'Worker Placement', href: '#placement' },
  { label: 'Japanese Jobs', href: '#jobs' },
  { label: 'Technology', href: '#technology' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: Stat[] = [
  { value: '20,000', suffix: '+', label: 'Students Placed' },
  { value: '95', suffix: '%', label: 'Skill Test Pass Rate' },
  { value: '10,000', suffix: '+', label: 'Active Learners' },
  { value: '250', suffix: '+', label: 'Hiring Companies' },
];

export const COURSES: Record<string, Course[]> = {
  japanese: [
    { id: 'jp-1', title: 'JLPT N5 Beginner', duration: '3 Months', level: 'Beginner', tags: ['Grammar', 'Vocab'], description: 'Foundation course for absolute beginners.' },
    { id: 'jp-2', title: 'JLPT N4 Intermediate', duration: '4 Months', level: 'Intermediate', tags: ['Conversation', 'Kanji'], description: 'Reaching conversational fluency for daily life.' },
    { id: 'jp-3', title: 'JLPT N3 Advanced', duration: '6 Months', level: 'Advanced', tags: ['Business', 'Reading'], description: 'Advanced business Japanese for professionals.' },
  ],
  ssw: [
    { id: 'ssw-1', title: 'Caregiving (Kaigo)', duration: '2 Months', level: 'SSW-1', tags: ['Nursing', 'Practical'], description: 'Specialized vocabulary and practical care skills.' },
    { id: 'ssw-2', title: 'Food Service', duration: '1.5 Months', level: 'SSW-1', tags: ['Service', 'Hygiene'], description: 'Restaurant service and hygiene management.' },
    { id: 'ssw-3', title: 'Agriculture', duration: '2 Months', level: 'SSW-1', tags: ['Farming', 'Tools'], description: 'Crop cultivation and livestock management.' },
  ],
  jobready: [
    { id: 'jr-1', title: 'Interview Bootcamp', duration: '2 Weeks', level: 'All Levels', tags: ['Mock Interviews', 'Etiquette'], description: 'Intensive preparation for Japanese corporate interviews.' },
    { id: 'jr-2', title: 'Cultural Orientation', duration: '1 Week', level: 'All Levels', tags: ['Lifestyle', 'Rules'], description: 'Survival guide for living and working in Japan.' },
  ],
};

export const ARVR_FEATURES: ARVRFeature[] = [
  {
    title: 'Language Learning (AR)',
    description: 'Interactive 3D flashcards and object recognition.',
    icon: Languages,
    details: ['Point camera at objects to see Japanese names', 'Virtual conversations with AI avatars', 'Kanji stroke training in mid-air']
  },
  {
    title: 'Caregiving Simulation (VR)',
    description: 'Full immersion nursing home scenarios.',
    icon: Stethoscope,
    details: ['Patient lifting & feeding practice', 'Vital sign measurement', 'Emergency response drills']
  },
  {
    title: 'Food Service (AR/VR)',
    description: 'Restaurant and Konbini simulations.',
    icon: UtensilsCrossed,
    details: ['Taking orders in a virtual Izakaya', 'Register (POS) training', 'Customer service roleplay']
  },
  {
    title: 'Agriculture Training',
    description: 'Virtual farming and tool usage.',
    icon: Sprout,
    details: ['Crop harvesting techniques', 'Safety protocols with machinery', 'Livestock handling']
  },
  {
    title: 'Building Maintenance',
    description: 'Professional cleaning standards.',
    icon: Brush,
    details: ['Chemical usage safety', 'Floor cleaning sequences', 'Waste sorting rules']
  },
  {
    title: 'Interview Simulator',
    description: 'AI-driven mock interviews.',
    icon: Users,
    details: ['Virtual Japanese interviewer', 'Real-time pronunciation feedback', 'Body language analysis']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aarav Sharma',
    role: 'SSW Caregiver in Tokyo',
    type: 'student',
    image: 'https://picsum.photos/100/100?random=1',
    quote: "The AR labs made learning medical terms so easy. I felt like I had already worked in a Japanese hospital before I even arrived."
  },
  {
    id: 't2',
    name: 'Sita Gurung',
    role: 'Food Service Staff in Osaka',
    type: 'student',
    image: 'https://picsum.photos/100/100?random=2',
    quote: "XploreKōdo's visa process was seamless. The interview prep gave me the confidence to speak with my employer."
  },
  {
    id: 't3',
    name: 'Hiroshi Tanaka',
    role: 'HR Director, CareLife Japan',
    type: 'employer',
    image: 'https://picsum.photos/100/100?random=3',
    quote: "The candidates from XploreKōdo are exceptionally well-trained. Their practical skills are far above average."
  }
];

export const JOURNEY_STEPS = [
  { id: 1, title: 'Diagnostic', desc: 'Assess Level' },
  { id: 2, title: 'N5-N3', desc: 'Language Prep' },
  { id: 3, title: 'AR/VR Labs', desc: 'Skill Training' },
  { id: 4, title: 'AI Analytics', desc: 'Performance Check' },
  { id: 5, title: 'Skill Test', desc: 'SSW Exam' },
  { id: 6, title: 'Shortlisting', desc: 'Job Match' },
  { id: 7, title: 'Visa Process', desc: 'Documentation' },
  { id: 8, title: 'Fly to Japan', desc: 'Departure' },
];