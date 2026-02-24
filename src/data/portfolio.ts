import type { NavLink, Skill, Project, Experience, SocialLink } from '../types';

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills: Skill[] = [
  // Languages
  { name: 'JavaScript (ES6+)', icon: '✨', category: 'frontend' },
  { name: 'TypeScript', icon: '🔷', category: 'frontend' },
  { name: 'PHP 8', icon: '🐘', category: 'backend' },
  { name: 'Python', icon: '🐍', category: 'backend' },
  { name: 'C++', icon: '⚙️', category: 'backend' },
  // Frontend
  { name: 'React.js (v18)', icon: '⚛️', category: 'frontend' },
  { name: 'Redux Toolkit', icon: '🔄', category: 'frontend' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'frontend' },
  { name: 'Shopify Polaris', icon: '🛍️', category: 'frontend' },
  { name: 'HTML5 / CSS3', icon: '🌐', category: 'frontend' },
  { name: 'Webpack', icon: '📦', category: 'frontend' },
  // Backend
  { name: 'Node.js', icon: '🟢', category: 'backend' },
  { name: 'Express.js', icon: '🚂', category: 'backend' },
  { name: 'Phalcon PHP', icon: '🦅', category: 'backend' },
  { name: 'RESTful APIs', icon: '🔗', category: 'backend' },
  { name: 'Microservices', icon: '🧩', category: 'backend' },
  // Databases
  { name: 'MongoDB', icon: '🍃', category: 'backend' },
  { name: 'MySQL', icon: '🗄️', category: 'backend' },
  // DevOps & Tools
  { name: 'Docker', icon: '🐳', category: 'tools' },
  { name: 'Jenkins', icon: '🔧', category: 'tools' },
  { name: 'AWS', icon: '☁️', category: 'tools' },
  { name: 'CI/CD Pipelines', icon: '🚀', category: 'tools' },
  { name: 'Git', icon: '📂', category: 'tools' },
  { name: 'GitHub Actions', icon: '⚡', category: 'tools' },
  { name: 'Postman', icon: '📮', category: 'tools' },
  { name: 'Jira', icon: '📋', category: 'tools' },
];

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Social Ads for Buy with Prime',
    description:
      'Built a comprehensive ad management dashboard for Amazon sellers, featuring real-time analytics and campaign management tools. Architected scalable frontend using React 18 and TypeScript, handling high-volume seller data efficiently.',
    tech: ['React.js', 'Redux', 'TypeScript', 'AWS'],
    featured: true,
  },
  {
    id: 'project-2',
    title: 'BigCommerce – MercadoLibre Integration',
    description:
      'Engineered a synchronization middleware allowing merchants to list products and sync inventory between BigCommerce and MercadoLibre automatically. Resulted in a 20% increase in client conversion rates through improved UI/UX engagement.',
    tech: ['Node.js', 'React', 'MongoDB'],
    featured: true,
  },
  {
    id: 'project-3',
    title: 'Michaels Integration',
    description:
      'Delivered a seamless onboarding interface for new vendors joining the Michaels marketplace, focusing on intuitive UX design. Led a frontend team using agile methodologies and rigorous code reviews.',
    tech: ['React', 'TypeScript'],
    featured: true,
  },
];

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Software Engineer',
    company: 'CedCommerce | Threecolts',
    duration: 'Nov 2020 – Present',
    description: [
      'Architected scalable frontend architectures for the "Social Ads for Buy with Prime" dashboard using React 18 and TypeScript, handling high-volume Amazon seller data efficiently',
      'Spearheaded performance optimization initiatives, implementing lazy loading and code-splitting strategies that enhanced application performance by 30%, significantly reducing load times',
      'Designed and deployed seamless cross-platform integration tools for "BigCommerce – MercadoLibre," resulting in a 20% increase in client conversion rates through improved UI/UX engagement',
      'Led a frontend team in delivering high-impact projects like the "Michaels Integration," ensuring timely delivery through agile methodologies and rigorous code reviews',
      'Developed robust backend services using Node.js and MongoDB, employing SOLID principles to ensure the maintainability and scalability of microservices',
      'Integrated AI-driven development workflows using ChatGPT and GitHub Copilot, reducing boilerplate coding time and accelerating feature delivery by 15%',
      'Collaborated directly with stakeholders to translate business requirements into technical specifications, serving as the primary technical point of contact for key accounts',
    ],
    tech: ['React.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS', 'Redux'],
  },
];

export const socialLinks: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/sarthak1shukla', icon: 'github' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/sarthak-shukla-2109/', icon: 'linkedin' },
  { platform: 'LeetCode', url: 'https://leetcode.com/u/sarthak1shukla/', icon: 'leetcode' },
  { platform: 'HackerRank', url: 'https://www.hackerrank.com/profile/sarthak1shukla', icon: 'hackerrank' },
  { platform: 'Email', url: 'mailto:sarthak1shukla@gmail.com', icon: 'email' },
];

export const heroData = {
  greeting: "Hi, I'm",
  name: 'Sarthak Shukla',
  tagline: 'Software Engineer',
  description:
    'Results-oriented Full-Stack Software Engineer with 5+ years of experience building scalable web applications. Expert in React.js, TypeScript, and Node.js, passionate about integrating AI tools to accelerate development cycles.',
};

export const aboutData = {
  description: [
    "I'm a results-oriented Full-Stack Software Engineer with over 5 years of experience building scalable web applications. I specialize in React.js, TypeScript, and Node.js, with a proven track record of optimizing application performance by 30%.",
    "I'm adept at designing microservices architectures and leading frontend teams to deliver complex integrations for major e-commerce platforms like Amazon and BigCommerce. I'm passionate about integrating AI tools like ChatGPT and GitHub Copilot to accelerate development cycles.",
    "I hold a B.Tech in Computer Science Engineering from Naraina College of Engineering, Kanpur (2016–2020). When I'm not coding, I'm sharpening my problem-solving skills on LeetCode and HackerRank.",
  ],
  stats: [
    { label: 'Years of Experience', value: '5+' },
    { label: 'Performance Boost', value: '30%' },
    { label: 'Conversion Rate Increase', value: '20%' },
  ],
};
