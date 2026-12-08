/**
 * CENTRAL PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update all personal details, social links, resume path, contact service,
 * education, certifications, and optional experience entries from this file.
 */

const base = import.meta.env.BASE_URL || '/';

export const portfolioConfig = {
  personal: {
    name: 'Rohan Patange',
    initials: 'RP',
    role: 'Java Full Stack Developer',
    animatedRoles: [
      'Java Full Stack Developer',
      'Backend Developer',
      'React.js Developer',
      'Software Developer',
    ],
    location: 'Pune, Maharashtra, India',
    educationSummary: 'Computer Science and Engineering',
    graduationYear: '2026 Passout',
    professionalFocus: 'Java Full Stack Development',
    heroDescription:
      'I build scalable web applications and backend systems using Java, Spring Boot, React.js, and modern database technologies.',
    aboutParagraphs: [
      'I am Rohan Patange, a 2026 Computer Engineering graduate from Hingoli, Maharashtra, India, with a strong focus on Java Full Stack Development and backend engineering.',
      'My core strength lies in designing structured, maintainable backend systems using Core Java, OOP principles, JDBC, Hibernate/JPA, and the Spring Boot ecosystem, paired with responsive, component-driven interfaces in React.js.',
      'I enjoy solving algorithmic and architectural problems, optimizing relational and NoSQL database workflows across MySQL, PostgreSQL, and MongoDB, and turning ideas into practical, production-ready software applications.',
    ],
    // Hero section profile photo (public/images/profile.jpg)
    profileImage: `${base}images/profile.jpg`,
    // Optional separate photo for About Me (e.g. `${base}images/about.jpg`),
    // or keep null to show the Java Full Stack developer visual in About Me.
    aboutImage: null,
  },

  links: {
    github: 'https://github.com/rohanpatange84',
    githubUsername: 'rohanpatange84',
    featuredGithubProject: 'https://github.com/rohanpatange84/nexus-chat',
    // EDITABLE PLACEHOLDERS: Replace with your actual email and LinkedIn profile URL
    email: 'rohanpatange84@gmail.com',
    isEmailPlaceholder: true,
    linkedin: 'https://www.linkedin.com/feed/foryou/',
    isLinkedinPlaceholder: true,
  },

  resume: {
    // Replace public/resume/Rohan_Patange_Resume.pdf with your final resume PDF
    pdfPath: `${base}resume/Rohan_Patange_Resume.pdf`,
    fileName: 'Rohan_Patange_Resume.pdf',
    isPlaceholder: true,
  },

  education: [
    {
      degree: 'BE | Computer Science and Engineering',
      shortTitle: 'Computer Engineering',
      status: '2026 Passout',
      location: 'Pune, Maharashtra, India',
      focusAreas: [
        'Object-Oriented Programming & Core Java',
        'Database Management Systems (SQL, MySQL, PostgreSQL)',
        'Web Technologies & Full Stack Architecture',
        'Data Structures, Algorithms & Software Engineering',
      ],
    },
  ],

  /**
   * CERTIFICATIONS
   * Add verified certifications below when ready, e.g.:
   * {
   *   title: 'Java Full Stack Development',
   *   issuer: 'Issuing Organization',
   *   date: '2026',
   *   credentialId: 'CERT-12345',
   *   verifyUrl: 'https://...',
   *   skills: ['Core Java', 'Spring Boot', 'MySQL'],
   * }
   */
  certifications: [],

  /**
   * EXPERIENCE / INTERNSHIP
   * Section automatically renders when you add one or more entries here.
   * Example:
   * {
   *   role: 'Java Developer Intern',
   *   company: 'Company Name',
   *   duration: 'Month Year - Month Year',
   *   location: 'Remote / City',
   *   highlights: ['Built REST APIs using Spring Boot...'],
   * }
   */
  experiences: [],

  /**
   * CONTACT FORM SERVICE CONFIGURATION
   * Provide either a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxx')
   * OR a Web3Forms access key to enable real form submissions.
   * Until configured, the form will clearly inform visitors instead of faking success.
   */
  contactService: {
    formspreeEndpoint: '',
    web3FormsAccessKey: '',
  },

  githubFallback: {
    username: 'rohanpatange84',
    bio: 'Java Full Stack Developer | Core Java | Advanced Java | OOPs | JDBC | Servlets | JSP | Hibernate | Spring Framework | Spring Boot | SQL | JavaScript',
    publicRepos: 30,
    followers: 2,
    highlightedRepos: [
      {
        name: 'nexus-chat',
        url: 'https://github.com/rohanpatange84/nexus-chat',
        homepage: 'https://nexus-chat-k8lf.onrender.com/',
        description: 'Real-time full-stack chat application built with Express, Socket.IO, MongoDB, and JWT authentication.',
        language: 'JavaScript',
      },
      {
        name: 'JDBC_Connection',
        url: 'https://github.com/rohanpatange84/JDBC_Connection',
        description: 'Java Database Connectivity implementation demonstrating SQL operations with JDBC.',
        language: 'Java',
      },
      {
        name: 'JAP-92-SE',
        url: 'https://github.com/rohanpatange84/JAP-92-SE',
        description: 'Core Java Standard Edition coursework and object-oriented programming exercises.',
        language: 'Java',
      },
      {
        name: 'JAP-92',
        url: 'https://github.com/rohanpatange84/JAP-92',
        description: 'Java Full Stack practice repository covering Java and web fundamentals.',
        language: 'Java',
      },
      {
        name: 'khatabook-app',
        url: 'https://github.com/rohanpatange84/khatabook-app',
        description: 'Ledger and transaction tracking web application.',
        language: 'JavaScript',
      },
      {
        name: 'StudyDetector',
        url: 'https://github.com/rohanpatange84/StudyDetector',
        description: 'Developer utility project hosted on GitHub.',
        language: 'JavaScript',
      },
    ],
  },
};
