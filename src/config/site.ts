export const siteConfig = {
  name: "HighwayHelp",
  fullName: "HighwayHelp — 24×7 Pan-India Roadside Assistance & Highway Towing",
  shortTagline: "24×7 Pan-India Roadside Assistance & Emergency Towing",
  heroBadge: "AVAILABLE 24×7 · 365 DAYS · PAN-INDIA HIGHWAYS & CITIES",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.highwayhelp.in",
  phoneDisplay: "+91 76689 66708",
  phoneCompact: "76689-66708",
  phoneHref: "tel:+917668966708",
  whatsappNumber: "917668966708",
  email: "support@highwayhelp.in",
  googleRating: "4.9",
  reviewCount: "1,480+",
  avgResponseTime: "15–25 Minutes",
  heroResponseHighlight: "15 minutes",
  headquarters: {
    streetAddress: "National Highway Dispatch Hub, NH-48 Service Corridor, Sector 18",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122015",
    addressCountry: "IN",
    display: "Pan-India 24×7 Control Room — Delhi NCR & National Highways",
  },
  stats: [
    { value: "50,000+", label: "Successful Rescues" },
    { value: "15 Min", label: "Avg. Dispatch ETA" },
    { value: "1,200+", label: "GPS Tow & RSA Units" },
    { value: "500+", label: "Cities & Highways" },
  ],
  social: {
    github: "https://github.com/highwayhelpsupport-sys/Highway",
  },
  getWhatsAppUrl: (message?: string) => {
    const text =
      message ||
      "Hi HighwayHelp, I need urgent 24x7 roadside assistance. Please dispatch the nearest technician/tow truck to my location.";
    return `https://wa.me/917668966708?text=${encodeURIComponent(text)}`;
  },
} as const;
