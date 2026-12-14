export interface LocationItem {
  slug: string;
  name: string;
  shortName: string;
  type: "highway" | "city";
  stateOrCorridor: string;
  eta: string;
  distanceOrCoverage: string;
  tagline: string;
  description: string;
  landmarks: string[];
  commonIssues: string[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

export const locations: LocationItem[] = [
  // --- MAJOR NATIONAL HIGHWAYS & EXPRESSWAYS ---
  {
    slug: "nh-48-delhi-jaipur-mumbai-highway",
    name: "NH-48 (Delhi – Gurgaon – Jaipur – Mumbai Highway)",
    shortName: "NH-48 Highway",
    type: "highway",
    stateOrCorridor: "Delhi • Haryana • Rajasthan • Gujarat • Maharashtra",
    eta: "15–25 mins",
    distanceOrCoverage: "Full 1,428 km NH-48 Corridor",
    tagline: "24×7 Flatbed Towing, Tyre Burst & Mechanic Support on NH-48",
    description:
      "India's busiest freight and passenger corridor connecting Delhi NCR, Gurgaon, Manesar, Neemrana, Behror, Jaipur, Kishangarh, Udaipur, Ahmedabad, Vadodara, Surat, and Mumbai. HighwayHelp operates staged flatbed tow trucks and mobile mechanics near every major NH-48 toll plaza for rapid 24×7 rescue.",
    landmarks: [
      "Kherki Daula Toll Plaza",
      "Manesar & Dharuhera",
      "Shahjahanpur & Neemrana",
      "Kotputli & Jaipur Bypass",
      "Kishangarh & Udaipur",
      "Ahmedabad – Vadodara – Surat – Vapi",
    ],
    commonIssues: [
      "High-speed tyre blowout & stepney swap",
      "Engine overheating in summer highway traffic",
      "Dead battery at highway food plazas & dhabas",
      "Flatbed accident & clutch failure recovery",
    ],
    seoTitle: "24×7 Roadside Assistance & Towing on NH-48 (Delhi–Jaipur–Mumbai) | HighwayHelp",
    seoDescription:
      "Stuck on NH-48? Get 24×7 flatbed car towing, puncture repair, fuel delivery & on-spot mechanic near Gurgaon, Manesar, Neemrana, Jaipur, Udaipur, Ahmedabad & Mumbai. Call +91 76689 66708.",
    seoKeywords: [
      "nh 48 roadside assistance",
      "delhi jaipur highway towing",
      "nh48 car mechanic 24x7",
      "neemrana manesar tow truck",
    ],
  },
  {
    slug: "yamuna-expressway",
    name: "Yamuna Expressway (Greater Noida – Mathura – Agra)",
    shortName: "Yamuna Expressway",
    type: "highway",
    stateOrCorridor: "Uttar Pradesh • 165 km Access-Controlled Expressway",
    eta: "15–30 mins",
    distanceOrCoverage: "Zero Point to Agra (KM 0 – KM 165)",
    tagline: "Instant Tyre Burst, Fuel Delivery & Flatbed Towing on Yamuna Expressway",
    description:
      "Concrete expressways like the Yamuna Expressway cause rapid tyre heating and blowouts, while petrol pumps are spaced far apart. HighwayHelp stations dedicated rescue vans around Jewar Toll, Mathura Toll, and Agra Toll for 24×7 emergency towing, puncture repair, fuel delivery, and jump starts.",
    landmarks: [
      "Greater Noida Zero Point",
      "Jewar Toll Plaza (KM 38)",
      "Tappal & Bajna Cut",
      "Mathura Toll Plaza (KM 95)",
      "Vrindavan & Raya Cut",
      "Agra Ring Road / Kuberpur Interchange",
    ],
    commonIssues: [
      "Concrete highway tyre bursts & sidewall blowouts",
      "Running out of petrol/diesel between toll plazas",
      "Radiator overheating & coolant loss",
      "Flatbed towing to Noida, Mathura, or Agra workshops",
    ],
    seoTitle: "Yamuna Expressway Roadside Assistance & 24×7 Car Towing | HighwayHelp",
    seoDescription:
      "24×7 emergency roadside assistance on Yamuna Expressway (Greater Noida, Jewar, Mathura, Agra). Fast tyre burst help, petrol delivery & flatbed tow truck. Call +91 76689 66708.",
    seoKeywords: [
      "yamuna expressway roadside assistance",
      "yamuna expressway towing service",
      "jewar toll car mechanic",
      "yamuna expressway tyre burst help",
    ],
  } as LocationItem,
  {
    slug: "delhi-mumbai-expressway",
    name: "Delhi–Mumbai Expressway (NE-4)",
    shortName: "Delhi–Mumbai Expwy",
    type: "highway",
    stateOrCorridor: "Sohna • Dausa • Sawai Madhopur • Kota • Vadodara",
    eta: "20–35 mins",
    distanceOrCoverage: "Operational NE-4 High-Speed Sections",
    tagline: "24×7 High-Speed Expressway Rescue on Delhi–Mumbai Expressway (NE-4)",
    description:
      "With 120 km/h cruising speeds and long stretches between wayside amenities on NE-4 (Sohna–Dausa–Lalsot–Sawai Madhopur–Kota–Vadodara–Bharuch), a breakdown demands reliable expressway-authorized recovery. HighwayHelp provides instant fuel delivery, battery jump starts, tyre support, and flatbed towing.",
    landmarks: [
      "Alipur / Sohna Starting Point",
      "Hilalpur & Nuh Interchange",
      "Dausa / Bhandarej Interchange",
      "Lalsot & Sawai Madhopur",
      "Kota & Ratlam Corridor",
      "Vadodara – Bharuch – Surat Stretch",
    ],
    commonIssues: [
      "Fuel exhaustion between wayside amenities",
      "High-speed tyre blowout & alloy damage",
      "Turbo/coolant hose failure at sustained speeds",
      "Long-distance flatbed towing to Jaipur, Gurgaon, or Vadodara",
    ],
    seoTitle: "Delhi Mumbai Expressway (NE-4) Roadside Assistance & Towing | HighwayHelp",
    seoDescription:
      "24×7 roadside assistance & flatbed car towing on Delhi-Mumbai Expressway (Sohna, Dausa, Sawai Madhopur, Vadodara). Emergency fuel, tyre & mechanic. Call +91 76689 66708.",
    seoKeywords: [
      "delhi mumbai expressway roadside assistance",
      "ne4 expressway towing",
      "sohna dausa highway mechanic",
      "delhi mumbai expressway fuel delivery",
    ],
  },
  {
    slug: "dwarka-expressway",
    name: "Dwarka Expressway (NH-248BB)",
    shortName: "Dwarka Expressway",
    type: "highway",
    stateOrCorridor: "Delhi Dwarka / IGI Airport • Gurgaon Sectors 80–115",
    eta: "10–20 mins",
    distanceOrCoverage: "Mahipalpur Shiv Murti to Kherki Daula (29 km)",
    tagline: "15-Minute Emergency Mechanic & Flatbed Towing on Dwarka Expressway",
    description:
      "Covering all elevated sections, tunnels, cloverleaf interchanges, and Sector 80–115 residential hubs along Dwarka Expressway. Whether your car stalls near IGI Airport tunnel, Bajghera border, or Kherki Daula cloverleaf, HighwayHelp arrives within 15 minutes 24×7.",
    landmarks: [
      "Shiv Murti / IGI Airport Tunnel",
      "Dwarka Sector 21 & Yashobhoomi",
      "Bajghera & Delhi–Gurgaon Border",
      "Gurgaon Sectors 102–115",
      "Basai & Hero Honda Chowk Link",
      "Kherki Daula Cloverleaf (CPR)",
    ],
    commonIssues: [
      "Battery jump start in high-rise basement parkings",
      "Sudden engine stall on elevated expressway ramps",
      "Flat tyre puncture & stepney swap",
      "Car key lockout near Sector 82–114 societies",
    ],
    seoTitle: "Dwarka Expressway Roadside Assistance & 24×7 Car Towing | HighwayHelp",
    seoDescription:
      "15-min roadside assistance on Dwarka Expressway (Delhi to Gurgaon Kherki Daula). 24×7 flatbed towing, battery jump start, flat tyre & car mechanic. Call +91 76689 66708.",
    seoKeywords: [
      "dwarka expressway roadside assistance",
      "dwarka expressway towing",
      "gurgaon sector 102 car mechanic",
      "igi airport car breakdown help",
    ],
  },
  {
    slug: "mumbai-pune-expressway",
    name: "Mumbai–Pune Expressway (Yashwantrao Chavan Expwy)",
    shortName: "Mumbai–Pune Expwy",
    type: "highway",
    stateOrCorridor: "Maharashtra • Kalamboli – Lonavala Ghat – Pune",
    eta: "15–30 mins",
    distanceOrCoverage: "94.5 km Expressway incl. Bor Ghat",
    tagline: "24×7 Ghat & Expressway Breakdown Recovery on Mumbai–Pune Expressway",
    description:
      "Steep Bor Ghat inclines near Khandala & Lonavala frequently trigger clutch burnouts, brake overheating, and coolant boils. HighwayHelp deploys specialized ghat-capable flatbed tow trucks and mechanics from Panvel/Kalamboli, Khalapur, Lonavala, and Talegaon/Pune 24×7.",
    landmarks: [
      "Kalamboli / Panvel Start",
      "Khalapur Toll Plaza & Food Mall",
      "Bor Ghat / Khandala & Lonavala",
      "Kamshet & Talegaon Toll",
      "Urse & Kiwale / Ravet Pune End",
    ],
    commonIssues: [
      "Clutch plate burnout & overheating on Khandala Ghat",
      "Brake fade & coolant boil-over",
      "Monsoon waterlogging & electrical stalls",
      "Flatbed towing to Mumbai, Navi Mumbai, or Pune dealerships",
    ],
    seoTitle: "Mumbai Pune Expressway Roadside Assistance & 24×7 Towing | HighwayHelp",
    seoDescription:
      "Stuck on Mumbai-Pune Expressway or Lonavala Ghat? 24×7 flatbed car towing, clutch/overheating mechanic, battery jump start & tyre repair. Call +91 76689 66708.",
    seoKeywords: [
      "mumbai pune expressway towing",
      "lonavala ghat car breakdown",
      "khalapur toll roadside assistance",
      "mumbai pune expressway mechanic",
    ],
  },
  {
    slug: "kmp-eastern-peripheral-expressway",
    name: "KMP (Western) & Eastern Peripheral Expressway",
    shortName: "KMP & EPE Expwy",
    type: "highway",
    stateOrCorridor: "Haryana & UP Ring Corridor • Kundli – Manesar – Palwal",
    eta: "20–30 mins",
    distanceOrCoverage: "270 km Complete NCR Ring Expressway",
    tagline: "24×7 Night-Safe Rescue on KMP & Eastern Peripheral Expressway",
    description:
      "Both KMP (Western Peripheral) and EPE (Eastern Peripheral) have remote stretches at night with minimal roadside shops. HighwayHelp provides reliable 24×7 GPS-dispatched towing, tyre puncture repair, fuel delivery, and jump-start service across Kundli, Bahadurgarh, Manesar, Sohna, Palwal, Greater Noida, and Baghpat.",
    landmarks: [
      "Kundli / Sonipat Interchange",
      "Kharkhoda & Bahadurgarh",
      "Farrukhnagar & Pachgaon (Manesar)",
      "Sohna & Palwal Interchange",
      "Sirsa (Greater Noida) & Dasna",
      "Baghpat & Ghaziabad EPE Stretch",
    ],
    commonIssues: [
      "Late-night fuel shortages & empty tanks",
      "Tyre punctures on remote expressway stretches",
      "Battery & alternator failure",
      "Safe flatbed evacuation to NCR cities",
    ],
    seoTitle: "KMP & Eastern Peripheral Expressway Roadside Assistance | HighwayHelp",
    seoDescription:
      "24×7 safe highway rescue on KMP (Kundli-Manesar-Palwal) & Eastern Peripheral Expressway. Fast towing, fuel delivery & tyre repair. Call +91 76689 66708.",
    seoKeywords: [
      "kmp expressway roadside assistance",
      "eastern peripheral expressway towing",
      "kundli manesar palwal mechanic",
      "kmp highway fuel delivery",
    ],
  },
  {
    slug: "agra-lucknow-expressway",
    name: "Agra–Lucknow Expressway",
    shortName: "Agra–Lucknow Expwy",
    type: "highway",
    stateOrCorridor: "Uttar Pradesh • 302 km 6-Lane Expressway",
    eta: "20–35 mins",
    distanceOrCoverage: "Agra – Etawah – Kannauj – Unnao – Lucknow",
    tagline: "24×7 Emergency Towing & Mobile Mechanic on Agra–Lucknow Expressway",
    description:
      "Fast roadside rescue across all 302 km of the Agra–Lucknow Expressway. Our partner flatbed tow trucks and technicians are positioned near Firozabad, Shikohabad, Saifai/Etawah, Kannauj, and Unnao/Lucknow toll gates for 24×7 breakdown, tyre, fuel, and accident recovery.",
    landmarks: [
      "Agra Fatehabad Road Toll",
      "Firozabad & Shikohabad",
      "Saifai / Etawah Cut",
      "Kannauj & Bilhaur",
      "Bangarmau & Unnao",
      "Lucknow Agra Expwy Toll Plaza",
    ],
    commonIssues: [
      "High-speed tyre blowouts & rim bends",
      "Fuel delivery between toll points",
      "Engine overheating & belt snaps",
      "Long-distance flatbed towing to Agra, Kanpur, or Lucknow",
    ],
    seoTitle: "Agra Lucknow Expressway Roadside Assistance & 24×7 Towing | HighwayHelp",
    seoDescription:
      "24×7 roadside assistance, flatbed towing, tyre repair & emergency fuel delivery on Agra-Lucknow Expressway. Fast dispatch near Etawah, Kannauj & Lucknow. Call +91 76689 66708.",
    seoKeywords: [
      "agra lucknow expressway towing",
      "agra lucknow expressway roadside assistance",
      "etawah kannauj car mechanic",
      "lucknow highway breakdown help",
    ],
  },
  {
    slug: "nh-44-north-south-highway",
    name: "NH-44 (GT Karnal Road – North–South Corridor)",
    shortName: "NH-44 Highway",
    type: "highway",
    stateOrCorridor: "Chandigarh • Panipat • Delhi • Agra • Nagpur • Hyderabad • Bengaluru",
    eta: "15–30 mins",
    distanceOrCoverage: "India's Longest National Highway Network",
    tagline: "24×7 Pan-India Roadside Assistance Along NH-44",
    description:
      "Whether your vehicle breaks down on GT Karnal Road (Delhi–Sonipat–Murthal–Panipat–Karnal–Ambala), Agra–Gwalior–Jhansi, Nagpur–Adilabad, or Hyderabad–Kurnool–Anantapur–Bengaluru Airport Road, HighwayHelp's pan-India NH-44 rescue fleet is ready 24×7.",
    landmarks: [
      "Singhu Border, Murthal & Sonipat",
      "Panipat, Karnal & Kurukshetra",
      "Ambala & Ludhiana Corridor",
      "Agra – Gwalior – Jhansi",
      "Nagpur – Hyderabad Stretch",
      "Kurnool – Devanahalli – Bengaluru",
    ],
    commonIssues: [
      "Dead battery at Murthal/highway dhabas",
      "Clutch & overheating breakdowns in highway congestion",
      "Flat tyre & wheel-bearing failures",
      "24×7 flatbed & hydraulic crane recovery",
    ],
    seoTitle: "NH-44 Roadside Assistance & 24×7 Highway Car Towing India | HighwayHelp",
    seoDescription:
      "24×7 car breakdown, flatbed towing, jump start & mobile mechanic along NH-44 (GT Karnal Road, Murthal, Panipat, Karnal, Ambala, Nagpur, Hyderabad, Bengaluru). Call +91 76689 66708.",
    seoKeywords: [
      "nh 44 roadside assistance",
      "gt karnal road car towing",
      "murthal panipat car mechanic 24x7",
      "nh44 highway breakdown service",
    ],
  },
  {
    slug: "samruddhi-mahamarg",
    name: "Samruddhi Mahamarg (Mumbai–Nagpur Expressway)",
    shortName: "Samruddhi Mahamarg",
    type: "highway",
    stateOrCorridor: "Maharashtra • Igatpuri – Shirdi – Sambhajinagar – Nagpur",
    eta: "20–35 mins",
    distanceOrCoverage: "701 km Hindu Hrudaysamrat Expressway",
    tagline: "24×7 Emergency Tyre, Fuel & Towing on Samruddhi Mahamarg",
    description:
      "Long high-speed concrete stretches on Samruddhi Mahamarg require rapid, dependable roadside backup. HighwayHelp coordinates 24×7 tyre burst recovery, emergency fuel delivery, on-spot mechanics, and flatbed towing across Nashik/Igatpuri, Shirdi, Chhatrapati Sambhajinagar, Jalna, Amravati, and Nagpur.",
    landmarks: [
      "Igatpuri & Sinnar (Nashik)",
      "Shirdi & Kopargaon",
      "Chhatrapati Sambhajinagar (Aurangabad)",
      "Jalna & Buldhana",
      "Washim & Amravati",
      "Wardha & Nagpur Zero Mile",
    ],
    commonIssues: [
      "Concrete-surface tyre blowouts",
      "Out-of-fuel emergencies between exits",
      "Overheating & battery failures",
      "Flatbed transport to nearest city dealership",
    ],
    seoTitle: "Samruddhi Mahamarg Roadside Assistance & 24×7 Towing | HighwayHelp",
    seoDescription:
      "24×7 car towing, tyre burst help, petrol/diesel delivery & mechanic on Samruddhi Mahamarg (Mumbai-Shirdi-Sambhajinagar-Nagpur). Call +91 76689 66708.",
    seoKeywords: [
      "samruddhi mahamarg roadside assistance",
      "samruddhi expressway towing",
      "shirdi nagpur highway car help",
    ],
  },
  {
    slug: "nh-19-delhi-kolkata-highway",
    name: "NH-19 (Delhi – Mathura – Kanpur – Varanasi – Kolkata)",
    shortName: "NH-19 Highway",
    type: "highway",
    stateOrCorridor: "Delhi • Faridabad • UP • Bihar • Jharkhand • West Bengal",
    eta: "15–30 mins",
    distanceOrCoverage: "Grand Trunk Road / Golden Quadrilateral East",
    tagline: "24×7 Breakdown & Towing Service Along NH-19",
    description:
      "Complete roadside assistance across Faridabad, Palwal, Mathura, Agra, Kanpur, Prayagraj, Varanasi, Dhanbad, Asansol, and Kolkata along NH-19. Fast 24×7 battery jump start, flat tyre repair, car lockout, fuel delivery, and flatbed towing.",
    landmarks: [
      "Faridabad & Palwal",
      "Mathura & Agra",
      "Kanpur & Fatehpur",
      "Prayagraj & Varanasi Bypass",
      "Dhanbad & Asansol",
      "Dankuni & Kolkata Approach",
    ],
    commonIssues: [
      "Highway traffic clutch & radiator failures",
      "Puncture & bent rim repairs",
      "Battery jump start & replacement",
      "24×7 crane & flatbed towing",
    ],
    seoTitle: "NH-19 Roadside Assistance & 24×7 Car Towing (Delhi–Kolkata) | HighwayHelp",
    seoDescription:
      "24×7 roadside assistance & towing on NH-19 across Faridabad, Palwal, Mathura, Kanpur, Prayagraj, Varanasi & Kolkata. Call +91 76689 66708.",
    seoKeywords: [
      "nh 19 roadside assistance",
      "faridabad mathura highway towing",
      "kanpur varanasi car breakdown help",
    ],
  },

  // --- MAJOR INDIAN CITIES & METRO HUBS ---
  {
    slug: "delhi-ncr",
    name: "Delhi NCR (All Delhi Zones & Ring Roads)",
    shortName: "Delhi NCR",
    type: "city",
    stateOrCorridor: "New Delhi • South, West, North, East & Central Delhi",
    eta: "15 mins",
    distanceOrCoverage: "100% Delhi Coverage 24×7",
    tagline: "15-Minute 24×7 Car Roadside Assistance Across All of Delhi",
    description:
      "From midnight battery jump starts in South Delhi, Chanakyapuri, and Dhaula Kuan to luxury flatbed towing near IGI Airport, Connaught Place, Dwarka, Rohini, Saket, Vasant Kunj, and Mayur Vihar—HighwayHelp delivers 15-minute doorstep and roadside car rescue across every Delhi pincode.",
    landmarks: [
      "South Delhi (Saket, GK, Hauz Khas, Vasant Kunj)",
      "Dhaula Kuan, Chanakyapuri & Connaught Place",
      "IGI Airport, Mahipalpur & Dwarka",
      "West Delhi (Janakpuri, Rajouri Garden, Punjabi Bagh)",
      "North Delhi (Rohini, Pitampura, Civil Lines)",
      "East Delhi (Mayur Vihar, Preet Vihar, Anand Vihar)",
    ],
    commonIssues: [
      "Dead battery in home or mall basement parking",
      "Car key lockout in markets & offices",
      "Flatbed towing for luxury & EV cars",
      "Monsoon waterlogging stall recovery",
    ],
    seoTitle: "24×7 Roadside Assistance in Delhi | 15-Min Car Towing & Mechanic — HighwayHelp",
    seoDescription:
      "Fastest 24×7 car roadside assistance in Delhi. 15-min battery jump start, flatbed towing, flat tyre, fuel delivery, car lockout & mobile mechanic. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance in delhi",
      "car towing service delhi 24x7",
      "battery jump start delhi",
      "car mechanic near me delhi",
    ],
  },
  {
    slug: "gurgaon",
    name: "Gurgaon (Gurugram) & Manesar",
    shortName: "Gurgaon",
    type: "city",
    stateOrCorridor: "Haryana • Cyber City, Golf Course Rd, Sohna Rd, NH-48",
    eta: "15 mins",
    distanceOrCoverage: "All Gurgaon Sectors 1–115 & Manesar",
    tagline: "24×7 Roadside Assistance & Flatbed Towing in Gurgaon",
    description:
      "Dedicated 24×7 Gurgaon rescue fleet stationed at DLF Cyber City, MG Road, Golf Course Road, Golf Course Extension, Sohna Road, Udyog Vihar, Southern Peripheral Road (SPR), Dwarka Expressway, and IMT Manesar. Fastest 15-minute response for battery jump starts, flat tyres, car lockouts, on-spot mechanics, and luxury flatbed towing.",
    landmarks: [
      "DLF Cyber City & Udyog Vihar",
      "MG Road & Golf Course Road (DLF Phases 1–5)",
      "Sohna Road & Golf Course Extension",
      "Sushant Lok, Sector 14, 29 & 56",
      "Dwarka Expressway Sectors 80–115",
      "IMT Manesar & NH-48 Hero Honda Chowk",
    ],
    commonIssues: [
      "Corporate office basement jump starts & towing",
      "Luxury sedan flatbed towing (DLF & Golf Course Rd)",
      "Flat tyre & tubeless puncture repair on Sohna Rd/NH-48",
      "24×7 car key unlocking & fuel delivery",
    ],
    seoTitle: "24×7 Roadside Assistance in Gurgaon | Car Towing & Mechanic — HighwayHelp",
    seoDescription:
      "Trusted 24×7 roadside assistance in Gurgaon (Cyber City, MG Road, Sohna Road, Golf Course Road, Manesar, Dwarka Expwy). 15-min dispatch. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance in gurgaon",
      "gurgaon car towing service 24x7",
      "battery jump start gurgaon",
      "car mechanic in gurgaon",
    ],
  },
  {
    slug: "noida-greater-noida",
    name: "Noida, Greater Noida & Noida Extension",
    shortName: "Noida & Gr. Noida",
    type: "city",
    stateOrCorridor: "Uttar Pradesh • Sectors 1–168, Expressway & Pari Chowk",
    eta: "15 mins",
    distanceOrCoverage: "Noida, Greater Noida West & Yamuna Expwy Link",
    tagline: "24×7 Car Breakdown, Jump Start & Towing in Noida & Greater Noida",
    description:
      "Rapid 15-minute roadside coverage across Noida Sectors 1–168, DND Flyway, Noida–Greater Noida Expressway, Sector 18, Sector 62 IT Park, Gaur City (Noida Extension), and Pari Chowk. Instant battery jump starts, flat tyre repair, car lockout, and flatbed towing.",
    landmarks: [
      "Noida Sector 18, 15, 16 & DND Flyway",
      "Sector 62, 63 & NH-24 Electronic City",
      "Noida–Greater Noida Expressway (Sectors 93–168)",
      "Noida Extension / Gaur City",
      "Pari Chowk, Knowledge Park & Alpha/Beta Sectors",
    ],
    commonIssues: [
      "High-rise society basement battery replacement",
      "Expressway breakdown & overheating recovery",
      "Flat tyre & stepney fitting",
      "Key lockout & emergency petrol delivery",
    ],
    seoTitle: "24×7 Roadside Assistance in Noida & Greater Noida | Car Towing — HighwayHelp",
    seoDescription:
      "Fast 24×7 roadside assistance in Noida & Greater Noida. 15-min battery jump start, flatbed car towing, puncture repair & mobile mechanic. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance noida",
      "car towing service noida",
      "greater noida car mechanic 24x7",
      "noida expressway breakdown help",
    ],
  },
  {
    slug: "faridabad-ghaziabad",
    name: "Faridabad & Ghaziabad",
    shortName: "Faridabad & Ghaziabad",
    type: "city",
    stateOrCorridor: "NCR • Mathura Rd NH-19, Indirapuram, NH-9 / DME",
    eta: "15–20 mins",
    distanceOrCoverage: "Faridabad, Ballabgarh, Indirapuram & Raj Nagar Ext",
    tagline: "24×7 Emergency Car Towing & Mechanic in Faridabad & Ghaziabad",
    description:
      "Complete 24×7 roadside assistance across Faridabad (NIT, Sector 15–21, Surajkund, Neharpar/Greater Faridabad, NH-19 Mathura Road) and Ghaziabad (Indirapuram, Vaishali, Vasundhara, Crossing Republik, Raj Nagar Extension, Delhi–Meerut Expressway).",
    landmarks: [
      "Faridabad Mathura Road (NH-19) & Badarpur Border",
      "Surajkund & Greater Faridabad (Neharpar)",
      "Indirapuram, Vaishali & Kaushambi",
      "Delhi–Meerut Expressway (NH-9)",
      "Raj Nagar Extension & Crossing Republik",
    ],
    commonIssues: [
      "Delhi–Meerut Expressway breakdown & towing",
      "Battery jump start & doorstep battery change",
      "Flat tyre puncture & stepney swap",
      "On-spot electrical & overheating mechanic",
    ],
    seoTitle: "24×7 Roadside Assistance in Faridabad & Ghaziabad | HighwayHelp",
    seoDescription:
      "Emergency 24×7 car towing, battery jump start, puncture repair & mechanic in Faridabad & Ghaziabad (Indirapuram, NH-19, Delhi-Meerut Expwy). Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance faridabad",
      "car towing ghaziabad indirapuram",
      "delhi meerut expressway towing",
    ],
  },
  {
    slug: "mumbai-navi-mumbai",
    name: "Mumbai, Navi Mumbai & Thane",
    shortName: "Mumbai & Thane",
    type: "city",
    stateOrCorridor: "Maharashtra • WEH, EEH, BKC, Bandra, Thane, Vashi, Panvel",
    eta: "15–25 mins",
    distanceOrCoverage: "South Mumbai to Virar, Thane & Panvel",
    tagline: "24×7 Flatbed Car Towing & Monsoon Breakdown Rescue in Mumbai",
    description:
      "Navigating Mumbai traffic and heavy monsoons requires specialized rapid-response recovery. HighwayHelp operates 24×7 across Western & Eastern Express Highways, Bandra-Worli Sea Link approaches, BKC, Andheri, Powai, Borivali, Thane, Ghodbunder Road, Vashi, Kharghar, and Panvel.",
    landmarks: [
      "Western & Eastern Express Highways",
      "South Mumbai, Worli, Dadar & BKC",
      "Andheri, Bandra, Powai & Goregaon",
      "Thane & Ghodbunder Road",
      "Navi Mumbai (Vashi, Nerul, Kharghar, Panvel)",
    ],
    commonIssues: [
      "Monsoon waterlogging engine stall flatbed towing",
      "Dead battery in tower podium/basement parking",
      "Express highway flat tyre & overheating",
      "Luxury car zero-damage flatbed recovery",
    ],
    seoTitle: "24×7 Roadside Assistance & Car Towing in Mumbai, Thane & Navi Mumbai | HighwayHelp",
    seoDescription:
      "24×7 car roadside assistance in Mumbai, Navi Mumbai & Thane. Flatbed towing, monsoon breakdown help, battery jump start & tyre repair. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance mumbai",
      "flatbed car towing mumbai 24x7",
      "navi mumbai thane car mechanic",
    ],
  },
  {
    slug: "pune",
    name: "Pune & Pimpri-Chinchwad (PCMC)",
    shortName: "Pune",
    type: "city",
    stateOrCorridor: "Maharashtra • Hinjewadi, Baner, Kharadi, Wakad, Bypass",
    eta: "15–25 mins",
    distanceOrCoverage: "Pune Metro, PCMC & Highway Approaches",
    tagline: "24×7 Car Roadside Assistance & Flatbed Towing in Pune",
    description:
      "Fast 24×7 car breakdown support across Hinjewadi IT Park, Wakad, Baner, Balewadi, Kothrud, Koregaon Park, Viman Nagar, Kharadi, Hadapsar, Katraj, and the Pune–Bengaluru Highway bypass.",
    landmarks: [
      "Hinjewadi Phases 1–3 & Wakad",
      "Baner, Aundh & Pashan",
      "Kharadi, Viman Nagar & Wagholi",
      "Koregaon Park, Camp & Shivajinagar",
      "Katraj, Warje & Mumbai–Pune Bypass",
    ],
    commonIssues: [
      "IT park basement battery jump start & replacement",
      "Highway bypass tyre puncture & towing",
      "Car key lockout & emergency fuel delivery",
      "On-spot OBD-II car mechanic",
    ],
    seoTitle: "24×7 Roadside Assistance in Pune | Car Towing & Mobile Mechanic — HighwayHelp",
    seoDescription:
      "24×7 roadside assistance in Pune & PCMC (Hinjewadi, Baner, Kharadi, Wakad). Fast flatbed towing, jump start, puncture repair & car lockout. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance pune",
      "car towing service pune 24x7",
      "hinjewadi car mechanic",
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru (Bangalore)",
    shortName: "Bengaluru",
    type: "city",
    stateOrCorridor: "Karnataka • ORR, Electronic City, Whitefield, Airport Rd, NICE Rd",
    eta: "15–25 mins",
    distanceOrCoverage: "All Bengaluru Zones & Mysuru Expressway",
    tagline: "24×7 Car Breakdown, EV Towing & Roadside Assistance in Bengaluru",
    description:
      "Round-the-clock roadside assistance across Outer Ring Road (ORR), Electronic City, Whitefield, Bellandur, Koramangala, Indiranagar, Hebbal, Kempegowda Airport Road (NH-44), NICE Road, and Bengaluru–Mysuru Expressway. EV-safe flatbed towing and instant mobile mechanics.",
    landmarks: [
      "Outer Ring Road (Marathahalli, Bellandur, Silk Board)",
      "Whitefield, Hoodi & KR Puram",
      "Electronic City & Hosur Road",
      "Hebbal, Yelahanka & Airport Road (NH-44)",
      "NICE Road & Bengaluru–Mysuru Expressway",
    ],
    commonIssues: [
      "EV & automatic car flatbed towing",
      "Bumper-to-bumper traffic clutch/overheating failures",
      "Apartment basement battery jump start & change",
      "Late-night Airport Road & NICE Road tyre/fuel rescue",
    ],
    seoTitle: "24×7 Roadside Assistance in Bengaluru | Car & EV Towing — HighwayHelp",
    seoDescription:
      "Fast 24×7 roadside assistance in Bengaluru (ORR, Whitefield, Electronic City, Airport Rd, NICE Rd). EV flatbed towing, jump start & mobile mechanic. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance bangalore",
      "car towing service bengaluru 24x7",
      "ev towing bangalore",
    ],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad & Nehru Outer Ring Road (ORR)",
    shortName: "Hyderabad",
    type: "city",
    stateOrCorridor: "Telangana • HITEC City, Gachibowli, ORR, Shamshabad",
    eta: "15–25 mins",
    distanceOrCoverage: "GHMC Limits & Full 158 km Hyderabad ORR",
    tagline: "24×7 Roadside Assistance in Hyderabad & Outer Ring Road",
    description:
      "Rapid highway and city breakdown rescue across HITEC City, Gachibowli, Madhapur, Banjara Hills, Jubilee Hills, Secunderabad, Shamshabad Airport, and all 19 interchanges of the Hyderabad Outer Ring Road (ORR).",
    landmarks: [
      "HITEC City, Gachibowli & Financial District",
      "Banjara Hills, Jubilee Hills & Kondapur",
      "Nehru Outer Ring Road (ORR) Exits 1–19",
      "Shamshabad RGIA Airport Approach",
      "Secunderabad, Uppal & LB Nagar",
    ],
    commonIssues: [
      "High-speed ORR tyre bursts & fuel exhaustion",
      "IT corridor basement battery jump starts",
      "Luxury & SUV flatbed towing",
      "24×7 car key unlocking & mechanical fixes",
    ],
    seoTitle: "24×7 Roadside Assistance in Hyderabad & ORR | Car Towing — HighwayHelp",
    seoDescription:
      "24×7 car roadside assistance in Hyderabad & Nehru ORR (HITEC City, Gachibowli, Shamshabad). Fast flatbed towing, tyre, fuel & battery help. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance hyderabad",
      "hyderabad orr towing service",
      "car mechanic gachibowli 24x7",
    ],
  },
  {
    slug: "jaipur",
    name: "Jaipur & Rajasthan Highway Hub",
    shortName: "Jaipur",
    type: "city",
    stateOrCorridor: "Rajasthan • Ajmer Rd NH-48, Tonk Rd, Delhi Rd, Ring Road",
    eta: "15–20 mins",
    distanceOrCoverage: "Jaipur City, Ring Road & Highway Approaches",
    tagline: "24×7 Car Towing & Highway Breakdown Rescue in Jaipur",
    description:
      "Complete roadside assistance across Jaipur city (Malviya Nagar, Vaishali Nagar, Mansarovar, C-Scheme, Jagatpura) and major tourist/highway links including Ajmer Road (NH-48), Delhi Road (Shahpura/Kotputli), Agra Road (Dausa), Tonk Road, and Sikar Road.",
    landmarks: [
      "Ajmer Road (NH-48) & 200 Feet Bypass",
      "Vaishali Nagar, Mansarovar & C-Scheme",
      "Malviya Nagar, Tonk Road & Airport",
      "Delhi Highway (Amer, Shahpura, Kotputli)",
      "Jaipur Ring Road & Agra Road",
    ],
    commonIssues: [
      "Summer desert-heat engine overheating & AC/belt snap",
      "Tourist vehicle breakdowns on Delhi/Agra/Udaipur highways",
      "Dead battery jump start & doorstep replacement",
      "24×7 flatbed towing to authorized showrooms",
    ],
    seoTitle: "24×7 Roadside Assistance in Jaipur | Car Towing & Mechanic — HighwayHelp",
    seoDescription:
      "24×7 roadside assistance in Jaipur & NH-48/Agra/Tonk highways. Fast car towing, battery jump start, flat tyre & mobile mechanic. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance jaipur",
      "car towing service jaipur 24x7",
      "jaipur highway car mechanic",
    ],
  },
  {
    slug: "chandigarh-tricity",
    name: "Chandigarh Tricity (Mohali, Panchkula & Zirakpur)",
    shortName: "Chandigarh Tricity",
    type: "city",
    stateOrCorridor: "Chandigarh • Punjab • Haryana • Shimla & Ambala Highways",
    eta: "15–20 mins",
    distanceOrCoverage: "Chandigarh, Mohali, Panchkula, Zirakpur & Pinjore",
    tagline: "24×7 Roadside Assistance in Chandigarh, Mohali, Panchkula & Shimla Highway",
    description:
      "Round-the-clock roadside assistance and flatbed towing across all Chandigarh sectors, Mohali Airport Road, Panchkula, Zirakpur, Kharar, Ambala Highway (NH-44), and the Himalayan Expressway (NH-5 towards Kasauli/Shimla).",
    landmarks: [
      "Chandigarh Sectors 1–63 & Madhya Marg",
      "Mohali, IT City & International Airport Road",
      "Zirakpur, Derabassi & Ambala NH-44",
      "Panchkula, Pinjore & Kalka",
      "Himalayan Expressway (Shimla / Kasauli Route)",
    ],
    commonIssues: [
      "Winter cold-crank dead battery jump starts",
      "Hill-climb clutch & overheating recovery on Shimla highway",
      "Flatbed towing for SUVs & luxury sedans",
      "24×7 puncture repair & fuel delivery",
    ],
    seoTitle: "24×7 Roadside Assistance in Chandigarh, Mohali & Panchkula | HighwayHelp",
    seoDescription:
      "Fast 24×7 roadside assistance & car towing in Chandigarh, Mohali, Panchkula, Zirakpur & Shimla Highway. 15-min response. Call +91 76689 66708.",
    seoKeywords: [
      "roadside assistance chandigarh",
      "car towing mohali zirakpur",
      "shimla highway car breakdown help",
    ],
  },
];

export const highwayLocations = locations.filter((l) => l.type === "highway");
export const cityLocations = locations.filter((l) => l.type === "city");

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locations.find((l) => l.slug === slug);
}
