export interface Testimonial {
  name: string;
  treatment: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Nair",
    treatment: "HydraFacial",
    quote:
      "I've never felt more comfortable at a clinic. The HydraFacial was incredibly relaxing and my skin has never looked better. The team explained every step and made sure I was at ease throughout.",
    rating: 5,
  },
  {
    name: "Aisha Mir",
    treatment: "Laser Hair Reduction",
    quote:
      "After six sessions, I'm amazed at the results. The laser hair reduction was virtually painless and the staff were so professional. I wish I'd done this years ago!",
    rating: 5,
  },
  {
    name: "Rohan Khanna",
    treatment: "Acne Scar Treatment",
    quote:
      "I was self-conscious about my acne scars for years. The microneedling treatments at SM Aesthetic have made a visible difference. My confidence is back and I can't thank the team enough.",
    rating: 5,
  },
  {
    name: "Meera Joshi",
    treatment: "Anti-Aging Consultation",
    quote:
      "Dr. Kapoor took the time to understand my concerns and designed a completely personalized plan. The results are subtle yet transformative — exactly what I wanted. Highly recommended!",
    rating: 5,
  },
  {
    name: "Ankit Sharma",
    treatment: "PRP Therapy",
    quote:
      "The PRP therapy for hair restoration has exceeded my expectations. The clinic is spotless, the staff is welcoming, and the results speak for themselves. Already planning my next session.",
    rating: 5,
  },
  {
    name: "Sana Bhat",
    treatment: "Chemical Peel",
    quote:
      "My skin was dull and tired-looking before the chemical peel. Now it's glowing! The recovery was smoother than I expected thanks to the detailed aftercare guidance. Truly world-class service.",
    rating: 5,
  },
];
