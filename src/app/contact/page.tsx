import { EditorialMotion } from "@/components/layout/editorial-motion";
import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { HomeFooter } from "@/components/sections/home-story";
import { siteConfig } from "@/config/site";
import { EnquiryForm } from "./enquiry-form";
import { Greeting } from "./greeting";
import styles from "./contact.module.css";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <SearchStructuredData path="/contact" />
      <EditorialMotion className={styles.contact}>
        <div className={`horizon-width ${styles.content}`}>
          <div className={styles.hero}>
            <p data-stamp className={styles.tag}>Get in touch</p>
            <h1 data-line>Let&apos;s Build the <span>Future Together<b>.</b></span></h1>
            <p data-copy className={styles.lead}>
              Tell us about your institution and the AI and robotics training you’d like to offer.
              We’ll use your location and learning goals to discuss what’s possible.
            </p>
            <p className={styles.direct}>Email us at <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>
            <Greeting />
          </div>
          <EnquiryForm />
        </div>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
