"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BookingForm from "@/components/booking/BookingForm";

/* ── Shared ease curve ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Animation Variants ── */

const sectionVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE, delay: 0.2 },
  },
};

/* ── Contact Details Data ── */

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    label: "Address",
    value: "Jahangir Chowk, Srinagar, Jammu & Kashmir",
    href: "https://maps.google.com/?q=Jahangir+Chowk+Srinagar+Jammu+and+Kashmir",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 94190 12345",
    href: "tel:+919419012345",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@smaestheticclinic.com",
    href: "mailto:info@smaestheticclinic.com",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Monday – Saturday | 10:00 AM – 7:00 PM",
    href: null,
  },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/smaestheticclinic",
    icon: (props: { size?: number; strokeWidth?: number }) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={props.strokeWidth ?? 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        width={props.size ?? 22}
        height={props.size ?? 22}
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919419012345",
    icon: (props: { size?: number; strokeWidth?: number }) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={props.strokeWidth ?? 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        width={props.size ?? 22}
        height={props.size ?? 22}
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

/* ── MAP EMBED ── */
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.045780339544!2d74.790669!3d34.082577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18f0f5c8e5b4d%3A0x8f5c3b5e5a5c5b4d!2sJahangir%20Chowk%2C%20Srinagar!5e0!3m2!1sen!2sin!4v1";

/* ════════════════════════════════════════════════════════════
   COMPONENT
   ════════════════════════════════════════════════════════════ */

export default function ContactContent() {
  return (
    <main>
      {/* ════════════════════════════════════════════════
          Hero Banner
         ════════════════════════════════════════════════ */}
      <section className="relative flex items-center justify-center overflow-hidden bg-primary pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/60 to-primary" />
        <Container className="relative z-10 w-full py-24 text-center md:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="eyebrow mb-4 block text-accent"
            >
              Get in Touch
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="text-balance text-white"
            >
              Contact Us
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-2xl text-lg text-white/70"
            >
              We&rsquo;d love to hear from you. Reach out to book a
              consultation or ask any questions.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Contact Info + Map (Two-Column)
         ════════════════════════════════════════════════ */}
      <section className="py-section">
        <Container>
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-12 md:grid-cols-5 md:gap-16"
          >
            {/* ── Left: Contact Details ── */}
            <motion.div
              variants={fadeRight}
              className="md:col-span-2"
            >
              <SectionHeading
                eyebrow="Visit Us"
                title="Our Details"
                subtitle="We're here to help. Reach out by phone, email, or visit us in person."
                align="left"
              />

              <div className="mt-10 space-y-8">
                {CONTACT_DETAILS.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="group flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                        <Icon size={20} strokeWidth={1.5} />
                      </span>
                      <div>
                        <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-foreground/50">
                          {item.label}
                        </p>
                        <p className="mt-0.5 font-body text-base font-medium text-foreground">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={
                          item.href.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="block transition-colors duration-200 hover:text-primary"
                      >
                        {content}
                      </a>
                    );
                  }
                  return <div key={item.label}>{content}</div>;
                })}
              </div>

              {/* Social Links */}
              <div className="mt-10 border-t border-muted pt-8">
                <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.15em] text-foreground/50">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-muted text-foreground/50 transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50"
                      >
                        <Icon size={20} strokeWidth={1.5} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* ── Right: Map ── */}
            <motion.div
              variants={fadeLeft}
              className="relative md:col-span-3"
            >
              <div className="sticky top-28 overflow-hidden rounded-2xl shadow-soft-lg">
                <iframe
                  src={MAP_SRC}
                  width="100%"
                  height="480"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SM Aesthetic Clinic location on Google Maps"
                  className="w-full"
                />
                {/* Soft gradient overlay at the bottom for visual depth */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/5 to-transparent" />
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════════
          Booking Form (anchored at #book)
         ════════════════════════════════════════════════ */}
      <BookingForm />
    </main>
  );
}
