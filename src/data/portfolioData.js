export const portfolioData = {
  brand: {
    monogram: 'AS',
    name: 'Anshul Sharma',
    role: 'Salesforce Developer',
    footerDescription: 'Salesforce Developer | Software Developer',
    copyrightYear: 2026,
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  footerNavigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  resume: {
    label: 'Resume',
    downloadLabel: 'Download Resume',
    href: '/Anshul-Sharma-Resume.pdf',
    fileName: 'Anshul-Sharma-Resume.pdf',
  },

  hero: {
    availabilityText: 'Open to Salesforce Developer Opportunities',
    name: 'Anshul Sharma',
    title: 'Salesforce Developer',
    intro:
      'I am a developer with hands-on experience in Salesforce development and administration, along with a background in full-stack web development. I enjoy understanding business requirements and turning them into practical solutions using Apex, Lightning Web Components, Salesforce Flows and modern web technologies.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    workspaceImage: {
      src: '/images/anshul-portrait.jpg',
      alt: 'Portrait of Anshul Sharma, Salesforce Developer',
      caption: '',
    },
  },

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/ansh000800',
      href: 'https://github.com/ansh000800',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/anshul-sharma001',
      href: 'https://www.linkedin.com/in/anshul-sharma001/',
      external: true,
    },
    {
      id: 'trailhead',
      label: 'Trailhead',
      displayValue: 'salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      href: 'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      displayValue: 'sharmamranshul@gmail.com',
      href: 'mailto:sharmamranshul@gmail.com',
      external: false,
    },
  ],

  about: {
    eyebrow: 'ABOUT',
    heading: 'Building practical solutions through code and problem-solving',
    paragraphs: [
      'I am a developer with hands-on experience in Salesforce development and a background in full-stack web development. I enjoy understanding how applications work, solving problems and building solutions that make everyday business processes easier.',
      'My work includes Salesforce projects involving lead management, employee management and resource allocation. I have worked with Apex, Lightning Web Components (LWC), SOQL and Salesforce automation, along with technologies like React, Node.js and MongoDB.',
    ],
    approachHeading: 'Development Approach',
    approach:
      'I believe good development starts with understanding the problem. I focus on writing clean code, choosing the right approach and building solutions that are reliable, easy to use and maintain.',
    stats: [
      {
        id: 'stat-1',
        icon: 'cloud',
        value: '03+',
        label: 'Salesforce Projects',
      },
      {
        id: 'stat-2',
        icon: 'layers',
        value: '02',
        label: 'Internship Experiences',
      },
      {
        id: 'stat-3',
        icon: 'code',
        value: '4+',
        label: 'Full Stack Projects',
      },
    ],
  },

  projects: {
    eyebrow: 'SELECTED WORK',
    heading: 'Projects Built to Solve Practical Problems',
    subtitle:
      'A collection of projects showcasing my experience with Salesforce development, business process automation and full-stack application development.',
    featured: {
      id: 'project-01',
      icon: 'cloud',
      title: 'Lead Assignment & Management System',
      category: 'Salesforce Development',
      previewLabel: 'Project screenshot — to be provided later',
      imageSrc: '/images/lead-assignment-system.jpg',
      description:
        'A Salesforce-based lead management system designed to automate lead assignment and sales processes across different business zones.',
      problem:
        'Managing leads across multiple sales locations can become difficult when assignments, access permissions and follow-up processes are handled manually.',
      solution:
        'Developed a zone-based lead management system that automatically assigns leads to active sales users across Jaipur and Delhi.',
      features: [
        'Automatic lead assignment based on sales zones.',
        'Automated Lead Conversion to Accounts, Contacts and Opportunities.',
        'Role-based access and record security.',
        'Duplicate prevention and validation rules.',
        'Approval processes for business requirements.',
        'Apex automation with test classes.',
      ],
      technologies: [
        'Salesforce',
        'Apex',
        'Apex Triggers',
        'Trigger Handler Framework',
        'LWC',
        'SOQL',
        'Flows',
        'Asynchronous Apex',
        'Approval Processes',
      ],
      githubUrl: 'https://github.com/ansh000800',
      liveDemoUrl: null,
    },
    secondary: [
      {
        id: 'project-02',
        icon: 'cloud',
        title: 'HRMS (Human Resource Management System)',
        category: 'Salesforce Development',
        imageSrc: '',
        description:
          'A Salesforce-based HRMS designed to manage employee information and simplify everyday HR operations.',
        problem:
          'Managing employee records, attendance, leave requests and appraisals through separate processes can make HR operations difficult to track.',
        solution:
          'Developed an HRMS application that brings important employee management processes together within Salesforce.',
        features: [
          'Employee record management.',
          'Employee onboarding automation.',
          'Attendance and leave management.',
          'Leave approval workflows.',
          'Performance appraisal management.',
          'Automated notifications.',
          'Reusable LWC components.',
          'Bulkified Apex trigger handlers and test classes.',
        ],
        technologies: [
          'Salesforce',
          'Apex',
          'Triggers',
          'LWC',
          'SOQL',
          'Flows',
          'Approval Processes',
          'Asynchronous Apex',
        ],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl: null,
      },
      {
        id: 'project-03',
        icon: 'cloud',
        title: 'Resource Management System',
        category: 'Salesforce Development',
        imageSrc: '',
        description:
          'A Salesforce application designed to manage resources, project allocations, timesheets and related business operations.',
        problem:
          'Managing employee allocation, timesheets, billing and project costs across multiple projects requires coordinated processes and proper tracking.',
        solution:
          'Developed a resource management application that brings resource allocation, timesheet management and project-related operations into Salesforce.',
        features: [
          'Resource and project management.',
          'Resource allocation tracking.',
          'Timesheet creation and management.',
          'Manager and HR approval processes.',
          'Billing and project cost calculations.',
          'Appraisal and feedback management.',
          'Automated notifications.',
          'Custom LWC components and Apex automation.',
        ],
        technologies: [
          'Salesforce',
          'Apex',
          'Triggers',
          'LWC',
          'SOQL',
          'Flows',
          'Approval Processes',
          'Asynchronous Apex',
        ],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl: null,
      },
      {
        id: 'project-04',
        icon: 'layers',
        title: 'PulseChat',
        category: 'Full-Stack Development',
        imageSrc: '',
        description:
          'A real-time chat application that allows users to communicate through secure one-to-one messaging.',
        features: [
          'User authentication using JWT.',
          'Real-time messaging using Socket.IO.',
          'Typing indicators.',
          'Image sharing.',
          'REST API integration.',
          'Cloudinary file uploads.',
          'Backend deployment with environment-based configuration.',
        ],
        technologies: [
          'MongoDB',
          'Express.js',
          'React.js',
          'Node.js',
          'Socket.IO',
          'JWT',
          'Cloudinary',
        ],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl: 'https://pulse-chat-frontend-amber.vercel.app/',
      },
    ],
    archive: [
      {
        id: 'project-05',
        icon: 'layers',
        title: 'StayNest',
        category: 'Full-Stack Development',
        imageSrc: '',
        description:
          'A home booking platform inspired by Airbnb that allows users to browse property listings and manage bookings.',
        features: [
          'Property listing and browsing.',
          'User and host operations.',
          'Role-based authentication.',
          'Secure REST APIs.',
          'Structured MVC architecture.',
          'Database integration and data management.',
        ],
        technologies: [
          'Node.js',
          'Express.js',
          'MongoDB',
          'MVC Architecture',
          'REST APIs',
        ],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl: 'https://staynest-1-f4l6.onrender.com/',
      },
      {
        id: 'project-06',
        icon: 'layout',
        title: 'Myntra Clone',
        category: 'Frontend Development',
        imageSrc: '',
        description:
          'A responsive e-commerce frontend inspired by Myntra, featuring product browsing and shopping cart functionality.',
        features: [
          'Product browsing.',
          'Shopping cart management.',
          'Dynamic pricing.',
          'State management using Redux.',
          'Page navigation using React Router.',
          'Responsive user interface.',
        ],
        technologies: ['React.js', 'Redux', 'React Router', 'Bootstrap'],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl: null,
      },
      {
        id: 'project-07',
        icon: 'compass',
        title: 'House Price Prediction App',
        category: 'Machine Learning',
        imageSrc: '',
        description:
          'A machine learning application that predicts house prices based on user-provided property details.',
        features: [
          'Data preparation using Pandas.',
          'House price prediction using Scikit-learn.',
          'Interactive interface using Streamlit.',
          'Real-time predictions based on input features.',
        ],
        technologies: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl:
          'https://bengaluruhousepricepredictionmlproject-5rdbtqsdpvrjxgvqo44udq.streamlit.app/',
      },
      {
        id: 'project-08',
        icon: 'code',
        title: 'Banking Management System',
        category: 'Programming / C++',
        imageSrc: '',
        description:
          'A terminal-based banking management application developed to handle basic account operations and transactions.',
        features: [
          'Account management.',
          'Transaction handling.',
          'File handling.',
          'Persistent data storage and retrieval.',
          'Object-oriented programming concepts.',
        ],
        technologies: ['C++', 'Object-Oriented Programming', 'File Handling'],
        githubUrl: 'https://github.com/ansh000800',
        liveDemoUrl: null,
      },
    ],
  },

  experience: {
    eyebrow: 'EXPERIENCE',
    heading: 'Professional Experience',
    subtitle:
      'My professional journey, including development experience and practical exposure to software and data-related projects.',
    items: [
      {
        id: 'exp-01',
        role: 'Full Stack Developer Intern (MERN)',
        company: 'Requin Solutions',
        location: 'Jaipur, Rajasthan',
        dates: 'March 2026 – September 2026',
        description:
          'Worked on developing and improving web applications using the MERN stack and TypeScript, gaining experience in both frontend and backend development.',
        bullets: [
          'Developed web application features using React, Node.js and TypeScript, working across frontend and backend components.',
          'Implemented REST APIs, JWT authentication and CRUD operations, with MongoDB integration and Cloudinary file uploads.',
          'Built reusable React components, connected frontend interfaces with backend services and collaborated using Git, GitHub and Jira.',
        ],
      },
      {
        id: 'exp-02',
        role: 'Data Analyst Intern',
        company: 'Smayak IT Solutions',
        location: 'Jaipur, Rajasthan',
        dates: 'February 2024 – March 2024',
        description:
          'Worked with real-world datasets to clean data, perform analysis and create visual reports to understand trends and identify data quality issues.',
        bullets: [
          'Performed data cleaning, ETL and exploratory data analysis using Python, Pandas and NumPy.',
          'Created visualizations and dashboards using Matplotlib, Seaborn and Power BI to identify trends in datasets.',
          'Analyzed real-world data to identify quality issues and present useful insights.',
        ],
      },
    ],
  },

  skills: {
    eyebrow: 'CAPABILITIES',
    heading: 'Technical Skills',
    subtitle:
      'Technologies and tools I have worked with through practical projects, development tasks and learning.',
    categories: [
      {
        id: 'skill-sf-dev',
        icon: 'cloud',
        title: 'Salesforce Development',
        items: [
          'Apex',
          'Apex Triggers',
          'Trigger Handler Framework',
          'SOQL',
          'SOSL',
          'Lightning Web Components (LWC)',
          'Asynchronous Apex',
          'Test Classes',
          'Governor Limits',
        ],
      },
      {
        id: 'skill-sf-admin',
        icon: 'sliders',
        title: 'Salesforce Administration',
        items: [
          'Salesforce CRM',
          'Objects and Relationships',
          'Profiles',
          'Permission Sets',
          'Organization-Wide Defaults (OWD)',
          'Role Hierarchy',
          'Sharing Rules',
          'Validation Rules',
          'Salesforce Flows',
          'Approval Processes',
          'Reports and Dashboards',
        ],
      },
      {
        id: 'skill-fullstack',
        icon: 'layers',
        title: 'Full-Stack Development',
        items: [
          'JavaScript (ES6+)',
          'TypeScript',
          'React.js',
          'Node.js',
          'Express.js',
          'MongoDB',
          'REST APIs',
          'JWT Authentication',
          'HTML5',
          'CSS3',
        ],
      },
      {
        id: 'skill-languages',
        icon: 'code',
        title: 'Programming Languages',
        items: ['JavaScript', 'Apex', 'Python', 'C++', 'SQL'],
      },
      {
        id: 'skill-tools',
        icon: 'terminal',
        title: 'Tools & Technologies',
        items: [
          'Salesforce Setup',
          'Developer Console',
          'VS Code',
          'Salesforce CLI',
          'Git',
          'GitHub',
          'Jira',
          'Postman',
          'Cloudinary',
          'AWS (Basics)',
        ],
      },
      {
        id: 'skill-additional',
        icon: 'compass',
        title: 'Additional Knowledge',
        items: [
          'Object-Oriented Programming',
          'Database Management Systems',
          'Data Structures',
          'Machine Learning',
          'Power BI',
          'Agile Development',
        ],
      },
    ],
  },

  education: {
    eyebrow: 'CREDENTIALS',
    heading: 'Education & Superbadges',
    subtitle:
      'My academic background and Salesforce Trailhead Superbadges.',
    degreeCard: {
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Artificial Intelligence and Data Science (AI & DS)',
      institution: 'SBNITM (RTU), Jaipur',
      duration: 'September 2022 – May 2026',
      cgpa: 'CGPA: 8.95 / 10',
    },
    certifications: [
      {
        id: 'sb-01',
        title: 'Apex Web Services',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
      {
        id: 'sb-02',
        title: 'Record-Triggered Flow',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
      {
        id: 'sb-03',
        title: 'Flow Fundamentals',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
      {
        id: 'sb-04',
        title: 'Object Relationships',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
      {
        id: 'sb-05',
        title: 'User Access Fundamentals',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
      {
        id: 'sb-06',
        title: 'Approval Process Management',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
      {
        id: 'sb-07',
        title: 'Formulas',
        credentialUrl:
          'https://www.salesforce.com/trailblazer/vdprlhqrb5nglktyh5',
      },
    ],
  },

  contact: {
    eyebrow: 'CONTACT',
    heading: 'Get in Touch',
    description:
      'I am open to discussing Salesforce Developer opportunities, software development roles and interesting technical projects. Feel free to reach out through email or connect with me on professional platforms.',
    name: 'Anshul Sharma',
    phone: '9509346437',
    ctaLabel: "Let's Connect",
    ctaHref: 'mailto:sharmamranshul@gmail.com',
  },
};
