export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'student' | 'admin' | 'superadmin';
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
  status: 'active' | 'inactive' | 'suspended';
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  instagram?: string;
}

export interface ScheduleClass {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  type: 'crossfit' | 'open-box' | 'weightlifting' | 'gymnastics' | 'mobility' | 'team-wod';
  coach: string;
  capacity?: number;
  notes?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  thumbnail: string;
  category: 'wod' | 'oly' | 'gymnastics' | 'community' | 'events';
  date: string;
  views: number;
  size?: string;
}

export interface GalleryVideo {
  id: string;
  url: string;
  thumbnail: string;
  title: string;
  description?: string;
  category: string;
  duration: string;
  date: string;
  views: number;
}

export interface AdUnit {
  id: string;
  name: string;
  type: 'banner' | 'popunder' | 'native' | 'video';
  status: boolean;
  impressions: number;
  clicks: number;
  ctr: number;
  revenue: number;
}

export interface CameraFeed {
  id: string;
  name: string;
  status: 'online' | 'offline';
  url?: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  userAvatar?: string;
  action: 'login' | 'download' | 'upload' | 'comment';
  timestamp: Date;
  ip?: string;
}
