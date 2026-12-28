import type { ReactNode } from "react";
import { HomeFooter } from "@/components/sections/home-story";

export default function ProgramsLayout({ children }: { children: ReactNode }) {
  return <>{children}<HomeFooter /></>;
}
