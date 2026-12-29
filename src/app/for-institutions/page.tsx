import "./partnership.css";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { HomeFooter } from "@/components/sections/home-story";
import { Plus } from "lucide-react";
import { InstitutionalPartnership } from "@/components/sections/institutional-partnership";

export const metadata = pageMetadata("/for-institutions");

export default function ForInstitutionsPage() {
  return (
    <>
      <SearchStructuredData path="/for-institutions" />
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
  ["Who supplies robotics equipment?", "Intellion Tech brings the robotics equipment needed for hands-on activities. Your institution provides access to suitable learning facilities."],
  ["How do you select activities?", "We discuss students’ prior experience and learning goals with your academic team, then select activities from our curriculum that fit your facilities."],
  ["How do we start a partnership?", "Tell us your campus location, the student groups you have in mind and what you want them to learn. We can discuss facilities, scheduling and a demonstration during the consultation."],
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
