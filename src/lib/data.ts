import type { LucideIcon } from 'lucide-react';
import { BookOpen, Youtube, ClipboardCheck, Linkedin, Rocket, Trophy, FileText, Code2, Users, Lightbulb, Code, Database, BrainCircuit, Cpu } from 'lucide-react';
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
  {
    id: 3,
    title: 'Semester 3: Intermediate Programming & Frameworks',
    description: 'Go beyond the basics with OOP and modern JavaScript frameworks.',
    modules: [
      {
        title: 'Object-Oriented Programming (OOP)',
        description: 'Learn about classes, objects, inheritance, and polymorphism.',
        resources: [
          { title: 'OOP in C++', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'OOP Concepts', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Introduction to React',
        description: 'Get started with the most popular front-end library.',
        resources: [
          { title: 'React Official Tutorial', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Build a Simple To-Do App', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Semester 4: Advanced DSA & Backend',
    description: 'Tackle complex data structures and build server-side applications.',
    modules: [
      {
        title: 'Advanced Data Structures',
        description: 'Learn about Trees, Graphs, Heaps, and their applications.',
        resources: [
          { title: 'Graph Theory', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Practice Graph Problems', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Backend with Node.js & Express',
        description: 'Build REST APIs and handle server-side logic.',
        resources: [
          { title: 'Node.js Crash Course', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Build a REST API for a Blog', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Semester 5: Databases & Software Engineering',
    description: 'Learn to manage data and follow professional software development practices.',
    modules: [
      {
        title: 'Databases (SQL & NoSQL)',
        description: 'Understand relational and non-relational databases.',
        resources: [
          { title: 'SQL for Beginners', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'MongoDB Crash Course', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Version Control with Git',
        description: 'Master Git and GitHub for collaboration.',
        resources: [
          { title: 'Git & GitHub for Beginners', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Contribute to an Open Source Project', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Semester 6: Specializations',
    description: 'Choose a specialization path like AI/ML or advanced web development.',
    modules: [
      {
        title: 'Introduction to AI/ML',
        description: 'Learn the fundamentals of Machine Learning and AI.',
        resources: [
          { title: 'Machine Learning by Andrew Ng', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Build a Simple Classifier', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Full-stack Frameworks',
        description: 'Dive deep into frameworks like Next.js or the MERN stack.',
        resources: [
          { title: 'Next.js 14 Tutorial', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Build a full-stack social media app', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 7,
    title: 'Semester 7: Advanced Topics & System Design',
    description: 'Learn about designing scalable systems and advanced computer science concepts.',
    modules: [
      {
        title: 'System Design',
        description: 'Understand the principles of designing large-scale systems.',
        resources: [
          { title: 'System Design Interview Course', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Grokking the System Design Interview', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Cloud Computing',
        description: 'Get an introduction to cloud platforms like AWS, GCP, or Azure.',
        resources: [
          { title: 'AWS in 100 Seconds', type: 'Video', Icon: Youtube, url: '#', isCompleted: false },
          { title: 'Deploy an application on a cloud provider', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Semester 8: Career Prep & Capstone Project',
    description: 'Prepare for the job market and build a significant project.',
    modules: [
      {
        title: 'Interview Preparation',
        description: 'Practice coding challenges and prepare for behavioral interviews.',
        resources: [
          { title: 'Top 50 LeetCode Questions', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
          { title: 'Behavioral Interview Prep Guide', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Capstone Project',
        description: 'Build a substantial project to showcase your skills.',
        resources: [
          { title: 'Define your capstone project scope', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
          { title: 'Present your project demo', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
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

export type RoadmapStage = {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  semesters: number[];
  iconBgClass: string;
};

export const roadmapStages: RoadmapStage[] = [
  {
    id: 'foundation',
    title: 'Sem 1-2',
    subtitle: 'Foundation',
    icon: Code,
    semesters: [1, 2],
    iconBgClass: 'bg-chart-2',
  },
  {
    id: 'core-skills',
    title: 'Sem 3-4',
    subtitle: 'Core Skills',
    icon: Database,
    semesters: [3, 4],
    iconBgClass: 'bg-primary',
  },
  {
    id: 'specialization',
    title: 'Sem 5-6',
    subtitle: 'Specialization',
    icon: BrainCircuit,
    semesters: [5, 6],
    iconBgClass: 'bg-accent',
  },
  {
    id: 'industry-ready',
    title: 'Sem 7-8',
    subtitle: 'Industry Ready',
    icon: Cpu,
    semesters: [7, 8],
    iconBgClass: 'bg-chart-1',
  },
];
