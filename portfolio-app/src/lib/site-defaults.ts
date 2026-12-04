// Business-wide defaults in one place. Safe to import from client components.

/** Public contact number — used everywhere when Admin → Settings is empty. */
export const DEFAULT_PHONE = "+91 89391 52556";

/** The old placeholder; if it's still saved in the database it is ignored. */
export const PLACEHOLDER_PHONES = ["+91 98765 43210", "+1 (555) 019-2831", "+15550192831"];

/** "What do you need?" options on every enquiry form. */
export const PROJECT_TYPES = [
  { value: "Business Website", label: "Business Website" },
  { value: "Website + Ads", label: "Website + Google / Meta Ads (get leads)" },
  { value: "Online Store", label: "Online Store (E-commerce)" },
  { value: "Booking System", label: "Appointment / Booking System" },
  { value: "Custom Software", label: "Custom Software (CRM, Billing, Inventory)" },
  { value: "Website Redesign", label: "Redesign My Existing Website" },
  { value: "Other", label: "Other / Not Sure" },
] as const;

export const BUDGET_RANGES = [
  "Not sure yet",
  "Under ₹15,000",
  "₹15,000 – ₹30,000",
  "₹30,000 – ₹60,000",
  "₹60,000 – ₹1,50,000",
  "Above ₹1,50,000",
] as const;

/**
 * Website packages shown on landing pages. Change prices/features here — every page updates.
 * Ad spend is always paid by the client directly to Google/Meta, never included in these prices.
 */
export const PACKAGES = [
  {
    id: "starter",
    name: "Starter Website",
    price: "₹14,999",
    note: "one-time",
    timeline: "Live in 7 days",
    bestFor: "New businesses that need to be found online",
    features: [
      "Up to 5 pages, mobile-friendly design",
      "WhatsApp chat & click-to-call buttons",
      "Enquiry form sent to your WhatsApp / email",
      "Google Maps location & business hours",
      "Basic Google SEO setup",
      "Domain & hosting setup (domain billed at cost)",
    ],
  },
  {
    id: "business",
    name: "Business Website",
    price: "₹29,999",
    note: "one-time",
    timeline: "Live in 10–14 days",
    bestFor: "Established businesses that want more enquiries",
    featured: true,
    features: [
      "Everything in Starter, up to 10 pages",
      "Edit your own text, photos & offers (admin panel)",
      "Services, gallery & customer reviews sections",
      "Google Business Profile setup & optimisation",
      "Google Analytics + enquiry tracking",
      "Speed-optimised (loads in under 2 seconds)",
    ],
  },
  {
    id: "growth",
    name: "Website + Leads",
    price: "₹49,999",
    note: "one-time + ad budget",
    timeline: "Live in 14–21 days",
    bestFor: "Businesses ready to run Google / Meta ads",
    features: [
      "Everything in Business Website",
      "Dedicated ad landing page built to convert",
      "Google Ads or Meta Ads campaign setup",
      "Conversion tracking (form, call & WhatsApp)",
      "First month of ad management included",
      "Weekly lead & cost report on WhatsApp",
    ],
  },
] as const;

export const CARE_PLAN = {
  name: "Care Plan",
  price: "₹1,499/month",
  features: ["Hosting & uptime monitoring", "Monthly backups & security updates", "Small text/photo changes"],
};
