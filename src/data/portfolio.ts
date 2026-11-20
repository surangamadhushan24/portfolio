export interface Project {
  title: string;
  tagline: string;
  technologies: string[];
  githubUrl: string;
  description: string;
  highlights: string[];
  category: 'Full-Stack' | 'Backend' | 'Frontend' | 'Desktop / GUI';
  year: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  duration: string;
  location?: string;
  description: string;
  contributions: string[];
  techStack: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period?: string;
  details?: string;
}

export interface WritingItem {
  title: string;
  date: string;
  url: string;
  description: string;
  tag: string;
}

export const personalInfo = {
  name: "Suranga Piyum Madhushan",
  role: "Software Engineer & Backend Developer",
  shortBio: "Creator of web systems, backend services, and interactive VR experiences. Focused on clean architecture, resilient APIs, and purposeful software.",
  location: "Kamburupitiya, Sri Lanka",
  address: "73/18 Miriswaththa rd, Gatara, Kamburupitiya",
  email: "surangamadhushan24@gmail.com",
  phone: "071-4386286",
  socials: {
    github: "https://github.com/surangamadhushan24",
    linkedin: "https://www.linkedin.com/in/suranga-madhushan-98b166258/",
    medium: "https://medium.com/@surangamadhushan24",
  },
  statement: `I build software with a focus on simplicity, reliability, and real-world utility. My core work revolves around designing scalable backend services with Java and Spring Boot, architecting resilient REST APIs, securing systems with JWT and RBAC, and modeling clean schemas in MongoDB and MySQL. Beyond the web backend, I craft immersive 3D interactions using Unity and the XR Interaction Toolkit.`
};

export const skillsByCategory = [
  {
    category: "Languages",
    skills: ["Java", "JavaScript", "C#", "PHP", "Kotlin", "Python", "SQL", "HTML5", "CSS3"]
  },
  {
    category: "Backend & Systems",
    skills: ["Spring Boot", "Spring MVC", "Spring Security (JWT)", "Spring Data MongoDB", "JPA / Hibernate", "REST APIs", "Role-Based Access Control (RBAC)"]
  },
  {
    category: "Frontend & Web",
    skills: ["React.js", "JavaScript (ES6+)", "Bootstrap", "jQuery", "Responsive Web Design"]
  },
  {
    category: "Spatial Computing & Gaming",
    skills: ["Unity Engine", "XR Interaction Toolkit (XRI)", "VR Mechanics & Physics", "C# Scripting"]
  },
  {
    category: "Databases & DevOps",
    skills: ["MongoDB", "MySQL", "Docker", "Git / GitHub", "Unit Testing", "Android"]
  }
];

export const projects: Project[] = [
  {
    title: "UrbanFood E-commerce Platform",
    tagline: "Full-stack e-commerce engine with role-based JWT security and MongoDB document persistence",
    technologies: ["Spring Boot", "Spring Security", "JWT", "Spring Data MongoDB", "React.js", "Bootstrap"],
    githubUrl: "https://github.com/surangamadhushan24",
    year: "2024",
    category: "Full-Stack",
    description: "A complete multi-tenant e-commerce platform engineered for scalability, fast product discovery, and frictionless order checkouts.",
    highlights: [
      "Architected a decoupled Spring Boot backend leveraging Spring Data MongoDB for flexible product catalog structures and high throughput order tracking.",
      "Implemented enterprise-grade JWT-based token authentication with Spring Security, establishing granular Role-Based Access Control (RBAC) between consumers and system administrators.",
      "Designed RESTful APIs for inventory management, user profiles, shopping carts, and checkout lifecycle.",
      "Crafted a dynamic, responsive customer storefront with React.js and Bootstrap for modern cross-device performance."
    ]
  },
  {
    title: "Pizzacreed – Pizza Shop Backend",
    tagline: "High-efficiency Spring MVC REST API for order workflows and menu orchestration",
    technologies: ["Spring Boot", "Spring MVC", "JPA / Hibernate", "MySQL", "REST APIs"],
    githubUrl: "https://github.com/surangamadhushan24",
    year: "2023",
    category: "Backend",
    description: "A specialized backend application serving real-time restaurant orders, menu state management, and inventory data persistence.",
    highlights: [
      "Engineered clean RESTful API endpoints handling high-frequency food orders, customization options, and live menu state updates.",
      "Leveraged Java Persistence API (JPA) with MySQL to guarantee relational integrity, transactional safety, and sub-millisecond query retrieval.",
      "Structured following standard Spring MVC clean architecture principles with separate controllers, service interfaces, and data repositories."
    ]
  },
  {
    title: "Click Cart E-commerce Web Application",
    tagline: "PHP-powered shopping platform with integrated customer storefront and back-office admin suite",
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "Bootstrap"],
    githubUrl: "https://github.com/surangamadhushan24",
    year: "2023",
    category: "Full-Stack",
    description: "A battle-tested traditional e-commerce web application with customer shopping cart flow and an end-to-end admin management console.",
    highlights: [
      "Engineered backend business logic in PHP to manage product catalogs, session-based cart flows, customer authentication, and order fulfillment.",
      "Designed normalized MySQL database schemas for products, categories, transactions, and user credentials.",
      "Created an intuitive back-office administrative panel allowing staff to manage inventory levels, track customer purchase history, and update shipment statuses.",
      "Designed a responsive user interface with Bootstrap ensuring seamless purchasing on mobile and desktop."
    ]
  },
  {
    title: "Job Listing Web Application",
    tagline: "Modern single-page application for dynamic career discovery and filtering",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3"],
    githubUrl: "https://github.com/surangamadhushan24",
    year: "2023",
    category: "Frontend",
    description: "A fast, client-side rendered job discovery portal facilitating real-time keyword search, tag filtering, and detailed job posting reviews.",
    highlights: [
      "Engineered with React.js using modular, reusable component hierarchy for clean maintainability.",
      "Implemented client-side SPA routing for instant page transitions without full page reloads.",
      "Managed client state cleanly to deliver responsive real-time search, categorization, and saved listing interactions."
    ]
  },
  {
    title: "Cafe Billing System",
    tagline: "Native Java Swing desktop POS system with automated billing and receipt generation",
    technologies: ["Java", "Java Swing", "MySQL", "JDBC"],
    githubUrl: "https://github.com/surangamadhushan24",
    year: "2022",
    category: "Desktop / GUI",
    description: "A standalone desktop point-of-sale and invoicing solution tailored for cafe operations, menu updates, and automated accounting.",
    highlights: [
      "Built an intuitive desktop GUI using Java Swing featuring category-based touch-friendly food item selection.",
      "Automated complete billing calculations including dynamic discount tiers, tax rates, and thermal receipt print generation.",
      "Integrated with MySQL via JDBC for reliable storage of menu catalogs, daily transactions, and pricing configurations."
    ]
  }
];

export const experience: Experience[] = [
  {
    role: "Software Engineering Intern (VR Development)",
    company: "Devcodehub",
    period: "6-Month Internship",
    duration: "6 Months",
    description: "Focused on spatial mechanics, interactive 3D physics, and game engine architecture in an immersive virtual reality sci-fi production.",
    contributions: [
      "Engineered core VR interaction mechanics utilizing Unity's XR Interaction Toolkit (XRI), including physical object grabbing, hand-presence, gaze raycasts, and proximity environment triggers.",
      "Contributed core gameplay framework code for an immersive sci-fi VR project, ensuring clean decoupling between input handling and gameplay event systems.",
      "Collaborated with 3D artists and technical directors to profile and optimize frame rates, minimizing motion sickness and maintaining steady 90+ FPS in headset testing."
    ],
    techStack: ["Unity", "C#", "XR Interaction Toolkit (XRI)", "VR Physics", "Git"]
  }
];

export const education: Education[] = [
  {
    degree: "Higher National Diploma in Software Engineering",
    institution: "National Institute of Business Management (NIBM)",
    details: "Focused on Software Architecture, Object-Oriented Programming, Database Management Systems, and Web Application Engineering."
  },
  {
    degree: "Secondary Education",
    institution: "St. Thomas' College, Matara",
    period: "2010 – 2018",
    details: "Foundation in Mathematics, Science, and Information Technology."
  }
];

export const writings: WritingItem[] = [
  {
    title: "Architecting Secure REST APIs with Spring Boot and JWT",
    date: "Medium Article",
    url: "https://medium.com/@surangamadhushan24",
    description: "A practical guide to implementing stateless authentication, role-based access control (RBAC), and token refreshes in modern enterprise applications.",
    tag: "Spring Boot"
  },
  {
    title: "Building Tactile VR Interactions with Unity XR Interaction Toolkit",
    date: "Medium Article",
    url: "https://medium.com/@surangamadhushan24",
    description: "Lessons learned while implementing physics-based object manipulation, socket interactors, and gesture triggers for immersive VR experiences.",
    tag: "Virtual Reality"
  },
  {
    title: "Document vs. Relational: When to Choose MongoDB over MySQL in Production",
    date: "Medium Article",
    url: "https://medium.com/@surangamadhushan24",
    description: "Reflections from building e-commerce and billing systems: analyzing data integrity, schema evolution, and query velocity.",
    tag: "Databases"
  }
];
