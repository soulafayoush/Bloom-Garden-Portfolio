import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "srv-1",
    title: "Wedding Decoration",
    description:
      "Transform your wedding venue into a floral wonderland. From breathtaking bridal bouquets and boutonnieres to grand arch installations and table centerpieces, our expert florists craft bespoke arrangements that perfectly match your theme and vision.",
    image: "/images/event-decor.jpg",
    icon: "Heart",
    features: [
      "Bridal & bridesmaid bouquets",
      "Ceremony arch & backdrop design",
      "Reception table centerpieces",
      "Boutonnieres & corsages",
      "On-site setup & coordination",
      "Complimentary consultation",
    ],
    price: "From $500",
  },
  {
    id: "srv-2",
    title: "Event Flowers",
    description:
      "Make every event unforgettable with stunning floral designs. Whether it's a birthday celebration, anniversary dinner, baby shower, or corporate gala, we create captivating arrangements that set the mood and leave a lasting impression on your guests.",
    image: "/images/event-decor.jpg",
    icon: "Sparkles",
    features: [
      "Custom-themed arrangements",
      "Stage & podium decoration",
      "Entrance & welcome displays",
      "Balloon & floral combinations",
      "Same-week turnaround available",
      "Event-day delivery & setup",
    ],
    price: "From $200",
  },
  {
    id: "srv-3",
    title: "Corporate Flowers",
    description:
      "Elevate your workspace with professionally curated floral subscriptions. Our corporate service provides fresh weekly or bi-weekly arrangements for lobbies, meeting rooms, and offices — enhancing your brand image and boosting employee well-being.",
    image: "/images/arrangement-1.jpg",
    icon: "Palette",
    features: [
      "Weekly & bi-weekly subscriptions",
      "Custom branding & color schemes",
      "Lobby & reception arrangements",
      "Conference room displays",
      "Seasonal rotation plans",
      "Dedicated account manager",
    ],
    price: "From $150/mo",
  },
  {
    id: "srv-4",
    title: "Custom Bouquets",
    description:
      "Design your dream bouquet with the guidance of our skilled florists. Choose from a wide selection of premium blooms, colors, and wrapping styles to create a one-of-a-kind arrangement that perfectly expresses your feelings and fits your budget.",
    image: "/images/mixed-bouquet.jpg",
    icon: "Gift",
    features: [
      "One-on-one design consultation",
      "Premium flower selection",
      "Custom wrapping & packaging",
      "Personalized greeting cards",
      "Size customization (S/M/L/XL)",
      "Photo preview before delivery",
    ],
    price: "From $35",
  },
  {
    id: "srv-5",
    title: "Same Day Delivery",
    description:
      "Need flowers in a hurry? Our reliable same-day delivery service ensures your thoughtful gift arrives fresh and on time, even when ordered at the last minute. Available across the city with eco-friendly packaging and real-time tracking.",
    image: "/images/delivery.jpg",
    icon: "Truck",
    features: [
      "Order before 2 PM for same-day",
      "Citywide coverage",
      "Real-time delivery tracking",
      "Eco-friendly packaging",
      "Photo confirmation on delivery",
      "7 days a week availability",
    ],
    price: "$12 flat rate",
  },
];
