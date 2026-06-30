"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";

/**
 * AboutStory – the "Our Story" section for the About page with a
 * scroll-triggered fade-up animation.
 */
export default function AboutStory() {
  return (
    <FadeInWhenVisible as="section" className="py-section">
      <Container>
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Our Story"
            title="Where Expertise Meets Elegance"
            subtitle="Founded with a vision to bring world-class aesthetic care to Kashmir, SM Aesthetic Clinic has grown from a dream into a trusted destination for transformative treatments."
            align="left"
          />

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div className="space-y-4 text-foreground/70">
              <p>
                SM Aesthetic Clinic was founded by a team of passionate
                medical professionals who recognized the need for premium
                aesthetic services in Srinagar. Combining decades of
                cumulative medical experience with a deep understanding of
                aesthetics, we set out to create a space where science truly
                meets artistry.
              </p>
              <p>
                Our philosophy is rooted in the belief that aesthetic medicine
                is about enhancement, not alteration. We work with your
                natural features to restore, refresh, and rejuvenate —
                delivering results that look effortless because they respect
                who you are.
              </p>
            </div>
            <div className="space-y-4 text-foreground/70">
              <p>
                Every consultation at SM Aesthetic Clinic begins with a
                conversation. We take the time to understand your concerns,
                goals, and expectations before recommending a tailored
                treatment plan. Our collaborative approach ensures you feel
                informed, comfortable, and confident every step of the way.
              </p>
              <p>
                From your first visit to your final follow-up, you will
                experience a level of care that prioritises your comfort,
                safety, and satisfaction above all else. Your journey to
                timeless beauty begins with a conversation.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </FadeInWhenVisible>
  );
}
