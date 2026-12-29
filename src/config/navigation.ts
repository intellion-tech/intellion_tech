import type { NavigationItem, NavigationLink } from "@/types/navigation";

export const programLinks = [
  {
    label: "Artificial Intelligence",
    href: "/programs/ai",
    description: "Practical artificial intelligence concepts.",
  },
  {
    label: "Robotics",
    href: "/programs/robotics",
    description: "Hands-on robotics learning.",
  },
  {
    label: "Coding and Electronics",
    href: "/programs/electronics",
    description: "Programming and circuit basics.",
  },
  {
    label: "Other Trainings",
    href: "/programs/other-trainings",
    description: "Explore digital logic and computer vision.",
  },
] as const satisfies readonly NavigationLink[];

export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs", children: programLinks },
  { label: "For Institutions", href: "/for-institutions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Innovation", href: "/innovation" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];

export const partnerLink = {
  label: "Partner With Us",
  href: "/contact",
} as const satisfies NavigationLink;
