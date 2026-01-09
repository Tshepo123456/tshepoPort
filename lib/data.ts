// Portfolio Data - Update this file with your information from your CV

export const personalInfo = {
  name: "Tshepo",
  roles: ["Full Stack Developer", "UI/UX Designer", "Problem Solver", "Tech Enthusiast"],
  bio: "Crafting digital experiences with cutting-edge technology and creative design. Building the future, one line of code at a time.",
  email: "tshepomashego678@gmail.com",
  phone: "+27 68 568 4481",
  location: "Available Worldwide",
  resume: "/documents/TSHEPO.pdf",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/tshepo-mashego-a751783a5",
    github: "https://github.com/Tshepo123456",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com/tsepo_mashego",
    tiktok: "https://tiktok.com/@tshepomashego977",
  },
};

export const about = {
  title: "Who I Am",
  description: `I'm a passionate full-stack developer with a keen eye for design and
    a love for solving complex problems. My journey in tech started with
    curiosity and has evolved into a career focused on creating meaningful
    digital experiences.`,
  secondParagraph: `When I'm not coding, you'll find me exploring new technologies,
    contributing to open-source projects, or sharing knowledge with the
    developer community.`,
  whatIDo: [
    "Web Development",
    "UI/UX Design",
    "Mobile Apps",
    "API Development",
    "Database Design",
    "DevOps",
  ],
  journey: [
    {
      year: "2020",
      title: "Started Coding Journey",
      description: "Began my journey into web development with HTML, CSS, and JavaScript",
    },
    {
      year: "2021",
      title: "Full Stack Learning",
      description: "Expanded skills to include React, Node.js, and modern frameworks",
    },
    {
      year: "2022",
      title: "UI/UX Focus",
      description: "Developed passion for creating beautiful and intuitive user experiences",
    },
    {
      year: "2023",
      title: "Professional Growth",
      description: "Built real-world projects and contributed to open-source communities",
    },
  ],
};

export const skills = {
  frontend: [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "HTML/CSS", level: 95 },
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Python", level: 80 },
    { name: "Express", level: 88 },
    { name: "REST APIs", level: 90 },
    { name: "GraphQL", level: 75 },
  ],
  tools: [
    { name: "Git", level: 90 },
    { name: "Docker", level: 75 },
    { name: "AWS", level: 70 },
    { name: "MongoDB", level: 85 },
    { name: "PostgreSQL", level: 80 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard.",
    longDescription: "Built with Next.js and Node.js, this platform features real-time inventory management, secure payment processing with Stripe, and a comprehensive admin dashboard. Includes features like product search, filtering, wishlist, and order tracking.",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    image: "/images/project1.jpg",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team collaboration features.",
    longDescription: "This application allows teams to manage projects, assign tasks, and track progress in real-time. Built with React and Firebase, it includes features like drag-and-drop task organization, team chat, and progress analytics.",
    technologies: ["React", "Firebase", "Material-UI", "Redux"],
    image: "/images/project2.jpg",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with location-based forecasts and interactive maps.",
    longDescription: "A stunning and professional weather dashboard application featuring real-time weather data from OpenWeatherMap API. The application showcases beautiful animated backgrounds that change based on weather conditions, including dynamic gradients, floating planets, drifting clouds, and weather-specific animations like rain and snow effects. Built with vanilla JavaScript and modern CSS, it provides instant weather information for any city worldwide with a sleek glassmorphism design. Features include responsive design, smooth animations, comprehensive weather details (temperature, humidity, pressure, wind speed, visibility), and dynamic theme switching based on weather conditions.",
    technologies: ["HTML5", "CSS3", "JavaScript", "OpenWeather API", "Animations", "Responsive Design"],
    image: "/images/project3.jpg",
    github: "https://github.com/Tshepo123456/Weather-Dashboard",
    live: "file:///c:/default/Weather-dashboard/index.html",
    featured: false,
    viewDetailsContent: {
      title: "Weather Dashboard - Full Details",
      sections: [
        {
          heading: "Overview",
          content: "A professional weather application that provides real-time weather information with beautiful animated visual effects. The dashboard dynamically adapts its theme and animations based on the current weather conditions."
        },
        {
          heading: "Key Features",
          features: [
            "Real-time weather data from OpenWeatherMap API",
            "Dynamic background animations based on weather type",
            "Animated planets, clouds, stars, and weather effects",
            "Responsive design for desktop and mobile devices",
            "Glassmorphism UI design with modern styling",
            "Smooth transitions and interactive animations",
            "Comprehensive weather information display",
            "Search functionality for any city worldwide"
          ]
        },
        {
          heading: "Weather Conditions Supported",
          conditions: [
            "Clear sky with sunny gradient",
            "Cloudy with blue gradient",
            "Rain with animated raindrops",
            "Drizzle with light rain animation",
            "Thunderstorms with dark theme",
            "Snow with falling snowflake animation",
            "Mist and fog with atmospheric effects",
            "Dust and haze with brown tones"
          ]
        },
        {
          heading: "Technical Implementation",
          content: "Built using vanilla HTML5, CSS3, and JavaScript without any frameworks, ensuring fast loading and minimal dependencies. Features advanced CSS animations, fetch API integration, and responsive media queries for optimal viewing across all devices."
        }
      ]
    },
  },
  {
    id: 4,
    title: "Advanced Calculator Application",
    description: "Professional-grade calculator with intuitive UI and comprehensive mathematical operations.",
    longDescription: "A feature-rich calculator application built with vanilla JavaScript and modern CSS. This professional-grade tool supports basic arithmetic operations, decimal calculations, sign toggling, and keyboard input for enhanced user experience. The application features a sleek gradient interface with responsive design, smooth animations, and error-free calculations. Perfect demonstration of DOM manipulation, event handling, and state management in JavaScript. Includes touch-friendly buttons and full keyboard support for both desktop and mobile users.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Event Handling"],
    image: "/images/project4.jpg",
    github: "https://github.com/Tshepo123456/WEEK4-FNB-PROJECT",
    live: "https://example.com/calculator",
    featured: true,
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website showcasing projects and skills.",
    longDescription: "This very portfolio website! Built with Next.js, Tailwind CSS, and Framer Motion, featuring glassmorphism effects, particle animations, and smooth transitions. Fully responsive and optimized for performance.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/project5.jpg",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    id: 6,
    title: "Contact Book Management System",
    description: "A full-featured contact management application with API integration for F&B operations.",
    longDescription: "A comprehensive contact management system built for Food & Beverage operations. Features include adding, editing, and deleting contacts with avatar uploads, real-time synchronization with RESTful API, and secure API key authentication. The application provides an intuitive interface for managing business contacts with persistent storage.",
    technologies: ["HTML", "JavaScript", "REST API", "localStorage", "File Upload"],
    image: "/images/project6.jpg",
    github: "https://github.com/Tshepo123456/WEEK5-FNB-PROJECT",
    live: "https://mysite.itvarsity.org/api/ContactBook/",
    featured: true,
  },
];

export const experience = [
  {
    id: 1,
    company: "Tech Innovations Inc.",
    role: "Senior Full Stack Developer",
    duration: "2023 - Present",
    location: "Remote",
    description: "Leading development of scalable web applications using modern technologies. Collaborating with cross-functional teams to deliver high-quality products.",
    achievements: [
      "Led development of microservices architecture serving 100K+ users",
      "Improved application performance by 40% through optimization",
      "Mentored junior developers and conducted code reviews",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "AWS", "Docker"],
  },
  {
    id: 2,
    company: "Digital Solutions Ltd.",
    role: "Full Stack Developer",
    duration: "2021 - 2023",
    location: "Mpumalanga Nelspruit, MP",
    description: "Developed and maintained multiple client projects, focusing on user experience and performance optimization.",
    achievements: [
      "Built 10+ production applications from scratch",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Collaborated with designers to implement pixel-perfect UIs",
    ],
    technologies: ["React", "Node.js", "MongoDB", "Express", "Git"],
  },
  {
    id: 3,
    company: "StartupXYZ",
    role: "Frontend Developer",
    duration: "2020 - 2021",
    location: "Centurion, GP",
    description: "Focused on building responsive and interactive user interfaces for web applications.",
    achievements: [
      "Developed reusable component library used across 5 projects",
      "Improved page load times by 50% through optimization",
      "Worked closely with UX team to implement design systems",
    ],
    technologies: ["React", "JavaScript", "CSS", "HTML", "Redux"],
  },
];

