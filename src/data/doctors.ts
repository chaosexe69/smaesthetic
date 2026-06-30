/* ── Doctor type ── */

export interface Doctor {
  slug: string;
  name: string;
  title: string;
  specialty: string;
  photo: string;
  bio: string;
  qualifications: string[];
  specialties: string[];
  experience: string;
}

/* ── Seed data ── */

export const DOCTORS: Doctor[] = [
  {
    slug: "sarah-mehta",
    name: "Dr. Sarah Mehta",
    title: "MD, Dermatology",
    specialty: "Skin & Aesthetic Dermatology",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop&crop=face",
    bio: "Dr. Sarah Mehta is a board-certified dermatologist with over 12 years of experience in medical and aesthetic dermatology. She specialises in advanced skin rejuvenation, scar revision, and pigmentary disorders, combining evidence-based medicine with an artistic eye for natural-looking results.",
    qualifications: [
      "MD – Dermatology, Venereology & Leprosy, AIIMS New Delhi",
      "MBBS – Government Medical College, Srinagar",
      "Fellowship in Aesthetic Dermatology, Mumbai",
      "International Fellowship in Lasers & Dermatologic Surgery, Bangkok",
    ],
    specialties: [
      "Facial Rejuvenation",
      "Laser Skin Resurfacing",
      "Acne Scar Treatment",
      "Chemical Peels",
      "PRP Therapy",
      "Melasma & Pigmentation",
    ],
    experience: "12+ Years",
  },
  {
    slug: "arjun-kapoor",
    name: "Dr. Arjun Kapoor",
    title: "MBBS, MS – Plastic Surgery",
    specialty: "Hair Restoration & Cosmetic Surgery",
    photo:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop&crop=face",
    bio: "Dr. Arjun Kapoor is a skilled plastic and reconstructive surgeon with a special focus on hair restoration and facial aesthetics. He has performed over 1,500 hair transplant procedures and is known for his meticulous FUE technique and natural-looking hairlines.",
    qualifications: [
      "MS – Plastic Surgery, PGIMER Chandigarh",
      "MBBS – SKIMS Medical College, Srinagar",
      "Advanced Training in Hair Restoration, ISHRS",
      "Fellowship in Facial Aesthetics, Seoul",
    ],
    specialties: [
      "FUE Hair Transplantation",
      "FUT Hair Transplantation",
      "Brow Lift",
      "Facial Fat Grafting",
      "Scar Revision",
      "Male Aesthetic Surgery",
    ],
    experience: "15+ Years",
  },
  {
    slug: "priya-sharma",
    name: "Dr. Priya Sharma",
    title: "MD, Aesthetic Medicine",
    specialty: "Non-Surgical Aesthetics",
    photo:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop&crop=face",
    bio: "Dr. Priya Sharma is a dedicated aesthetic physician with a passion for non-surgical rejuvenation. She believes in a holistic approach to beauty — treating each patient as a whole, not just a concern. Her gentle technique and attention to detail have made her one of the most sought-after practitioners in Srinagar.",
    qualifications: [
      "MD – Aesthetic Medicine, American Academy of Aesthetic Medicine",
      "MBBS – Sher-i-Kashmir Institute of Medical Sciences",
      "Certified Botox & Filler Injector, Allergan Medical Institute",
      "Diploma in Clinical Cosmetology, CTHP",
    ],
    specialties: [
      "Botox & Dysport",
      "Dermal Fillers",
      "Thread Lifts",
      "Skin Brightening",
      "HydraFacial",
      "Anti-Aging Protocols",
    ],
    experience: "8+ Years",
  },
  {
    slug: "vikram-singh",
    name: "Dr. Vikram Singh",
    title: "MCh, Craniofacial Surgery",
    specialty: "Cosmetic & Reconstructive Surgery",
    photo:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2070&auto=format&fit=crop&crop=face",
    bio: "Dr. Vikram Singh is a leading craniofacial and cosmetic surgeon with a reputation for precision and artistry. His extensive training in reconstructive surgery gives him a unique anatomical perspective that translates into exceptional cosmetic outcomes. He is passionate about helping patients regain confidence through transformative procedures.",
    qualifications: [
      "MCh – Craniofacial Surgery, SGPGI Lucknow",
      "MS – General Surgery, AIIMS New Delhi",
      "MBBS – Armed Forces Medical College, Pune",
      "Fellow, International Society of Aesthetic Plastic Surgery",
    ],
    specialties: [
      "Rhinoplasty",
      "Facelift & Neck Lift",
      "Blepharoplasty (Eyelid Surgery)",
      "Otoplasty",
      "Liposuction & Body Contouring",
      "Scar Revision Surgery",
    ],
    experience: "18+ Years",
  },
  {
    slug: "ananya-patel",
    name: "Dr. Ananya Patel",
    title: "MBBS, DNB – Dermatology",
    specialty: "Clinical & Paediatric Dermatology",
    photo:
      "https://images.unsplash.com/photo-1651008376830-2f5d67863851?q=80&w=2070&auto=format&fit=crop&crop=face",
    bio: "Dr. Ananya Patel brings warmth and expertise to every consultation. With a background in clinical dermatology, she excels at diagnosing and treating complex skin conditions while also offering a full range of aesthetic services. Her patients appreciate her thorough explanations, honest advice, and compassionate care.",
    qualifications: [
      "DNB – Dermatology, National Board of Examinations",
      "MBBS – Lady Hardinge Medical College, New Delhi",
      "Fellowship in Paediatric Dermatology, UK",
      "Advanced Certificate in Trichology, IAT",
    ],
    specialties: [
      "Medical Dermatology",
      "Paediatric Dermatology",
      "Hair & Scalp Disorders",
      "Laser Hair Removal",
      "Vitiligo Treatment",
      "Psoriasis Management",
    ],
    experience: "10+ Years",
  },
];

/* ── Helpers ── */

export function getDoctorBySlug(slug: string): Doctor | undefined {
  return DOCTORS.find((d) => d.slug === slug);
}
