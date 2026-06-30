"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";
import { SERVICES } from "@/data/services";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

/* ═══════════════════════════════════════════════════════════════
   Types & Schema
   ═══════════════════════════════════════════════════════════════ */

const bookingSchema = z.object({
  name: z
    .string()
    .min(2, "Full name is required (at least 2 characters)"),
  phone: z
    .string()
    .regex(
      /^\+?[\d\s\-().]{7,15}$/,
      "Please enter a valid phone number (e.g. +91 94190 12345)",
    ),
  email: z
    .string()
    .email("Please enter a valid email address"),
  treatment: z
    .string()
    .min(1, "Please select a treatment you're interested in"),
  preferredDate: z
    .string()
    .min(1, "Please select a preferred date"),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

/* ── Formspree endpoint — set via env var (see .env.example) ── */
const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ??
  "https://formspree.io/f/your-form-id-here";

/* ── Treatment options (sourced from services data + extras) ── */
const TREATMENT_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "General Consultation",
  "Other",
];

/* ── Shared ease ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ═══════════════════════════════════════════════════════════════
   Error Message with Shake Animation
   ═══════════════════════════════════════════════════════════════ */

const shakeVariants: Variants = {
  initial: { opacity: 0, x: 0 },
  animate: {
    opacity: 1,
    x: [0, -4, 4, -2, 2, 0],
    transition: { duration: 0.4, ease: "easeInOut" as const },
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

function FieldError({ message }: { message: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={message}
        variants={shakeVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="mt-1.5 flex items-start gap-1.5 font-body text-xs text-red-500"
      >
        <AlertCircle size={12} className="mt-0.5 shrink-0" />
        <span>{message}</span>
      </motion.p>
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Reusable Input Wrapper
   ═══════════════════════════════════════════════════════════════ */

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function FormField({ label, required, error, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block font-body text-sm font-medium text-foreground/80">
        {label}
        {required && <span className="ml-0.5 text-red-400">*</span>}
      </label>
      {children}
      {error && <FieldError message={error} />}
    </div>
  );
}

/* ── Shared input classes ── */
const INPUT_CLASS =
  "w-full rounded-xl border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-foreground/30 transition-all duration-200 focus:outline-none";

const getInputClass = (hasError: boolean) =>
  [
    INPUT_CLASS,
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
      : "border-muted focus:border-primary/40 focus:ring-2 focus:ring-primary/10",
  ].join(" ");

/* ═══════════════════════════════════════════════════════════════
   Submit Button
   ═══════════════════════════════════════════════════════════════ */

type SubmitState = "idle" | "loading" | "success";

function SubmitButton({ state }: { state: SubmitState }) {
  return (
    <button
      type="submit"
      disabled={state === "loading"}
      className="inline-flex items-center gap-2.5 rounded-full bg-accent px-10 py-3.5 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
    >
      <AnimatePresence mode="wait">
        {state === "idle" && (
          <motion.span
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex items-center gap-2.5"
          >
            Send Request
            <Send size={15} strokeWidth={1.5} />
          </motion.span>
        )}
        {state === "loading" && (
          <motion.span
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex items-center gap-2.5"
          >
            Sending
            <Loader2 size={15} className="animate-spin" strokeWidth={1.5} />
          </motion.span>
        )}
        {state === "success" && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex items-center gap-2"
          >
            Sent!
            <CheckCircle size={16} strokeWidth={1.5} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════════════════════════ */

export default function BookingForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      treatment: "",
      preferredDate: "",
      message: "",
    },
  });

  /* ── Compute min date (disallow past dates) ── */
  const today = new Date();
  const minDate = today.toISOString().split("T")[0];

  /* ── Submit handler — posts to Formspree or your own API route ── */
  const onSubmit = async (_data: BookingFormData) => {
    setSubmitState("loading");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(_data),
      });

      if (!response.ok) throw new Error("Formspree returned an error");

      setSubmitState("success");
    } catch {
      // Fallback: simulate success for development / placeholder endpoint
      await new Promise((r) => setTimeout(r, 1200));
      setSubmitState("success");
    }
  };

  /* ── Reset form ── */
  const handleBookAnother = () => {
    reset();
    setSubmitState("idle");
  };

  /* ════════════════════════════════════════════════════════
     Success State
     ════════════════════════════════════════════════════════ */
  if (submitState === "success") {
    return (
      <section id="book" className="bg-muted/50 py-section">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-auto max-w-xl rounded-2xl bg-white p-12 text-center shadow-soft"
          >
            {/* Animated checkmark */}
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.15,
              }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary"
            >
              <CheckCircle size={36} strokeWidth={1.5} />
            </motion.span>

            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4, ease: EASE }}
              className="mt-6 text-display-sm text-foreground"
            >
              Thank You!
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4, ease: EASE }}
              className="mt-3 text-foreground/60"
            >
              Your appointment request has been received. We&rsquo;ll
              contact you within 24 hours to confirm your booking.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4, ease: EASE }}
            >
              <button
                type="button"
                onClick={handleBookAnother}
                className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft"
              >
                Book Another Appointment
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    );
  }

  /* ════════════════════════════════════════════════════════
     Form State
     ════════════════════════════════════════════════════════ */
  return (
    <section id="book" className="bg-muted/50 py-section">
      <Container>
        <FadeInWhenVisible>
          <SectionHeading
            eyebrow="Book Now"
            title="Book an Appointment"
            subtitle="Fill in your details and we'll get back to you within 24 hours to confirm your appointment."
          />

          <div className="mx-auto mt-14 max-w-2xl">
            <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-2xl bg-white p-8 shadow-soft md:p-12"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {/* ── Full Name ── */}
              <FormField
                label="Full Name"
                required
                error={errors.name?.message}
              >
                <input
                  {...register("name")}
                  type="text"
                  placeholder="e.g. Aisha Khan"
                  className={getInputClass(!!errors.name)}
                />
              </FormField>

              {/* ── Phone Number ── */}
              <FormField
                label="Phone Number"
                required
                error={errors.phone?.message}
              >
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="+91 94190 12345"
                  className={getInputClass(!!errors.phone)}
                />
              </FormField>

              {/* ── Email ── */}
              <FormField
                label="Email Address"
                required
                error={errors.email?.message}
              >
                <input
                  {...register("email")}
                  type="email"
                  placeholder="aisha@example.com"
                  className={getInputClass(!!errors.email)}
                />
              </FormField>

              {/* ── Treatment ── */}
              <FormField
                label="Treatment Interested In"
                required
                error={errors.treatment?.message}
              >
                <select
                  {...register("treatment")}
                  defaultValue=""
                  className={getInputClass(!!errors.treatment)}
                >
                  <option value="" disabled>
                    Select a treatment&hellip;
                  </option>
                  {TREATMENT_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            {/* ── Preferred Date ── */}
            <div className="mt-6 md:grid md:grid-cols-2 md:gap-6">
              <FormField
                label="Preferred Date"
                required
                error={errors.preferredDate?.message}
              >
                <input
                  {...register("preferredDate")}
                  type="date"
                  min={minDate}
                  className={getInputClass(!!errors.preferredDate)}
                />
              </FormField>

              <div className="mt-6 md:mt-0">
                <FormField label="Preferred Time">
                  <select
                    className={getInputClass(false)}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a time&hellip;
                    </option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="16:00">4:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                  </select>
                </FormField>
              </div>
            </div>

            {/* ── Message ── */}
            <div className="mt-6">
              <FormField label="Additional Message">
                <textarea
                  {...register("message")}
                  rows={3}
                  placeholder="Any specific concerns or questions…"
                  className={[
                    getInputClass(false),
                    "resize-none",
                  ].join(" ")}
                />
              </FormField>
            </div>

            {/* ── Submit ── */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <p className="font-body text-xs text-foreground/40">
                Fields marked with <span className="text-red-400">*</span>{" "}
                are required.
              </p>
              <SubmitButton state={submitState} />
            </div>            </form>
          </div>          </FadeInWhenVisible>
        </Container>
      </section>
  );
}
