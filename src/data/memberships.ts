export interface MembershipPlan {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  priceYearly: string;
  priceMonthlyHint: string;
  validity: string;
  subtitle: string;
  features: string[];
  whatsappText: string;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "silver-city",
    name: "Silver City RSA",
    priceYearly: "₹999",
    priceMonthlyHint: "₹83 / month",
    validity: "Valid for 1 Year · 1 Car",
    subtitle: "Essential urban roadside peace of mind for daily city commuters.",
    features: [
      "3 Free On-Spot RSA Services / Year",
      "Free Battery Jump Start & Stepney Change",
      "Free Emergency Fuel Delivery (fuel cost extra)",
      "Free Car Key Lockout Assistance",
      "Priority 15–25 Min City Dispatch",
      "5% Discount on Partner Garage Labour",
    ],
    whatsappText:
      "Hi HighwayHelp, I want to activate the Silver City RSA Membership Plan (₹999/year).",
  },
  {
    id: "platinum-pan-india",
    name: "Platinum Pan-India Plan",
    badge: "MOST POPULAR",
    popular: true,
    priceYearly: "₹1,599",
    priceMonthlyHint: "₹133 / month",
    validity: "Valid for 1 Year · Pan-India Highways & Cities",
    subtitle:
      "Our flagship complete coverage for city & national highway road trips.",
    features: [
      "6 Free RSA Services (Jump Start, Stepney, Fuel, Lockout)",
      "2 Free Flatbed / Wheel-Lift Tows (up to 40 km each)",
      "100% Pan-India Cities & National Highways Coverage",
      "Priority 15-Min Emergency Highway Dispatch",
      "10% Discount on Verified Partner Auto Garages",
      "24×7 Dedicated Highway Rescue Coordinator",
    ],
    whatsappText:
      "Hi HighwayHelp, I want to purchase the Platinum Pan-India RSA Membership Plan (₹1,599/year).",
  },
  {
    id: "highway-pro-family",
    name: "Highway Pro SUV / 2-Car",
    badge: "BEST FOR ROAD TRIPS",
    priceYearly: "₹2,999",
    priceMonthlyHint: "₹249 / month",
    validity: "Valid for 1 Year · Up to 2 Family Cars / Luxury / EV",
    subtitle:
      "Unlimited worry-free expressway protection for SUVs, EVs & 2-car families.",
    features: [
      "Unlimited Battery Jump Start, Flat Tyre & Key Lockout",
      "4 Free Zero-Damage Flatbed Tows (up to 100 km each)",
      "Luxury, AWD, 4×4 & Electric Vehicle (EV) Priority Flatbed",
      "Free OBD-II On-Spot Mechanic Diagnosis Visits",
      "15% Discount at Verified Partner Garages + Battery Exchange Bonus",
      "Emergency Taxi / Hotel Coordination on Remote Highways",
    ],
    whatsappText:
      "Hi HighwayHelp, I want to enroll in the Highway Pro SUV / 2-Car Annual RSA Plan (₹2,999/year).",
  },
];
