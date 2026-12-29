import { EditorialMotion } from "@/components/layout/editorial-motion";
import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeAbout, HomePrograms, HomeInstitutions, FinalInvitation, HomeFooter } from "@/components/sections/home-story";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <SearchStructuredData path="/" />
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
