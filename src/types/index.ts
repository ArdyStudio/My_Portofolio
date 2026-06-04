export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: "email" | "github" | "linkedin" | "whatsapp" | "fiverr";
}

export type NavItem = {
  id: string;
  label: string;
  href: string;
};
