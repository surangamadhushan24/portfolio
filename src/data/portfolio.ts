export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  title: string;
  tagline: string;
  technologies: string[];
  githubUrl?: string;
  youtubeUrl?: string;
  images?: ProjectImage[];
  description: string;
  highlights: string[];
  category: 'Full-Stack' | 'Backend' | 'Frontend' | 'Desktop / GUI' | 'VR / Spatial Computing';
  year?: string;
}

export interface GalleryItem {
  src?: string;
  alt: string;
  caption: string;
  hint?: string;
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

export interface Referee {
  name: string;
  title: string;
  phone: string;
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
  role: "Software Engineer | Java Backend Developer",
  shortBio: "Software Engineering HND graduate specializing in Java, Spring Boot, REST API development, Spring Security, relational databases, and interactive VR development with Unity and C#.",
  location: "Kamburupitiya, Sri Lanka",
  address: "Kamburupitiya, Sri Lanka",
  email: "surangamadhushan24@gmail.com",
  phone: "071 438 6286",
  // Place your portrait in public/images/profile.jpg and set avatar to "/images/profile.jpg"
  avatar: "public/images/profile.jpg",
  avatarAlt: "Suranga Piyum Madhushan portrait",
  socials: {
    github: "https://github.com/surangamadhushan24",
    linkedin: "https://www.linkedin.com/in/suranga-madhushan-98b166258/",
    medium: "https://medium.com/@surangamadhushan24",
  },
  summary: "Software Engineering HND graduate with practical experience in Java, Spring Boot, REST API development, Spring Security, JWT authentication, relational databases, and web application development. Built and contributed to academic and personal projects involving backend services, authentication and authorization, database integration, and frontend-to-backend integration. Also completed a six-month internship in VR development using Unity and C#. Interested in building reliable, maintainable software and continuing to grow as a software engineer.",
  statement: `Software Engineering HND graduate focused on building reliable, maintainable software. My core work centers on Java, Spring Boot, REST API development, Spring Security with JWT authentication, and database integration across PostgreSQL, MySQL, MongoDB, and Flyway—paired with React.js and Thymeleaf web frontends. Beyond backend systems, I completed a six-month VR development internship crafting interactive 3D experiences in Unity and C#.`
};

export const skillsByCategory = [
  {
    category: "Programming Languages",
    skills: ["Java", "JavaScript", "Python", "C#", "PHP", "Kotlin"]
  },
  {
    category: "Backend & Frameworks",
    skills: ["Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "REST APIs"]
  },
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Thymeleaf", "Bootstrap", "jQuery"]
  },
  {
    category: "Databases & Migration",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Flyway"]
  },
  {
    category: "Tools & Practices",
    skills: ["Git", "GitHub", "Docker", "Postman", "Unit Testing", "API Integration"]
  },
  {
    category: "Other",
    skills: ["Unity", "XR Interaction Toolkit (XRI)", "Android Development"]
  }
];

export const projects: Project[] = [
  {
    title: "CareMate – E-Channelling Application",
    tagline: "Ongoing e-Channelling platform with Spring Boot, role-based JWT security, and PostgreSQL",
    technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "JavaScript", "REST APIs"],
    githubUrl: "https://github.com/surangamadhushan24/caremate-backend",
    year: "Ongoing",
    category: "Full-Stack",
    // Add project screenshots in public/images/projects/ and list them here:
    // images: [{ src: "/images/projects/caremate-1.png", alt: "CareMate screenshot", caption: "CareMate architecture" }],
    images: [],
    description: "An e-Channelling web application powered by a layered Spring Boot backend and JavaScript-based frontend integration.",
    highlights: [
      "Developing an e-Channelling application with a Spring Boot backend and JavaScript-based frontend integration.",
      "Implemented JWT-based authentication using Spring Security and role-based authorization for PATIENT, DOCTOR, and ADMIN roles.",
      "Developed REST API functionality for authentication and role-specific user access, including current-user profile endpoints.",
      "Designed backend components using a layered structure with entities, DTOs, repositories, services, and controllers."
    ]
  },
  {
    title: "URL Shortener Web Application",
    tagline: "Server-rendered URL shortening service with Spring MVC, Thymeleaf, Spring Data JPA, and Flyway",
    technologies: ["Java", "Spring Boot", "Spring MVC", "Thymeleaf", "Spring Data JPA", "Flyway", "SQL"],
    githubUrl: "https://github.com/surangamadhushan24/url-shortener-spring-bootweb",
    category: "Full-Stack",
    images: [],
    description: "A clean URL shortening web application featuring server-rendered Thymeleaf views, form validation, and version-controlled database migrations.",
    highlights: [
      "Developed a URL shortening web application with Spring MVC controllers and Thymeleaf-based server-rendered views.",
      "Implemented short-URL creation and redirection, with database persistence through Spring Data JPA.",
      "Used form validation and the Post/Redirect/Get pattern.",
      "Configured Flyway database migrations to manage database schema changes in a version-controlled manner."
    ]
  },
  {
    title: "UrbanFood – E-commerce Platform",
    tagline: "Full-stack e-commerce platform with JWT security, Spring Data MongoDB, and React.js",
    technologies: ["Spring Boot", "Spring Security", "JWT", "Spring Data MongoDB", "React.js", "Bootstrap"],
    githubUrl: "https://github.com/surangamadhushan24/UrbanFood-E-commerce-platform/tree/main",
    year: "2024",
    category: "Full-Stack",
    images: [],
    description: "An e-commerce platform combining a Spring Boot and MongoDB backend with a responsive React.js and Bootstrap storefront.",
    highlights: [
      "Developed backend functionality for an e-commerce application using Spring Boot and MongoDB.",
      "Implemented JWT-based authentication and role-based access control for users and administrators.",
      "Designed RESTful APIs for product management, user authentication, and order processing.",
      "Built a responsive frontend using React.js and Bootstrap and integrated it with backend APIs."
    ]
  },
  {
    title: "Interactive VR Room Experience",
    tagline: "Immersive 3D VR interior with physics object grabbing, interactive TV & remote mechanics, and teleportation",
    technologies: ["Unity 2022", "C#", "XR Interaction Toolkit (XRI)", "XR Device Simulator"],
    youtubeUrl: "https://www.youtube.com/watch?v=kuouGBvR5Y4",
    category: "VR / Spatial Computing",
    images: [],
    description: "Designed and developed an immersive interactive 3D VR interior environment using Unity and the XR Interaction Toolkit (XRI), focusing on intuitive player interactions, custom object mechanics, and VR locomotion.",
    highlights: [
      "Physics & Ray Object Grabbing: Integrated direct and ray grab interactors to allow users to manipulate room objects naturally (rackets, tennis balls, and interactive props).",
      "Interactive TV & Remote System: Implemented a functional in-game TV setup with video streaming, linked to a handheld remote controller that toggles the screen power on/off.",
      "Locomotion & Teleportation: Configured custom teleportation anchors and raycast locomotion to ensure seamless, comfortable player movement throughout the virtual space.",
      "XR Simulator Workflow: Leveraged Unity's XR Device Simulator to test HMD tracking, controller hand poses, and input bindings directly within the editor during iteration."
    ]
  },
  {
    title: "Click Cart – E-commerce Web Application",
    tagline: "PHP and MySQL e-commerce storefront with cart management and admin inventory console",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
    githubUrl: "https://github.com/surangamadhushan24/Click-cart-e-commerce-web",
    year: "2023",
    category: "Full-Stack",
    images: [],
    description: "A full-featured PHP e-commerce web application supporting product browsing, shopping carts, order fulfillment, and inventory administration.",
    highlights: [
      "Developed backend functionality for product listings, user authentication, and order processing.",
      "Integrated MySQL for persistent storage and created a responsive interface for browsing products and managing carts.",
      "Implemented an administrative interface for inventory management and order processing."
    ]
  },
  {
    title: "Cafe Billing System",
    tagline: "Java Swing desktop application for cafe billing, menu management, and printable receipts",
    technologies: ["Java", "Java Swing", "MySQL"],
    githubUrl: "https://github.com/surangamadhushan24/Billing-system",
    year: "2022",
    category: "Desktop / GUI",
    images: [],
    description: "A Java Swing desktop application built to streamline cafe billing workflows, pricing persistence, and receipt generation.",
    highlights: [
      "Developed a Java Swing desktop application to manage cafe billing and menu items.",
      "Implemented bill calculations, discounts, taxes, printable receipts, and dynamic menu management.",
      "Integrated MySQL to persist menu items and pricing information."
    ]
  }
];

export const experience: Experience[] = [
  {
    role: "Software Engineering Intern – VR Development",
    company: "Devcodehub",
    period: "Six-month internship",
    duration: "6 Months",
    description: "Completed a six-month internship focused on VR interactions and core gameplay framework development using Unity and C#.",
    contributions: [
      "Worked on basic VR interactions, including object grabbing, looking at objects, and environment triggers using Unity XR Interaction Toolkit.",
      "Contributed core gameplay framework code to an immersive VR science-fiction project."
    ],
    techStack: ["Unity", "C#", "XR Interaction Toolkit (XRI)", "Git"]
  }
];

export const education: Education[] = [
  {
    degree: "Higher National Diploma in Software Engineering",
    institution: "National Institute of Business Management (NIBM), Sri Lanka"
  },
  {
    degree: "St. Thomas’ College, Matara",
    institution: "Matara, Sri Lanka",
    period: "2010 – 2018"
  }
];

export const referees: Referee[] = [
  {
    name: "Sujeewa Lokuhewa",
    title: "Chairman, Universal Group; Former Chairman, MBSL PLC",
    phone: "0777 322 445"
  },
  {
    name: "Sandaruwani Pathirage",
    title: "Lecturer / Consultant, School of Computing, National Institute of Business Management (NIBM), Sri Lanka",
    phone: "071 750 4364"
  }
];

export const writings: WritingItem[] = [
  {
    title: "JUnit Lifecycle",
    date: "Medium Article",
    url: "https://medium.com/@surangamadhushan24/junit-lifecycle-bf444180cd25?sharedUserId=surangamadhushan24",
    description: "Understanding the JUnit test execution lifecycle, setup and teardown phases, and how test instances are managed across unit tests.",
    tag: "JUnit"
  },
  {
    title: "Spring Bean",
    date: "Medium Article",
    url: "https://medium.com/@surangamadhushan24/spring-bean-944d7df0cd9a?sharedUserId=surangamadhushan24",
    description: "A practical look at Spring Beans—how objects are instantiated, configured, scoped, and managed inside the Spring ApplicationContext container.",
    tag: "Spring"
  },
  {
    title: "Inversion of Control (IoC) and Dependency Injection (DI) in Spring",
    date: "Medium Article",
    url: "https://medium.com/@surangamadhushan24/inversion-of-control-ioc-and-dependency-injection-di-in-spring-70e215925ff1?sharedUserId=surangamadhushan24",
    description: "Breaking down Inversion of Control and Dependency Injection in Spring, and how decoupling object creation leads to cleaner, testable architectures.",
    tag: "Spring Boot"
  }
];

// Place your images inside public/images/ and set each item's `src` (e.g. "/images/photo-1.jpg")
export const gallery: GalleryItem[] = [
  {
    src: "",
    alt: "Workspace & Engineering Snapshot",
    caption: "Profile / Workspace",
    hint: "public/images/gallery-1.jpg"
  },
  {
    src: "",
    alt: "Interactive VR Room Experience Preview",
    caption: "VR Room Showcase",
    hint: "public/images/gallery-2.jpg"
  },
  {
    src: "",
    alt: "Web & Backend Project Preview",
    caption: "Project Snapshot",
    hint: "public/images/gallery-3.jpg"
  }
];
