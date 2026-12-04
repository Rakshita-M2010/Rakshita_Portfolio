import type { Project, SkillGroup } from "../types/portfolio";

export interface PortfolioContent {
  seo: { title: string; description: string };
  profile: {
    name: string;
    location: string;
    role: string;
  };
  navigation: { label: string; href: string }[];
  resume: { path: string };
  hero: {
    eyebrow: string;
    indexLabel: string;
    headline: { line: string; accent: string };
    introduction: string;
    workAction: string;
    resumeAction: string;
    scrollAction: string;
    illustration: {
      label: string;
      headline: string;
      note: string;
      caption: string;
      description: string;
    };
  };
  about: {
    eyebrow: string;
    note: string;
    heading: { eyebrow: string; line: string; accent: string };
    paragraphs: string[];
    achievement: { value: string; label: string; detail: string };
  };
  projects: {
    eyebrow: string;
    heading: { line: string; accent: string };
    introduction: string;
    detailLabels: {
      challenge: string;
      approach: string;
      outcome: string;
      technologies: string;
      explore: string;
      close: string;
    };
    items: Project[];
  };
  skills: {
    eyebrow: string;
    headline: { line: string; accent: string };
    introduction: string;
    groups: SkillGroup[];
  };
  journey: {
    eyebrow: string;
    heading: { line: string; accent: string };
    entries: {
      date: string;
      title: string;
      organization: string;
      detail?: string;
    }[];
  };
  contact: {
    eyebrow: string;
    status: string;
    headline: { line: string; accent: string };
    introduction: string;
    action: string;
    email: string;
    socials: { label: string; href: string; icon: "github" | "linkedin" }[];
  };
  footer: { note: string; backToTop: string };
}

export const portfolioContent: PortfolioContent = {
  seo: {
    title: "Rakshita Musunuri — Engineer in the making",
    description:
      "Rakshita Musunuri is a Computer Engineering student exploring thoughtful software, AI, and computer vision.",
  },
  profile: {
    name: "Rakshita Musunuri",
    location: "Mumbai, India",
    role: "Computer Engineering",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  resume: {
    path: "/resume.pdf",
  },
  hero: {
    eyebrow: "Computer Engineering",
    indexLabel: "PORTFOLIO / SELECTED WORK",
    headline: { line: "Ideas, meet", accent: "engineering." },
    introduction:
      "I’m Rakshita Musunuri — a computer engineering student curious about the places where AI, thoughtful software, and real-world ideas come together.",
    workAction: "Explore my work",
    resumeAction: "View resume",
    scrollAction: "Scroll to discover",
    illustration: {
      label: "FIELD NOTES — 001",
      headline: "Curiosity\nin motion.",
      note: "keep exploring",
      caption: "A little structure.\nA lot of possibility.",
      description: "Abstract illustration representing layered ideas and engineering",
    },
  },
  about: {
    eyebrow: "01 / A little about me",
    note: "curious by nature",
    heading: {
      eyebrow: "The person behind the pixels",
      line: "Making sense of",
      accent: "complex things.",
    },
    paragraphs: [
      "I’m a third-year Computer Engineering student at Vidyalankar Institute of Technology, Mumbai. I enjoy working across the stack — especially where software engineering meets AI, computer vision, and product thinking.",
      "I like understanding a problem from the inside out: asking better questions, breaking complexity into approachable steps, and building something useful from what I learn.",
    ],
    achievement: {
      value: "9.57",
      label: "Average CGPA",
      detail: "B.E. Computer Engineering",
    },
  },
  projects: {
    eyebrow: "02 / Selected work",
    heading: { line: "Built with a little", accent: "wonder." },
    introduction:
      "A few projects that helped me explore the edges between useful software and emerging ideas.",
    detailLabels: {
      challenge: "The challenge",
      approach: "My approach",
      outcome: "What it does",
      technologies: "Technologies used",
      explore: "Explore case study",
      close: "Close case study",
    },
    items: [
      {
        id: "placement-platform",
        number: "01",
        title: "Placement Management System with AI Resume Analyzer",
        category: "Full-stack · AI-assisted",
        summary:
          "A placement workflow for student profiles, job opportunities, applications, interviews, and resume analysis.",
        challenge:
          "Placement activity spans several connected steps, from maintaining a student profile to tracking an application.",
        approach:
          "Developed a Django and MySQL application with job postings, student applications, interview scheduling, and AI-assisted resume analysis using Ollama and Qwen3.",
        outcome:
          "Brought core placement workflows and AI-assisted resume review together in one application.",
        stack: [
          "Python",
          "Django",
          "MySQL",
          "Ollama",
          "Qwen3",
          "HTML",
          "CSS",
          "JavaScript",
          "Bootstrap",
        ],
        accent: "sage",
      },
      {
        id: "adgen-ai",
        number: "02",
        title: "AdGen AI — Product Advertising Studio",
        category: "Creative tooling · Product studio",
        summary:
          "An interactive product advertising studio for shaping creative directions and social placements.",
        challenge:
          "Creating an ad concept involves more than an image: the product, creative style, headline, call to action, and placement all work together.",
        approach:
          "Built an interactive studio experience supporting product uploads, creative styles, headlines, calls to action, and social media placements.",
        outcome:
          "A focused workspace for composing product advertising concepts across social formats.",
        stack: ["React", "TypeScript", "Vite", "HTML", "CSS"],
        accent: "ink",
      },
    ],
  },
  skills: {
    eyebrow: "03 / A growing toolkit",
    headline: { line: "Tools for", accent: "making things." },
    introduction:
      "My toolkit keeps evolving as I learn, build, and follow new questions.",
    groups: [
      { title: "Programming", skills: ["Python", "Java", "C", "JavaScript"] },
      {
        title: "Frontend",
        skills: ["HTML", "CSS", "Bootstrap", "React", "TypeScript"],
      },
      {
        title: "Backend",
        skills: ["Django", "Django REST Framework", "FastAPI"],
      },
      {
        title: "AI / ML",
        skills: ["NLP", "LLM integration", "OCR", "Computer Vision", "OpenCV"],
      },
      { title: "Databases", skills: ["MySQL", "PostgreSQL"] },
      { title: "Tools", skills: ["Git", "GitHub", "Ollama", "ONNX Runtime"] },
    ],
  },
  journey: {
    eyebrow: "04 / Learning by doing",
    heading: { line: "Where I’ve", accent: "been learning." },
    entries: [
      {
        date: "JUNE 2026",
        title: "Full-Stack Web Development Trainee",
        organization: "Larsen & Toubro (L&T)",
      },
      {
        date: "EDUCATION",
        title: "B.E. Computer Engineering",
        organization: "Vidyalankar Institute of Technology · Mumbai",
        detail: "Average CGPA: 9.57",
      },
    ],
  },
  contact: {
    eyebrow: "05 / A good place to start",
    status: "Learning, building, and staying curious",
    headline: { line: "Let’s make", accent: "something meaningful." },
    introduction:
      "Have a thoughtful question, an idea, or a bit of code to untangle? I’d love to hear from you.",
    action: "Send me an email",
    email: "rakshita.m8668@gmail.com",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/Rakshita-M2010",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/rakshita-musunuri-797b27367/",
        icon: "linkedin",
      },
    ],
  },
  footer: {
    note: "Designed with curiosity, built with care.",
    backToTop: "Back to top ↑",
  },
};
