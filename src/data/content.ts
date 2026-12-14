export interface TestimonialItem {
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const testimonials: TestimonialItem[] = [
  {
    name: "Rohit Malhotra",
    location: "NH-48 near Manesar Toll, Gurgaon",
    service: "Flatbed Car Towing",
    rating: 5,
    quote:
      "My automatic SUV's gearbox locked up at 11:40 PM on NH-48 near Manesar. Called HighwayHelp on +91 76689 66708 — their hydraulic flatbed truck reached in 18 minutes, loaded my car cleanly without a single scratch, and dropped it at the Gurgaon showroom.",
    dateLabel: "2 weeks ago · Verified Google Review",
  },
  {
    name: "Priya Deshmukh",
    location: "Lonavala Ghat, Mumbai–Pune Expressway",
    service: "Overheating & On-Spot Mechanic",
    rating: 5,
    quote:
      "Our car started steaming midway up Khandala Ghat with family onboard. HighwayHelp's mechanic arrived in 22 minutes with coolant, a replacement hose clamp, and OBD scanner. Fixed it on the spot and saved our weekend trip!",
    dateLabel: "1 month ago · Verified Google Review",
  },
  {
    name: "Amit Verma",
    location: "DLF Cyber City / MG Road, Gurgaon",
    service: "Battery Jump Start & Replacement",
    rating: 5,
    quote:
      "Dead battery inside a basement parking late evening. Technician arrived in 14 minutes with a surge-safe booster, tested my alternator, and even replaced my dead 4-year-old battery with a sealed Amaron unit with instant buyback discount.",
    dateLabel: "3 weeks ago · Verified Google Review",
  },
  {
    name: "Neha Kapoor",
    location: "Dwarka Expressway, Delhi–Gurgaon",
    service: "Flat Tyre & Stepney Change",
    rating: 5,
    quote:
      "Had a sudden rear tyre puncture on Dwarka Expressway at dusk. The lug nuts were completely jammed from the last service. HighwayHelp's van arrived with an impact wrench and safety cones and changed my stepney in 10 minutes flat.",
    dateLabel: "1 month ago · Verified Google Review",
  },
  {
    name: "Sandeep Singhania",
    location: "Jewar Toll, Yamuna Expressway",
    service: "Emergency Fuel Delivery",
    rating: 5,
    quote:
      "Misjudged the fuel gauge on Yamuna Expressway and ran dry 15 km before the next pump. HighwayHelp delivered 5 litres of diesel in a sealed safety can, bled the air-lock, and charged a super fair transparent fee.",
    dateLabel: "3 weeks ago · Verified Google Review",
  },
  {
    name: "Karthik Nair",
    location: "Outer Ring Road, Bengaluru",
    service: "Damage-Free Car Key Lockout",
    rating: 5,
    quote:
      "Accidentally locked my smart key inside the boot while loading groceries. Their lockout specialist unlocked my car in 4 minutes using a soft air wedge—zero scratches on the paint or rubber beading. Lifesavers!",
    dateLabel: "2 months ago · Verified Google Review",
  },
];

export const homeFaqs: FAQItem[] = [
  {
    question: "How fast does HighwayHelp reach a breakdown location?",
    answer:
      "Our average arrival time is 15–20 minutes in metro cities (Delhi NCR, Gurgaon, Noida, Mumbai, Pune, Bengaluru, Hyderabad, Jaipur, Chandigarh) and 20–35 minutes along major Indian National Highways and Expressways.",
  },
  {
    question: "Is HighwayHelp really available 24×7, including late nights and highways?",
    answer:
      "Yes! Our Pan-India central highway dispatch room and 1,200+ GPS-tracked flatbed tow trucks, recovery cranes, and mobile mechanic vans operate 24 hours a day, 365 days a year—including midnight, monsoons, and public holidays.",
  },
  {
    question: "Do you provide zero-damage flatbed towing for luxury, automatic, and EV cars?",
    answer:
      "Absolutely. We dispatch hydraulic tilt-bed flatbed trucks with soft nylon wheel straps specifically designed for low-ground-clearance luxury cars (BMW, Mercedes, Audi, Porsche), AWD/4×4 SUVs, automatic gearboxes, and Electric Vehicles (EVs).",
  },
  {
    question: "Which cities and National Highways do you cover?",
    answer:
      "We cover 500+ Indian cities and all major expressways & National Highways including Delhi NCR, Gurgaon, Noida, Faridabad, Ghaziabad, Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Jaipur, Chandigarh, Ahmedabad, Kolkata, NH-48, NH-44, NH-19, Yamuna Expressway, Delhi–Mumbai Expressway (NE-4), Dwarka Expressway, KMP/EPE, Agra–Lucknow Expressway, Mumbai–Pune Expressway, and Samruddhi Mahamarg.",
  },
  {
    question: "How is pricing calculated? Are there any hidden night or highway charges?",
    answer:
      "Never. We share a clear, upfront estimate over call or WhatsApp before dispatching our technician or tow truck. You only pay the agreed price—with digital GST invoices available for motor insurance reimbursement.",
  },
  {
    question: "Do I need an annual membership to book emergency roadside assistance?",
    answer:
      "No membership is required! Anyone can call +91 76689 66708 for instant on-demand pay-per-use assistance. If you travel frequently on highways, you can also buy our Platinum Pan-India Annual Membership (₹1,599/year) for 6 free RSA services + 2 free flatbed tows.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, Cash, and provide GST bills compatible with insurance RSA claims.",
  },
  {
    question: "Do you also assist two-wheelers, superbikes, and commercial vehicles?",
    answer:
      "Yes, we provide battery jump starts, fuel delivery, puncture repair, and dedicated strap-secured flatbed towing for two-wheelers, superbikes, passenger cars, SUVs, and light commercial vehicles.",
  },
];

export const whyChooseUs = [
  {
    title: "True 24×7×365 Highway Desk",
    desc: "Instant live human coordinator on +91 76689 66708—day, night, monsoon, or national holiday.",
    icon: "Clock",
  },
  {
    title: "15–25 Min Avg. Dispatch",
    desc: "GPS-staged tow trucks & mechanic vans positioned near toll plazas and city hubs.",
    icon: "Zap",
  },
  {
    title: "Zero-Damage Luxury & EV Flatbeds",
    desc: "Hydraulic tilt-beds with soft wheel straps—zero bumper scrape or drivetrain risk.",
    icon: "Truck",
  },
  {
    title: "Verified Multi-Brand Technicians",
    desc: "Trained mechanics equipped with OBD-II scanners, surge-safe boosters & impact tools.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Upfront Pricing",
    desc: "Fixed quotes shared before dispatch—no hidden highway or midnight surcharges.",
    icon: "IndianRupee",
  },
  {
    title: "Live GPS Tracking & WhatsApp Pin",
    desc: "Share your live location in 1 click and track your approaching rescue van in real time.",
    icon: "MapPin",
  },
  {
    title: "Pan-India Highways & 500+ Cities",
    desc: "Unified coverage across NH-48, NH-44, Yamuna, Delhi–Mumbai, Mumbai–Pune & major metros.",
    icon: "Globe",
  },
  {
    title: "Insurance-Ready GST Invoices",
    desc: "Receive digital GST bills & distance logs ready for smooth motor insurance reimbursement.",
    icon: "FileCheck2",
  },
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Call or WhatsApp SOS",
    desc: "Dial +91 76689 66708 or tap WhatsApp / fill our 30-second GPS form with your car issue.",
  },
  {
    step: "02",
    title: "Share Live GPS Location",
    desc: "Send your 1-click GPS pin or nearest highway KM stone / toll plaza landmark.",
  },
  {
    step: "03",
    title: "Nearest Unit Dispatched",
    desc: "Upfront quote confirmed & our closest GPS-tracked flatbed or mechanic is dispatched immediately.",
  },
  {
    step: "04",
    title: "Back on the Road Safely",
    desc: "On-spot repair or safe zero-damage workshop drop with digital UPI/Card payment & GST bill.",
  },
];
