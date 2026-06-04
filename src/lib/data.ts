import type { NavItem, Project, SocialLink } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const ABOUT_TEXT =
  "Teknik Informatika student (2021–2026) at Universitas Esa Unggul Citra Raya, Faculty of Computer Science. I bridge the gap between traditional web architectures and cutting-edge AI capabilities. I don't just write code; I engineer intelligent web ecosystems that adapt, learn, and scale.";

export const PROJECTS: Project[] = [
  {
    title: "PGN MCS",
    description:
      "A corporate website developed using PGN as a reference.",
    image: "/PGNMCS.png",
    link: "https://web-pgn.vercel.app/",
  },
  {
    title: "SkillSnap",
    description:
      "A microlearning platform delivering knowledge through bite-sized text and 8–10 minute videos.",
    image: "/SkillSnap.png",
    link: "https://skill-snap-web-tau.vercel.app/",
  },
  {
    title: "Ai-Chi Photobox",
    description:
      "Photobox online was created by Ardy Andhika Haydar, inspired by Chinta.",
    image: "/Ai_ChiPhotbox.png",
    link: "https://ai-chi-photobox.vercel.app/",
  },
  {
    title: "Vibe Engine | Beta",
    description:
      "Not just another AI text generator. HYDAR SON V1 by ArdyStudio builds Content DNA designed to dominate modern algorithms through emotional analysis and retention strategy.",
    image: "/HaydarSonV1.png",
    link: "https://haydar-son-v1.vercel.app/",
  },
  {
    title: "Story Telling",
    description: "About Ardy and Typescript.",
    image: "/StoryTelling.png",
    link: "https://story-telling-web-sable.vercel.app/",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:ardyhaydar.work@gmail.com",
    icon: "email",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/ArdyStudio",
    icon: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ardy-andhika-haydar-4370a02b7/",
    icon: "linkedin",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/6285880957196?text=Halo%20there,%20I%20am%20interested%20in%20working%20with%20you.",
    icon: "whatsapp",
  },
  {
    id: "fiverr",
    label: "Fiverr",
    href: "https://www.fiverr.com/ardystudio",
    icon: "fiverr",
  },
];

export const CHAT_SUGGESTIONS = [
  {
    label: "🛠️ Tech Stack?",
    message: "What technologies and tools do you specialize in?",
  },
  {
    label: "💼 Hire on Fiverr?",
    message: "Are you available for freelance projects on Fiverr?",
  },
  {
    label: "🎓 Esa Unggul Journey?",
    message: "Tell me about your studies at Universitas Esa Unggul.",
  },
] as const;

export const WELCOME_MESSAGE =
  "Hello! I'm the AI assistant for this portfolio. Want to know about the tech stack, projects, or hiring on Fiverr? Just ask!";

export const CHAT_BUBBLE_HINT =
  "Hello! Ask about my tech stack, projects, or hiring on Fiverr.";
