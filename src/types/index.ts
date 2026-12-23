export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
}

export interface Experience {
  id: string;
  company: string;
  monogram: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights?: string[];
  technologies?: string[];
  type: 'work' | 'education';
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'instagram';
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Photo {
  id: string;
  src: string;
  thumb: string;
  alt: string;
  category: 'portrait' | 'street';
  location?: string;
  year: string;
  featured?: boolean;
  width: number;
  height: number;
}

export interface Album {
  slug: string;
  title: string;
  description: string;
  year: string;
  location?: string;
  photos: Photo[];
}

export interface GitHubDay {
  date: string;
  count: number;
  level: number;
}

export interface GitHubActivity {
  username: string;
  syncedAt: string;
  total: number;
  days: GitHubDay[];
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  audioUrl: string;
  coverUrl?: string;
  duration: number;
}
