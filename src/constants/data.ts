import { Project, TechItem, SocialLink, NavItem, Experience, Education, Certificate } from '../types';

export const navItems: NavItem[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' }
];

export const socialLinks: SocialLink[] = [
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/pradyuman-sharma-ab63422b0/', icon: 'linkedin' as any },
  { platform: 'GitHub', url: 'https://github.com/Pradyumansharma444', icon: 'github' as any },
  { platform: 'Instagram', url: 'https://www.instagram.com/pradyuman_sharma444/', icon: 'instagram' as any },
  { platform: 'Twitter', url: 'https://x.com/mrpradyuman444', icon: 'twitter' as any },
];

export const experiences: Experience[] = [
  {
    title: "Senior (Team Leader)",
    company: "Jio-Mart",
    duration: "Jul 2024 - Present",
    description: "Lead a team of Quick Commerce associates, ensuring efficient operations and exceptional customer service. Developed and implemented strategies to enhance team performance, resulting in improved customer satisfaction and operational efficiency.",
    skills: "Leadership · Team Management · Customer Service · Operational Efficiency · Communication"
  },
  {
    title: "Customer Associate (Team Leader)",
    company: "Reliance Retails",
    duration: "Jan 2024 - Jul 2024",
    description: "Led a team of 10 in delivering exceptional customer service, ensuring a seamless shopping experience. Implemented strategies that improved team performance and customer satisfaction, resulting in a measurable increase in sales.",
    skills: "Leadership · Team Management · Customer Service · Sales Strategy · Communication"
  }
];

export const educations: Education[] = [
  {
    degree: "Bachelor of Science",
    field: "Information Technology",
    institution: "Mumbai University",
    duration: "2024 - 2027",
    description: "Specialized in web technologies and software development with a focus on modern frameworks and best practices."
  },
  {
    degree: "Higher Secondary (Science)",
    field: "PCM + Computer Science",
    institution: "Mumbai University",
    duration: "2021 - 2023",
    description: "Focused on the basics of Computer Science, Mathematics, and Physics — laying a strong foundation for advanced studies in Science."
  }
];

export const certificates: Certificate[] = [
  {
    name: 'GenAI Powered Data Analytics Certificate',
    issuer: 'Forage | TATA',
    date: 'September 2025',
    credential: '68b5fdf8b3c5dc5615b0a3bc',
    link: 'https://drive.google.com/file/d/18_Ftl5vbpDK4VZgocrk2y8LeultmDHSR/view?usp=sharing'
  },
  {
    name: 'Cybersecurity Analyst Certificate',
    issuer: 'Forage | TATA',
    date: 'September 2025',
    credential: '68b5fdf8b3c5dc5615b0a3bc',
    link: 'https://drive.google.com/file/d/1UFTeB1iE4Si57BNWVMS-WXtFS_z2X3et/view?usp=sharing'
  },
  {
    name: 'Software Engineer Intern Certificate',
    issuer: 'HackerRank',
    date: 'September 2025',
    credential: 'A622713678F9',
    link: 'https://drive.google.com/file/d/1kECSllWAwilhWgNChGAKuB0HD4BrBhND/view?usp=sharing'
  },
  {
    name: 'Frontend Developer (React) Certificate',
    issuer: 'HackerRank',
    date: 'September 2025',
    credential: '2FBECD543D4',
    link: 'https://drive.google.com/file/d/1kECSllWAwilhWgNChGAKuB0HD4BrBhND/view?usp=sharing'
  },
  {
    name: 'Python Basic Certificate',
    issuer: 'HackerRank',
    date: 'September 2025',
    credential: 'DD99A668D58A',
    link: 'https://drive.google.com/file/d/139hW9ZJM6QUCnXUTvfxkI9glvRQ-w5_H/view?usp=sharing'
  },
  {
    name: 'SQL Certificate',
    issuer: 'HackerRank',
    date: 'September 2025',
    credential: 'A622713678F9',
    link: 'https://drive.google.com/file/d/18vDFoHIEh1tr0tEPTXxh72NvfIRvDoMT/view?usp=sharing'
  },
];

// Skills now include a proficiency percentage (0-100) representing self-assessed knowledge.
export const techStack: TechItem[] = [
  // Core Languages & Tools
  { name: 'JavaScript', icon: '/icon/javascript-svgrepo-com.svg', category: 'Skills', proficiency: 90 },
  { name: 'Python', icon: '/icon/python-svgrepo-com.svg', category: 'Skills', proficiency: 60 },
  { name: 'C++', icon: '/icon/cpp-svgrepo-com.svg', category: 'Skills', proficiency: 50 },
  { name: 'SQL', icon: '/icon/sql-database-sql-azure-svgrepo-com.svg', category: 'Skills', proficiency: 80 },
  { name: 'AI / Prompt Engineering', icon: '/icon/python-svgrepo-com.svg', category: 'Skills', proficiency: 100 },
  { name: 'Git', icon: '/icon/git-svgrepo-com.svg', category: 'Skills', proficiency: 95 },
  { name: 'GitHub', icon: '/icon/github-142-svgrepo-com.svg', category: 'Skills', proficiency: 80 },
  { name: 'Visual Studio Code', icon: '/icon/visual-studio-code-svgrepo-com.svg', category: 'Skills', proficiency: 90 },

  // Frontend
  { name: 'HTML5', icon: '/icon/html-5-svgrepo-com.svg', category: 'frontend', proficiency: 80 },
  { name: 'CSS3', icon: '/icon/css-3-svgrepo-com.svg', category: 'frontend', proficiency: 75 },
  { name: 'Tailwind', icon: '/icon/tailwind-svgrepo-com.svg', category: 'frontend', proficiency: 78 },
  { name: 'React', icon: '/icon/react-svgrepo-com.svg', category: 'frontend', proficiency: 70 },
  { name: 'Next.js', icon: '/icon/next-dot-js-svgrepo-com.svg', category: 'frontend', proficiency: 65 },
  { name: 'Bootstrap', icon: '/icon/bootstrap-svgrepo-com.svg', category: 'frontend', proficiency: 70 },
  { name: 'jQuery', icon: '/icon/jquery-svgrepo-com.svg', category: 'frontend', proficiency: 50 },

  // Backend
  { name: 'Node.js', icon: '/icon/node-js-svgrepo-com.svg', category: 'backend', proficiency: 70 },
  { name: 'Express', icon: '/icon/express-svgrepo-com.svg', category: 'backend', proficiency: 65 },
  { name: 'MongoDB', icon: '/icon/mongodb-svgrepo-com.svg', category: 'backend', proficiency: 75 },
  { name: 'Firebase', icon: '/icon/firebase-1-logo-svgrepo-com.svg', category: 'backend', proficiency: 60 },
  { name: 'AWS', icon: '/icon/aws-svgrepo-com.svg', category: 'backend', proficiency: 45 },
  { name: 'Docker', icon: '/icon/docker-svgrepo-com.svg', category: 'backend', proficiency: 55 },
];

// Auto-screenshot helper: uses the free thum.io service to render a live screenshot of any public URL.
// No local image upload needed — the screenshot is fetched on demand.
const autoShot = (url: string) =>
  `https://image.thum.io/get/width/1200/crop/800/noanimate/${url}`;

export const projects: Project[] = [
  {
    id: 'user-management',
    title: 'User Management System',
    description: 'A full-stack User Management System built for RexTechs — handles authentication, role-based access, and complete CRUD on user records.',
    longDescription: 'A production-ready User Management platform that gives administrators full control over their user base. It features secure authentication, granular role-based access control, profile management, and a clean dashboard for searching, filtering, creating, updating and deactivating user accounts. Designed with scalability and security in mind.',
    features: [
      'Secure JWT-based Authentication',
      'Role-based Access Control (Admin / User)',
      'Full CRUD on User Records',
      'Search, Filter and Pagination',
      'Responsive Admin Dashboard'
    ],
    keyDeliverables: [
      'End-to-end Authentication Flow',
      'Admin Panel for User Operations',
      'Protected API Routes',
      'Modern Responsive UI'
    ],
    image: autoShot('https://rextechs-users-management-system.vercel.app/'),
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://rextechs-users-management-system.vercel.app/',
    githubUrl: 'https://github.com/Pradyumansharma444',
    category: 'fullstack'
  },
  {
    id: 'rms',
    title: 'Result Management System',
    description: 'A complete Result Management System for institutions — upload marksheets, auto-calculate grades, and let students view their results securely.',
    longDescription: 'The Result Management System (RMS) digitizes the entire student-result lifecycle. Faculty can upload subject-wise marks in bulk, the system auto-calculates totals, percentages and grades, and students log in to view or download their personalised result cards. Includes admin controls, audit logs, and exportable reports for record keeping.',
    features: [
      'Faculty Marks Upload (bulk + single)',
      'Auto Grade & Percentage Calculation',
      'Student Login & Result Download',
      'Printable Result Cards',
      'Admin Audit & Reporting'
    ],
    keyDeliverables: [
      'Secure Multi-role Login',
      'Dynamic Result Generation Engine',
      'PDF Export of Marksheets',
      'Clean and Accessible UI'
    ],
    image: autoShot('https://rms-resultmanagementsystem.vercel.app/login'),
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://rms-resultmanagementsystem.vercel.app/login',
    githubUrl: 'https://github.com/Pradyumansharma444',
    category: 'fullstack'
  },
  {
    id: 'exam-cell',
    title: 'Exam Cell Management System',
    description: 'A unified portal for the Exam Cell to manage exam schedules, hall allocation, seat plans and student exam records — all in one place.',
    longDescription: 'The Exam Cell Management System replaces messy spreadsheets with a single source of truth. The exam cell can publish timetables, allocate halls and seats automatically, manage hall-tickets, and track student attendance per exam. Students get personalised dashboards showing their schedule, hall, seat number and downloadable hall-ticket.',
    features: [
      'Exam Timetable Publishing',
      'Automatic Hall & Seat Allocation',
      'Hall-ticket Generation & Download',
      'Student Personal Dashboard',
      'Attendance & Result Linking'
    ],
    keyDeliverables: [
      'Centralised Exam Operations Portal',
      'Automated Seat Planner',
      'PDF Hall-tickets',
      'Role-based Access for Staff & Students'
    ],
    image: autoShot('https://exam-cell-management-system-tsdc.vercel.app/'),
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://exam-cell-management-system-tsdc.vercel.app/',
    githubUrl: 'https://github.com/Pradyumansharma444',
    category: 'fullstack'
  },
  {
    id: 'presentme',
    title: 'PresentMe — Attendance System',
    description: 'A modern attendance system with smooth onboarding, real-time class tracking and detailed attendance analytics for students and faculty.',
    longDescription: 'PresentMe is a next-generation attendance platform built to remove the friction of traditional roll-calls. Faculty start a session, students mark themselves present from their device, and the system instantly aggregates attendance across courses. A polished onboarding flow, animated analytics dashboard and exportable reports make daily attendance painless for both sides.',
    features: [
      'Guided Onboarding Flow',
      'Real-time Session-based Attendance',
      'Per-course Attendance Analytics',
      'Faculty Dashboard with Reports',
      'Exportable CSV / PDF Reports'
    ],
    keyDeliverables: [
      'Polished Onboarding Experience',
      'Realtime Session Engine',
      'Analytics Dashboard',
      'Mobile-first Responsive UI'
    ],
    image: autoShot('https://presentme-attendance-system.vercel.app/onboarding'),
    techStack: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://presentme-attendance-system.vercel.app/onboarding',
    githubUrl: 'https://github.com/Pradyumansharma444',
    category: 'fullstack'
  },
  {
    id: 'animedo',
    title: 'Animedo',
    description: 'A creative anime platform for discovering and tracking anime series, featuring a modern, interactive user interface and seamless data integration.',
    longDescription: 'Animedo is a high-performance anime discovery platform that offers a sleek and immersive user experience. It integrates with major anime APIs to provide up-to-date information on trending, popular, and upcoming series. Users can browse through various genres, view detailed descriptions, and track their favorite shows with a modern, responsive interface built for anime enthusiasts.',
    features: [
      'Real-time Anime Discovery',
      'Advanced Search and Filtering',
      'Detailed Series Information and Trailers',
      'Responsive Design for All Devices',
      'Interactive UI Animations with Framer Motion'
    ],
    keyDeliverables: [
      'Fast-loading Anime Catalog',
      'Detailed Anime Detail Pages',
      'Dynamic Trending and Popular Sections',
      'Seamless API Integration and Data Fetching'
    ],
    image: '/image/AnimeDO.png',
    techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'API Integration'],
    liveUrl: 'https://animedo.qzz.io/',
    githubUrl: 'https://github.com/Pradyumansharma444',
    category: 'frontend'
  }
];

export const aboutMe = {
  name: "Pradyuman Sharma",
  title: "Full Stack Developer",
  location: "Mumbai, India",
  description: "I'm a seasoned Full-Stack developer based in Mumbai, India, proudly waving my Information Technology undergrad cape! I've delved into web development since my freshman days. My focus lies in crafting websites and applications that seamlessly blend functionality. Oh, and did I mention my love for building full-stack clones and side projects? It's kind of my thing!",
  resumeUrl: "/Docs/MyResume.pdf"
};
