export interface BlogSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category:
    | "Highway Safety"
    | "Towing & EVs"
    | "Battery & Electrical"
    | "Monsoon & Tyres";
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  sections: BlogSection[];
  relatedServiceSlug: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-to-do-when-car-breaks-down-on-indian-highway",
    title:
      "Car Breakdown on an Indian Expressway? 6 Immediate Safety Steps to Follow",
    category: "Highway Safety",
    excerpt:
      "A step-by-step safety checklist for breakdowns on high-speed expressways like NH-48, Yamuna Expressway, and Delhi–Mumbai Expressway before help arrives.",
    readTime: "4 min read",
    publishedAt: "2026-12-01",
    author: "HighwayHelp Rescue Desk",
    seoTitle:
      "Car Breakdown on an Indian Highway? 6 Safety Steps — HighwayHelp Guide",
    seoDescription:
      "Learn the exact 6 safety steps to follow if your car breaks down on an Indian National Highway or Expressway. Stay safe and dispatch 24×7 help via +91 76689 66708.",
    keywords: [
      "car breakdown on highway safety tips india",
      "expressway breakdown checklist",
      "what to do if car stops on highway",
    ],
    sections: [
      {
        heading: "1. Move Completely Off the Active Lane",
        body: "High-speed expressways like NH-48, Yamuna Expressway, and NE-4 see vehicles cruising at 100–120 km/h. The moment you feel loss of power or a tyre burst, steer smoothly onto the leftmost emergency shoulder—never stop abruptly in the fast or middle lane.",
      },
      {
        heading: "2. Switch On Hazard Lights & Place the Warning Triangle",
        body: "Turn on your hazard blinkers immediately. If safe to step out from the left (non-traffic) side, place your reflective warning triangle 40–50 metres behind your vehicle so approaching trucks spot you early.",
        bullets: [
          "Keep passengers behind the highway guardrail—never stand directly behind or in front of the stalled car.",
          "At night, leave parking/cabin lights on so your silhouette stays visible.",
          "Turn front wheels away from the road shoulder when parked on an incline.",
        ],
      },
      {
        heading: "3. Share Your Exact GPS Pin or KM Marker",
        body: "Expressways have green or blue kilometer markers and toll-plaza references every 1–2 km. Call HighwayHelp on +91 76689 66708 or send your live WhatsApp GPS pin so the closest flatbed tow truck or mechanic reaches you in 15–25 minutes without missing an interchange.",
      },
      {
        heading: "4. Avoid Risky Unverified Repairs on Dark Stretches",
        body: "Wait inside a safe area or behind the barrier until your verified technician arrives. Confirm the technician's name, truck number, and upfront quote with our control room before allowing anyone to open the hood or hook your vehicle.",
      },
    ],
    relatedServiceSlug: "car-breakdown-accident-recovery",
  },
  {
    slug: "flatbed-vs-wheel-lift-towing-automatic-ev-cars",
    title:
      "Flatbed vs Wheel-Lift Towing: Why Automatic, AWD & EV Cars Need Flatbeds",
    category: "Towing & EVs",
    excerpt:
      "Dragging an automatic gearbox, AWD SUV, or Electric Vehicle on its wheels can cause lakhs in transmission or motor damage. Here is how to pick the right tow truck.",
    readTime: "5 min read",
    publishedAt: "2026-11-24",
    author: "HighwayHelp Fleet Engineering",
    seoTitle:
      "Flatbed vs Wheel-Lift Towing for Automatic, Luxury & EV Cars — HighwayHelp",
    seoDescription:
      "Understand the difference between hydraulic flatbed and wheel-lift car towing. Learn why automatic, AWD, luxury, and EV cars in India must always use flatbed trucks.",
    keywords: [
      "flatbed vs wheel lift towing india",
      "how to tow automatic car safely",
      "ev car towing flatbed india",
    ],
    sections: [
      {
        heading: "Why Wheel-Lift Towing Can Damage Modern Cars",
        body: "Traditional wheel-lift or hook trucks lift two wheels off the road while the other two roll on the tarmac. On Automatic (AT, CVT, DCT, AMT), AWD/4×4 SUVs, and Electric Vehicles, spinning drive wheels with the engine/motor off starves the transmission of lubrication or generates uncontrolled regenerative voltage.",
      },
      {
        heading: "When Hydraulic Flatbed Towing Is Mandatory",
        body: "A hydraulic tilt-bed flatbed carries all four wheels completely off the road using soft nylon wheel straps—zero scraping, zero drivetrain rotation, and zero bumper contact.",
        bullets: [
          "All Automatic, DCT, CVT, and Dual-Clutch gearboxes",
          "Electric Vehicles (Tata Nexon/Punch EV, MG ZS/Windsor, BYD, Hyundai Ioniq)",
          "AWD / 4×4 SUVs (Fortuner 4×4, Thar, XUV700 AWD, Scorpio-N 4WD)",
          "Low-ground-clearance luxury sedans & sports cars (BMW, Mercedes, Audi, Porsche)",
          "Cars with locked steering, jammed brakes, or accident suspension damage",
        ],
      },
      {
        heading: "When Wheel-Lift Recovery Works Best",
        body: "Low-clearance underground apartment or mall basements often cannot fit a full-sized flatbed truck. In those tight spaces, our compact hydraulic wheel-lift van safely extracts the car (using wheel dollies for automatic/EV models) out to the open road where it can be transferred onto a flatbed.",
      },
    ],
    relatedServiceSlug: "car-towing-service",
  },
  {
    slug: "car-battery-dead-jump-start-safety-guide",
    title:
      "Dead Car Battery? Safe Jump-Start Steps & When to Replace Instead",
    category: "Battery & Electrical",
    excerpt:
      "Modern cars carry sensitive ECUs and infotainment electronics. Learn the safe way to diagnose a dead battery and avoid costly voltage spikes.",
    readTime: "4 min read",
    publishedAt: "2026-11-16",
    author: "HighwayHelp Electrical Specialists",
    seoTitle:
      "Dead Car Battery Jump Start Guide & Replacement Signs — HighwayHelp",
    seoDescription:
      "Car won't start? Learn safe ECU-protected jump-start practices, alternator checks, and how to know whether your car battery needs a jump start or replacement.",
    keywords: [
      "car battery jump start guide",
      "dead car battery signs",
      "ecu safe battery jump start india",
    ],
    sections: [
      {
        heading: "Common Signs Your Car Battery Is Weak or Dead",
        body: "Slow engine cranking, rapid clicking noise when pressing the start button, dim cabin/headlights, or flickering dashboard icons are classic low-voltage symptoms—especially after 3–4 years of Indian summer heat.",
      },
      {
        heading: "Why Random Jumper Cables Can Harm Modern ECUs",
        body: "Connecting cheap jumper cables between two running cars in the wrong polarity or sequence can trigger voltage spikes that blow main fuses or damage sensitive body control modules. HighwayHelp technicians use commercial surge-protected lithium boosters with reverse-polarity safety.",
      },
      {
        heading: "Jump Start vs New Battery Replacement: How to Decide",
        body: "After starting your car, always test the alternator output (healthy reading: 13.8V–14.4V) and resting battery voltage.",
        bullets: [
          "Battery under 2.5 years old & headlights were left on → A quick jump start + 25-minute drive usually restores it.",
          "Battery over 3.5–4 years old or fails load test → Replace immediately on the spot with a warranty Amaron/Exide unit so you don't stall again mid-highway.",
          "Alternator reading below 13.2V while running → Needs electrical/alternator repair rather than just a new battery.",
        ],
      },
    ],
    relatedServiceSlug: "battery-jump-start",
  },
  {
    slug: "monsoon-waterlogging-car-breakdown-recovery-india",
    title:
      "Car Stalled in Monsoon Waterlogging? Never Restart — Here’s Why",
    category: "Monsoon & Tyres",
    excerpt:
      "Cranking a waterlogged engine causes hydrostatic lock and can turn a ₹5,000 service into a ₹2,00,000+ engine rebuild. Follow this monsoon protocol.",
    readTime: "4 min read",
    publishedAt: "2026-11-05",
    author: "HighwayHelp Technical Team",
    seoTitle:
      "Car Stalled in Monsoon Waterlogging? Hydrostatic Lock Guide — HighwayHelp",
    seoDescription:
      "Never restart a car stalled in rainwater! Learn how hydrostatic lock damages engines and how 24×7 flatbed recovery saves your car and insurance claim.",
    keywords: [
      "car stalled in waterlogging india",
      "hydrostatic lock car recovery",
      "monsoon car towing service",
    ],
    sections: [
      {
        heading: "What Is Hydrostatic Lock?",
        body: "Air compresses inside your engine cylinders, but water does not. When deep rainwater enters the air intake and you crank the ignition again, the piston slams into incompressible water—bending connecting rods or cracking the engine block instantly.",
      },
      {
        heading: "3 Things to Do Immediately If Your Car Stalls in Water",
        body: "Staying calm for 30 seconds can save your entire engine and protect your motor insurance claim.",
        bullets: [
          "Do NOT turn the key or press Push-Start again—even once.",
          "Leave the gear in Neutral (if safely possible) and switch on hazard lights.",
          "Call +91 76689 66708 for zero-crank flatbed recovery straight to an authorized service center or vetted partner workshop.",
        ],
      },
      {
        heading: "Protect Your Insurance Claim",
        body: "Most standard motor insurance policies reject engine damage caused by repeatedly attempting to crank a submerged car (consequential damage), unless you have an Engine Protect add-on and documented flatbed towing from the spot. HighwayHelp provides GST towing bills and timestamps ready for insurers.",
      },
    ],
    relatedServiceSlug: "car-towing-service",
  },
  {
    slug: "highway-tyre-blowout-prevention-yamuna-nh48",
    title:
      "Why Concrete Expressways Cause Tyre Bursts (And 5 Ways to Prevent Them)",
    category: "Monsoon & Tyres",
    excerpt:
      "Concrete stretches like Yamuna Expressway and Samruddhi Mahamarg heat tyres dramatically faster than asphalt. Check these 5 pre-trip rules before cruising.",
    readTime: "4 min read",
    publishedAt: "2026-10-22",
    author: "HighwayHelp Safety Editorial",
    seoTitle:
      "Expressway Tyre Burst Prevention Tips for Indian Highways — HighwayHelp",
    seoDescription:
      "Prevent high-speed tyre blowouts on Yamuna Expressway, NH-48, and Samruddhi Mahamarg with these 5 expert tyre pressure, age, and speed checks.",
    keywords: [
      "yamuna expressway tyre burst prevention",
      "highway tyre safety tips india",
      "car tyre pressure for expressway",
    ],
    sections: [
      {
        heading: "Why Concrete Expressways Heat Tyres Faster",
        body: "Rigid cement-concrete surfaces generate higher rolling friction and retain afternoon radiant heat longer than bitumen roads. Under-inflated or aged tyres flex excessively at 100–120 km/h, spiking internal sidewall temperatures until a sudden blowout occurs.",
      },
      {
        heading: "5 Essential Pre-Highway Tyre Checks",
        body: "Spend 5 minutes at a pump before hitting any Indian expressway:",
        bullets: [
          "Check cold tyre pressure (before driving 3 km) and set it strictly to the door-jamb OEM PSI—never over-inflate for highways.",
          "Inspect the 4-digit DOT manufacturing week/year code; tyres older than 5–6 years harden and crack internally even with visible tread.",
          "Check your spare tyre (stepney) PSI—most stranded drivers discover a flat spare only during an emergency.",
          "Take a 10-minute cool-down break every 2–2.5 hours of sustained 100+ km/h summer driving.",
          "If a tyre bursts mid-run, grip the steering firmly, ease off the accelerator gently, and avoid slamming the brakes.",
        ],
      },
    ],
    relatedServiceSlug: "flat-tyre-puncture-repair",
  },
  {
    slug: "car-keys-locked-inside-what-not-to-do",
    title:
      "Locked Your Keys Inside the Car? 5 Mistakes That Damage Doors & Paint",
    category: "Highway Safety",
    excerpt:
      "Before using a coat hanger or smashing a quarter-glass window, read why professional damage-free unlocking is faster, cheaper, and completely scratch-free.",
    readTime: "3 min read",
    publishedAt: "2026-10-10",
    author: "HighwayHelp Lockout Desk",
    seoTitle:
      "Keys Locked Inside Car? Avoid These 5 Costly Mistakes — HighwayHelp",
    seoDescription:
      "Locked car keys inside the cabin or boot? Avoid breaking glass or bending door frames. Learn how 15-minute damage-free unlocking works across India.",
    keywords: [
      "keys locked inside car what to do",
      "car door unlock without breaking glass",
      "car lockout mistakes",
    ],
    sections: [
      {
        heading: "Never Break the Small Quarter-Glass Window",
        body: "Many drivers assume the smallest triangular rear window is the cheapest to replace. In reality, fixed quarter-glass panels are often the most expensive glass piece on modern cars and take days to order from dealerships—costing 5× to 10× more than a professional 15-minute lockout service.",
      },
      {
        heading: "Avoid Metal Wires, Screwdrivers & DIY Wedges",
        body: "Prying a modern door frame with metal screwdrivers chips clear-coat paint, bends the upper window channel (causing permanent wind noise and monsoon leaks), and can snap internal side-airbag or power-window wiring.",
      },
      {
        heading: "How Trained Specialists Unlock Your Car Cleanly",
        body: "HighwayHelp technicians use soft TPU pneumatic air cushions and silicone-sleeved reach tools that flex the door seal by millimetres without touching bare metal—retrieving your keys safely in under 5 minutes after quick RC/ID verification.",
      },
    ],
    relatedServiceSlug: "car-key-lockout-service",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
