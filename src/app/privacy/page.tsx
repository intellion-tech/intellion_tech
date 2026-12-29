import { EditorialMotion } from "@/components/layout/editorial-motion";
import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/ui/site-link";
import { HomeFooter } from "@/components/sections/home-story";
import styles from "./privacy.module.css";

export const metadata = pageMetadata("/privacy");

const topics = [
  {
    title: "What the form asks for",
    copy: [
      "We ask for your institution’s name, type, city, campus location and approximate student count. We also ask for your full name, designation, official email address, phone number, program interest and permission to contact you.",
      "You can include a preferred meeting date and additional requirements. Please give only a total student count. Leave out student names, contact details and individual records.",
    ],
  },
  {
    title: "How we use your enquiry",
    copy: [
      "We use these details to understand your institution’s needs, discuss AI and robotics training and arrange a demonstration with you. A preferred date is a suggestion. A meeting still needs to be agreed.",
      "The form sends your details to our server when you submit the final step. You can go back and change your answers before submitting.",
    ],
  },
  {
    title: "Storage and access",
    copy: [
      "The server records the form details, your consent and the time of receipt. The site supports a private Neon PostgreSQL database and private file storage for local installations. Only people with access to the configured storage can read these records. The form currently has no automatic email delivery or external customer management integration.",
      "Records are kept until manually removed. There is currently no automatic deletion schedule.",
    ],
  },
  {
    title: "Repeat requests and browser storage",
    copy: [
      "The server checks for automated submissions and temporarily counts requests using a hash of your email address and phone number. The database also checks recent enquiries for the same contact details. A fingerprint of the submitted details prevents identical entries on the same UTC calendar day.",
      "The homepage uses browser session storage to remember whether you have seen the robot introduction. The form does not save your answers in browser storage.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SearchStructuredData path="/privacy" />
      <EditorialMotion className={styles.privacy}>
        <header>
          <div className="horizon-width">
            <p className="chapter">Website information</p>
            <h1 data-line>Privacy <span>Policy</span></h1>
            <p data-copy>How Intellion Tech handles information when you visit this website or request a demonstration for your institution.</p>
          </div>
        </header>
        <article className="horizon-width">
          {topics.map(({ title, copy }, index) => (
            <section data-rise key={title}>
              <h2><span aria-hidden="true">0{index+1} / </span>{title}</h2>
              <div>{copy.map(text => <p key={text}>{text}</p>)}</div>
            </section>
          ))}
          <aside data-rise>
            <h2>Awaiting company confirmation</h2>
            <p>Intellion Tech still needs to confirm its registered business details, privacy contact, process for access, correction and deletion requests, retention period, hosting providers and backup arrangements.</p>
          </aside>
          <Link className="horizon-button" href="/contact">Go to the enquiry form <ArrowUpRight /></Link>
        </article>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
