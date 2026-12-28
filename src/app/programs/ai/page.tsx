import type { Metadata } from "next";
import { curriculum } from "@/data/curriculum";
import { SubjectPage } from "../subject";

export const metadata: Metadata = {
  title: curriculum.ai.title + " | Intellion Tech",
  description: curriculum.ai.intro,
};

export default function Page() {
  return <SubjectPage subject="ai" />;
}
