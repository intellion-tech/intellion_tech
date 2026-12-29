import Link from "@/components/ui/site-link";
import { ArrowRight, Cpu, Landmark } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ContentContainer } from "@/components/ui/content-container";
import {
  intellionResponsibilities,
  partnershipJourney,
  institutionResponsibilities,
} from "@/data/institutional-partnership";
import { cn } from "@/lib/utils";

export function InstitutionalPartnership() {
  return (
    <section
      id="institutional-partnership"
      aria-labelledby="institutional-partnership-title"
      className="partnership-section"
    >
      <ContentContainer width="wide">
        <div className="partnership-section__label">
          <span data-stamp>For Institutions</span>
        </div>

        <div className="partnership-section__intro">
          <h1 id="institutional-partnership-title">
            <span data-line>Your Institution.</span>
            <span data-line>Our Expertise.</span>
            <span data-line>Their Future.</span>
          </h1>
          <p data-copy>
            We partner with schools, colleges, universities and academies in Pakistan.
            Your team coordinates students and provides a learning space. We bring trainers,
            curriculum and equipment, and manage the training.{" "}
            <Link href="/programs" className="inline-flex items-center gap-2 text-sky underline underline-offset-4">
              Explore AI and robotics programs <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </p>
        </div>

        <div id="partnership-model">
          <h2 className="sr-only">Partnership responsibilities</h2>
          <PartnershipDiagram />
        </div>

        <div className="partnership-journey">
          <div data-rise className="partnership-journey__intro">
            <p className="partnership-journey__eyebrow">The partnership journey</p>
            <h2>From consultation to confident delivery.</h2>
            <p>
              We plan each program with your team, from choosing a learning space
              to agreeing on a schedule that fits your academic calendar.
            </p>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "partnership", size: "lg" }), "partnership-journey__cta")}
            >
              Become a Partner
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <ol className="partnership-journey__steps">
            {partnershipJourney.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </ContentContainer>
    </section>
  );
}

export function PartnershipDiagram({
  partner = "Your institution",
  provider = "Intellion Tech",
  partnerItems = institutionResponsibilities,
  trainingItems = intellionResponsibilities,
}: {
  partner?: string;
  provider?: string;
  partnerItems?: readonly string[];
  trainingItems?: readonly string[];
} = {}) {
  return (
    <figure className="partnership-diagram" aria-describedby="partnership-diagram-caption">
      <svg
        className="partnership-diagram__connectors"
        viewBox="0 0 1200 540"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="partnership-connector partnership-connector--institution"
          pathLength="1"
          d="M398 64 C475 64 410 240 520 240"
        />
        <path
          className="partnership-connector partnership-connector--intellion"
          pathLength="1"
          d="M802 64 C725 64 790 240 680 240"
        />
        <circle className="partnership-connector__node partnership-connector__node--institution" cx="398" cy="64" r="5" />
        <circle className="partnership-connector__node partnership-connector__node--intellion" cx="802" cy="64" r="5" />
      </svg>

      <article className="partnership-party partnership-party--institution">
        <div className="partnership-party__heading">
          <Landmark aria-hidden="true" />
          <p>Learning environment</p>
          <h3>{partner}</h3>
        </div>
        <ul role="list">
          {partnerItems.map((responsibility, index) => (
            <li key={responsibility}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>
      </article>

      <article className="partnership-party partnership-party--intellion">
        <div className="partnership-party__heading">
          <Cpu aria-hidden="true" />
          <p>Training delivery</p>
          <h3>{provider}</h3>
        </div>
        <ul role="list">
          {trainingItems.map((responsibility, index) => (
            <li key={responsibility}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>
      </article>

      <div className="partnership-outcome">
        <span>Together</span>
        <h3>Practical technology education.</h3>
        <p>Students build and test projects in familiar learning spaces.</p>
      </div>

      <figcaption id="partnership-diagram-caption">
        One coordinated partnership. Clearly defined responsibilities.
      </figcaption>
    </figure>
  );
}
