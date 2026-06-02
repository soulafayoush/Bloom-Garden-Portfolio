import type { FAQ } from "@/types";

export const faqs: FAQ[] = [
  // ---- Delivery ----
  {
    id: "faq-1",
    question: "What areas do you deliver to?",
    answer:
      "We currently deliver across the entire city and surrounding suburbs. For addresses outside our standard delivery zone, we offer extended delivery for an additional fee. You can check delivery availability by entering your postcode during checkout.",
    category: "delivery",
  },
  {
    id: "faq-2",
    question: "Do you offer same-day delivery?",
    answer:
      "Yes! Place your order before 2:00 PM and we'll deliver your flowers the same day. Same-day delivery is available 7 days a week, including holidays. Orders placed after 2:00 PM will be scheduled for the next available delivery slot.",
    category: "delivery",
  },
  {
    id: "faq-3",
    question: "Can I schedule a specific delivery time?",
    answer:
      "Absolutely. During checkout, you can select your preferred delivery date and time slot (morning, afternoon, or evening). While we make every effort to deliver at your chosen time, peak seasons may cause slight delays. We'll send you a real-time tracking link so you can monitor your delivery.",
    category: "delivery",
  },
  // ---- Orders ----
  {
    id: "faq-4",
    question: "How do I place an order?",
    answer:
      "You can order directly through our website by browsing our collection and adding items to your cart. Alternatively, you can call us or send a WhatsApp message with your requirements. For large or custom orders, we recommend booking a free consultation with our florists.",
    category: "orders",
  },
  {
    id: "faq-5",
    question: "Can I modify or cancel my order?",
    answer:
      "Orders can be modified or cancelled up to 24 hours before the scheduled delivery time. Please contact our customer service team as soon as possible. If your order has already been prepared or is out for delivery, a cancellation fee may apply.",
    category: "orders",
  },
  {
    id: "faq-6",
    question: "Do you offer subscriptions or recurring orders?",
    answer:
      "Yes, we offer weekly, bi-weekly, and monthly flower subscription plans. Subscribers enjoy exclusive discounts, priority delivery, and the convenience of fresh flowers arriving regularly without having to reorder. You can pause, modify, or cancel your subscription at any time.",
    category: "orders",
  },
  // ---- Flowers ----
  {
    id: "faq-7",
    question: "How long will my flowers last?",
    answer:
      "With proper care, most fresh-cut flowers last 7–14 days. We include a care card with every order containing tips like changing water daily, trimming stems at an angle, and keeping flowers away from direct sunlight and heat sources. Preserved and dried arrangements can last 6 months to over a year.",
    category: "flowers",
  },
  {
    id: "faq-8",
    question: "Are your flowers sourced sustainably?",
    answer:
      "We are committed to ethical sourcing. The majority of our flowers come from certified sustainable farms that prioritize fair labor practices and minimal environmental impact. We also source locally whenever possible to reduce our carbon footprint and support local growers.",
    category: "flowers",
  },
  {
    id: "faq-9",
    question: "Can I request a custom arrangement not shown on your website?",
    answer:
      "Absolutely! We love bringing unique visions to life. Contact us with your ideas — including preferred flowers, colors, style, and budget — and our talented florists will design a bespoke arrangement just for you. We can also send you a photo preview before finalizing.",
    category: "flowers",
  },
  // ---- Payment ----
  {
    id: "faq-10",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, American Express), Apple Pay, Google Pay, and bank transfers. For corporate accounts and large orders, we also offer invoicing with NET 30 payment terms. All online transactions are secured with industry-standard encryption.",
    category: "payment",
  },
];
