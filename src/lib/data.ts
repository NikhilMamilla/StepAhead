import type { LucideIcon } from 'lucide-react';
import { BookOpen, Youtube, ClipboardCheck, Linkedin, Rocket, Trophy, FileText, Code2, Users, Lightbulb, Code, Database, BrainCircuit, Cpu, Link2 } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export type Resource = {
  title: string;
  type: 'Video' | 'Documentation' | 'Task' | 'Platform';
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
    title: 'Semester 1: Coding Logic & Web Basics',
    description: 'Start your journey with the basics of programming and problem-solving.',
    modules: [
      {
        title: 'Coding Logic (C Path)',
        description: 'Master loops, recursion, and memory basics with C.',
        resources: [
          { title: 'Apna College C Tutorial', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=irqbmMNs2Bo', isCompleted: true },
          { title: 'Jenny’s Lectures C Playlist', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=EjavYOFoJJ0&list=PLdo5W4Nhv31a8UcMN9-35ghv8qyFWD9_S', isCompleted: false },
        ],
      },
      {
        title: 'Coding Logic (Python Path)',
        description: 'Master loops, recursion, data types, and memory basics with Python.',
        resources: [
          { title: 'Apna College Python Tutorial', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=gfDE2a7MKjA', isCompleted: false },
          { title: 'W3Schools Python Docs', type: 'Documentation', Icon: BookOpen, url: 'https://www.w3schools.com/python/', isCompleted: false },
          { title: 'Python.org Official Docs', type: 'Documentation', Icon: BookOpen, url: 'https://docs.python.org/3/tutorial/', isCompleted: false },
        ],
      },
      {
        title: 'Web Basics',
        description: 'Learn HTML, CSS, & JS to build your personal portfolio.',
        resources: [
          { title: 'W3Schools Web Dev', type: 'Documentation', Icon: BookOpen, url: 'https://www.w3schools.com/', isCompleted: false },
          { title: 'Apna College Web Dev Playlist', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=HcOc7P5BMi4&list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Semester 2: DSA & Professional Setup',
    description: 'Dive into the world of web development with HTML, CSS, and JavaScript.',
    modules: [
      {
        title: 'Version Control',
        description: 'Master Git & GitHub for code collaboration.',
        resources: [
          { title: 'Git & GitHub Tutorial', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=Ez8F0nW6S-w', isCompleted: false },
        ],
      },
      {
        title: 'DSA Phase 1',
        description: 'Start Striver’s A-Z Sheet (Patterns, Math, STL/Collections).',
        resources: [
          { title: 'Striver’s A2Z DSA Sheet', type: 'Task', Icon: ClipboardCheck, url: 'https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z', isCompleted: false },
        ],
      },
      {
        title: 'Networking Setup',
        description: 'Create profiles on essential coding and professional platforms.',
        resources: [
          { title: 'CodeChef Signup Guide', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=WiI2Pmi86Oc', isCompleted: false },
          { title: 'LeetCode Signup Guide', type: 'Video', Icon: Youtube, url: 'https://www.youtube.com/watch?v=Nx4bvwU0DqE', isCompleted: false },
          { title: 'LinkedIn Setup Guide', type: 'Documentation', Icon: Linkedin, url: 'https://www.linkedin.com/help/linkedin/answer/a507663', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Semester 3: Full-Stack & Core CS',
    description: 'Go beyond the basics with OOP and modern JavaScript frameworks.',
    modules: [
      {
        title: 'Full-Stack Development',
        description: 'Learn the MERN stack (Node.js, Express, MongoDB).',
        resources: [
          { title: 'Explore MERN Stack', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Core CS',
        description: 'Study Operating Systems, DBMS, and SQL (Joins, Indexing).',
        resources: [
          { title: 'Learn Operating Systems', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
          { title: 'Learn DBMS & SQL', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Semester 4: AI/ML & Advanced DSA',
    description: 'Tackle complex data structures and build server-side applications.',
    modules: [
      {
        title: 'AI/ML Basics',
        description: 'Learn Python, NumPy, Pandas, and Scikit-Learn.',
        resources: [
          { title: 'Explore AI/ML with Python', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'DSA Phase 2',
        description: 'Master Arrays, Linked Lists, Stacks, Queues, and Trees.',
        resources: [
          { title: 'Practice DSA Phase 2', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Proof of Work',
        description: 'Participate in Hackathons and create version 1 of your resume.',
        resources: [
          { title: 'Find a Hackathon', type: 'Task', Icon: Trophy, url: '#', isCompleted: false },
          { title: 'Draft Your Resume', type: 'Task', Icon: FileText, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Semester 5: Advanced DSA & Professionalism',
    description: 'Learn to manage data and follow professional software development practices.',
    modules: [
      {
        title: 'Advanced DSA',
        description: 'Dive into Graphs, Dynamic Programming, and Tries.',
        resources: [
          { title: 'Learn Graph Algorithms', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
          { title: 'Learn Dynamic Programming', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Professionalism',
        description: 'Practice with mock interviews and aptitude training.',
        resources: [
          { title: 'Practice Mock Interviews', type: 'Task', Icon: Users, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Semester 6: Advanced AI & Minor Project',
    description: 'Choose a specialization path like AI/ML or advanced web development.',
    modules: [
      {
        title: 'Advanced AI',
        description: 'Explore Deep Learning and Natural Language Processing (NLP).',
        resources: [
          { title: 'Learn Deep Learning', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
          { title: 'Learn NLP', type: 'Documentation', Icon: BookOpen, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Minor Project',
        description: 'Build and deploy a real-world application.',
        resources: [
          { title: 'Build a Minor Project', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 7,
    title: 'Semester 7: Soft Skills & Revision',
    description: 'Learn about designing scalable systems and advanced computer science concepts.',
    modules: [
      {
        title: 'Soft Skills',
        description: 'Focus on Group Discussions, presentation, and communication skills.',
        resources: [
          { title: 'Improve Communication Skills', type: 'Task', Icon: Users, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Review',
        description: 'Revise all your Core CS and DSA concepts.',
        resources: [
          { title: 'Revise Core CS & DSA', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Semester 8: The Placement Finish Line',
    description: 'Prepare for the job market and build a significant project.',
    modules: [
      {
        title: 'Final Launch',
        description: 'Participate in placement drives, ask for referrals, and polish your LinkedIn.',
        resources: [
          { title: 'Apply for Jobs', type: 'Task', Icon: Rocket, url: '#', isCompleted: false },
        ],
      },
      {
        title: 'Major Project',
        description: 'Build a substantial project to showcase your proof-of-work.',
        resources: [
          { title: 'Complete Major Project', type: 'Task', Icon: ClipboardCheck, url: '#', isCompleted: false },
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
  githubUrl: string;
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
    githubUrl: 'https://github.com',
  },
  {
    id: 'p2',
    title: 'Social Media Dashboard',
    category: 'Major',
    description: 'A full-featured dashboard to analyze your social media performance. Integrates with Twitter and Facebook APIs.',
    techStack: ['Next.js', 'Prisma', 'PostgreSQL', 'Chart.js'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-idea-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-idea-3')?.imageHint || '',
    githubUrl: 'https://github.com',
  },
  {
    id: 'p3',
    title: 'E-commerce Platform',
    category: 'Major',
    description: 'A scalable e-commerce site with product listings, a shopping cart, and a checkout process using Stripe.',
    techStack: ['Next.js', 'Stripe', 'Firebase', 'GraphQL'],
    imageUrl: PlaceHolderImages.find((img) => img.id === 'project-idea-4')?.imageUrl || '',
    imageHint: PlaceHolderImages.find((img) => img.id === 'project-idea-4')?.imageHint || '',
    githubUrl: 'https://github.com',
  },
];

export type CareerTool = {
  title: string;
  description: string;
  Icon: LucideIcon;
  url: string;
  category: 'AI Boosters' | 'Professional Presence' | 'Networking';
  isComingSoon?: boolean;
};

export const careerToolsData: CareerTool[] = [
  {
    title: 'AI Resume Builder',
    description: 'Create a stunning, industry-ready resume in minutes using our AI-powered refinement tool.',
    Icon: FileText,
    url: '/resume-builder',
    category: 'AI Boosters',
  },
  {
    title: 'ATS Resume Checker',
    description: 'Optimize your resume for Applicant Tracking Systems to increase your shortlisting chances.',
    Icon: ClipboardCheck,
    url: '#',
    category: 'AI Boosters',
    isComingSoon: true,
  },
  {
    title: 'Cold Email Generator',
    description: 'Generate high-converting networking and referral emails tailored to your target company.',
    Icon: Rocket,
    url: '#',
    category: 'AI Boosters',
    isComingSoon: true,
  },
  {
    title: 'LinkedIn Optimization',
    description: 'A complete guide to creating a standout LinkedIn profile that attracts top recruiters.',
    Icon: Linkedin,
    url: '#',
    category: 'Professional Presence',
  },
  {
    title: 'Mastering Interviews',
    description: 'Master the art of technical and HR interviews with our expert tips and common Q&A.',
    Icon: Trophy,
    url: '#',
    category: 'Professional Presence',
  },
  {
    title: 'Networking Essentials',
    description: 'Learn how to find, prepare for, and win your first hackathon or tech meetup.',
    Icon: Users,
    url: '#',
    category: 'Networking',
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
    subtitle: 'The "Digital Builder" Foundation',
    icon: Code,
    semesters: [1, 2],
    iconBgClass: 'bg-chart-2',
  },
  {
    id: 'core-skills',
    title: 'Sem 3-4',
    subtitle: 'The "Internship-Ready" Powerhouse',
    icon: Database,
    semesters: [3, 4],
    iconBgClass: 'bg-primary',
  },
  {
    id: 'specialization',
    title: 'Sem 5-6',
    subtitle: 'The "Specialized Engineer" Phase',
    icon: BrainCircuit,
    semesters: [5, 6],
    iconBgClass: 'bg-accent',
  },
  {
    id: 'industry-ready',
    title: 'Sem 7-8',
    subtitle: 'The "Placement" Finish Line',
    icon: Cpu,
    semesters: [7, 8],
    iconBgClass: 'bg-chart-1',
  },
];
