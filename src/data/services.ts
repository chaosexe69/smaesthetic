/* ── Service type ── */

export type ServiceCategory = "Skin" | "Hair" | "Cosmetic";

export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  description: string; // short 1-line for cards
  icon: string; // lucide icon name
  longDescription: string;
  steps: string[]; // "What to Expect" steps
  duration: string;
  priceRange: string;
}

/* ── Seed data ── */

export const SERVICES: Service[] = [
  {
    slug: "hydrafacial",
    title: "HydraFacial",
    category: "Skin",
    description:
      "A multi-step facial treatment that cleanses, exfoliates, extracts, and hydrates for instantly radiant skin.",
    icon: "Droplets",
    longDescription:
      "HydraFacial is a revolutionary non-invasive treatment that delivers instant, visible results with zero downtime. Using patented vortex technology, it cleanses, exfoliates, and extracts impurities while simultaneously infusing the skin with hydrating serums. Suitable for all skin types, HydraFacial addresses fine lines, uneven texture, congested pores, and dullness in a single session.",
    steps: [
      "Cleansing & exfoliation — dead skin cells are gently removed to reveal a fresh layer",
      "Acid peel — a gentle glycolic/salicylic peel loosens debris from pores",
      "Extraction — the vortex suction painlessly removes blackheads and impurities",
      "Hydration — antioxidant and hyaluronic acid serums are infused deep into the skin",
      "Protection — a final application of mineral SPF and moisturiser",
    ],
    duration: "30–45 minutes",
    priceRange: "₹4,500 – ₹7,500",
  },
  {
    slug: "chemical-peels",
    title: "Chemical Peels",
    category: "Skin",
    description:
      "Targeted chemical exfoliation to improve texture, pigmentation, and acne scars with customised peel depths.",
    icon: "FlaskConical",
    longDescription:
      "Chemical peels use medical-grade acid solutions to exfoliate damaged outer layers of skin, stimulating collagen production and cellular renewal. We offer a range of peels from superficial (lunchtime peels) to medium-depth peels, each tailored to your skin type and concerns. Commonly treated concerns include sun damage, melasma, acne scars, fine lines, and uneven tone.",
    steps: [
      "Skin assessment — your practitioner selects the appropriate peel strength and formula",
      "Prepping — the skin is thoroughly cleansed and degreased",
      "Application — the peel solution is applied evenly and left for a precise duration",
      "Neutralisation — the peel is neutralised with a cooling solution",
      "Aftercare — soothing balm and SPF are applied; detailed post-care instructions are provided",
    ],
    duration: "20–40 minutes",
    priceRange: "₹2,500 – ₹6,000",
  },
  {
    slug: "laser-hair-removal",
    title: "Laser Hair Removal",
    category: "Hair",
    description:
      "Permanent hair reduction using advanced diode laser technology safe for all skin types.",
    icon: "Zap",
    longDescription:
      "Our diode laser hair removal system delivers precise wavelengths of light that target melanin in the hair follicle, disabling its ability to regrow. The procedure is quick, relatively painless, and works on all skin tones. Most patients require 6–8 sessions spaced 4–6 weeks apart for optimal, long-lasting results. Common treatment areas include the face, underarms, legs, arms, and bikini line.",
    steps: [
      "Consultation & patch test — skin assessment and a small test patch to check response",
      "Shaving — the treatment area is shaved (do this 24 hours prior)",
      "Cooling — a cooling gel or chilled tip protects the skin during the procedure",
      "Laser pulses — the handpiece delivers rapid pulses; most describe it as a warm snap",
      "Soothing — aloe vera or cooling cream is applied post-treatment",
    ],
    duration: "15–60 minutes (varies by area)",
    priceRange: "₹1,500 – ₹8,000 per session",
  },
  {
    slug: "prp-therapy",
    title: "PRP Therapy",
    category: "Hair",
    description:
      "Platelet-Rich Plasma therapy harnesses your own growth factors to stimulate hair regrowth naturally.",
    icon: "Syringe",
    longDescription:
      "PRP (Platelet-Rich Plasma) therapy is a regenerative treatment that uses your own blood to stimulate hair follicles and promote natural hair growth. A small sample of your blood is processed in a centrifuge to concentrate the platelets and growth factors, which are then injected into the scalp. PRP is especially effective for androgenetic alopecia (pattern baldness) and thinning hair.",
    steps: [
      "Blood draw — a small amount of blood is taken from your arm",
      "Centrifugation — the blood is spun to separate platelet-rich plasma from other components",
      "Numbing — a topical anaesthetic is applied to the scalp",
      "Micro-injections — the PRP is precisely injected into targeted areas of the scalp",
      "Follow-up — sessions are repeated every 4–6 weeks for optimal results",
    ],
    duration: "45–60 minutes",
    priceRange: "₹5,000 – ₹10,000 per session",
  },
  {
    slug: "hair-transplant-consultation",
    title: "Hair Transplant Consultation",
    category: "Hair",
    description:
      "Expert evaluation and customised surgical planning for permanent hair restoration.",
    icon: "Search",
    longDescription:
      "Our hair transplant consultation is a comprehensive evaluation by an experienced surgeon to assess your hair loss pattern, donor hair quality, and candidacy for surgical restoration. We offer both FUE (Follicular Unit Extraction) and FUT (Follicular Unit Transplantation) techniques. The consultation includes a detailed scalp analysis, density mapping, and a personalised treatment plan with realistic expectations.",
    steps: [
      "Medical history review — discussion of hair loss timeline, family history, and medical factors",
      "Scalp examination — assessment of donor and recipient areas using a densitometer",
      "Photography — standardised images are taken for planning and comparison",
      "Treatment discussion — review of FUE vs FUT options, expected yield, and timeline",
      "Cost & scheduling — transparent pricing, session count estimate, and booking",
    ],
    duration: "60–90 minutes",
    priceRange: "Free consultation / Surgery from ₹40,000",
  },
  {
    slug: "anti-aging-treatments",
    title: "Anti-Aging Treatments",
    category: "Cosmetic",
    description:
      "A range of non-surgical treatments including dermal fillers, Botox, and thread lifts to restore a youthful appearance.",
    icon: "Clock",
    longDescription:
      "Our anti-aging treatments combine the latest advances in aesthetic medicine to help you look as young as you feel. From neuromodulators (Botox / Dysport) that soften dynamic wrinkles, to dermal fillers that restore lost volume and contour the face, we offer a comprehensive suite of non-surgical rejuvenation options. Thread lifts provide a subtle lift without the downtime of surgery.",
    steps: [
      "Consultation — facial assessment, discussion of concerns, and goal setting",
      "Treatment planning — selection of appropriate products and injection points",
      "Preparation — cleansing and optional topical numbing",
      "Injection — precise delivery using fine needles or cannulas for minimal discomfort",
      "Post-treatment review — ice application, aftercare advice, and follow-up scheduling",
    ],
    duration: "30–60 minutes",
    priceRange: "₹8,000 – ₹25,000 per area",
  },
  {
    slug: "acne-scar-treatment",
    title: "Acne Scar Treatment",
    category: "Skin",
    description:
      "Combination therapies including microneedling, subcision, and fractional lasers to reduce acne scarring.",
    icon: "Shield",
    longDescription:
      "Acne scars can be deeply distressing, but modern aesthetic medicine offers powerful solutions. We use a multi-modal approach combining microneedling (with or without PRP), subcision (for rolling scars), fractional CO₂ laser resurfacing, and sometimes chemical peels. A personalised protocol is designed based on your scar type, severity, and skin tone.",
    steps: [
      "Skin assessment — scar type classification (ice-pick, boxcar, rolling) and severity grading",
      "Protocol design — a combination of treatments is planned, typically 3–6 sessions",
      "Treatment session — the chosen modality is performed (e.g. microneedling + PRP)",
      "Recovery — downtime varies by treatment; detailed aftercare instructions are provided",
      "Progress review — photos are compared and the protocol is adjusted as needed",
    ],
    duration: "30–60 minutes per session",
    priceRange: "₹3,500 – ₹15,000 per session",
  },
  {
    slug: "skin-brightening",
    title: "Skin Brightening",
    category: "Skin",
    description:
      "Advanced brightening protocols using glutathione, vitamin C, and laser toning for an even, luminous complexion.",
    icon: "Sparkles",
    longDescription:
      "Our skin brightening treatments target pigmentation, dullness, and uneven skin tone using a combination of topical agents, chemical peels, and laser toning. We offer intravenous glutathione therapy for systemic brightening, vitamin C iontophoresis, and Q-switched Nd:YAG laser toning. Each protocol is customised to your skin type and desired level of brightness.",
    steps: [
      "Skin analysis — assessment of pigmentation, melanin index, and sensitivity",
      "Custom protocol — a tailored plan combining in-clinic treatments and home care",
      "In-clinic session — the chosen brightening treatment is performed (e.g. laser toning or IV drip)",
      "Post-care — strict sun protection and brightening maintenance products",
      "Review — periodic assessment and protocol adjustment",
    ],
    duration: "30–60 minutes per session",
    priceRange: "₹3,000 – ₹12,000 per session",
  },
];

/* ── Helpers ── */

export const CATEGORIES: { label: string; value: ServiceCategory | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Skin", value: "Skin" },
  { label: "Hair", value: "Hair" },
  { label: "Cosmetic", value: "Cosmetic" },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
