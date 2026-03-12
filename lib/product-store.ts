"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type Product = {
  id: string
  name: string
  category: string
  description: string
  shortDescription: string
  pricing: {
    type: "fixed" | "percentage" | "range"
    value: string
    details: string
  }
  features: string[]
  benefits: string[]
  requirements: string[]
  processingTime: string
  minAmount?: number
  maxAmount?: number
  interestRate?: string
  tenure?: string
  eligibility: string[]
  documents: string[]
  partnerCompany: string
  profitMargin: number
  rating: number
  reviewCount: number
  isPopular: boolean
  isFeatured: boolean
  imageUrl: string
  galleryImages: string[]
  brochureUrl?: string
  applicationUrl?: string
  tags: string[]
}

const mockProducts: Product[] = [
  {
    id: "home-loan-premium",
    name: "Premium Home Loan",
    category: "Loans",
    description:
      "Get your dream home with our premium home loan offering competitive interest rates, flexible tenure options, and quick processing. Perfect for first-time buyers and property investors.",
    shortDescription: "Competitive rates starting from 8.5% with flexible tenure up to 30 years",
    pricing: {
      type: "percentage",
      value: "8.5% - 12%",
      details: "Interest rates vary based on credit score and loan amount",
    },
    features: [
      "Loan amount up to ₹5 Crores",
      "Tenure up to 30 years",
      "Minimal documentation",
      "Quick approval in 7 days",
      "Zero prepayment charges after 1 year",
      "Doorstep service available",
    ],
    benefits: [
      "Tax benefits under Section 80C and 24B",
      "No hidden charges",
      "Flexible EMI options",
      "Top-up loan facility",
      "Balance transfer option",
    ],
    requirements: ["Age: 21-65 years", "Minimum income: ₹25,000/month", "Credit score: 650+", "Employment: 2+ years"],
    processingTime: "7-10 business days",
    minAmount: 500000,
    maxAmount: 50000000,
    interestRate: "8.5% - 12%",
    tenure: "5-30 years",
    eligibility: ["Indian citizen", "Stable income source", "Good credit history", "Property documents ready"],
    documents: [
      "Identity proof",
      "Address proof",
      "Income proof",
      "Bank statements (6 months)",
      "Property documents",
      "Passport size photos",
    ],
    partnerCompany: "Alpha Finance",
    profitMargin: 20,
    rating: 4.8,
    reviewCount: 1247,
    isPopular: true,
    isFeatured: true,
    imageUrl: "/placeholder.svg?height=400&width=600",
    galleryImages: [
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    brochureUrl: "#",
    applicationUrl: "#",
    tags: ["home loan", "property", "real estate", "investment"],
  },
  {
    id: "health-insurance-family",
    name: "Family Health Insurance",
    category: "Insurance",
    description:
      "Comprehensive health insurance coverage for your entire family with cashless treatment at 10,000+ hospitals nationwide. Includes pre and post hospitalization expenses.",
    shortDescription: "Complete family coverage with ₹10L sum insured and cashless treatment",
    pricing: {
      type: "fixed",
      value: "₹15,000 - ₹45,000",
      details: "Annual premium based on family size and age",
    },
    features: [
      "Sum insured up to ₹50 Lakhs",
      "Cashless treatment at 10,000+ hospitals",
      "Pre & post hospitalization coverage",
      "Day care procedures covered",
      "Annual health check-up",
      "Ambulance charges covered",
    ],
    benefits: [
      "No waiting period for accidents",
      "Maternity coverage after 2 years",
      "Mental health coverage",
      "Alternative treatment coverage",
      "Worldwide emergency coverage",
    ],
    requirements: [
      "Age: 18-65 years for adults",
      "Medical examination for 45+ years",
      "Disclosure of pre-existing conditions",
    ],
    processingTime: "2-3 business days",
    minAmount: 15000,
    maxAmount: 45000,
    eligibility: ["Indian resident", "Age limit compliance", "Medical fitness", "Premium payment capability"],
    documents: [
      "Identity proof",
      "Address proof",
      "Age proof",
      "Medical reports (if any)",
      "Passport size photos",
      "Previous policy documents",
    ],
    partnerCompany: "Gamma Insurance",
    profitMargin: 30,
    rating: 4.6,
    reviewCount: 892,
    isPopular: true,
    isFeatured: false,
    imageUrl: "/placeholder.svg?height=400&width=600",
    galleryImages: ["/placeholder.svg?height=300&width=400", "/placeholder.svg?height=300&width=400"],
    tags: ["health insurance", "family", "medical", "cashless"],
  },
  {
    id: "mba-admission-consulting",
    name: "MBA Admission Consulting",
    category: "Education",
    description:
      "Expert guidance for MBA admissions to top B-schools in India and abroad. Complete support from application to interview preparation with 95% success rate.",
    shortDescription: "Expert MBA admission guidance with 95% success rate for top B-schools",
    pricing: {
      type: "range",
      value: "₹50,000 - ₹2,50,000",
      details: "Package varies based on target schools and services",
    },
    features: [
      "Profile evaluation and strategy",
      "Application essay writing",
      "Interview preparation",
      "Scholarship guidance",
      "Visa assistance",
      "Post-admission support",
    ],
    benefits: [
      "95% success rate",
      "Expert mentors from top B-schools",
      "Personalized guidance",
      "Mock interviews",
      "Application tracking",
      "Lifetime alumni network",
    ],
    requirements: ["Bachelor's degree", "GMAT/CAT scores", "Work experience (preferred)", "English proficiency"],
    processingTime: "3-6 months",
    minAmount: 50000,
    maxAmount: 250000,
    eligibility: ["Graduate in any discipline", "Entrance exam scores", "Career goals clarity", "Financial capability"],
    documents: [
      "Academic transcripts",
      "Entrance exam scores",
      "Work experience certificates",
      "Recommendation letters",
      "Statement of purpose",
      "Passport copy",
    ],
    partnerCompany: "Beta Education",
    profitMargin: 25,
    rating: 4.9,
    reviewCount: 456,
    isPopular: false,
    isFeatured: true,
    imageUrl: "/placeholder.svg?height=400&width=600",
    galleryImages: [
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    brochureUrl: "#",
    tags: ["MBA", "education", "consulting", "admission"],
  },
  {
    id: "legal-business-setup",
    name: "Business Setup & Legal Services",
    category: "Legal Services",
    description:
      "Complete business registration and legal compliance services including company incorporation, GST registration, trademark filing, and ongoing legal support.",
    shortDescription: "End-to-end business setup with legal compliance and trademark protection",
    pricing: {
      type: "range",
      value: "₹10,000 - ₹1,00,000",
      details: "Based on business type and services required",
    },
    features: [
      "Company incorporation",
      "GST registration",
      "Trademark filing",
      "Legal documentation",
      "Compliance management",
      "Ongoing legal support",
    ],
    benefits: [
      "Expert legal guidance",
      "Fast processing",
      "Complete documentation",
      "Compliance assurance",
      "Cost-effective packages",
      "Post-setup support",
    ],
    requirements: ["Business plan clarity", "Required documents", "Registered address", "Director/Partner details"],
    processingTime: "15-30 business days",
    minAmount: 10000,
    maxAmount: 100000,
    eligibility: ["Indian citizen/entity", "Valid business concept", "Required documentation", "Compliance readiness"],
    documents: ["PAN card", "Aadhaar card", "Address proof", "Bank statements", "Business plan", "NOC from landlord"],
    partnerCompany: "Delta Legal",
    profitMargin: 35,
    rating: 4.7,
    reviewCount: 324,
    isPopular: false,
    isFeatured: false,
    imageUrl: "/placeholder.svg?height=400&width=600",
    galleryImages: ["/placeholder.svg?height=300&width=400", "/placeholder.svg?height=300&width=400"],
    tags: ["legal", "business", "incorporation", "compliance"],
  },
  {
    id: "luxury-apartment-investment",
    name: "Luxury Apartment Investment",
    category: "Real Estate",
    description:
      "Premium residential apartments in prime locations with guaranteed returns and modern amenities. Perfect for investment and personal use with flexible payment plans.",
    shortDescription: "Premium apartments with 12% assured returns and world-class amenities",
    pricing: {
      type: "range",
      value: "₹75L - ₹3.5Cr",
      details: "Price varies by location, size, and amenities",
    },
    features: [
      "Prime location properties",
      "Modern amenities",
      "Guaranteed rental returns",
      "Flexible payment plans",
      "Ready to move options",
      "Investment advisory",
    ],
    benefits: [
      "12% assured returns",
      "Capital appreciation",
      "Tax benefits",
      "Professional management",
      "Liquidity options",
      "Rental guarantee",
    ],
    requirements: ["Investment capacity", "Income proof", "Credit verification", "Legal documentation"],
    processingTime: "30-45 business days",
    minAmount: 7500000,
    maxAmount: 35000000,
    eligibility: ["Indian citizen/NRI", "Financial capability", "Investment goals", "Legal compliance"],
    documents: [
      "Identity proof",
      "Income proof",
      "Bank statements",
      "Investment declaration",
      "Address proof",
      "PAN card",
    ],
    partnerCompany: "Epsilon Properties",
    profitMargin: 15,
    rating: 4.5,
    reviewCount: 189,
    isPopular: true,
    isFeatured: false,
    imageUrl: "/placeholder.svg?height=400&width=600",
    galleryImages: [
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    brochureUrl: "#",
    applicationUrl: "#",
    tags: ["real estate", "investment", "apartment", "luxury"],
  },
]

interface ProductStore {
  products: Product[]
  selectedProduct: Product | null
  loading: boolean
  error: string | null

  // Actions
  setSelectedProduct: (product: Product | null) => void
  getProductsByCategory: (category: string) => Product[]
  getFeaturedProducts: () => Product[]
  getPopularProducts: () => Product[]
  searchProducts: (query: string) => Product[]
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: mockProducts,
      selectedProduct: null,
      loading: false,
      error: null,

      setSelectedProduct: (product) => set({ selectedProduct: product }),

      getProductsByCategory: (category) => {
        return get().products.filter((product) => product.category === category)
      },

      getFeaturedProducts: () => {
        return get().products.filter((product) => product.isFeatured)
      },

      getPopularProducts: () => {
        return get().products.filter((product) => product.isPopular)
      },

      searchProducts: (query) => {
        const products = get().products
        const lowercaseQuery = query.toLowerCase()
        return products.filter(
          (product) =>
            product.name.toLowerCase().includes(lowercaseQuery) ||
            product.description.toLowerCase().includes(lowercaseQuery) ||
            product.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
        )
      },

      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: "product-store",
      partialize: (state) => ({ products: state.products }),
    },
  ),
)
