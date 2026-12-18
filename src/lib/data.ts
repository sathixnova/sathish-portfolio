export interface Profile {
  name: string;
  role: string;
  heroIntro: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  resumeSummary: string;
  highlights: string[];
  github: string;
  linkedin: string;
  resumePath: string;
  resumeDownloadName: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  family: string;
  skills: string[];
}

export interface ExperienceItem {
  year: string;
  title: string;
  place: string;
  details: string[];
  tech: string[];
}

export interface EducationItem {
  year: string;
  title: string;
  place: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  featured?: boolean;
  release?: string;
  title: string;
  subtitle: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  github: string;
  apkUrl?: string;
  highlights?: string[];
}

export const PROFILE: Profile = {
  name: "Sathishkumar S",
  role: "Junior Software Engineer | Full-Stack & Android Development",
  heroIntro:
    "B.E. Computer Science and Design graduate (2025) with 2-month internship experience at Mocero Health Solutions (IIT Madras Research Park) and a released Android app. Hands-on with Vue 3, TypeScript, PrimeVue, ASP.NET Core Web API, ADO.NET, SQL Server, Kotlin, Jetpack Compose, and Firebase.",
  email: "sathishkumar.sathish.8608@gmail.com",
  phone: "+91 8098398608",
  phoneHref: "tel:+918098398608",
  location: "Pallavaram, Chennai, Tamil Nadu",
  resumeSummary:
    "BE Computer Science and Design graduate (2025) with 2-month internship experience at Mocero Health Solutions (IIT Madras Research Park) and a released Android app. Hands-on with Vue 3, TypeScript, PrimeVue, ASP.NET Core Web API, ADO.NET, SQL Server, Kotlin, Jetpack Compose and Firebase, with practical AI-assisted development workflows.",
  highlights: [
    "Full-stack development",
    "REST API integration",
    "Database operations",
    "Android application development",
    "AI-assisted development",
  ],
  github: "https://github.com/sathixnova",
  linkedin: "https://www.linkedin.com/in/sathish-kumar-sakthivel-4073a4277/",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Sathishkumar_Junior_Software_Engineer_Resume.pdf",
};

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    family: "Programming",
    skills: ["C", "Java", "Python", "C#", "Kotlin", "JavaScript", "TypeScript"],
  },
  {
    family: "Frontend",
    skills: ["HTML", "CSS", "Vue.js", "Vue 3", "PrimeVue"],
  },
  {
    family: "Android",
    skills: ["Jetpack Compose", "Kotlin", "Android Accessibility Service"],
  },
  {
    family: "Backend",
    skills: [
      "ASP.NET Core Web API",
      "ADO.NET",
      "Entity Framework Core",
      "REST APIs",
    ],
  },
  {
    family: "Databases & Cloud",
    skills: [
      "MySQL",
      "SQL Server",
      "Firebase Authentication",
      "Cloud Firestore",
    ],
  },
  {
    family: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Swagger",
      "Postman",
      "Android Studio",
      "VS Code",
      "IntelliJ IDEA",
      "PyCharm",
      "Eclipse",
    ],
  },
  {
    family: "Development Practices",
    skills: [
      "API Integration",
      "CRUD Operations",
      "Debugging",
      "Agile/Sprint Development",
      "AI-Assisted Development",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "June 2025 – August 2025",
    title: "Software Development Intern",
    place: "Mocero Health Solutions, IIT Madras Research Park, Chennai",
    details: [
      "Developed dynamic forms and DataTable components using Vue 3, TypeScript, and PrimeVue for user data entry and management.",
      "Integrated frontend components with ASP.NET Core Web APIs to perform CRUD operations using ADO.NET and SQL Server stored procedures.",
      "Implemented login-related and role-based forms for Fresher and Experienced users, including dynamic experience fields.",
      "Tested and verified API endpoints using Swagger and contributed to sprint-based development tasks.",
    ],
    tech: [
      "Vue 3",
      "TypeScript",
      "PrimeVue",
      "ASP.NET Core Web API",
      "ADO.NET",
      "SQL Server",
      "Swagger",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    year: "2021–2025",
    title: "BE Computer Science and Design",
    place: "Karpagam College of Engineering, Coimbatore",
    detail: "CGPA: 7.31/10",
  },
  {
    year: "2020–2021",
    title: "Higher Secondary Certificate (HSC)",
    place: "GHSS, Nedumanur, Kallakurichi",
    detail: "73.5%",
  },
  {
    year: "2018–2019",
    title: "Secondary School Leaving Certificate (SSLC)",
    place: "GHSS, Nedumanur, Kallakurichi",
    detail: "62.4%",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "acceptor",
    index: "01",
    featured: true,
    release: "v1.0.0",
    title: "Acceptor",
    subtitle: "Android Auto-Accept and Ride Management App",
    kicker: "December 2025 · Release v1.0.0",
    description:
      "An Android application designed to manage incoming ride orders through Android Accessibility Service, floating overlays, and automated accept/reject functionality.",
    features: [
      "Reads incoming order screens using Android Accessibility Service",
      "Displays floating overlays",
      "Supports auto-accept and auto-reject functionality",
      "Google Sign-In and guest mode with a 10-minute timer",
      "Firestore synchronization",
      "Subscription upgrade functionality",
    ],
    highlights: [
      "Developed and released version 1.0.0 of an Android application, publishing the APK on GitHub.",
      "Configured Firestore security rules using authenticated user checks (request.auth != null) and maintained project documentation and Git configuration.",
      "Used AI-assisted coding tools for implementation, debugging, code review, and troubleshooting.",
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase Authentication",
      "Cloud Firestore",
      "Android Accessibility Service",
    ],
    github: "https://github.com/sathixnova/Acceptor",
    apkUrl:
      "https://github.com/sathixnova/Acceptor/releases/download/v1.0.0/Acceptor.apk",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [];
export const ACHIEVEMENTS: string[] = [];
