import { EditorialMotion } from "@/components/layout/editorial-motion";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeAbout, HomePrograms, HomeInstitutions, FinalInvitation, HomeFooter } from "@/components/sections/home-story";

export const metadata: Metadata = {
  title: "Intellion Tech | AI and Robotics Training for Educational Institutions",
  description: siteConfig.description,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  description: siteConfig.description,
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: "Practical AI and robotics training",
      audience: {
        "@type": "EducationalAudience",
        audienceType: "Schools, colleges, universities, educational academies and other educational institutions",
      },
    },
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }} />
      <EditorialMotion className="home">
        <div className="opening-story">
          <HomeHero />
          <HomeAbout />
        </div>
        <HomePrograms />
        <HomeInstitutions />
        <FinalInvitation />
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
