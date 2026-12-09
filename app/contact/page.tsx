// Contact: the same narrow column and quiet pieces as the About page. The
// small portrait with the title and one grey line, then two outlined cards
// drawn on one grid (a grey label column, hairlines between the rows): the
// contact sheet (email, phone, where he is and the time there, the links)
// and the message, drawn like a mail compose window. Server page
// (metadata); the form, the copy buttons and the clock are client pieces.

import type { Metadata } from "next";
import Image from "next/image";
import MotionReveal from "@/components/motion/motion-reveal";
import { PROFILE_H2 } from "@/components/about/profile-parts";
import ContactForm from "@/components/contact/contact-form";
import ContactSheet from "@/components/contact/contact-sheet";
import { COLUMN } from "@/components/work/study-page";
import { contact, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.fullName}, ${site.role}, ${site.location}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className={`${COLUMN} space-y-10`}>
      <MotionReveal as="section" y={10} className="flex flex-col gap-5">
        <header className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-rule bg-raised">
            <Image
              src="/work/mohammed-avatar.jpg"
              alt={site.fullName}
              fill
              sizes="64px"
              preload
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold leading-7 text-cream sm:text-2xl sm:leading-8">
              Let&apos;s Connect
            </h1>
            <p className="text-sm leading-5 text-paper-mid sm:text-base sm:leading-6">
              {site.bio}
            </p>
          </div>
        </header>

        <ContactSheet />
      </MotionReveal>

      <MotionReveal as="section" delay={60} y={10} className="space-y-3">
        <h2 id="write-message" className={PROFILE_H2}>
          {contact.form.label}
        </h2>
        {/* Key is public-by-design (domain-locked at Web3Forms); baked
            into the static page at build time from the server env. */}
        <ContactForm accessKey={process.env.WEB3FORMS_ACCESS_KEY ?? ""} />
      </MotionReveal>
    </div>
  );
}
