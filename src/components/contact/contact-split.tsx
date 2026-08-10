import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactForm } from "@/components/contact/contact-form";

export function ContactSplit() {
  return (
    <section className="px-[6%] pb-20">
      <div className="grid gap-12 border-t border-hair pt-16 lg:grid-cols-2 lg:gap-16">
        <ContactChannels />
        <ContactForm />
      </div>
    </section>
  );
}
