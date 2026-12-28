import type { Metadata } from "next";
import { curriculum } from "@/data/curriculum";
import { SubjectPage } from "../subject";

export const metadata: Metadata = {
  title: curriculum.stem.title + " | Intellion Tech",
  description: curriculum.stem.intro,
};

export default function Page() {
  return <SubjectPage subject="stem" />;
}
