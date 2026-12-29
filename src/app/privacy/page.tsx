import { EditorialMotion } from "@/components/layout/editorial-motion";
import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/ui/site-link";
import { HomeFooter } from "@/components/sections/home-story";
import { siteConfig } from "@/config/site";
import styles from "./privacy.module.css";

export const metadata = pageMetadata("/privacy");

const topics = [
  {
    title: "What the form asks for",
    copy: [
      "We ask for your institution’s name, type, city, campus location and approximate student count. We also ask for your name, job title, work email address, phone number, program interest and permission to contact you.",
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
      "Vercel hosts this website. The enquiry form stores your submission, consent and the time of receipt in a private Neon database. Access to the records is limited to people with permission to use that database.",
      "We keep enquiry records until we remove them manually. You can email us to ask about an enquiry we hold or to request that we correct or remove it.",
    ],
  },
  {
    title: "Repeat requests and browser storage",
    copy: [
      "The form checks for automated and repeated submissions. Identical enquiries on the same UTC calendar day are recorded once.",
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
            <h2>Privacy requests</h2>
            <p>Email <a href={`mailto:${siteConfig.contactEmail}?subject=Privacy%20request`}>{siteConfig.contactEmail}</a> to ask what information we hold about you or to request a correction or deletion. Include the email address you used for the enquiry so we can locate it. Please leave out student records and other sensitive information.</p>
          </aside>
          <Link className="horizon-button" href="/contact">Go to the enquiry form <ArrowUpRight /></Link>
        </article>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
