export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  eta: string;
  startingHint: string;
  image: string;
  iconName:
    | "Truck"
    | "BatteryCharging"
    | "BatteryFull"
    | "Disc"
    | "Fuel"
    | "KeyRound"
    | "Wrench"
    | "ShieldAlert"
    | "Building2";
  highlights: string[];
  whatsIncluded: string[];
  vehicleTypes: string[];
  processSteps: { title: string; desc: string }[];
  whatsappPrefill: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  faqs: ServiceFAQ[];
}

export const services: ServiceItem[] = [
  {
    number: "01",
    slug: "car-towing-service",
    title: "24×7 Flatbed & Wheel-Lift Car Towing Service",
    shortTitle: "Car Towing",
    tagline: "Zero-damage hydraulic flatbed & wheel-lift recovery across India",
    summary:
      "Fast, insured flatbed and hydraulic wheel-lift car towing for breakdowns, luxury/EV cars, automatic transmissions, and highway accidents.",
    description:
      "Stranded on a national highway or busy metro road? HighwayHelp dispatches GPS-tracked flatbed tow trucks and hydraulic wheel-lift vans within 15–25 minutes. We specialize in scratch-free recovery for luxury sedans, AWD/4×4 SUVs, low-ground-clearance sports cars, electric vehicles (EVs), two-wheelers, and commercial vehicles across India.",
    eta: "15–25 mins",
    startingHint: "Transparent per-km quote",
    image: "/images/service-towing-flatbed.jpg",
    iconName: "Truck",
    highlights: ["Zero-Damage Flatbed", "Luxury & EV Safe", "Pan-India 24×7"],
    whatsIncluded: [
      "Hydraulic tilt-bed flatbed towing for luxury, automatic, AWD & EV cars",
      "Soft wheel-strap tie-downs with zero bumper or chassis contact",
      "Underground basement & tight-parking recovery vans",
      "Intercity & long-distance highway towing to your preferred service center",
      "Real-time live GPS location link for tow truck tracking",
      "GST invoice & insurance claim documentation support",
    ],
    vehicleTypes: [
      "Hatchbacks & Sedans",
      "SUVs & 4×4 Vehicles",
      "Luxury Cars (BMW, Mercedes, Audi, Porsche)",
      "Electric Vehicles (Tata EV, MG, BYD, Hyundai)",
      "Superbikes & Commercial Vans",
    ],
    processSteps: [
      {
        title: "Call or Share GPS Pin",
        desc: "Call +91 76689 66708 or send your live WhatsApp pin with car model & gear status.",
      },
      {
        title: "Instant Flat Quote",
        desc: "Receive an upfront, transparent quote with zero hidden highway surcharges.",
      },
      {
        title: "Safe Hydraulic Loading",
        desc: "Certified recovery operator secures your vehicle with soft nylon wheel straps.",
      },
      {
        title: "Workshop or Home Drop",
        desc: "Safe insured transport directly to an authorized service center or your home.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, I need urgent 24x7 Car Towing (Flatbed/Wheel-lift). Please share ETA and quote.",
    seoTitle:
      "24×7 Car Towing Service Near Me | Flatbed & Highway Tow Truck — HighwayHelp",
    seoDescription:
      "Book 24×7 flatbed & wheel-lift car towing across Delhi NCR, Mumbai, Bengaluru & all Indian National Highways. 15-min dispatch, luxury & EV safe. Call +91 76689 66708.",
    seoKeywords: [
      "car towing service near me",
      "flatbed towing service india",
      "24x7 highway tow truck",
      "emergency car towing",
      "luxury car flatbed towing",
      "ev car towing service",
    ],
    faqs: [
      {
        question: "Do you provide flatbed towing for automatic, luxury, and EV cars?",
        answer:
          "Yes. Automatic, AWD/4×4, luxury, and electric vehicles should never be dragged on drive wheels. We dispatch hydraulic flatbed tow trucks equipped with soft wheel-chock straps to ensure 100% zero-damage loading.",
      },
      {
        question: "How fast can a HighwayHelp tow truck reach my highway breakdown?",
        answer:
          "Our average dispatch ETA is 15–25 minutes in major cities and 20–35 minutes along major National Highways and Expressways like NH-48, Yamuna Expressway, Mumbai-Pune Expressway, and Delhi-Mumbai Expressway.",
      },
      {
        question: "Can I claim HighwayHelp towing charges from my car insurance?",
        answer:
          "Yes, we provide itemized digital invoices with vehicle details and GPS distance logs that you can submit to your insurer if your policy covers Roadside Assistance / Towing.",
      },
    ],
  },
  {
    number: "02",
    slug: "battery-jump-start",
    title: "Emergency Car Battery Jump Start Service",
    shortTitle: "Battery Jump Start",
    tagline: "Surge-protected 12V/24V jump start in 15 minutes",
    summary:
      "Dead battery at home, office basement, or highway toll plaza? Surge-safe heavy-duty jump start plus free alternator & battery health testing.",
    description:
      "Left your headlights on or facing a sudden cold-crank battery failure? HighwayHelp technicians arrive with professional surge-protected lithium & heavy-duty booster packs designed to safely revive modern ECU-equipped cars, luxury vehicles, and EV auxiliary 12V batteries without risking electrical spikes.",
    eta: "15 mins",
    startingHint: "Instant on-spot revival",
    image: "/images/service-battery-mechanic.jpg",
    iconName: "BatteryCharging",
    highlights: ["15 Min Arrival", "ECU Surge-Safe", "Free Alternator Test"],
    whatsIncluded: [
      "Surge-protected heavy-duty 12V & 24V jump-start booster service",
      "Digital multimeter battery load & CCA health check",
      "Alternator charging voltage verification after engine start",
      "Battery terminal corrosion cleaning & clamp tightening",
      "Safe jump-start protocol for BMW, Audi, Mercedes & hybrid/EV 12V batteries",
    ],
    vehicleTypes: [
      "Petrol & Diesel Cars",
      "Automatic & Push-Button Start Cars",
      "Luxury & German Cars",
      "EV Auxiliary 12V Batteries",
      "SUVs & Light Commercial Vehicles",
    ],
    processSteps: [
      {
        title: "Contact Dispatch",
        desc: "Call +91 76689 66708 or WhatsApp your parking/highway pin.",
      },
      {
        title: "Nearest RSA Van Assigned",
        desc: "Closest battery technician is routed immediately via GPS.",
      },
      {
        title: "Safe Surge-Protected Boost",
        desc: "We test terminals and safely jump-start your car without ECU risk.",
      },
      {
        title: "Charging System Audit",
        desc: "We check alternator output so you don't stall again 5 km later.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, my car battery is dead and I need an urgent Battery Jump Start service.",
    seoTitle:
      "24×7 Car Battery Jump Start Service Near Me in 15 Mins — HighwayHelp",
    seoDescription:
      "Dead car battery? Get surge-safe 24×7 car battery jump start in 15 minutes anywhere in India & major highways. Free alternator check. Call +91 76689 66708.",
    seoKeywords: [
      "battery jump start service near me",
      "car jump start 24x7",
      "dead car battery help highway",
      "emergency battery booster service",
    ],
    faqs: [
      {
        question: "Is your jump start safe for modern push-start and luxury cars?",
        answer:
          "Yes. Unlike risky jumper cables from random vehicles that can spike sensitive ECUs, our technicians use voltage-regulated, reverse-polarity-protected commercial jump starters.",
      },
      {
        question: "What if my battery refuses to hold charge after jump-starting?",
        answer:
          "Our technician tests your battery health and alternator on the spot. If the battery cells are completely dead, we can deliver and install a brand-new genuine Amaron/Exide battery right where you are.",
      },
    ],
  },
  {
    number: "03",
    slug: "car-battery-replacement",
    title: "24×7 Doorstep Car Battery Replacement",
    shortTitle: "Battery Replacement",
    tagline: "Genuine Amaron, Exide & OEM batteries delivered & installed on the spot",
    summary:
      "On-spot new car battery delivery and installation 24×7 with manufacturer warranty card and instant old-battery buyback discount.",
    description:
      "Need a brand-new car battery late at night, at home, or stranded on the highway? HighwayHelp supplies 100% genuine factory-sealed batteries from Amaron, Exide, SF Sonic, and OEM DIN-spec brands (for German/luxury cars) with memory-saver installation so your radio, clock, and ECU settings stay intact.",
    eta: "20–30 mins",
    startingHint: "Old battery exchange discount",
    image: "/images/service-battery-mechanic.jpg",
    iconName: "BatteryFull",
    highlights: ["Amaron & Exide Genuine", "Old Battery Exchange", "Full Warranty Card"],
    whatsIncluded: [
      "100% genuine factory-sealed Amaron, Exide & DIN-series batteries",
      "Free doorstep or roadside installation with ECU memory-saver",
      "Instant cash discount for exchanging your old scrap battery",
      "Official digital & paper manufacturer warranty registration",
      "Post-install alternator & starter draw verification",
    ],
    vehicleTypes: [
      "Maruti Suzuki, Hyundai, Tata, Mahindra, Kia",
      "Honda, Toyota, Skoda, VW, MG",
      "Mercedes, BMW, Audi, Volvo (AGM/DIN Batteries)",
      "SUVs & Commercial Fleet Cars",
    ],
    processSteps: [
      {
        title: "Share Car Model & Year",
        desc: "Tell us your car make/model so we match the exact Ah & DIN spec.",
      },
      {
        title: "Compare Brand Quotes",
        desc: "Choose from Amaron, Exide, or AGM options with buyback discount.",
      },
      {
        title: "Doorstep / Highway Fitment",
        desc: "Technician installs the fresh sealed battery using memory-saver.",
      },
      {
        title: "Warranty Activation",
        desc: "Receive stamped warranty card & GST bill immediately.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, I need a 24x7 Car Battery Replacement on the spot. Please share options for my car.",
    seoTitle:
      "24×7 Car Battery Replacement Near Me | Doorstep Amaron & Exide — HighwayHelp",
    seoDescription:
      "Get 24×7 doorstep & highway car battery replacement with genuine Amaron & Exide warranty batteries + old battery exchange discount. Call +91 76689 66708.",
    seoKeywords: [
      "car battery replacement near me",
      "24x7 battery delivery",
      "amaron exide doorstep battery change",
      "emergency car battery replacement",
    ],
    faqs: [
      {
        question: "Do I get warranty on batteries replaced by HighwayHelp?",
        answer:
          "Yes, every battery is 100% genuine factory-fresh and comes with the official brand manufacturer warranty (typically 36 to 60 months depending on the model).",
      },
      {
        question: "Do you take back my old dead battery for a discount?",
        answer:
          "Yes! We offer top instant exchange credit for your old battery, deducted directly from your bill.",
      },
    ],
  },
  {
    number: "04",
    slug: "flat-tyre-puncture-repair",
    title: "Flat Tyre Puncture & Stepney Change Service",
    shortTitle: "Flat Tyre & Stepney",
    tagline: "Highway tubeless puncture repair, spare wheel swap & air inflation",
    summary:
      "Stuck with a flat tyre, jammed lug nuts, or highway blowout? Fast on-spot tubeless puncture fix, spare stepney fitting, and tyre pressure check.",
    description:
      "Changing a flat tyre on a fast-moving expressway or dark road is dangerous and exhausting. HighwayHelp technicians arrive with safety cones, hydraulic floor jacks, cordless impact wrenches, heavy-duty air compressors, and commercial tubeless puncture kits to get you rolling safely in minutes.",
    eta: "15–20 mins",
    startingHint: "Puncture & stepney swap",
    image: "/images/service-tyre-fuel.jpg",
    iconName: "Disc",
    highlights: ["Tubeless Puncture Fix", "Hydraulic Stepney Swap", "Tyre Pressure Check"],
    whatsIncluded: [
      "Safe roadside traffic-cone setup for highway safety",
      "On-spot tubeless tyre puncture plugging & leak inspection",
      "Hydraulic jack spare tyre (stepney) mounting & torque-checked lug nuts",
      "High-pressure digital air inflation for all 4 tyres + spare",
      "Removal of rusted, over-tightened, or stripped wheel nuts",
      "Flatbed transport to nearest tyre shop in case of sidewall burst",
    ],
    vehicleTypes: [
      "All Hatchbacks, Sedans & Compact SUVs",
      "Full-Size SUVs & Pickups",
      "Run-Flat & Low-Profile Alloy Wheels",
      "Commercial & Fleet Vehicles",
    ],
    processSteps: [
      {
        title: "Park Safely & Call",
        desc: "Pull onto the shoulder, turn on hazards, and call +91 76689 66708.",
      },
      {
        title: "Mobile Tyre Unit Dispatched",
        desc: "Technician arrives with hydraulic jack, compressor & puncture kit.",
      },
      {
        title: "Repair or Swap Spare",
        desc: "We fix the tubeless puncture or mount your stepney safely.",
      },
      {
        title: "4-Wheel PSI Check",
        desc: "Digital pressure check on all tyres before you resume driving.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, I have a flat tyre / puncture and need urgent stepney change or puncture repair.",
    seoTitle:
      "24×7 Flat Tyre Puncture Repair & Stepney Change Near Me — HighwayHelp",
    seoDescription:
      "24×7 mobile tyre puncture repair, highway blowout help & stepney spare wheel change in 15 minutes across Indian cities & highways. Call +91 76689 66708.",
    seoKeywords: [
      "flat tyre service near me",
      "24x7 puncture repair on highway",
      "stepney change service",
      "mobile tyre repair india",
    ],
    faqs: [
      {
        question: "What if I don't have a spare stepney or have a sidewall tyre burst?",
        answer:
          "If the tyre has a repairable tread puncture, we fix it on the spot. If the sidewall is torn and you have no spare, we can either source a replacement tyre or safely flatbed-tow your car to the closest tyre shop.",
      },
      {
        question: "Can you open jammed or over-tightened alloy wheel nuts?",
        answer:
          "Yes, our vans carry high-torque pneumatic/cordless impact wrenches and specialized sockets designed to protect alloy rims while loosening seized nuts.",
      },
    ],
  },
  {
    number: "05",
    slug: "emergency-fuel-delivery",
    title: "24×7 Emergency Petrol & Diesel Fuel Delivery",
    shortTitle: "Fuel Delivery",
    tagline: "Emergency petrol or diesel delivered right to your highway location",
    summary:
      "Ran dry miles away from the nearest petrol pump? Fast sealed-can petrol or diesel delivery with diesel fuel-line air bleeding support.",
    description:
      "Running out of fuel on an expressway with the next pump 25 km away is stressful—especially at night or with family onboard. HighwayHelp delivers up to 5–10 litres of genuine petrol or diesel in certified spill-proof safety jerrycans right to your car, and assists with fuel-line priming if your diesel engine gets air-locked.",
    eta: "15–25 mins",
    startingHint: "Fuel at pump rate + dispatch fee",
    image: "/images/service-tyre-fuel.jpg",
    iconName: "Fuel",
    highlights: ["Petrol & Diesel", "Spill-Proof Jerrycans", "Diesel Air-Lock Bleed"],
    whatsIncluded: [
      "Emergency 5L to 10L Petrol or Diesel delivery directly to your car",
      "Certified anti-static spill-proof fuel cans & clean funnels",
      "Actual fuel station receipt transparency",
      "Diesel fuel-line air bleeding & restart assistance if needed",
      "Wrong-fuel drain & flatbed recovery coordination if misfueled",
    ],
    vehicleTypes: [
      "Petrol Cars & SUVs",
      "Diesel Cars & SUVs",
      "Two-Wheelers & Superbikes",
      "Commercial Vans & Fleet Cars",
    ],
    processSteps: [
      {
        title: "Confirm Fuel Type",
        desc: "Call +91 76689 66708 and specify Petrol or Diesel + quantity.",
      },
      {
        title: "Rider / Van Dispatched",
        desc: "Nearest unit collects fresh pump fuel in a sealed safety can.",
      },
      {
        title: "Safe Refueling On-Spot",
        desc: "Technician refuels your car cleanly with a dedicated funnel.",
      },
      {
        title: "Start & Go",
        desc: "We prime the fuel line if needed and ensure smooth ignition.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, I ran out of fuel and need urgent Petrol/Diesel delivery at my location.",
    seoTitle:
      "24×7 Emergency Fuel Delivery Near Me | Petrol & Diesel on Highway — HighwayHelp",
    seoDescription:
      "Out of fuel on a highway or city road? Get 24×7 emergency petrol & diesel delivery in 15–25 minutes anywhere across India. Call +91 76689 66708.",
    seoKeywords: [
      "emergency fuel delivery near me",
      "petrol delivery on highway 24x7",
      "diesel delivery roadside assistance",
      "ran out of fuel help",
    ],
    faqs: [
      {
        question: "How is emergency fuel delivery billed?",
        answer:
          "You pay the actual petrol pump cost of the fuel plus a flat, transparent emergency delivery fee quoted before dispatch.",
      },
      {
        question: "What if I accidentally put petrol in a diesel car (or vice versa)?",
        answer:
          "Do NOT start the engine! Call us immediately—we will dispatch a flatbed tow truck and coordinate safe tank draining and fuel-line flushing at a verified workshop.",
      },
    ],
  },
  {
    number: "06",
    slug: "car-key-lockout-service",
    title: "Damage-Free Car Key Lockout & Unlocking",
    shortTitle: "Car Key Lockout",
    tagline: "Zero-scratch professional car door unlocking for all Indian & luxury brands",
    summary:
      "Locked your keys inside the cabin or boot? Trained lockout specialists unlock any car door cleanly without breaking glass or scratching paint.",
    description:
      "Accidentally locked your key fob inside the car or trunk while stopping at a highway dhaba, mall, or office? Never break a window—HighwayHelp lockout technicians use professional non-marring pneumatic air wedges, silicone-coated reach tools, and Lishi precision tools to unlock all makes and models cleanly in minutes.",
    eta: "15–25 mins",
    startingHint: "100% scratch-free entry",
    image: "/images/service-battery-mechanic.jpg",
    iconName: "KeyRound",
    highlights: ["Zero-Damage Entry", "All Car & Luxury Models", "Smart Key Support"],
    whatsIncluded: [
      "Non-marring air-cushion wedge & coated reach-tool unlocking",
      "Zero glass breakage and zero weather-strip/paint damage",
      "Boot / trunk key retrieval assistance",
      "Smart key fob battery replacement on the spot",
      "Owner ID / RC verification for complete vehicle security",
    ],
    vehicleTypes: [
      "Maruti, Hyundai, Tata, Mahindra, Kia, Honda, Toyota",
      "Volkswagen, Skoda, MG, Jeep",
      "BMW, Mercedes-Benz, Audi, Jaguar, Land Rover",
      "Keyless Push-Start & Smart Fob Vehicles",
    ],
    processSteps: [
      {
        title: "Call Lockout Desk",
        desc: "Share your car brand, model, and exact location on +91 76689 66708.",
      },
      {
        title: "Quick Verification",
        desc: "Show digital RC/DL (DigiLocker/mParivahan) to our technician on arrival.",
      },
      {
        title: "Damage-Free Unlocking",
        desc: "Precision air-wedge & reach tools unlock the door in minutes.",
      },
      {
        title: "Key Retrieved Safely",
        desc: "Inspect doors/seals and drive away with zero damage.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, my car keys are locked inside and I need damage-free Car Key Lockout unlocking service.",
    seoTitle:
      "24×7 Car Key Lockout Service Near Me | Damage-Free Car Unlocking — HighwayHelp",
    seoDescription:
      "Keys locked inside car? Get 24×7 scratch-free car door unlocking for all car models & luxury vehicles in 15–25 mins. Call HighwayHelp at +91 76689 66708.",
    seoKeywords: [
      "car key lockout service near me",
      "car door unlock service 24x7",
      "keys locked inside car help",
      "emergency car locksmith",
    ],
    faqs: [
      {
        question: "Will unlocking my car leave scratches or damage the door rubber?",
        answer:
          "No. Our specialists use soft inflatable TPU air wedges and protective shields specifically engineered to prevent scratches, dents, or weather-strip tears.",
      },
      {
        question: "What documents are needed for car lockout unlocking?",
        answer:
          "For vehicle security, we verify proof of ownership or authorization (RC copy / DigiLocker / mParivahan + valid photo ID) before or immediately upon retrieving the key.",
      },
    ],
  },
  {
    number: "07",
    slug: "on-spot-car-mechanic",
    title: "On-Spot Car Mechanic & Minor Roadside Repairs",
    shortTitle: "On-Spot Mechanic",
    tagline: "Certified mobile mechanics with OBD-II scanners for instant breakdown fixes",
    summary:
      "Engine overheating, sudden stall, starter failure, belt snap, fuse blown, or dashboard warning lights? Certified mechanic dispatched right to your car.",
    description:
      "Many highway and city breakdowns don't even need towing—they just need an experienced mechanic with the right diagnostic scanner and tools. HighwayHelp mobile mechanic vans carry OBD-II diagnostic tablets, coolant, fuses, relays, fan belts, hoses, and starter/alternator tools to diagnose and repair minor mechanical or electrical faults on the spot.",
    eta: "15–25 mins",
    startingHint: "OBD-II scan & spot repair",
    image: "/images/service-battery-mechanic.jpg",
    iconName: "Wrench",
    highlights: ["OBD-II Fault Scan", "Engine & Electrical Fix", "Overheating & Belt Help"],
    whatsIncluded: [
      "Full OBD-II electronic error-code scanning & live sensor diagnosis",
      "Engine overheating inspection, radiator hose & coolant top-up",
      "Alternator, starter motor, fuse box & relay electrical troubleshooting",
      "Fan/serpentine belt replacement & pulley check",
      "Clutch cable, brake jam & accelerator sensor roadside fixes",
      "Instant flatbed escalation if major workshop repair is required",
    ],
    vehicleTypes: [
      "All Petrol, Diesel, CNG & Hybrid Cars",
      "Automatic, AMT, CVT & DCT Transmissions",
      "Luxury European & Japanese Cars",
      "SUVs & Multi-Brand Fleet Vehicles",
    ],
    processSteps: [
      {
        title: "Describe Symptoms",
        desc: "Tell us warning lights, strange sounds, or cranking issues on call.",
      },
      {
        title: "Mobile Mechanic Dispatched",
        desc: "A skilled multi-brand technician arrives with OBD-II & spares.",
      },
      {
        title: "On-Spot Diagnostics & Fix",
        desc: "We pinpoint the root fault, quote transparently, and fix on the spot.",
      },
      {
        title: "Road-Ready Test",
        desc: "Engine temperature, charging & safety check before handoff.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, my car broke down and I need an urgent On-Spot Car Mechanic.",
    seoTitle:
      "24×7 On-Spot Car Mechanic Near Me | Emergency Roadside Car Repair — HighwayHelp",
    seoDescription:
      "Need an emergency car mechanic near you? HighwayHelp sends certified 24×7 mobile mechanics with OBD-II scanners for overheating, electrical & engine repairs. Call +91 76689 66708.",
    seoKeywords: [
      "car mechanic near me 24x7",
      "on spot car repair service",
      "mobile car mechanic highway",
      "emergency car breakdown mechanic",
    ],
    faqs: [
      {
        question: "What breakdown issues can your mechanic fix on the roadside?",
        answer:
          "Overheating & coolant leaks, blown fuses/relays, battery & starter problems, belt snaps, jammed brakes, clutch cable failure, loose hoses, sensor resets, and basic ignition faults.",
      },
      {
        question: "What if the problem is too major to repair on the roadside?",
        answer:
          "If your car requires a lift, engine tear-down, or transmission rebuild, we immediately arrange our flatbed tow truck to take it safely to your preferred authorized center or our verified nearby workshop.",
      },
    ],
  },
  {
    number: "08",
    slug: "car-breakdown-accident-recovery",
    title: "Highway Car Breakdown & Accident Recovery",
    shortTitle: "Breakdown & Recovery",
    tagline: "Heavy-duty winching, ditch extraction & 24×7 highway accident recovery",
    summary:
      "Comprehensive accident recovery, off-road/ditch winch-out, hydraulic crane lifting, and safe vehicle transport across all National Highways.",
    description:
      "In the event of a serious highway breakdown, skidding off the shoulder, wheel-lock collision, or flood waterlogging, HighwayHelp deploys heavy-duty winch recovery vehicles and hydraulic cranes. Our emergency coordinators stay on the line with you until you, your passengers, and your vehicle are completely safe.",
    eta: "20–35 mins",
    startingHint: "24×7 Highway Rescue Desk",
    image: "/images/hero-highway-rescue.jpg",
    iconName: "ShieldAlert",
    highlights: ["Winch & Ditch Extraction", "Hydraulic Crane Support", "Insurance Billing Ready"],
    whatsIncluded: [
      "Off-road, mud, divider & highway ditch winch extraction",
      "Hydraulic crane recovery for severely immobilized accident vehicles",
      "Locked-wheel skate/dolly loading onto flatbed trucks",
      "Safe transport to OEM dealership bodyshop or cashless garage",
      "Emergency taxi / passenger safety coordination on remote highways",
      "Detailed GST towing bills for motor insurance reimbursement",
    ],
    vehicleTypes: [
      "Accident-Damaged Cars & SUVs",
      "Waterlogged / Flood-Stalled Vehicles",
      "4×4 Off-Road Stuck Vehicles",
      "Commercial & Highway Fleet Vehicles",
    ],
    processSteps: [
      {
        title: "Priority SOS Call",
        desc: "Call +91 76689 66708 and share highway name, KM marker & photos.",
      },
      {
        title: "Right Recovery Rig Sent",
        desc: "We dispatch winch flatbed or hydraulic crane suited to the terrain.",
      },
      {
        title: "Controlled Safe Recovery",
        desc: "Trained crew extracts the vehicle without secondary structural damage.",
      },
      {
        title: "Bodyshop Delivery & Docs",
        desc: "Vehicle delivered to OEM workshop with full insurance-ready bill.",
      },
    ],
    whatsappPrefill:
      "SOS HighwayHelp! I need urgent Highway Breakdown / Accident Recovery & Towing.",
    seoTitle:
      "24×7 Car Breakdown & Accident Recovery on Indian Highways — HighwayHelp",
    seoDescription:
      "Emergency highway car breakdown, ditch winch-out & hydraulic crane accident recovery 24×7 across India. Insurance-ready billing. Call +91 76689 66708.",
    seoKeywords: [
      "car breakdown recovery india",
      "highway accident towing service",
      "car crane recovery service",
      "winch out car stuck service",
    ],
    faqs: [
      {
        question: "Can you recover a car stuck in a roadside ditch, mud, or waterlogged underpass?",
        answer:
          "Yes. Our recovery trucks carry heavy-duty electric/hydraulic winches, snatch blocks, and wheel dollies to safely pull out vehicles from ditches, soft highway shoulders, and flooded roads.",
      },
      {
        question: "Do you handle highway accident recovery late at night?",
        answer:
          "Yes, our highway rescue desk operates 24×7, 365 days a year—including midnight, monsoon storms, and national holidays.",
      },
    ],
  },
  {
    number: "09",
    slug: "nearby-auto-garage-support",
    title: "Nearby Verified Auto Garage & Multi-Brand Workshop",
    shortTitle: "Nearby Auto Garage",
    tagline: "Pan-India network of verified multi-brand & highway car workshops",
    summary:
      "Need major repairs after a breakdown? Instant pickup & drop to our verified partner auto garages with OEM spare parts and honest estimates.",
    description:
      "Getting stranded in an unfamiliar city or along an inter-state highway leaves drivers vulnerable to overcharging and substandard parts. HighwayHelp connects you with our vetted pan-India network of multi-brand auto garages and OEM-trained workshops offering transparent pre-approved repair estimates, genuine spares, and warranty on workmanship.",
    eta: "Immediate coordination",
    startingHint: "OEM spares & honest billing",
    image: "/images/service-towing-flatbed.jpg",
    iconName: "Building2",
    highlights: ["Verified Partner Garages", "Genuine OEM Parts", "10% Off for Members"],
    whatsIncluded: [
      "Direct flatbed drop to nearest verified HighwayHelp partner garage",
      "Transparent written estimate before any major work starts",
      "Genuine OEM / OES spare parts sourcing (clutch, radiator, brakes, AC)",
      "Multi-brand diagnostics for Maruti, Hyundai, Tata, Mahindra, Toyota, VW, luxury brands",
      "10% labour discount for HighwayHelp Annual RSA Members",
      "Live photo/video repair updates on WhatsApp",
    ],
    vehicleTypes: [
      "All Indian & Imported Car Brands",
      "Luxury & Premium German Vehicles",
      "Diesel & Petrol Highway Cruisers",
      "Corporate & Fleet Vehicles",
    ],
    processSteps: [
      {
        title: "Breakdown Triage",
        desc: "If on-spot fix isn't feasible, we locate the nearest vetted workshop.",
      },
      {
        title: "Insured Tow Transfer",
        desc: "Your vehicle is safely transported right to the workshop bay.",
      },
      {
        title: "Upfront Written Estimate",
        desc: "Approve parts & labour costs transparently on WhatsApp.",
      },
      {
        title: "Quality Tested Handover",
        desc: "Pick up your repaired car or request doorstep drop-off.",
      },
    ],
    whatsappPrefill:
      "Hi HighwayHelp, I need assistance locating a Nearby Verified Auto Garage / car workshop for my car.",
    seoTitle:
      "Nearby Auto Garage & 24×7 Car Repairing Workshop India — HighwayHelp",
    seoDescription:
      "Find verified nearby auto garages & multi-brand car repairing workshops along Indian highways and cities with towing pickup & genuine spares. Call +91 76689 66708.",
    seoKeywords: [
      "nearby auto garage",
      "car repairing workshop near me",
      "highway car workshop india",
      "multi brand car repair near me",
    ],
    faqs: [
      {
        question: "Are HighwayHelp partner workshops open on Sundays or late hours?",
        answer:
          "Yes, we maintain 24×7 emergency receiving yards and extended-hour highway workshops across major corridors so your car is always securely parked and prioritized first thing.",
      },
      {
        question: "Can I get my car towed to an authorized brand dealership instead?",
        answer:
          "Absolutely! You always have the freedom to choose either your brand's authorized dealership or our verified multi-brand partner garage.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
