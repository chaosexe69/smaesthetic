/* ── Gallery Image ── */

export interface GalleryImage {
  src: string;
  alt: string;
  /** Display category for filtering */
  category: string;
  /** Optional column span (default: 1) */
  span?: 1 | 2;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop",
    alt: "Modern clinic treatment room",
    category: "Clinic",
  },
  {
    src: "https://images.unsplash.com/photo-1581595219315-a187dd40c322?q=80&w=2070&auto=format&fit=crop",
    alt: "Aesthetic consultation",
    category: "Consultation",
  },
  {
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
    alt: "Laser treatment session",
    category: "Treatments",
  },
  {
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    alt: "Clinic reception and waiting area",
    category: "Clinic",
    span: 2,
  },
  {
    src: "https://images.unsplash.com/photo-1592329354093-6aa2785f3f8a?q=80&w=2071&auto=format&fit=crop",
    alt: "Hydrafacial treatment in progress",
    category: "Treatments",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
    alt: "Doctor and patient consultation",
    category: "Consultation",
  },
  {
    src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=2091&auto=format&fit=crop",
    alt: "Advanced aesthetic equipment",
    category: "Clinic",
    span: 2,
  },
  {
    src: "https://images.unsplash.com/photo-1612267165524-39da9dabd313?q=80&w=2070&auto=format&fit=crop",
    alt: "Skin analysis technology",
    category: "Treatments",
  },
  {
    src: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=2070&auto=format&fit=crop",
    alt: "Relaxing treatment room ambiance",
    category: "Clinic",
  },
];

/* ── Before & After ── */

export interface BeforeAfter {
  id: string;
  beforeImage: string;
  afterImage: string;
  title: string;
  category: string;
}

export const BEFORE_AFTER_DATA: BeforeAfter[] = [
  {
    id: "hydrafacial-glow",
    beforeImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1608058542284-5b48a3ea60e2?q=80&w=2070&auto=format&fit=crop",
    title: "HydraFacial – Brightening Treatment",
    category: "Skin",
  },
  {
    id: "acne-scar-reduction",
    beforeImage: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1597225244660-1cd128c4dc55?q=80&w=2070&auto=format&fit=crop",
    title: "Acne Scar – Microneedling Results",
    category: "Skin",
  },
  {
    id: "laser-hair-removal",
    beforeImage: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
    title: "Laser Hair Reduction – 6 Sessions",
    category: "Hair",
  },
];
