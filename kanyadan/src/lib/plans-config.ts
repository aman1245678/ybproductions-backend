export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  pricePrefix?: string;
  priceUnit?: string;
  badge?: string;
  duration: string;
  matches: string;
  vendorDiscount?: string;
  features: string[];
  popular?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export const AUTHENTICATION_FEE_NOTICE =
  "A nominal payment of ₹100/- (Rupees One Hundred Only) towards UPI / bank-account linkage authentication applies to all registrations. Importantly, the entire ₹100 amount will be adjusted against your first paid subscription.";

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "plan-free",
    name: "FREE",
    price: 0,
    badge: "Register Profile",
    duration: "Starter",
    matches: "Unlimited Search • Connect up to 3 Profiles",
    features: [
      "Create your matrimonial profile",
      "Unlimited profile search across classifications",
      "Connect limited to 3 profiles",
      "Personal Account Dashboard & Wishlist",
      "₹100/- nominal bank/debit authentication applies",
    ],
  },
  {
    id: "plan-silver",
    name: "SILVER",
    price: 2000,
    priceUnit: "/- per month",
    duration: "1 Month",
    matches: "Unlimited Search • Connect up to 5 Profiles",
    features: [
      "Unlimited search across all zones",
      "Connect with up to 5 profiles",
      "Family photo access upon mutual consent",
      "Admin-moderated Message Centre",
      "Priority customer support",
    ],
  },
  {
    id: "plan-gold",
    name: "GOLD",
    price: 5000,
    badge: "Most Popular",
    duration: "3 Months",
    matches: "Unlimited Search • Connect up to 25 Profiles",
    popular: true,
    vendorDiscount: "Includes 2 Free AstroConnect Sessions + 1 Online Event",
    features: [
      "Unlimited search for 3 months",
      "Connect with up to 25 profiles",
      "2 sessions of free AstroConnect included",
      "1 curated online matchmaking event included",
      "Consent-gated ChatBox & guided introductions",
    ],
  },
  {
    id: "plan-diamond",
    name: "DIAMOND",
    price: 8500,
    badge: "Best Value",
    duration: "6 Months",
    matches: "Unlimited Search • Connect up to 70 Profiles",
    vendorDiscount: "Includes 5 Free AstroConnect Sessions + 3 Online Events",
    features: [
      "Unlimited search for 6 months",
      "Connect with up to 70 profiles",
      "5 sessions of free AstroConnect included",
      "3 curated online matchmaking events included",
      "Priority relationship manager coordination",
    ],
  },
  {
    id: "plan-meetup-ticket",
    name: "TICKET TO MEETUP",
    price: 3000,
    pricePrefix: "Starting at",
    priceUnit: "/- per person",
    badge: "Subscribed Members Only",
    duration: "Per Meetup",
    matches: "In-Person Curated Family Meetup",
    ctaLabel: "Book Meetup Ticket",
    features: [
      "Exclusively for subscribed Aashirwaad members",
      "Entry for 1 person to curated offline meetup",
      "Meet prospective families & candidates in person",
      "On-site matchmaking host & guided introductions",
      "Hospitality & curated venue refreshments included",
    ],
  },
];

export const WEDDING_MANAGEMENT_CATEGORIES = [
  "End to end wedding management",
  "Venue",
  "Music Band and Dhol",
  "Gifts and Trousseau",
  "Skin and Makeup",
  "Dance and Choreography",
  "Performances",
  "Costumes Designing/ Renting",
  "Mehndi",
  "Jewellery-Fashion jewellery/Precious gems",
  "Décor",
  "Catering",
  "Travel management",
  "Furniture",
] as const;

export const PARTNER_CATEGORIES = [
  { id: "end-to-end", name: "End to End Wedding Management", icon: "👑" },
  { id: "venue", name: "Venue & Banquet Halls", icon: "🏰" },
  { id: "music", name: "Music Band and Dhol", icon: "🥁" },
  { id: "gifts", name: "Gifts and Trousseau", icon: "🎁" },
  { id: "makeup", name: "Skin and Makeup", icon: "💄" },
  { id: "dance", name: "Dance and Choreography", icon: "💃" },
  { id: "performances", name: "Live Performances", icon: "🎤" },
  { id: "costumes", name: "Costumes Designing / Renting", icon: "👘" },
  { id: "mehndi", name: "Mehndi Artists", icon: "🌿" },
  { id: "jewellery", name: "Fashion & Precious Jewellery", icon: "💍" },
  { id: "decor", name: "Wedding Décor & Mandap", icon: "🌸" },
  { id: "catering", name: "Catering & Cuisine", icon: "🍽️" },
  { id: "travel", name: "Travel Management", icon: "🚗" },
  { id: "furniture", name: "Event Furniture & Setup", icon: "🪑" },
];
