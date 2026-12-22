/**
 * ONE FILE PER CLIENT. Everything clinic-specific on the site reads from here.
 * Items marked `sample: true` show a "Sample" tag in demo mode and disappear when demoMode is false.
 * Replace them with real data and remove the flag.
 */
export type Care = "private" | "nhs" | "mixed";
export type Nation = "England" | "Scotland" | "Wales" | "Northern Ireland";
export type Member = {
  id: string; name: string; role: string; qualification: string; countryQualified: string;
  gdcNumber: string; specialistList?: string; photo?: string; bio: string; sample?: boolean;
};
export type Fee = { id: string; category: string; treatment: string; from: number; note?: string; sample?: boolean };
export type Plan = { plan: string; monthly: number; includes: string[]; excludes: string[]; sample?: boolean };
export type Review = { quote: string; name: string; source: string; url: string; sample?: boolean };
export type Area = { slug: string; name: string; intro: string; directions: string; parking: string; transport: string; sample?: boolean };
export type Case = { title: string; before: string; after: string; note: string };

export const clinic = {
  demoMode: true,
  name: "Alder & Vale Dental",
  legalName: "Sample Company Ltd",
  companyNumber: "00000000",
  // Header logo: any wide, square or stacked file. Set light/dark to "" to use the icon and clinic name as text.
  logo: { light: "/brand/logo-light.svg", dark: "/brand/logo-dark.svg", icon: "/brand/icon.svg" },
  care: "mixed" as Care,
  nhsPlacesOpen: false,
  acceptingNewPatients: true,
  nation: "England" as Nation,
  regulatorUrl: "", // the clinic's own CQC / HIS / HIW / RQIA listing
  city: "Manchester",
  areaServed: ["Manchester city centre", "Salford", "Didsbury", "Chorlton", "Sale"],
  address: { line1: "12 Sample Street", city: "Manchester", postcode: "M3 0XX", country: "GB" },
  geo: { lat: 53.48, lng: -2.25 },
  phoneDisplay: "0161 496 0123",
  phoneE164: "+441614960123",
  whatsappE164: "447700900123",
  email: "hello@example.co.uk",
  hours: [
    { days: "Monday to Thursday", open: "08:30", close: "17:30" },
    { days: "Friday", open: "08:30", close: "16:30" },
    { days: "Saturday", open: "09:00", close: "13:00" },
    { days: "Sunday", closed: true },
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  replyTime: "We reply within one working day",
  visit: {
    parking: "Pay and display bays on the street, and a public car park about 0.2 miles away.",
    transport: "Around 10 minutes on foot from the nearest city centre rail station, with bus stops close by.",
    access: "Step-free entrance and a ground-floor treatment room. Tell us what would help and we will have it ready.",
  },
  services: { sedation: true, facialAesthetics: false },
  team: [
    { id: "principal", name: "Eleanor Marsh", role: "Principal Dentist", qualification: "BDS", countryQualified: "United Kingdom", gdcNumber: "sample", bio: "Leads the practice and sees patients of all ages for general, restorative and cosmetic care, with an interest in helping people who feel anxious.", sample: true },
    { id: "implant", name: "Daniel Osei", role: "Implant Dentist", qualification: "BDS, PgDip Implant Dentistry", countryQualified: "United Kingdom", gdcNumber: "sample", bio: "Plans and places dental implants, with an interest in oral surgery and in replacing missing teeth.", sample: true },
    { id: "associate", name: "Priya Raman", role: "Associate Dentist", qualification: "BDS", countryQualified: "United Kingdom", gdcNumber: "sample", bio: "Provides general dentistry and teeth straightening, with an interest in clear aligners and composite bonding.", sample: true },
    { id: "hygienist", name: "Tom Hallworth", role: "Dental Hygienist", qualification: "DipHE Dental Hygiene", countryQualified: "United Kingdom", gdcNumber: "sample", bio: "Looks after gum health and prevention, and gives practical advice that fits into a normal day.", sample: true },
  ] as Member[],
  fees: [
    { id: "exam", category: "General and preventive", treatment: "New patient examination", from: 65, note: "X-rays quoted separately if needed", sample: true },
    { id: "hygiene", category: "General and preventive", treatment: "Hygiene visit", from: 75, sample: true },
    { id: "filling", category: "General and preventive", treatment: "White filling", from: 140, note: "Depends on size and position", sample: true },
    { id: "rootcanal", category: "General and preventive", treatment: "Root canal treatment", from: 395, note: "Front teeth usually cost less than molars", sample: true },
    { id: "bonding", category: "Cosmetic", treatment: "Composite bonding, per tooth", from: 250, sample: true },
    { id: "whitening", category: "Cosmetic", treatment: "Teeth whitening", from: 350, note: "Over-18s, after assessment", sample: true },
    { id: "aligners", category: "Straightening", treatment: "Clear aligners", from: 2400, note: "Depends on complexity", sample: true },
    { id: "implant", category: "Implants and surgery", treatment: "Single dental implant", from: 2500, note: "Bone grafting quoted separately", sample: true },
    { id: "crown", category: "Replace and restore", treatment: "Crown", from: 750, sample: true },
    { id: "emergency", category: "Urgent care", treatment: "Emergency appointment", from: 85, note: "Further treatment quoted first", sample: true },
  ] as Fee[],
  membership: [
    { plan: "Essential", monthly: 16.95, includes: ["2 examinations a year", "2 hygiene visits a year", "10% off treatment"], excludes: ["Laboratory work beyond the discount", "Treatment by outside providers"], sample: true },
    { plan: "Complete", monthly: 24.95, includes: ["2 examinations a year", "4 hygiene visits a year", "15% off treatment"], excludes: ["Laboratory work beyond the discount", "Treatment by outside providers"], sample: true },
  ] as Plan[],
  finance: { enabled: false, lenderDisclosure: "" },
  // Patient charges in England. Check nhs.uk each April.
  nhsCharges: {
    effectiveFrom: "2026-04-01",
    url: "https://www.nhs.uk/nhs-services/dentists/how-much-nhs-dental-treatment-costs/",
    bands: [
      { band: "Band 1", price: 27.9, covers: "Examination, diagnosis and advice, with X-rays, a scale and polish or preventive care if clinically needed." },
      { band: "Band 2", price: 76.6, covers: "Everything in Band 1, plus treatment such as fillings, root canal treatment and extractions." },
      { band: "Band 3", price: 332.1, covers: "Everything in Bands 1 and 2, plus crowns, dentures, bridges and other laboratory work." },
      { band: "Unscheduled care", price: 27.9, covers: "Assessment and treatment of an urgent dental problem." },
    ],
  },
  // Genuine reviews only, with a link to the source.
  reviews: [
    { quote: "Placeholder text. A genuine review about a first visit will appear here, with a link to where it was published.", name: "Patient name", source: "Review site", url: "", sample: true },
    { quote: "Placeholder text. A genuine review about how treatment and costs were explained will appear here.", name: "Patient name", source: "Review site", url: "", sample: true },
    { quote: "Placeholder text. A genuine review from a nervous patient will appear here.", name: "Patient name", source: "Review site", url: "", sample: true },
    { quote: "Placeholder text. A genuine review about family appointments will appear here.", name: "Patient name", source: "Review site", url: "", sample: true },
  ] as Review[],
  // Genuine, unedited and consented cases only. The gallery stays hidden while this is empty.
  cases: [] as Case[],
  // Only places the clinic truly serves. Every entry needs its own directions.
  areas: [
    { slug: "salford", name: "Salford", intro: "Salford sits just across the River Irwell, so for many people we are closer than the other side of their own city. Patients often fit a check-up around work at the quays or lectures at the university.", directions: "From Chapel Street, cross the Irwell and continue on foot into the city centre. The walk from Salford Central station is mostly flat.", parking: "If you are driving, a city centre car park is usually simpler than looking for a street bay. Allow ten extra minutes on match days.", transport: "Salford Central is one short stop or a riverside walk away. Buses along Chapel Street also run into the centre throughout the day.", sample: true },
    { slug: "didsbury", name: "Didsbury", intro: "From Didsbury the practice is a straightforward run north, roughly five miles door to door. Families often book siblings back to back on a Saturday morning so that the journey is made once.", directions: "Follow Wilmslow Road north through Withington and Rusholme, or use Princess Road if you prefer the wider route.", parking: "Saturday mornings are the easiest time to park nearby. On weekdays, leaving the car at a tram stop avoids the busiest roads.", transport: "Metrolink trams run from Didsbury Village and East Didsbury to the city centre. Frequent buses use the Wilmslow Road corridor.", sample: true },
  ] as Area[],
  social: { instagram: "", facebook: "", google: "" },
  // tone: accent for light backgrounds. accent: accent for dark backgrounds.
  theme: { ink: "#0C1C24", pine: "#0F4351", mist: "#EBF2F4", paper: "#FFFFFF", accent: "#93D8D6", tone: "#0E7381" },
  lastUpdated: "2026-12-22",
};
