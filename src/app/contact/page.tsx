import { EditorialMotion } from "@/components/layout/editorial-motion";
import type { Metadata } from "next";
import { HomeFooter } from "@/components/sections/home-story";
import { EnquiryForm } from "./enquiry-form";
import { Greeting } from "./greeting";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact | School Enquiry | Intellion Tech",
  description: "Request an AI and robotics demonstration for your school or discuss practical technology training for your institution.",
};

export default function ContactPage() {
  return (
    <>
      <EditorialMotion className={styles.contact}>
        <div className={`horizon-width ${styles.content}`}>
          <div className={styles.hero}>
            <p data-stamp className={styles.tag}>Get in touch</p>
            <h1 data-line>Let&apos;s Build the <span>Future Together<b>.</b></span></h1>
            <p data-copy className={styles.lead}>
              Tell us about your school and discover how Intellion Tech can introduce
              practical technology education to your students.
            </p>
            <Greeting />
          </div>
          <EnquiryForm />
        </div>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
