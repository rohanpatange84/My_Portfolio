import codeRunnerImg from '../assets/images/project-code-platform.svg';
import bankingSystemImg from '../assets/images/project-banking.svg';
import nexusChatImg from '../assets/images/project-nexus-chat.svg';
import { portfolioConfig } from '../config/portfolioConfig';

export const projectsData = [
  {
    id: 'cloud-code-execution',
    title: 'Cloud-Based Multi-Language Code Execution Platform',
    category: 'Full Stack & Cloud Sandboxing',
    image: codeRunnerImg,
    shortDescription:
      'A full-stack web platform enabling developers to write, execute, and persist multi-language code securely inside isolated Docker containers.',
    fullDescription:
      'Built with a React.js interactive coding interface and a Node.js/Express.js orchestration backend, this platform isolates untrusted code execution inside Docker containers while storing user profiles and saved snippets in MongoDB.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'Docker', 'MongoDB'],
    features: [
      'Online code editor with clean syntax-focused workflow',
      'Support for executing multiple programming languages',
      'Secure container-isolated code execution via Docker',
      'Real-time output console for stdout and runtime errors',
      'User authentication and persistent saved code snippets',
    ],
    githubUrl: `${portfolioConfig.links.github}?tab=repositories`,
    githubLabel: 'View GitHub Profile',
    liveUrl: null,
    accent: 'blue',
  },
  {
    id: 'banking-transaction-system',
    title: 'Banking Transaction Management System',
    category: 'Core Java & Relational Database',
    image: bankingSystemImg,
    shortDescription:
      'A reliable Java and JDBC banking application backed by MySQL for managing customer accounts, financial transactions, and persistent ledger records.',
    fullDescription:
      'Engineered with Core Java object-oriented design and JDBC database connectivity to MySQL, implementing atomic balance updates, transaction tracking, and structured account operations.',
    technologies: ['Java', 'JDBC', 'MySQL', 'SQL', 'OOP'],
    features: [
      'Customer bank account creation and management',
      'Deposit and withdrawal operations with balance validation',
      'Instant balance enquiry backed by MySQL records',
      'Persistent transaction history logging',
      'Structured JDBC database connectivity layer',
    ],
    githubUrl: `${portfolioConfig.links.github}/JDBC_Connection`,
    githubLabel: 'Explore Java / JDBC Repo',
    liveUrl: null,
    accent: 'purple',
  },
  {
    id: 'nexus-chat',
    title: 'Nexus Chat',
    category: 'Real-Time Full Stack Messaging',
    image: nexusChatImg,
    shortDescription:
      'A real-time private messaging web application powered by Express.js, Socket.IO, MongoDB, and JWT authentication with live user presence.',
    fullDescription:
      'Verified from the public GitHub repository: Nexus Chat combines an Express 5 REST API with Socket.IO WebSockets and Mongoose/MongoDB persistence to deliver authenticated private chat, online status indicators, and message management.',
    technologies: [
      'Node.js',
      'Express.js',
      'Socket.IO',
      'MongoDB',
      'Mongoose',
      'JWT',
      'JavaScript',
    ],
    features: [
      'User registration & login protected with bcrypt and JWT',
      'Real-time private messaging via Socket.IO events',
      'Live online/offline user presence status updates',
      'MongoDB message persistence and client-side caching',
      'Contact search and message deletion context menu',
    ],
    githubUrl: 'https://github.com/rohanpatange84/nexus-chat',
    githubLabel: 'GitHub Repository',
    liveUrl: 'https://nexus-chat-k8lf.onrender.com/',
    accent: 'cyan',
  },
];
