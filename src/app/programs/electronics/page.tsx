import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { SubjectPage } from "../subject";

export const metadata = pageMetadata("/programs/electronics");

export default function Page() {
  return (
    <>
      <SearchStructuredData path="/programs/electronics" />
      <SubjectPage subject="electronics" />
    </>
  );
}
