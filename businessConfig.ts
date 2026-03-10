// ============================================================
// BUSINESS CONFIG — Infinite Cartridges | Eau Claire, WI
// Prospect site — easyOrder: false
// Colors: Navy #23305E (primary) | Green #5FA800 (accent)
// ============================================================

const EASY_ORDER_USERNAME = ''; // Not a customer yet

export const BUSINESS = {
  name: "Infinite Cartridges",
  shortName: "Infinite",
  city: "Eau Claire",
  state: "WI",
  region: "Eau Claire Area",
  address: "2823 London Rd, Suite #6",
  zip: "54701",
  phone: "(715) 839-9733",
  phoneDial: "7158399733",
  email: "shari@infinitecartridges.com",
  fax: "",
  website: "https://infinitecartridges.com",
  yearsInBusiness: "10+",   // PLACEHOLDER — verify exact founding year
  logoLight: "/Logo/InfiniteCartridges_Logo.png",
  logoDark: "/Logo/InfiniteCartridges_Logo.png",
  dealerPhoto: "",
  images: {
    heroBackground: "/Logo/Images/office-bkgrd002.jpg",
    heroGraphics: [
      "/Logo/Images/printer-hero003.png",
    ],
    blogPost1: "https://picsum.photos/seed/ink1/800/600",
    blogPost2: "https://picsum.photos/seed/ink2/800/600",
    blogPost3: "https://picsum.photos/seed/ink3/800/600",
  },
  googleMapsEmbed:
    "https://maps.google.com/maps?q=2823+London+Rd+Suite+6+Eau+Claire+WI+54701&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=2823+London+Rd+Suite+6+Eau+Claire+WI+54701",
  easyOrderUsername: EASY_ORDER_USERNAME,
  quoteUrl: EASY_ORDER_USERNAME
    ? `https://www.cartridgereorder.com/user/${EASY_ORDER_USERNAME}/quote.html`
    : "#",
  loginUrl: EASY_ORDER_USERNAME
    ? `https://www.cartridgereorder.com/user/${EASY_ORDER_USERNAME}/login.html`
    : "#",
  signupUrl: EASY_ORDER_USERNAME
    ? `https://www.cartridgereorder.com/user/${EASY_ORDER_USERNAME}/signup.html`
    : "#",
  blogUrl: "",
  officeHours: {
    days: "Monday – Friday",
    hours: "9:00 AM – 6:00 PM",
    timezone: "CST",
  },
  social: {
    facebook: "",
    twitter: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  // Brand colors — Infinite Cartridges navy + green
  colors: {
    primary: "#23305E",      // navy — brand primary
    primary600: "#1C2750",   // buttons
    primary700: "#151D3D",   // hover states
    primary900: "#0D1226",   // dark backgrounds
    secondary: "#5FA800",    // green accent
    secondary600: "#4D8A00",
    secondary700: "#3D6E00",
  },
};

export const STATS = {
  ordersShipped: "50K+",      // PLACEHOLDER
  happyCustomers: "10K+",     // PLACEHOLDER
  googleRating: "5.0",
  reviewCount: "4",
  yearsLabel: `${BUSINESS.yearsInBusiness} Years in ${BUSINESS.city}`,
};

export const REVIEWS = [
  {
    id: "1",
    author: "Keith Gunderson",
    rating: 5,
    text: "Exceptional service for my business. Anytime I need more toner a quick email and it is shipped right out. Great service!",
    date: "Jun 2023",
  },
  {
    id: "2",
    author: "Christopher Rodriguez",
    rating: 5,
    text: "Outstanding customer service! Sharon on the phone was excellent at explaining the different toners and recommended the right actions to get my printer running at top shape. My go-to printing supply store.",
    date: "Jan 2022",
  },
  {
    id: "3",
    author: "Susan Carol",
    rating: 5,
    text: "Always happy with the service and quality I receive. Staff is super helpful! Especially if you're in the market for a new printer and want one that will print cheap. Lifelong customer here.",
    date: "Apr 2022",
  },
];

export const FAQS = [
  {
    question: "Do you guarantee your cartridges?",
    answer:
      "Yes - 100% guaranteed. Every cartridge we sell is tested for quality. If it doesn't perform, we make it right.",
  },
  {
    question: "Do you offer compatible (non-OEM) cartridges?",
    answer:
      "We carry both OEM and high-quality compatible cartridges. Our team can help you find the right option for your printer and budget.",
  },
  {
    question: "Can I order online or by phone?",
    answer: `You can reach us at (715) 839-9733 or email shari@infinitecartridges.com. For Eau Claire area businesses, we also offer shipping on request.`,
  },
  {
    question: "Do you handle bulk orders for businesses?",
    answer:
      "Absolutely. We work with local Eau Claire businesses of all sizes and can set up recurring supply orders so you never run out.",
  },
];

// ─── SITE STRUCTURE ──────────────────────────────────────────────────────────
export const SITE = {
  multiPage: false,     // single scroll page for prospects
  easyOrder: false,     // hide EasyOrder section — they're not a customer yet
  pages: {
    about: false,
    contact: false,
    returns: false,
    managedPrint: false,
    printerRepair: false,
    leasingPlans: false,
    privacyPolicy: false,
    shippingPolicy: false,
    worksheet: false,
  },
};
