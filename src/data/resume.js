const resume = {
  basics: {
    name: 'Karan Bastola',
    title: 'Backend Engineer',
    location: 'Delhi, India',
    email: 'karanbastola87@gmail.com',
    linkedIn: 'https://www.linkedin.com/in/karan-bastola-95782230a/',
    linkedInLabel: 'linkedin.com/in/karanbastola',
    phone: '+91-8860922438',
    experienceSummary: '2+ years of professional experience',
  },
  hero: {
    intro: 'Building dependable web applications and backend systems.',
    stack: ['PHP', 'Laravel', 'Node.js', 'MySQL'],
  },
  about:
    'Backend developer with 2+ years of professional experience building, maintaining, and enhancing web applications with PHP, Laravel, Node.js, and MySQL. Experienced in backend modules, RESTful APIs, webhooks, real-time features, database operations, and production troubleshooting. Knowledgeable in MVC architecture, query optimization, authentication and authorization, JWT, OAuth 2.0, Nginx, and load-balancing concepts.',
  skills: [
    { group: 'Languages', items: ['PHP', 'JavaScript'] },
    {
      group: 'Backend',
      items: ['Laravel', 'Node.js', 'RESTful APIs', 'Webhooks', 'Event-Driven Architecture', 'MVC'],
    },
    { group: 'Database', items: ['MySQL', 'SQLite', 'Redis', 'Database operations', 'Query optimization'] },
    {
      group: 'Auth & Security',
      items: ['Authentication', 'Authorization', 'Session management', 'JWT', 'OAuth 2.0'],
    },
    {
      group: 'Server & Infrastructure',
      items: ['Nginx', 'Load-balancing concepts', 'Server configuration'],
    },
    { group: 'Frontend', items: ['HTML5', 'CSS3', 'AngularJS', 'AJAX', 'Bootstrap'] },
    {
      group: 'Tools & Engineering',
      items: ['Git', 'Docker', 'Version control', 'Debugging', 'Performance optimization', 'Production support'],
    },
  ],
  experience: {
    role: 'Product Developer',
    company: 'Lepide',
    location: 'Noida, India',
    period: 'May 2024 — Present',
    highlights: [
      'Develops and maintains enterprise web applications, working mainly with PHP, Laravel, MySQL, and Node.js.',
      'Designs and implements application modules, backend business logic, and product enhancements following MVC principles.',
      'Works with RESTful APIs, integrations, and application-level workflows that support product functionality.',
      'Investigates production bugs and application issues across backend behavior, database operations, and integration flows.',
      'Works with MySQL queries and query optimization while maintaining and enhancing application functionality.',
      'Works with authentication and authorization concepts, including JWT and OAuth 2.0, as required by the application.',
      'Collaborates on requirements, development, client demonstrations, delivery coordination, and post-delivery support.',
      'Handles production escalations and coordinates timely resolutions to support application reliability.',
    ],
  },
  projects: [
    {
      name: 'WebPulse',
      subtitle: 'AI-Powered Website Health Monitoring Platform',
      status: 'Completed',
      description:
        'An AI-powered platform built to monitor and analyze websites, identify quality issues, and help owners improve website health.',
      details: [
        'Analyzes SEO, performance, accessibility, broken links, mobile compatibility, metadata, and security indicators.',
        'Uses a Laravel 13 backend and the Laravel AI SDK for AI-assisted analysis and actionable recommendations.',
      ],
      technologies: ['Laravel 13', 'PHP', 'Laravel AI SDK'],
      githubUrl: 'https://github.com/devkaranb/WebPulse',
      dockerHubUrl: 'https://hub.docker.com/repository/docker/karanbastola87/webpulse/',
    },
    {
      name: 'Laravel Web Application',
      subtitle: 'Real-Time Features · 2025',
      status: '',
      description:
        'Built a full-stack Laravel application with user authentication, role-based authorization, and session management.',
      details: [
        'Implemented real-time notifications and live chat using webhooks and event-driven architecture.',
        'Built responsive interfaces and applied structured design, error handling, and query optimization.',
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'AngularJS', 'Bootstrap'],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications',
      institution: 'Indira Gandhi National Open University',
      status: 'In progress',
    },
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'Indira Gandhi National Open University',
      status: '2025',
    },
    {
      degree: 'Master Diploma in Computer Application',
      institution: 'Indian Institute of Computer Science, Delhi',
      status: '2024',
    },
  ],
}

export default resume
