/**
 * portfolioData.js
 * Single source of truth for all static portfolio content.
 */

export const profile = {
  name: 'Adham M',
  role: 'Full Stack Developer',
  roleSecondary: 'MERN Stack Engineer',
  email: 'adhampostbox@hotmail.com',
  github: 'https://github.com/Adham-0110',
  linkedin: 'https://www.linkedin.com/in/adham-m-',
  resumeUrl: '/Adham_M_Resume.pdf',
};

export const heroStats = [
  { id: 'repos', label: 'GitHub Repos', value: 20, suffix: '+', animated: true },
  { id: 'projects', label: 'Live Projects', value: '4+', animated: false },
  { id: 'cert', label: 'AI Certified', value: 'A+', animated: false },
];

export const overview = {
  label: 'Introduction',
  title: 'Overview.',
  description:
    "I'm a skilled Full Stack MERN Developer with strong experience in JavaScript, React.js, Node.js, Express.js, and MongoDB. I build secure, scalable, and high-performance web applications end-to-end — from pixel-perfect UIs to bulletproof backend systems. I'm a fast learner who collaborates closely to deliver efficient, user-friendly solutions that solve real-world problems. Let's work together to bring your ideas to life!",
};

export const roles = [
  { id: 'frontend', icon: '💎', name: 'Frontend\nDeveloper' },
  { id: 'backend', icon: '🔮', name: 'Backend\nDeveloper' },
  { id: 'fullstack', icon: '🌐', name: 'Full Stack\nDeveloper' },
  { id: 'mern', icon: '⚡', name: 'MERN Stack\nEngineer' },
];

export const timeline = [
  {
    id: 'mern-bootcamp',
    side: 'right',
    icon: '💻',
    date: 'Jan 2025 – May 2025',
    title: 'Full Stack Web Development — MERN',
    org: 'Error Makes Clever Academy',
    points: [
      'Completed an intensive MERN stack bootcamp building real-world full-stack applications.',
      'Mastered REST API design, JWT authentication, state management, and deployment workflows.',
      'Built production-grade projects end-to-end using React.js, Node.js, Express.js, and MongoDB.',
    ],
  },
  {
    id: 'be-degree',
    side: 'left',
    icon: '🎓',
    date: 'Aug 2023 – Present',
    title: 'Bachelor of Engineering — CSE',
    org: 'Computer Science & Engineering',
    points: [
      'Pursuing BE in Computer Science studying software engineering, algorithms, and web technologies.',
      'Applied academic knowledge to build 20+ open-source repositories and full-stack projects on GitHub.',
      'Bridging theory and practice through continuous building, learning, and shipping real products.',
    ],
  },
  {
    id: 'ai-course',
    side: 'right',
    icon: '🤖',
    date: 'Certified — Grade A+',
    title: 'Artificial Intelligence Course',
    org: 'Rinex Organization',
    points: [
      'Completed a formal AI certification covering machine learning fundamentals and model evaluation.',
      'Studied real-world AI applications, data processing, and practical implementation strategies.',
      'Graduated with the highest distinction — Grade A+.',
    ],
  },
];

export const techStack = [
  { id: 'react', icon: '⚛️', label: 'React.js' },
  { id: 'js', icon: '🟨', label: 'JavaScript' },
  { id: 'node', icon: '🟩', label: 'Node.js' },
  { id: 'express', icon: '🚂', label: 'Express.js' },
  { id: 'mongodb', icon: '🍃', label: 'MongoDB' },
  { id: 'firebase', icon: '🔥', label: 'Firebase' },
  { id: 'tailwind', icon: '💨', label: 'Tailwind' },
  { id: 'html5', icon: '🌐', label: 'HTML5' },
  { id: 'css3', icon: '🎨', label: 'CSS3' },
  { id: 'git', icon: '🐙', label: 'Git / GitHub' },
  { id: 'postman', icon: '📮', label: 'Postman' },
];

export const projects = [
  {
    id: 'zeezone',
    title: 'ZeeZone',
    emoji: '🛒',
    theme: 'ze',
    description:
      'Full-stack e-commerce platform with a modern responsive UI, Firebase Authentication, and complete product & order management powered by MongoDB and Express.js.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Tailwind'],
    githubUrl: 'https://github.com/Adham-0110',
    liveUrl: '#',
    live: true,
  },
  {
    id: 'bulkmail',
    title: 'BulkMail',
    emoji: '📧',
    theme: 'bm',
    description:
      'Full-stack bulk email sender with custom subjects and content. Intuitive React frontend for contact management and live status tracking powered by Node.js and Nodemailer.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Nodemailer'],
    githubUrl: 'https://github.com/Adham-0110',
    liveUrl: '#',
    live: true,
  },
  {
    id: 'weather-report',
    title: 'Weather Report',
    emoji: '🌤️',
    theme: 'wr',
    description:
      'Real-time weather web app displaying live temperature, conditions, humidity, and wind speed by city — built with a clean responsive interface and deployed on Vercel.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Weather API', 'Vercel'],
    githubUrl: 'https://github.com/Adham-0110',
    liveUrl: 'https://weather-report-self.vercel.app/',
    live: true,
  },{
  id: 'gst-calculator',
  title: 'GST Calculator',
  emoji: '🧾',
  theme: 'gst',
  description:
    'Responsive GST Calculator built with React and Tailwind CSS that allows users to calculate GST-inclusive and GST-exclusive amounts with support for multiple GST slabs and real-time calculations.',
  tags: ['React','Vite', 'Tailwind CSS', 'JavaScript'],
  githubUrl: 'https://github.com/Adham-0110/GST-Calculator',
  liveUrl: 'https://gst-calculator-flame.vercel.app/',
  live: true,
},
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    emoji: '🚀',
    theme: 'pf',
    description:
      'A space-themed developer portfolio featuring animated starfield and scroll-based reveal animations — built with React and Tailwind CSS.',
    tags: ['React', 'Tailwind', 'Vite'],
    githubUrl: 'https://github.com/Adham-0110',
    liveUrl: '#hero',
    live: true,
  },
];

export const certifications = [
  {
    id: 'mern-cert',
    icon: '🏆',
    iconBg: 'rgba(255,107,107,.1)',
    title: 'Full Stack Web Development (MERN)',
    org: 'Error Makes Clever Academy',
    badge: 'CERTIFIED',
    badgeColor: '#ff8fa3',
    badgeBg: 'rgba(255,107,107,.1)',
    badgeBorder: 'rgba(255,107,107,.22)',
  },
  {
    id: 'ai-cert',
    icon: '🤖',
    iconBg: 'rgba(196,132,252,.1)',
    title: 'Artificial Intelligence Course',
    org: 'Rinex Organization',
    badge: 'GRADE A+',
    badgeColor: '#c084fc',
    badgeBg: 'rgba(196,132,252,.1)',
    badgeBorder: 'rgba(196,132,252,.22)',
  },
  {
    id: 'be-cert',
    icon: '🎓',
    iconBg: 'rgba(6,182,212,.1)',
    title: 'BE — Computer Science & Engineering',
    org: 'Currently Pursuing',
    badge: 'IN PROGRESS',
    badgeColor: '#22d3ee',
    badgeBg: 'rgba(6,182,212,.1)',
    badgeBorder: 'rgba(6,182,212,.22)',
  },
];

export const githubStats = [
  { id: 'repos', icon: '📦', value: '20+', label: 'Repositories', theme: 'a' },
  { id: 'stack', icon: '⚡', value: 'MERN', label: 'Primary Stack', theme: 'b' },
  { id: 'status', icon: '🔥', value: 'Active', label: 'Contribution Status', theme: 'c' },
  { id: 'coverage', icon: '🌐', value: 'Full', label: 'Stack Coverage', theme: 'd' },
];

export const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const socialLinks = [
  { id: 'email', icon: '📧', label: profile.email, href: `mailto:${profile.email}` },
  { id: 'linkedin', icon: '💼', label: 'LinkedIn', href: profile.linkedin },
  { id: 'github', icon: '⬡', label: 'GitHub — 20+ Repositories', href: profile.github },
];
