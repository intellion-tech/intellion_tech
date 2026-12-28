import { EditorialMotion } from "@/components/layout/editorial-motion";
import type { Metadata } from "next";
import { HomeFooter } from "@/components/sections/home-story";
import { Plus } from "lucide-react";
import { InstitutionalPartnership } from "@/components/sections/institutional-partnership";

export const metadata: Metadata = {
  title: "For Institutions | Intellion Tech",
  description: "Explore AI and robotics training for schools, colleges, universities, educational academies and other institutions, using your existing learning facilities.",
};

export default function ForInstitutionsPage() {
  return (
    <>
      <EditorialMotion className="detail-route">
        <InstitutionalPartnership />
        <InstitutionQuestions />
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}

const questions = [
  ["Do we need a new laboratory?", "No. We review your existing computer laboratories or other suitable learning spaces, including the equipment and connectivity available."],
  ["Who teaches the sessions?", "Intellion Tech provides dedicated trainers, a structured curriculum and robotics equipment. Your team coordinates participating students and access to the facilities."],
  ["How often do students attend?", "We agree on session frequency and timing with your institution, taking your academic calendar and students’ needs into account."],
  ["Who tracks student progress?", "Intellion Tech manages training and monitors student progress throughout the program."],
];

function InstitutionQuestions() {
  return (
    <section className="institution-questions" data-theme="light" id="questions">
      <div className="horizon-width">
        <h2 data-rise>Questions from <em>institutions.</em></h2>
        <div data-sequence>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
