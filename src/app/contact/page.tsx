import { ContactHero } from "@/components/contact/contact-hero";
import { ContactSplit } from "@/components/contact/contact-split";
import { SupportGuides } from "@/components/contact/support-guides";
import { FaqAccordion } from "@/components/contact/faq-accordion";
import { VisitOffice } from "@/components/contact/visit-office";

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactSplit />
      <SupportGuides />
      <FaqAccordion />
      <VisitOffice />
    </main>
  );
}
