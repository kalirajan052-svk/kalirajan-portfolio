import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import ContactCards from "@/components/contact/ContactCards";
import MailIllustration from "@/components/illustrations/MailIllustration";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — ${profile.email}`,
};

export default function ContactPage() {
  return (
    <section className="container-x pt-36 md:pt-44">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Let's build your next"
            highlight="platform"
            desc="Hiring a Tech Lead, scaling a compliance SaaS or untangling a monolith? Drop me a line — let's talk."
          />
          <MailIllustration className="mx-auto my-6 w-full max-w-sm" />
          <ContactCards />
        </div>
        <div className="lg:pt-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
