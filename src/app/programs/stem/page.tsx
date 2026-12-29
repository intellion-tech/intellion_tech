import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { SubjectPage } from "../subject";

export const metadata = pageMetadata("/programs/stem");

export default function Page() {
  return (
    <>
      <SearchStructuredData path="/programs/stem" />
      <SubjectPage subject="stem" />
    </>
  );
}
