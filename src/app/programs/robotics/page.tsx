import type { Metadata } from "next";
import { curriculum } from "@/data/curriculum";
import { SubjectPage } from "../subject";

export const metadata: Metadata = {
  title: curriculum.robotics.title + " | Intellion Tech",
  description: curriculum.robotics.intro,
};

export default function Page() {
  return <SubjectPage subject="robotics" />;
}
