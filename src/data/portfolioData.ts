export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  image: string;
  link: string;
  featured?: boolean;
  tags: string[];
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  description: string;
  highlights: string[];
}

export const personalInfo = {
  name: "Joseph (Joe) Leonard",
  headline: "My name is Joe. I am a user experience designer based in Cary.",
  location: "Cary, North Carolina",
  email: "joseph.leonard@outlook.com",
  phone: "(+1) 404-436-5090",
  github: "https://github.com/leonardjy0702",
  linkedin: "https://linkedin.com",
  bio: "Lead and Senior UX Designer with over 15 years of experience crafting enterprise cloud platforms, AI-native products, scalable design systems, and consumer mobile applications.",
};

export const caseStudies: Project[] = [
  {
    id: "qira",
    title: "Qira Pay Attention",
    subtitle: "Real-Time AI Transcription & Translation",
    category: "AI & Natural Language UX",
    summary: "A UX case study on designing unobtrusive, real-time AI transcription and contextual translation interfaces that keep users engaged in active conversation without losing vital detail.",
    image: "/images/portfolio/mod-qira.jpg",
    link: "/casestudy-qira.html",
    featured: true,
    tags: ["AI Interaction Design", "Real-Time UX", "Usability Testing", "Figma Prototyping"]
  },
  {
    id: "amb",
    title: "Industrial Cloud Analytics",
    subtitle: "Enterprise Cloud Onboarding & Data Exploration",
    category: "Enterprise Cloud & SaaS",
    summary: "Solving complex onboarding for industrial cloud infrastructure with real-time data exploration and exploratory monitoring tools.",
    image: "/images/portfolio/mod-amb.jpg",
    link: "/casestudy-amb.html",
    featured: true,
    tags: ["Enterprise SaaS", "Data Visualization", "User Onboarding", "Design Systems"]
  },
  {
    id: "gm-brightdrop",
    title: "BrightDrop / GM Logistics",
    subtitle: "Electric Vehicle Fleet & Delivery Systems",
    category: "Automotive & Logistics",
    summary: "Designing workflow tooling for electric delivery fleets, package tracking, and driver efficiency at scale.",
    image: "/images/portfolio/mod-brightdrop.jpg",
    link: "/portfolio-gm-brightdrop.html",
    featured: true,
    tags: ["Fleet Management", "Mobile UX", "Workflow Optimization"]
  },
  {
    id: "dell-cma",
    title: "Dell CMA Platform",
    subtitle: "Unified Cloud Management Architecture",
    category: "Cloud Infrastructure",
    summary: "Streamlining enterprise systems configuration, compliance auditing, and hardware lifecycle management.",
    image: "/images/portfolio/mod-dell-cma.jpg",
    link: "/portfolio-dell-cma.html",
    featured: true,
    tags: ["Cloud Architecture", "Complex Systems", "Design System"]
  }
];

export const selectedWorks: Project[] = [
  {
    id: "dell-cms",
    title: "Dell CMS Portal",
    subtitle: "Cloud Infrastructure Management",
    category: "Enterprise Cloud",
    summary: "Modular cloud portal for monitoring multi-region server clusters and configuration drift.",
    image: "/images/portfolio/mod-dell-cms.jpg",
    link: "/portfolio-dell-cms.html",
    tags: ["Cloud Management", "Enterprise UX"]
  },
  {
    id: "aws",
    title: "AWS Cloud Migration",
    subtitle: "Industrial Telemetry Architecture",
    category: "Cloud Migration",
    summary: "User workflows for migrating on-premise hardware telemetry into AWS scalable cloud data pipelines.",
    image: "/images/portfolio/mod-aws.jpg",
    link: "/portfolio-aws.html",
    tags: ["AWS", "Telemetry", "Data Pipelines"]
  },
  {
    id: "uxresearch",
    title: "UX Research Practice",
    subtitle: "Qualitative & Quantitative Insights",
    category: "Research & Strategy",
    summary: "End-to-end user research frameworks, card sorting, usability benchmarking, and personas.",
    image: "/images/portfolio/mod-uxresearch.jpg",
    link: "/portfolio-uxresearch.html",
    tags: ["Research Methods", "Usability Benchmarking"]
  },
  {
    id: "bbyc",
    title: "Best Buy Mobile & Web",
    subtitle: "Retail & Consumer Tech Experience",
    category: "E-Commerce & Mobile",
    summary: "Unified purchase flow, in-store pickup scheduling, and tech support assistance.",
    image: "/images/portfolio/mod-bbyc.jpg",
    link: "/portfolio-bbyc.html",
    tags: ["E-Commerce", "Omnichannel UX"]
  },
  {
    id: "pocketgeek",
    title: "Pocket Geek Mobile",
    subtitle: "Device Protection & Tech Support",
    category: "Consumer Mobile App",
    summary: "Self-service diagnostic tools, claim filing, and real-time live agent chat for mobile devices.",
    image: "/images/portfolio/mod-pocketgeek.jpg",
    link: "/portfolio-pocketgeek.html",
    tags: ["iOS & Android", "Self-Service", "Mobile UX"]
  },
  {
    id: "spog",
    title: "SPOG Telemetry Hub",
    subtitle: "Single Pane of Glass Monitoring",
    category: "Data Visualization",
    summary: "Centralized real-time status dashboards for high-throughput enterprise hardware.",
    image: "/images/portfolio/mod-spog.jpg",
    link: "/portfolio-spog.html",
    tags: ["Real-time Data", "Network Operations"]
  },
  {
    id: "dashboard",
    title: "Executive KPI Dashboard",
    subtitle: "Operational Intelligence",
    category: "Analytics",
    summary: "Role-tailored KPI visualization suite translating complex operational signals into executive summaries.",
    image: "/images/portfolio/mod-dashboard.jpg",
    link: "/portfolio-dashboard.html",
    tags: ["KPIs", "Data Visualization", "Analytics"]
  },
  {
    id: "assetbrowser",
    title: "Asset Browser Experience",
    subtitle: "Media & Component Organization",
    category: "Tooling & Productivity",
    summary: "Search, filter, and tag thousands of enterprise assets with instant previews and bulk management.",
    image: "/images/portfolio/mod-assetbrowser.jpg",
    link: "/portfolio-assetbrowser.html",
    tags: ["Asset Management", "Productivity"]
  },
  {
    id: "goh",
    title: "The Grand Opera House",
    subtitle: "Theater Ticketing & Seat Reservation",
    category: "Ticketing & Reservations",
    summary: "Responsive seat selection and online ticketing experience with stage-view previews for the historic theater.",
    image: "/images/portfolio/grandopera/goh-desktop.jpg",
    link: "/portfolio-goh.html",
    tags: ["Seat Selection", "Event Ticketing", "Responsive Web"]
  },
  {
    id: "mmedicine",
    title: "Mercer Medicine Portal",
    subtitle: "Patient Health & Clinical Scheduling",
    category: "Healthcare",
    summary: "Accessible patient portal designed for rapid appointment booking, record retrieval, and telehealth.",
    image: "/images/portfolio/mod-mmedicine.jpg",
    link: "/portfolio-mmedicine.html",
    tags: ["Healthcare", "Accessibility", "Patient UX"]
  },
  {
    id: "myp",
    title: "Mercer Youth Programs",
    subtitle: "Interactive Course Registration",
    category: "Education",
    summary: "Dynamic scheduling and multi-child enrollment application with simplified conditional logic.",
    image: "/images/portfolio/mod-myp.jpg",
    link: "/portfolio-myp.html",
    tags: ["Education", "Form Usability", "Registration"]
  },
  {
    id: "mit",
    title: "Mercer IT",
    subtitle: "Campus Support & Information Technology Portal",
    category: "Higher Education",
    summary: "Comprehensive IT support portal with role-based navigation and intuitive service catalogs for faculty, staff, and students.",
    image: "/images/portfolio/it/it-001.png",
    link: "/portfolio-mit.html",
    tags: ["IT Support", "Information Architecture", "Higher Education"]
  }
];

export const workExperience: ExperienceItem[] = [
  {
    period: "September 2025 - Present",
    company: "Lenovo",
    role: "Senior User Experience Designer",
    description: "Leading UX design for multi-platform AI prompt applications with AI-enhanced capabilities, partnering with product leaders and AI engineers to deliver generative-first experiences.",
    highlights: [
      "Designed prompt orchestration and contextual generative AI interfaces.",
      "Conducted extensive usability testing and quantitative task completion research.",
      "Implemented multi-platform design tokens ensuring desktop, web, and mobile parity."
    ]
  },
  {
    period: "September 2024 - June 2025",
    company: "SynapseMX",
    role: "Senior User Experience Designer",
    description: "Led product UX for an advanced aviation maintenance operations platform.",
    highlights: [
      "Synthesized technical user insights into high-velocity interactive prototypes.",
      "Engineered design system components across web dashboards and mobile companion apps.",
      "Accelerated technician workflow efficiency and reduced logging error rates."
    ]
  },
  {
    period: "2020 - 2024",
    company: "Dell Technologies",
    role: "Senior User Experience Designer",
    description: "Designed core cloud management, telemetry, and system infrastructure applications.",
    highlights: [
      "Standardized multi-tenant cloud administrator portals.",
      "Partnered with cross-functional global engineering teams to deploy accessible interfaces."
    ]
  },
  {
    period: "November 2020 - October 2021",
    company: "BrightDrop / General Motors",
    role: "User Experience Designer",
    description: "Designed core cloud fleet management, logistics telemetry, and driver workflow applications for commercial electric vehicle ecosystems.",
    highlights: [
      "Partnered with product and engineering leaders to design intuitive commercial EV fleet dashboards.",
      "Conducted customer interviews, usability testing, and voice-of-customer synthesis to define interaction flows.",
      "Developed interactive prototypes, wireframes, and rich UI assets for seamless engineering handoff."
    ]
  },
  {
    period: "December 2019 - September 2020",
    company: "Assurant",
    role: "Senior User Experience Designer (Consultant)",
    description: "Designed customer-facing enterprise applications that made complex insurance, protection, and warranty interactions intuitive, consistent, and accessible (WCAG).",
    highlights: [
      "Translated complex multi-party product requirements into user journey maps, wireframes, and responsive prototypes.",
      "Engineered design tokens and reusable UI style guides in an agile scrum environment.",
      "Conducted usability testing to validate end-user self-service flows and lower support ticket volume."
    ]
  },
  {
    period: "September 2016 - November 2019",
    company: "Honeywell International",
    role: "Senior User Experience Designer",
    description: "Designed modern cloud-based industrial applications bridging traditional Excel-based operations into distributed, real-time SaaS environments.",
    highlights: [
      "Embedded in SAFe agile scrum teams to deliver research-backed feature designs ahead of development sprints.",
      "Transformed Honeywell Asset Model Builder (AMB) from a 26-week manual onboarding cycle down to an automated 2-week workflow.",
      "Created scalable design specifications, interactive prototypes, and developer guidelines for global engineering teams."
    ]
  },
  {
    period: "March 2014 - September 2016",
    company: "Northrop Grumman",
    role: "Senior User Experience Designer (Contractor)",
    description: "Developed advanced user interfaces for mission-critical web and proprietary applications utilized by the United States Air Force (USAF).",
    highlights: [
      "Designed large-scale, secure web applications adhering to rigorous federal compliance and accessibility standards.",
      "Synthesized technical operator needs into clear, error-resistant interactive consoles and data visualizations.",
      "Modernized legacy systems with responsive front-end standards across diverse hardware configurations."
    ]
  },
  {
    period: "July 2008 - March 2014",
    company: "Mercer University",
    role: "Senior Web Designer",
    description: "Architected, designed, and launched responsive institutional web properties and audience-specific digital applications.",
    highlights: [
      "Pioneered responsive CSS3 and mobile-first standards across academic portals.",
      "Conducted user research to optimize student and faculty self-service tasks."
    ]
  }
];
