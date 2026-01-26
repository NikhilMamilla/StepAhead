import type { LucideIcon } from 'lucide-react';
import { BookOpen, Youtube, ClipboardCheck, Linkedin, Rocket, Trophy, FileText, Code2, Users, Lightbulb } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export type Resource = {
  title: string;
  type: 'Video' | 'Documentation' | 'Task';
  Icon: LucideIcon;
  url: string;
  isCompleted: boolean;
};

export type Module = {
  title: string;
  description: string;
  resources: Resource[];
};

export type Semester = {
  id: number;
  title: string;
  description: string;
  modules: Module[];
};

export const roadmapData: Semester[] = [
  {
    id: 1,
    title: 'Semester 1: Foundations of Programming',
    description: 'Start your journey with the basics of programming and problem-solving.',
    modules: [
      {
        title: 'Introduction to C++',
        description: 'Learn the syntax, data structures, and basic algorithms.',
        resources: [
          { title: 'C++ Tutorial for Beginners', type: 'Video', Icon: Youtube, url: '#', isCompleted: true },
          { title: 'GeeksforGeeks C++ Guide', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: true },
          { title: 'Solve 5 Easy Problems on HackerRank', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Data Structures & Algorithms (DSA)',
        description: 'Understand fundamental data structures like Arrays, Strings, and Linked Lists.',
        resources: [
          { title: 'Intro to Data Structures', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'MDN Web Docs on Arrays', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Semester 2: Web Development Fundamentals',
    description: 'Dive into the world of web development with HTML, CSS, and JavaScript.',
    modules: [
      {
        title: 'HTML & CSS',
        description: 'Learn the building blocks of web pages.',
        resources: [
          { title: 'HTML & CSS Full Course', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'MDN HTML Introduction', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
          { title: 'Build a Personal Portfolio Website', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'JavaScript Basics',
        description: 'Learn the most popular programming language for the web.',
        resources: [
          { title: 'JavaScript for Beginners', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Eloquent JavaScript', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  category: 'Minor' | 'Major';
  description: string;
  techStack: string[];
  imageUrl: string;
  imageHint: string;
};

export const projectsData: Project[] = [
  {
    id: 'p1',
    title: 'Task Management App',
    category: 'Minor',
    description: 'A simple and intuitive app to manage your daily tasks. Features include adding, editing, deleting, and marking tasks as complete.',
    techStack: ['React', 'Tailwind CSS', 'Local Storage'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-idea-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-idea-1')?.imageHint || '',
  },
  {
    id: 'p2',
    title: 'Social Media Dashboard',
    category: 'Major',
    description: 'A full-featured dashboard to analyze your social media performance. Integrates with Twitter and Facebook APIs.',
    techStack: ['Next.js', 'Prisma', 'PostgreSQL', 'Chart.js'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-idea-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-idea-3')?.imageHint || '',
  },
  {
    id: 'p3',
    title: 'E-commerce Platform',
    category: 'Major',
    description: 'A scalable e-commerce site with product listings, a shopping cart, and a checkout process using Stripe.',
    techStack: ['Next.js', 'Stripe', 'Firebase', 'GraphQL'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-idea-4')?.imageUrl || '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-idea-4')?.imageHint || '',
  },
];

export type CareerTool = {
  title: string;
  description: string;
  Icon: LucideIcon;
  url: string;
};

export const careerToolsData: CareerTool[] = [
  {
    title: 'LinkedIn Profile Optimization',
    description: 'A complete guide to creating a standout LinkedIn profile that attracts recruiters.',
    Icon: Linkedin,
    url: '#',
  },
  {
    title: 'Hackathon Participation Guide',
    description: 'Learn how to find, prepare for, and win your first hackathon.',
    Icon: Rocket,
    url: '#',
  },
  {
    title: 'Mastering Technical Interviews',
    description: 'Tips and tricks for cracking technical interviews at top tech companies.',
    Icon: Trophy,
    url: '#',
  },
];


export type ResourceLink = {
    title: string;
    description: string;
    Icon: LucideIcon;
    url: string;
    category: 'DSA' | 'Web Dev' | 'AI/ML' | 'Career';
}

export const resourcesData: ResourceLink[] = [
    {
        title: 'GeeksforGeeks',
        description: 'The ultimate resource for DSA, interview preparation, and programming knowledge.',
        Icon: Code2,
        url: 'https://www.geeksforgeeks.org/',
        category: 'DSA'
    },
    {
        title: 'MDN Web Docs',
        description: 'Comprehensive documentation for web standards including HTML, CSS, and JavaScript.',
        Icon: BookOpen,
        url: 'https://developer.mozilla.org/',
        category: 'Web Dev'
    },
    {
        title: 'freeCodeCamp',
        description: 'Learn to code for free. Build projects. Earn certifications.',
        Icon: Code2,
        url: 'https://www.freecodecamp.org/',
        category: 'Web Dev'
    },
    {
        title: 'ChatGPT',
        description: 'AI-powered chatbot to help you with coding questions, debugging, and learning.',
        Icon: Lightbulb,
        url: 'https://chat.openai.com/',
        category: 'AI/ML'
    },
    {
        title: 'Hugging Face',
        description: 'The AI community building the future. Find models, datasets, and more.',
        Icon: Users,
        url: 'https://huggingface.co/',
        category: 'AI/ML'
    },
    {
        title: 'LinkedIn',
        description: 'Build your professional network and find job opportunities.',
        Icon: Linkedin,
        url: 'https://www.linkedin.com/',
        category: 'Career'
    }
]
