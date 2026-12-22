import type {
  Certification,
  Experience,
  Project,
  SkillGroup,
  SocialLink,
} from '@/types';

export const personalInfo = {
  name: 'Bagus Wicaksana',
  location: 'Depok, Indonesia',
  title: 'Frontend Developer & Photographer',
  subtitle: 'Informatics Student & Photography Enthusiast',
  bio: [
    'Informatics student building clean and functional web experiences. Passionate about turning ideas into well-crafted interfaces — from design systems to interactive UIs.',
    'Outside of code, I shoot with my camera — mostly street, architecture, and candid moments. Photography taught me how to frame things, and I bring that same eye to the web.',
  ],
  email: 'baguswicaksana217@gmail.com',
  cvUrl: 'CV_Bagus_Wicaksana.pdf',
  avatarUrl: 'images/avatar.jpg',
  bannerUrl: 'images/banner-porto.jpeg',
  availableForWork: true,
};

export const projects: Project[] = [
  {
    id: 'pengaduan',
    title: 'Web Pengaduan Masyarakat',
    category: 'Website',
    description:
      'A public complaint reporting system that enables citizens to submit, monitor, and manage complaints online.',
    tags: ['React', 'Laravel', 'MySQL', 'Tailwind CSS'],
    imageUrl: 'projects/pengaduan.png',
    year: '2025',
    githubUrl: 'https://github.com/0112engguh/New-PENMAS',
  },
  {
    id: 'job-tracker',
    title: 'Job Application Tracker',
    category: 'Website',
    description:
      'A web application that helps users track and manage their job applications in one place.',
    tags: ['Next.js', 'React', 'MongoDB', 'Tailwind CSS'],
    imageUrl: 'projects/job-tracker.png',
    year: '2026',
    githubUrl: 'https://github.com/0112engguh/Job-Application-Tracker',
  },
  {
    id: 'pengadaan',
    title: 'Manajemen Pengadaan Barang',
    category: 'Website',
    description:
      'A goods procurement management application built with Laravel and Vue.',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    imageUrl: 'projects/manajemen-pengadaan.png',
    year: '2026',
  },
];

export const workExperience: Experience[] = [
  {
    id: 'imp-studio',
    company: 'IMP Studio',
    monogram: 'IM',
    role: 'Junior Web Developer Intern',
    period: 'Aug 2022 — Feb 2023',
    location: 'Jakarta, Indonesia',
    type: 'work',
    description:
      'During a six-month internship at IMP Studio, I contributed to several web development projects using Laravel, focusing on building user interfaces, implementing features, and fixing application bugs.',
    highlights: [
      'Developed the front end of SIMBA GTK Madrasah, a platform for teacher affirmation and facilitation.',
      'Implemented features for the Kehati Foundation web application.',
      'Developed new features and resolved bugs in the SIMORA web application.',
    ],
    technologies: ['Laravel', 'Bootstrap', 'Tailwind CSS', 'React', 'Figma'],
  },
];

export const education: Experience[] = [
  {
    id: 'unindra',
    company: 'Universitas Indraprasta PGRI',
    monogram: 'UI',
    role: 'Informatics Engineering',
    period: '2023 — Present',
    location: 'Jakarta, Indonesia',
    type: 'education',
    description:
      'Currently pursuing a degree in Informatics Engineering, focusing on software development, web technologies, and information systems.',
  },
  {
    id: 'smk-taruna-bhakti',
    company: 'SMK Taruna Bhakti',
    monogram: 'TB',
    role: 'Software Engineering',
    period: '2020 — 2023',
    location: 'Depok, Indonesia',
    type: 'education',
    description:
      'Studied software development fundamentals, including HTML, CSS, JavaScript, PHP, Laravel, and Vue.js. Gained practical experience in web development, UI design, and database management.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Laravel', 'Vue.js'],
  },
];

export const certifications: Certification[] = [
  {
    id: 'certiport-databases',
    title: 'Databases — MySQL',
    issuer: 'Certiport',
    date: 'May 2023',
    url: 'Certified-Databases-Bagus.pdf',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Vue.js', icon: 'vue' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Bootstrap', icon: 'bootstrap' },
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      { name: 'Laravel', icon: 'laravel' },
      { name: 'PHP', icon: 'php' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    title: 'Tools & Workflow',
    items: [
      { name: 'Git & GitHub', icon: 'git' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Figma', icon: 'figma' },
      { name: 'Claude', icon: 'claude' },
      { name: 'OpenCode', icon: 'opencode' },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@0112engguh',
    url: 'https://github.com/0112engguh',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '/in/bagus-wicaksana',
    url: 'https://www.linkedin.com/in/bagus-wicaksana/',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@engguuh',
    url: 'https://www.instagram.com/engguuh/',
    icon: 'instagram',
  },
];
