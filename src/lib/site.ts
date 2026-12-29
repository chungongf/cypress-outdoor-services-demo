export const site = {
  name: "Cypress Outdoor Services Inc",
  shortName: "Cypress Outdoor Services",
  phoneDisplay: "(321) 310-4533",
  phoneHref: "tel:+13213104533",
  email: "cypressoutdoorservices@hotmail.com",
  emailHref: "mailto:cypressoutdoorservices@hotmail.com",
  addressLine: "733 S Woodland St",
  cityLine: "Winter Garden, FL 34787",
  fullAddress: "733 S Woodland St, Winter Garden, FL 34787",
  ratingBadge: "4.9 ★ • 54 Google Reviews",
  googleReviewsUrl:
    "https://www.google.com/search?q=Cypress+Outdoor+Services+Inc+Winter+Garden+FL+reviews",
  mapEmbedUrl:
    "https://www.google.com/maps?q=733+S+Woodland+St,+Winter+Garden,+FL+34787&z=15&output=embed",
  demoBanner:
    "Independent Website Demonstration Concept — Prepared for Cypress Outdoor Services Inc (Winter Garden, FL) • Not an official or live business website",
  footerDisclaimer:
    "This is an independent demonstration concept and is not affiliated with or endorsed by Cypress Outdoor Services Inc. Sample services, hours, service areas, and imagery are placeholders to confirm with the owner.",
  serviceAreaNote: "Service area to be confirmed with owner",
  serviceAreas: [
    "Winter Garden",
    "Windermere",
    "Ocoee",
    "Oakland",
    "Horizon West",
    "Clermont",
    "West Orange County",
  ],
  sampleHours: [
    { day: "Monday – Friday", hours: "8:00 AM – 5:00 PM" },
    { day: "Saturday", hours: "8:00 AM – 12:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/about/", label: "About" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/estimate/", label: "Estimate" },
] as const;

export const serviceOptions = [
  "Landscaping & Bed Design",
  "Irrigation Install & Repair",
  "Tree Trimming & Care",
  "Paver Patios & Walkways",
  "Sod Installation",
  "Mulch & Rock",
  "Not sure / Other",
] as const;
