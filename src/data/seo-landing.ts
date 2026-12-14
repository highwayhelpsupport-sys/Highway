export interface SeoLandingPage {
  slug: string;
  keywordLabel: string;
  h1: string;
  eyebrow: string;
  intro: string;
  etaBadge: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  relatedServiceSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "emergency-car-mechanic-in-15-minutes",
    keywordLabel: "Emergency Car Mechanic in 15 Minutes",
    h1: "Emergency Car Mechanic in 15 Minutes — 24×7 On-Site Car Repair",
    eyebrow: "RAPID 15-MIN ON-SITE RESPONSE",
    intro:
      "Car stopped suddenly on the road, highway, or office basement? HighwayHelp dispatches certified mobile car mechanics with OBD-II scanners, battery boosters, hydraulic jacks, and emergency spares within 15 minutes across major cities & Indian National Highways.",
    etaBadge: "15-Minute Rapid Dispatch",
    seoTitle:
      "Emergency Car Mechanic in 15 Minutes | 24×7 On-Site Car Repair — HighwayHelp",
    seoDescription:
      "Need an emergency car mechanic in 15 minutes? 24×7 on-site car repair for battery, overheating, electrical, starter, tyre & towing across India. Call +91 76689 66708.",
    seoKeywords: [
      "emergency car mechanic in 15 minutes",
      "24x7 on site car repair",
      "instant car mechanic near me",
      "fast mobile mechanic india",
    ],
    sections: [
      {
        heading: "What Our 15-Minute Emergency Mechanic Can Fix On the Spot",
        body: "Over 70% of sudden roadside car breakdowns do not require expensive towing when handled by a skilled multi-brand technician on site.",
        bullets: [
          "Dead car battery jump-start, terminal cleaning & doorstep battery replacement",
          "Engine overheating inspection, hose clamps & emergency coolant refill",
          "OBD-II ECU error scanning, blown fuses, starter & alternator troubleshooting",
          "Flat tyre tubeless puncture plugging & hydraulic spare stepney mounting",
          "Emergency petrol/diesel fuel delivery & diesel air-lock bleeding",
          "Damage-free car key lockout unlocking without scratching paint",
        ],
      },
      {
        heading: "Seamless Flatbed Escalation If Workshop Repair Is Needed",
        body: "If diagnostics reveal a major mechanical issue like clutch burnout, transmission failure, or timing belt snap, our mechanic immediately summons a HighwayHelp zero-damage flatbed tow truck so you are never left stranded.",
      },
    ],
    relatedServiceSlugs: [
      "on-spot-car-mechanic",
      "battery-jump-start",
      "car-towing-service",
      "flat-tyre-puncture-repair",
    ],
    faqs: [
      {
        question: "Do you really send a car mechanic 24×7 including midnight?",
        answer:
          "Yes! Our mobile mechanics and tow trucks operate 24 hours a day, 365 days a year—including late nights, Sundays, and holidays.",
      },
      {
        question: "How do I share my exact breakdown location with the mechanic?",
        answer:
          "Just call +91 76689 66708 or click WhatsApp on our website to drop your live GPS pin. You can also use our 1-click GPS Location Detector form on this page.",
      },
    ],
  },
  {
    slug: "car-mechanic-near-me",
    keywordLabel: "Car Mechanic Near Me 24×7",
    h1: "24×7 Car Mechanic Near Me — Mobile Roadside & Doorstep Repair",
    eyebrow: "VERIFIED MOBILE MECHANICS",
    intro:
      "Searching for a reliable car mechanic near you right now? HighwayHelp connects you directly with verified, GPS-tracked mobile mechanics across Delhi NCR, Gurgaon, Noida, Mumbai, Pune, Bengaluru, Hyderabad, Jaipur, Chandigarh, and 500+ Indian highway towns.",
    etaBadge: "GPS-Tracked Nearest Van",
    seoTitle: "Car Mechanic Near Me 24×7 | Mobile & Roadside Car Repair — HighwayHelp",
    seoDescription:
      "Find a verified 24×7 car mechanic near you in 15 minutes. On-spot breakdown diagnostics, battery, tyre, overheating & doorstep repair across India. Call +91 76689 66708.",
    seoKeywords: [
      "car mechanic near me",
      "24 hour car mechanic near me",
      "mobile car mechanic near me",
      "roadside car mechanic india",
    ],
    sections: [
      {
        heading: "Why Choose HighwayHelp Over Random Roadside Mechanics?",
        body: "Stranded drivers often face inflated quotes or unskilled repairs that damage modern car electronics. HighwayHelp sends trained, background-verified technicians with transparent upfront pricing and genuine OEM-grade parts.",
        bullets: [
          "Upfront quote shared before dispatch—zero surprise charges",
          "Trained across Maruti, Hyundai, Tata, Mahindra, Kia, Toyota, Honda, VW, Skoda, BMW, Mercedes & EVs",
          "Digital UPI, Card, Cash & GST invoice payment options",
          "Backed by 1,200+ GPS recovery & mechanic units pan-India",
        ],
      },
    ],
    relatedServiceSlugs: [
      "on-spot-car-mechanic",
      "nearby-auto-garage-support",
      "car-battery-replacement",
    ],
    faqs: [
      {
        question: "Do your mechanics come to home or office parking basements?",
        answer:
          "Yes! Whether your car refuses to start in your apartment basement, office parking, or on an expressway, our mechanics come straight to your parking bay.",
      },
    ],
  },
  {
    slug: "highway-towing-near-me",
    keywordLabel: "Highway Car Towing Near Me",
    h1: "24×7 Highway Car Towing Near Me — Flatbed & Crane Recovery",
    eyebrow: "PAN-INDIA HIGHWAY TOW FLEET",
    intro:
      "Stranded on an expressway or national highway? HighwayHelp operates India's most responsive 24×7 flatbed and wheel-lift towing network across NH-48, Yamuna Expressway, Delhi–Mumbai Expressway, Mumbai–Pune Expressway, KMP, NH-44, and Samruddhi Mahamarg.",
    etaBadge: "Flatbed & Crane Ready 24×7",
    seoTitle:
      "Highway Car Towing Near Me | 24×7 Flatbed Tow Truck India — HighwayHelp",
    seoDescription:
      "Book 24×7 highway car towing near you. Zero-damage hydraulic flatbed trucks & cranes across all Indian National Highways & Expressways. Call +91 76689 66708.",
    seoKeywords: [
      "highway towing near me",
      "tow truck near me 24x7",
      "expressway car towing india",
      "flatbed tow truck near me",
    ],
    sections: [
      {
        heading: "Safe Flatbed Recovery for Every Vehicle Class",
        body: "From hatchbacks to low-slung sports cars, AWD SUVs, and electric vehicles, our hydraulic tilt-beds lift your car smoothly with soft wheel straps—zero scraping, zero drivetrain stress.",
        bullets: [
          "Hydraulic flatbed towing for luxury, automatic, AWD & EV cars",
          "Wheel-lift & basement recovery vans for tight urban spaces",
          "Winch-out & hydraulic crane extraction for ditch or accident recovery",
          "Inter-city long-distance highway towing with insurance-ready GST bills",
        ],
      },
    ],
    relatedServiceSlugs: [
      "car-towing-service",
      "car-breakdown-accident-recovery",
      "nearby-auto-garage-support",
    ],
    faqs: [
      {
        question: "How much does highway car towing cost per km?",
        answer:
          "Towing pricing depends on truck type (wheel-lift vs flatbed), vehicle category, and distance. Call +91 76689 66708 for an instant transparent fixed quote before we dispatch.",
      },
    ],
  },
  {
    slug: "24x7-car-breakdown-helpline",
    keywordLabel: "24×7 Car Breakdown Helpline India",
    h1: "24×7 Car Breakdown Helpline Number India — +91 76689 66708",
    eyebrow: "NATIONAL 24×7 RSA HELPLINE",
    intro:
      "Save +91 76689 66708 as your all-in-one Pan-India 24×7 Car Breakdown Helpline. One call connects you to our live central highway dispatch control room for towing, jump start, flat tyre, fuel delivery, key lockout, or mobile mechanic assistance anywhere in India.",
    etaBadge: "Live Control Room 24×7",
    seoTitle: "24×7 Car Breakdown Helpline Number India (+91 76689 66708) — HighwayHelp",
    seoDescription:
      "Save HighwayHelp +91 76689 66708 — India's 24×7 car breakdown helpline for instant highway towing, battery jump start, fuel delivery, puncture & mechanic.",
    seoKeywords: [
      "car breakdown helpline number india",
      "24x7 highway help number",
      "roadside assistance helpline india",
      "emergency car help number",
    ],
    sections: [
      {
        heading: "One Number for Every Roadside Emergency Across India",
        body: "No app downloads, no mandatory subscription required—call +91 76689 66708 anytime for instant pay-per-use rescue or activate our ₹1,599/year Platinum Pan-India Membership for cashless coverage all year.",
        bullets: [
          "Instant human answer—no endless IVR loops during emergencies",
          "Live WhatsApp GPS pin dispatch & technician ETA tracking",
          "Covers all 28 states' major cities, expressways & National Highways",
        ],
      },
    ],
    relatedServiceSlugs: [
      "car-breakdown-accident-recovery",
      "car-towing-service",
      "emergency-fuel-delivery",
    ],
    faqs: [
      {
        question: "Do I need a membership to use the +91 76689 66708 helpline?",
        answer:
          "No! We serve both on-demand pay-per-use customers and Annual RSA Members 24×7. Call right away even if it's your first time using HighwayHelp.",
      },
    ],
  },
  {
    slug: "car-repairing-workshop-near-me",
    keywordLabel: "Car Repairing Workshop Near Me",
    h1: "Verified Car Repairing Workshop & Nearby Auto Garage — 24×7 Support",
    eyebrow: "MULTI-BRAND PARTNER WORKSHOPS",
    intro:
      "Need trustworthy mechanical, electrical, AC, clutch, brake, or accident bodyshop repairs? HighwayHelp connects your breakdown directly to vetted multi-brand car repairing workshops across Indian cities and highway hubs with pickup towing and OEM spare parts.",
    etaBadge: "Pickup & Genuine Spares",
    seoTitle:
      "Car Repairing Workshop Near Me | Verified Nearby Auto Garage — HighwayHelp",
    seoDescription:
      "Find a verified car repairing workshop & nearby auto garage with 24×7 flatbed pickup, genuine OEM spares & transparent estimates. Call HighwayHelp +91 76689 66708.",
    seoKeywords: [
      "car repairing workshop near me",
      "nearby auto garage 24x7",
      "multi brand car service center near me",
      "highway car garage",
    ],
    sections: [
      {
        heading: "Complete Multi-Brand Repair Capabilities",
        body: "Our partner workshops feature hydraulic lifts, OEM diagnostic tools, wheel alignment bays, and experienced technicians for every Indian and luxury automotive brand.",
        bullets: [
          "Engine overhaul, overheating, radiator & timing belt replacement",
          "Clutch plate, flywheel, suspension & brake pad replacement",
          "Car AC gas refill, compressor & alternator/starter repair",
          "Accident denting, painting & insurance cashless guidance",
        ],
      },
    ],
    relatedServiceSlugs: [
      "nearby-auto-garage-support",
      "on-spot-car-mechanic",
      "car-towing-service",
    ],
    faqs: [
      {
        question: "Will I get a written estimate before workshop repairs start?",
        answer:
          "Yes, 100%. Every partner workshop shares a clear itemized parts + labour estimate on WhatsApp for your approval before beginning repairs.",
      },
    ],
  },
  {
    slug: "instant-roadside-assistance-india",
    keywordLabel: "Instant Roadside Assistance India",
    h1: "Instant 24×7 Roadside Assistance Across India — HighwayHelp RSA",
    eyebrow: "PAN-INDIA RSA NETWORK",
    intro:
      "Whether you're driving across Delhi NCR, Gurgaon, Mumbai, Bengaluru, or cruising a 1,000 km family road trip across Indian National Highways, HighwayHelp guarantees fast, insured, transparent roadside assistance in 15–25 minutes.",
    etaBadge: "500+ Cities & Highways",
    seoTitle:
      "Instant Roadside Assistance India | 24×7 Pan-India Car RSA — HighwayHelp",
    seoDescription:
      "Instant 24×7 roadside assistance across India & National Highways. On-demand or ₹1,599/yr Pan-India RSA Membership covering towing, jump start, tyre & fuel. Call +91 76689 66708.",
    seoKeywords: [
      "instant roadside assistance india",
      "pan india rsa service",
      "roadside assistance membership india",
      "24x7 car rsa",
    ],
    sections: [
      {
        heading: "On-Demand Rescue or Annual Peace-of-Mind Membership",
        body: "HighwayHelp gives drivers complete flexibility: call us for immediate pay-per-use rescue anytime, or lock in our Platinum Pan-India Annual Membership (₹1,599/year) covering 6 free RSA calls and 2 flatbed tows.",
        bullets: [
          "Zero app friction — direct call or 1-tap WhatsApp GPS dispatch",
          "1,200+ active flatbed, wheel-lift, crane & mechanic patrol units",
          "4.9★ customer satisfaction across 50,000+ successful rescues",
        ],
      },
    ],
    relatedServiceSlugs: [
      "car-towing-service",
      "battery-jump-start",
      "emergency-fuel-delivery",
      "car-key-lockout-service",
    ],
    faqs: [
      {
        question: "Which highways and states does HighwayHelp cover?",
        answer:
          "We cover all major metros (Delhi NCR, Gurgaon, Noida, Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Jaipur, Chandigarh, Ahmedabad, Kolkata) and major expressways including NH-48, NH-44, NH-19, Yamuna Expressway, Delhi–Mumbai Expressway, Mumbai–Pune Expressway, KMP, and Samruddhi Mahamarg.",
      },
    ],
  },
];

export function getSeoLandingBySlug(slug: string): SeoLandingPage | undefined {
  return seoLandingPages.find((p) => p.slug === slug);
}
