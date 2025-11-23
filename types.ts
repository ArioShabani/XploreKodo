import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  level: string;
  tags: string[];
  description: string;
}

export interface ARVRFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
  type: 'student' | 'employer';
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface DBUser {
  userId: string;
  name: string;
  role: string;
  createdAt: string;
}

export interface DBSessionLog {
  sessionId: string;
  userId: string;
  action: string;
  timestamp: string;
}