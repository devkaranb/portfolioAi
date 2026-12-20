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
      items: ['Laravel', 'Node.js', 'Express', 'RESTful APIs', 'Webhooks', 'Event-Driven Architecture', 'MVC'],
    },
    { group: 'Database', items: ['MySQL', 'PostgreSQL', 'pgvector', 'SQLite', 'Redis', 'Full-text search', 'Database operations', 'Query optimization'] },
    {
      group: 'Auth & Security',
      items: ['Authentication', 'Authorization', 'Session management', 'JWT', 'OAuth 2.0'],
    },
    {
      group: 'Server & Infrastructure',
      items: ['Nginx', 'Docker', 'Ollama', 'Gemini API', 'Load-balancing concepts', 'Server configuration'],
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
      name: 'RAG Knowledge Chat',
      image: '/images/RAG.png',
      subtitle: 'Hybrid Search · Local Embeddings · Grounded AI Answers',
      status: '',
      problem: 'Visitors need reliable answers grounded in uploaded documents.',
      solution: 'Built document ingestion and hybrid retrieval with local embeddings, source citations, and abstention when evidence is weak.',
      description: 'A document Q&A application with a visitor chat and protected admin area.',
      details: [],
      technologies: ['Node.js', 'Express', 'EJS', 'PostgreSQL', 'pgvector', 'Ollama · EmbeddingGemma 300M', 'Gemini'],
      githubUrl: 'https://github.com/devkaranb/Rag-Hybrid-Search',
    },
    {
      name: 'WebPulse',
      image: '/images/WebPulse.png',
      subtitle: 'AI-Powered Website Health Monitoring Platform',
      status: 'Completed',
      problem: 'Website owners need to find quality issues and prioritize improvements.',
      solution: 'Built a health analysis workflow covering SEO, performance, accessibility, broken links, mobile compatibility, metadata, and security indicators, with AI-assisted recommendations.',
      description: 'An AI-powered platform for monitoring website health and surfacing actionable improvements.',
      details: [],
      technologies: ['Laravel 13', 'PHP', 'Laravel AI SDK'],
      githubUrl: 'https://github.com/devkaranb/WebPulse',
      dockerHubUrl: 'https://hub.docker.com/repository/docker/karanbastola87/webpulse/',
    },
    {
      name: 'Laravel Web Application',
      image: '/images/laravel_web_app.png',
      subtitle: 'Real-Time Features · 2025',
      status: '',
      problem: 'Users need secure access and real-time communication in a web application.',
      solution: 'Built authentication, role-based access, session management, live chat, and notifications with webhooks and event-driven architecture.',
      description: 'A full-stack Laravel application with real-time features.',
      details: [],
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
