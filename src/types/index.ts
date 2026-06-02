export interface Product {
  id: string;
  name: string;
  nameAr?: string;
  slug: string;
  description: string;
  descriptionAr?: string;
  shortDescription?: string;
  shortDescriptionAr?: string;
  price: number;
  salePrice?: number;
  originalPrice?: number;
  images: string[];
  category: string;
  categoryAr?: string;
  categorySlug?: string;
  rating: number;
  reviewCount: number;
  reviews?: number;
  inStock: boolean;
  stockCount?: number;
  featured: boolean;
  bestSeller?: boolean;
  tags: string[];
  designStory?: string;
  designStoryAr?: string;
  concept?: string;
  conceptAr?: string;
  materials?: string[];
  colorTheme?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  nameAr?: string;
  slug: string;
  description?: string;
  image: string;
  productCount?: number;
  count?: number;
}

export interface Service {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  image?: string;
  icon: string;
  features: string[];
  featuresAr?: string[];
  price: string;
}

export interface Testimonial {
  id: string;
  name: string;
  nameAr?: string;
  avatar: string;
  rating: number;
  comment: string;
  commentAr?: string;
  date?: string;
  title?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleAr?: string;
  slug: string;
  excerpt: string;
  excerptAr?: string;
  content: string;
  contentAr?: string;
  image: string;
  author: string;
  authorAvatar?: string;
  date: string;
  readTime: string;
  category: string;
  categoryAr?: string;
  tags: string[];
}

export interface FAQ {
  id: string;
  question: string;
  questionAr?: string;
  answer: string;
  answerAr?: string;
  category: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  width?: number;
  height?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  nameAr?: string;
  role: string;
  roleAr?: string;
  image: string;
  bio: string;
  bioAr?: string;
  skills?: string[];
  passion?: string;
  passionAr?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  titleAr?: string;
  slug: string;
  category: string;
  image: string;
  concept: string;
  conceptAr?: string;
  challenge: string;
  challengeAr?: string;
  solution: string;
  solutionAr?: string;
  materials: string[];
  tags: string[];
  date: string;
  featured: boolean;
}

export interface ColorPalette {
  id: string;
  name: string;
  nameAr?: string;
  colors: string[];
  image?: string;
}

export type PageName =
  | "home"
  | "museum"
  | "mood-board"
  | "case-studies"
  | "artisans"
  | "journal"
  | "customizer"
  | "contact";
