import { EditorialMotion } from "@/components/layout/editorial-motion";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { HomeFooter } from "@/components/sections/home-story";
import { pageMetadata } from "@/lib/seo";
import { Gallery } from "./gallery";

export const metadata = pageMetadata("/gallery");

export default function GalleryPage() {
  return (
    <>
      <SearchStructuredData path="/gallery" />
      <EditorialMotion>
        <Gallery />
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
