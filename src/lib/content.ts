export const services = [
  {
    slug: "landscaping",
    title: "Landscaping & Bed Design",
    summary:
      "Bed layout, plant placement, and tidy landscape refreshes for West Orange County homes.",
    details:
      "Sample offering for this demonstration: front and side yard bed design, plant grouping, edging, and landscape cleanup. Confirm the actual service list with the owner.",
    image: "/images/service-landscaping.webp",
    alt: "Illustrative front-yard landscape beds with shrubs and mulch",
  },
  {
    slug: "irrigation",
    title: "Irrigation Install & Repair",
    summary:
      "Sprinkler coverage, drip lines, and irrigation troubleshooting for lawns and beds.",
    details:
      "Sample offering for this demonstration: irrigation installation, head adjustments, and repair visits. Confirm the actual service list with the owner.",
    image: "/images/service-irrigation.webp",
    alt: "Illustrative lawn sprinklers watering a residential yard",
  },
  {
    slug: "trees",
    title: "Tree Trimming & Care",
    summary:
      "Canopy cleanup, palm care, and tree work that keeps yards open and orderly.",
    details:
      "Sample offering for this demonstration: trimming, palm care, and debris cleanup after tree work. Confirm the actual service list with the owner.",
    image: "/images/service-trees.webp",
    alt: "Illustrative palm trees along a landscaped residential street",
  },
  {
    slug: "pavers",
    title: "Paver Patios & Walkways",
    summary:
      "Paver patios, entry walks, and outdoor surfaces that connect the house to the yard.",
    details:
      "Sample offering for this demonstration: paver patios, walkways, and related hardscape layout. Confirm the actual service list with the owner.",
    image: "/images/service-pavers.webp",
    alt: "Illustrative paver patio beside a Florida home",
  },
  {
    slug: "sod",
    title: "Sod Installation",
    summary:
      "New sod for worn lawns, with attention to grade, edges, and a clean finish.",
    details:
      "Sample offering for this demonstration: sod installation and lawn replacement. Confirm the actual service list with the owner.",
    image: "/images/service-sod.webp",
    alt: "Illustrative freshly installed green sod lawn",
  },
  {
    slug: "mulch",
    title: "Mulch & Rock",
    summary:
      "Mulch and decorative rock to finish beds, reduce weeds, and sharpen curb appeal.",
    details:
      "Sample offering for this demonstration: mulch refresh, rock beds, and bed edging. Confirm the actual service list with the owner.",
    image: "/images/service-mulch.webp",
    alt: "Illustrative mulch and river rock landscape beds",
  },
] as const;

export const galleryFilters = [
  "All",
  "Landscaping",
  "Irrigation",
  "Trees",
  "Pavers",
  "Sod & Mulch",
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];

export const galleryItems = [
  {
    src: "/images/gallery-01.webp",
    alt: "Curved landscape bed with ornamental grasses and lawn",
    title: "Curved bed and lawn edge",
    category: "Landscaping",
  },
  {
    src: "/images/gallery-02.webp",
    alt: "Shaded tropical garden with ferns and palms",
    title: "Tropical shade garden",
    category: "Landscaping",
  },
  {
    src: "/images/gallery-03.webp",
    alt: "Residential lawn sprinklers running at sunset",
    title: "Lawn irrigation coverage",
    category: "Irrigation",
  },
  {
    src: "/images/gallery-04.webp",
    alt: "Drip irrigation line watering a mulched bed",
    title: "Drip line in a planting bed",
    category: "Irrigation",
  },
  {
    src: "/images/gallery-05.webp",
    alt: "Palm trees lining a neighborhood street",
    title: "Palm canopy along the street",
    category: "Trees",
  },
  {
    src: "/images/gallery-06.webp",
    alt: "Trimmed hedges and shaped shrubs at a home entry",
    title: "Trimmed hedges and entry shrubs",
    category: "Trees",
  },
  {
    src: "/images/gallery-07.webp",
    alt: "Paver walkway leading to a front door",
    title: "Paver entry walkway",
    category: "Pavers",
  },
  {
    src: "/images/gallery-08.webp",
    alt: "Paver patio with outdoor seating",
    title: "Backyard paver patio",
    category: "Pavers",
  },
  {
    src: "/images/gallery-09.webp",
    alt: "Wide freshly sodded backyard lawn",
    title: "Fresh sod lawn",
    category: "Sod & Mulch",
  },
  {
    src: "/images/gallery-10.webp",
    alt: "Dark mulch bed with young shrubs",
    title: "Mulched foundation bed",
    category: "Sod & Mulch",
  },
  {
    src: "/images/gallery-11.webp",
    alt: "Flagstone walkway beside lawn and flowering beds",
    title: "Stone walk and planted border",
    category: "Pavers",
  },
  {
    src: "/images/gallery-12.webp",
    alt: "White river rock and mulch beside a lawn",
    title: "River rock and mulch edge",
    category: "Sod & Mulch",
  },
] as const;

export const faqs = [
  {
    question: "How do I request an estimate?",
    answer:
      "Use the estimate form on this demonstration site, or call (321) 310-4533. The form does not send a request. Real visitors should call the number above.",
  },
  {
    question: "Which services are listed here?",
    answer:
      "This page shows a sample service list: landscaping and bed design, irrigation, tree trimming and care, paver patios and walkways, sod installation, and mulch and rock. Confirm the live offering with the owner.",
  },
  {
    question: "What area does this demonstration cover?",
    answer:
      "The sample service area is Winter Garden, Windermere, Ocoee, Oakland, Horizon West, Clermont, and West Orange County. Confirm coverage with the owner.",
  },
  {
    question: "Are the hours on this site final?",
    answer:
      "No. Hours shown on this demonstration are sample hours and should be confirmed with the owner. Call (321) 310-4533 for current availability.",
  },
  {
    question: "Does this website collect form submissions?",
    answer:
      "No. Every form on this demonstration stays in the browser. Nothing is posted to a server. Call (321) 310-4533 to reach Cypress Outdoor Services Inc.",
  },
] as const;

export const reviewThemes = [
  {
    title: "Reliable Scheduling",
    body: "Placeholder theme for public feedback about appointment timing and follow-through. Replace with a real public review excerpt only with owner permission.",
  },
  {
    title: "Clean Job Sites",
    body: "Placeholder theme for public feedback about tidy work areas after outdoor projects. Replace with a real public review excerpt only with owner permission.",
  },
  {
    title: "Responsive Communication",
    body: "Placeholder theme for public feedback about calls, updates, and replies. Replace with a real public review excerpt only with owner permission.",
  },
  {
    title: "Quality Workmanship",
    body: "Placeholder theme for public feedback about finished landscape, irrigation, tree, paver, sod, and mulch work. Replace with a real public review excerpt only with owner permission.",
  },
] as const;
