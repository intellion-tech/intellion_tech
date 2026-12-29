import { ClassroomPhoto } from "@/components/ui/classroom-photo";
import Link from "@/components/ui/site-link";
import { ArrowUpRight, ArrowRight, Plus } from "lucide-react";
import { Wordmark } from "@/components/layout/wordmark";
import { ProgramExplorer } from "./program-explorer";
import { trainingPrograms } from "@/data/programs";
import { navigationItems, programLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ClosingRobot } from "./closing-robot";

export function HomeAbout() {
  return (
    <section className="home-about" id="future-classroom" aria-labelledby="home-about-title">
      <div className="horizon-width">
        <div className="about-brief">
          <p className="chapter">01 / About Intellion Tech</p>
          <h2 id="home-about-title">What If Every Institution Could Teach <em>Tomorrow’s Skills?</em></h2>
          <p className="challenge">Many students learn about technology without getting enough opportunities to build with it.</p>
          <p>{siteConfig.description}</p>
          <Link href="/about" className="story-link">About Intellion Tech <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="guide-dock">
          <figure>
            <ClassroomPhoto />
            <figcaption>Illustrative classroom · <a href="https://www.pexels.com/photo/children-creating-machines-7869134/">Vanessa Loring / Pexels</a></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function HomePrograms() {
  return (
    <section id="training-programs" className="home-programs" data-theme="light" aria-labelledby="home-programs-title">
      <div className="horizon-width">
        <p className="chapter">02 / Training programs</p>
        <h2 id="home-programs-title">
          Learn It. Build It.<br />
          <em>Bring It to <span>Life.
            <svg viewBox="0 0 160 18" fill="currentColor" aria-hidden="true">
              <path d="M2 13Q65 -6 153 5Q166 8 151 10Q74 6 6 18Q-2 17 2 13Z" />
            </svg>
          </span></em>
        </h2>
        <ProgramExplorer programs={trainingPrograms.map(({ id, title, category, number, visualDescription }) =>
          ({ id, title, category, number, visualDescription }))} />
        <Link href="/programs" className="horizon-button">Explore All Programs <ArrowUpRight /></Link>
      </div>
    </section>
  );
}

function Circuit({ institution }: { institution: boolean }) {
  return (
    <svg className="circuit" viewBox="0 0 228 160" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="114" cy="135" rx="91" ry="12" fill="var(--royal)" opacity=".12" />
      {institution ? (
        <g stroke="var(--ocean)" strokeWidth="3">
          <path d="M28 34Q28 25 37 25H189Q198 25 198 34V121H28Z" fill="var(--royal)" />
          <path d="M41 38H185V111H41Z" fill="var(--ocean)" />
          <path d="M9 120H217L207 132H19Z" fill="white"/>
          <path d="M93 120H133V124H93Z" fill="var(--sky)" />
          <path d="M73 65 113 46 153 65 113 84Z" fill="var(--sunrise)" stroke="var(--sunrise)" />
          <path d="M89 80V89Q113 107 137 89V80M153 66V88" stroke="var(--sky)" strokeWidth="5"/>
        </g>
      ) : (
        <g stroke="var(--ocean)" strokeWidth="3">
          <path d="M28 94 121 55 201 91V109L109 147 28 110Z" fill="var(--royal)" />
          <path d="M28 94 121 55 201 91 109 131Z" fill="var(--sky)" />
          <path d="M45 93 85 77M142 100 165 91M91 115 108 106M164 76 186 87" />
          {[-30,-10,10,30].map(dx => <path key={dx} d={`M${109+dx} ${75+dx*.43}v14m${47} -20v-14`} strokeWidth="6" />)}
          <path d="M58 51 118 24 173 50V65L112 92 58 66Z" fill="var(--ocean)" />
          <path d="M58 51 118 24 173 50 112 77Z" fill="var(--royal)" />
          <path d="m90 51 27-12 25 11-28 13Z" fill="var(--sunrise)" />
          <path d="M117 13V2M77 30 65 19M156 30 168 19" stroke="var(--royal)" strokeWidth="4" />
        </g>
      )}
    </svg>
  );
}

export function HomeInstitutions() {
  return (
    <section className="home-institutions" id="institutional-partnership" data-theme="light" aria-labelledby="home-institutions-title">
      <div className="horizon-width">
        <div>
          <p className="chapter">03 / Institutional Partnerships</p>
          <h2 id="home-institutions-title">Your Institution. <br />Our Expertise. <br /><em>Their Future.</em></h2>
          <Link href="/contact" className="horizon-button warm">Become a Partner <ArrowUpRight /></Link>
        </div>
        <div className="collaboration">
          <div>
            <Circuit institution />
            <h3>Your institution</h3>
            <ul>
              <li>Existing learning facilities</li>
              <li>Student coordination</li>
              <li>Scheduling input</li>
            </ul>
          </div>
          <div className="collaboration-wire" aria-hidden="true"><Plus /></div>
          <div>
            <Circuit institution={false} />
            <h3>Intellion Tech</h3>
            <ul>
              <li>Dedicated trainers</li>
              <li>Robotics equipment</li>
              <li>Structured curriculum</li>
              <li>Training management</li>
            </ul>
          </div>
        </div>
        <Link href="/for-institutions" className="partnership-details">How the partnership works <ArrowRight /></Link>
      </div>
    </section>
  );
}

export function FinalInvitation() {
  return (
    <section className="invitation" aria-labelledby="invitation-title">
      <div className="horizon-width">
        <div>
          <h2 id="invitation-title">Bring the Future of Technology to <em>Your Institution.</em></h2>
          <p>Explore hands-on AI and robotics training for schools, colleges, universities, educational academies and other educational institutions.</p>
          <Link href="/contact" className="horizon-button warm">Request an Institutional Demonstration <ArrowUpRight /></Link>
        </div>
        <ClosingRobot />
      </div>
    </section>
  );
}

const columns = [
  { title: "Explore", links: navigationItems },
  { title: "Programs", links: programLinks },
  { title: "Partnerships", links: [
    { href: "/for-institutions", label: "For Institutions" },
    { href: "/for-institutions#questions", label: "Partnership FAQs" },
  ] },
];

export function HomeFooter() {
  return (
    <footer className="site-footer">
      <div className="horizon-width">
        <div>
          <Link href="/" aria-label="Intellion Tech home"><Wordmark /></Link>
          <p>Engineering the next generation.</p>
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </div>
        {columns.map(({title, links}) => (
          <div key={title}>
            <h2>{title}</h2>
            {links.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
          </div>
        ))}
        <div className="fine-print">
          <span>© Intellion Tech. All rights reserved.</span>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
