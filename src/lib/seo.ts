import type { Metadata } from "next";
import { indexingEnabled, siteUrl } from "@/config/search";
import { siteConfig } from "@/config/site";

export const pages = {
  "/": {
    title: "AI & Robotics Training in Pakistan | Intellion Tech",
    description: "Intellion Tech brings hands-on AI and robotics training to educational institutions in Pakistan, with dedicated trainers, curriculum and equipment.",
    label: "Home",
    image: "home",
    imageAlt: "Intellion Tech’s robot mascot in its illuminated portal",
  },
  "/about": {
    title: "About Intellion Tech | Practical Technology Education",
    description: "Meet the team behind Intellion Tech and learn why we help schools and other educational institutions in Pakistan teach technology through practical projects.",
    label: "About",
    image: "about",
    imageAlt: "An illustrated AI processor with layers of electronic components",
  },
  "/programs": {
    title: "AI & Robotics Programs | Intellion Tech",
    description: "Explore AI and robotics programs for institutions in Pakistan, with practical activities in coding and electronics and examples of how students progress.",
    label: "Training programs",
    image: "home",
    imageAlt: "An educational robot mascot representing Intellion Tech’s training programs",
  },
  "/programs/ai": {
    title: "AI Education for Institutions in Pakistan | Intellion Tech",
    description: "See how students explore artificial intelligence through pattern recognition, model training and exercises on responsible AI use.",
    label: "Artificial Intelligence",
    image: "ai",
    imageAlt: "An illustrated AI processor representing the artificial intelligence program",
  },
  "/programs/robotics": {
    title: "Robotics Education for Institutions | Intellion Tech",
    description: "Explore hands-on robotics training for schools and other institutions in Pakistan. Students connect sensors, program motors and test working prototypes.",
    label: "Robotics",
    image: "robotics",
    imageAlt: "A programmable robotic arm with a gripper and mechanical joints",
  },
  "/programs/electronics": {
    title: "Coding & Electronics Education | Intellion Tech",
    description: "See how programming, circuits and microcontroller projects support AI and robotics education at institutions in Pakistan.",
    label: "Coding and Electronics",
    image: "home",
    imageAlt: "Intellion Tech’s robot mascot in its illuminated portal",
  },
  "/programs/other-trainings": {
    title: "Other Trainings | Intellion Tech",
    description: "Explore illustrative examples in FPGA and digital logic and computer vision, from a simple logic circuit to detecting an object in a video frame.",
    label: "Other Trainings",
    image: "home",
    imageAlt: "Intellion Tech’s robot mascot in its illuminated portal",
  },
  "/for-institutions": {
    title: "Institutional AI & Robotics Partnerships | Intellion Tech",
    description: "Learn how institutions in Pakistan can bring AI and robotics training to their existing facilities. See how trainers, equipment and scheduling are coordinated.",
    label: "For institutions",
    image: "institutions",
    imageAlt: "The Intellion Tech robot mascot representing institutional training partnerships",
  },
  "/gallery": {
    title: "Robotics & Technology Photo Gallery | Intellion Tech",
    description: "Browse Intellion Tech’s exhibition photos, from a model traffic barrier to a card reader circuit, and see the components behind each project.",
    label: "Gallery",
    image: "home",
    imageAlt: "Intellion Tech’s robot mascot in its illuminated portal",
  },
  "/innovation": {
    title: "Robotics Projects & 3D Exhibition | Intellion Tech",
    description: "Explore three illustrative robotics projects in 3D and see how students can use sensors, motors and programming to solve practical engineering problems.",
    label: "Innovation",
    image: "innovation",
    imageAlt: "An autonomous robot car with an ultrasonic sensor and four wheels",
  },
  "/contact": {
    title: "Request AI & Robotics Training | Intellion Tech",
    description: "Tell Intellion Tech about your institution in Pakistan and request a demonstration or consultation for practical AI and robotics training.",
    label: "Contact",
    image: "contact",
    imageAlt: "The Intellion Tech robot mascot welcoming institutional enquiries",
  },
  "/privacy": {
    title: "Privacy Policy | Intellion Tech",
    description: "Learn what Intellion Tech collects through the institutional enquiry form, how it uses those details and what the site stores in your browser session.",
    label: "Privacy policy",
    image: "home",
    imageAlt: "Intellion Tech’s robot mascot in its illuminated portal",
  },
} as const;

export type PagePath = keyof typeof pages;

export const pagePaths = Object.keys(pages) as PagePath[];

export const robotsDirective: Metadata["robots"] = {
  index: indexingEnabled,
  follow: indexingEnabled,
  ...(indexingEnabled && { "max-image-preview": "large" }),
};

export function pageMetadata(path: PagePath): Metadata {
  const { title, description, image, imageAlt } = pages[path];
  const url = siteUrl(path);
  const imageUrl = siteUrl(`/images/social/${image}.jpg`);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: robotsDirective,
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: siteConfig.name,
      url,
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, type: "image/jpeg", alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}
