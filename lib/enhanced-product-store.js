"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect } from 'react';

const initialProducts = [
  // Loans
  {
    id: "loan_001",
    name: "Personal Loan",
    category: "Loans",
    description: "Quick personal loans with minimal documentation and fast approval",
    features: ["Instant approval", "Minimal documentation", "Flexible tenure", "Competitive rates"],
    commission: 5.5,
    processingTime: "2-3 hours",
    minAmount: 25000,
    maxAmount: 2000000,
    eligibility: ["Age 21-65", "Minimum salary ₹25,000", "Good credit score"],
    documents: ["PAN Card", "Aadhaar Card", "Salary slips", "Bank statements"],
    isPopular: true,
    isNew: false,
    rating: 4.5,
    totalLeads: 1250,
    conversionRate: 68.5,
    tags: ["instant", "personal", "quick-approval"],
    companyId: "comp_001",
    companyName: "Alpha Finance Solutions",
    contactPerson: "Rajesh Kumar",
    contactEmail: "rajesh.kumar@alphafinance.com",
    contactPhone: "+91 98765 43210",
  },
  {
    id: "loan_002",
    name: "Business Loan",
    category: "Loans",
    description: "Fuel your business growth with our flexible business loan options",
    features: ["Up to ₹50 lakhs", "Flexible repayment", "Quick processing", "Collateral-free options"],
    commission: 6.2,
    processingTime: "3-5 days",
    minAmount: 100000,
    maxAmount: 5000000,
    eligibility: ["Business vintage 2+ years", "Annual turnover ₹10 lakhs+", "Good credit history"],
    documents: ["Business registration", "GST returns", "Bank statements", "ITR"],
    isPopular: true,
    isNew: false,
    rating: 4.3,
    totalLeads: 890,
    conversionRate: 72.1,
    tags: ["business", "growth", "collateral-free"],
  },
  {
    id: "loan_003",
    name: "Home Loan",
    category: "Loans",
    description: "Make your dream home a reality with our attractive home loan rates",
    features: ["Lowest interest rates", "Up to 30 years tenure", "Minimal processing fee", "Quick approval"],
    commission: 4.8,
    processingTime: "7-10 days",
    minAmount: 500000,
    maxAmount: 10000000,
    eligibility: ["Age 23-65", "Stable income", "Good credit score", "Property documents"],
    documents: ["Income proof", "Property papers", "Bank statements", "Identity proof"],
    isPopular: true,
    isNew: false,
    rating: 4.6,
    totalLeads: 2100,
    conversionRate: 65.8,
    tags: ["home", "property", "long-term"],
  },
  // Education Finance
  {
    id: "edu_001",
    name: "Education Loan",
    category: "Education",
    description: "Fund your higher education dreams with our comprehensive education loans",
    features: ["Up to ₹1 crore", "Moratorium period", "Tax benefits", "Covers all expenses"],
    commission: 4.2,
    processingTime: "5-7 days",
    minAmount: 50000,
    maxAmount: 10000000,
    eligibility: ["Admission confirmed", "Co-applicant required", "Good academic record"],
    documents: ["Admission letter", "Fee structure", "Academic records", "Income proof"],
    isPopular: true,
    isNew: false,
    rating: 4.4,
    totalLeads: 650,
    conversionRate: 58.9,
    tags: ["education", "higher-studies", "tax-benefits"],
  },
  {
    id: "edu_002",
    name: "BTech Admissions",
    category: "Education",
    description: "Complete BTech admission guidance with JEE counseling and college selection support",
    features: ["JEE counseling", "College selection", "Admission guidance", "Loan assistance"],
    commission: 4.8,
    processingTime: "1-2 days",
    minAmount: 15000,
    maxAmount: 500000,
    eligibility: ["JEE qualified", "12th passed", "Age 17-25"],
    documents: ["JEE scorecard", "12th marksheet", "Category certificate", "Income certificate"],
    isPopular: true,
    isNew: true,
    rating: 4.7,
    totalLeads: 420,
    conversionRate: 75.2,
    tags: ["btech", "engineering", "jee", "counseling"],
  },
  {
    id: "edu_003",
    name: "MBBS Admissions",
    category: "Education",
    description: "MBBS admission support with NEET counseling and medical college guidance",
    features: ["NEET counseling", "Medical college guidance", "Seat allocation", "Document verification"],
    commission: 5.2,
    processingTime: "1-2 days",
    minAmount: 25000,
    maxAmount: 800000,
    eligibility: ["NEET qualified", "12th with PCB", "Age 17-25"],
    documents: ["NEET scorecard", "12th marksheet", "Category certificate", "Medical fitness"],
    isPopular: true,
    isNew: true,
    rating: 4.8,
    totalLeads: 380,
    conversionRate: 78.5,
    tags: ["mbbs", "medical", "neet", "counseling"],
  },
  // ... more products as per your original list, truncated here for brevity
];

// let initialCategories = [];

// const FetchCommision = async () => {
//   const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/commision`);
//   const data = await response.json();
//   initialCategories = data;
// }

// FetchCommision();



const initialTemplates = [
  {
    id: "template_001",
    name: "Quick Personal Loan",
    category: "Loans",
    description: "Pre-filled template for urgent personal loan requirements",
    prefilledData: {
      loanAmount: 100000,
      tenure: 24,
      purpose: "Personal expenses",
      employmentType: "Salaried",
    },
    isActive: true,
  },
  {
    id: "template_002",
    name: "Student Education Loan",
    category: "Education",
    description: "Template for students seeking education financing",
    prefilledData: {
      courseType: "Higher Education",
      loanAmount: 500000,
      courseDuration: 4,
      institutionType: "University",
    },
    isActive: true,
  },
  {
    id: "template_003",
    name: "Family Health Insurance",
    category: "Insurance",
    description: "Comprehensive health coverage for families",
    prefilledData: {
      familySize: 4,
      coverageAmount: 500000,
      policyType: "Family Floater",
      preExistingConditions: false,
    },
    isActive: true,
  },
  {
    id: "template_004",
    name: "Instant Cash Advance",
    category: "Credit Card to Cash",
    description: "Quick cash advance from credit card",
    prefilledData: {
      cashAmount: 50000,
      repaymentTenure: 6,
      urgency: "Immediate",
      cardType: "Regular",
    },
    isActive: true,
  },
];

export const useEnhancedProductStore = create(
  persist((set, get) => ({
    products: initialProducts,
    categories: [],
    favorites: [],
    comparison: null,
    templates: initialTemplates,
    recommendations: [],
    filters: {
      category: "all",
      minCommission: 0,
      maxCommission: 20,
      processingTime: "all",
      minAmount: 0,
      maxAmount: 100000000,
      isPopular: null,
      isNew: null,
    },
    searchTerm: "",
    loading: false,
    error: null,

    selectedCategory: null,
    selectedProduct: null,

    setSelectedCategory: (category) =>
      set({ selectedCategory: category }),

    setSelectedProduct: (product) =>
      set({ selectedProduct: product }),

    resetSelection: () =>
      set({
        selectedCategory: null,
        selectedProduct: null,
      }),

      getPopularProductsByCategory: (category) =>
  get().products.filter(
    (p) => p.category === category && p.isPopular
  ),

searchProducts: (query, category) =>
  get().products.filter((p) => {
    const matchesCategory = !category || p.category === category;
    const matchesQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());

    return matchesCategory && matchesQuery;
  }),

  fetchCategories: async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/commision`);
    const data = await res.json();
    set({ categories: data });
  } catch (err) {
    console.error(err);
  }
},

    // Product operations
    getProducts: () => get().products,
    getProductById: (id) => get().products.find((p) => p.id === id),
    getProductsByCategory: (category) => get().products.filter((p) => p.category === category),
    getPopularProducts: () => get().products.filter((p) => p.isPopular),
    getNewProducts: () => get().products.filter((p) => p.isNew),
    getFavoriteProducts: () => {
      const { products, favorites } = get();
      return products.filter((p) => favorites.includes(p.id));
    },

    // Search and filter
    setSearchTerm: (term) => set({ searchTerm: term }),
    setFilters: (newFilters) => set((state) => ({ filters: { ...state.filters, ...newFilters } })),
    getFilteredProducts: () => {
      const { products, filters, searchTerm } = get();
      return products.filter((product) => {
        const matchesSearch =
          !searchTerm ||
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCategory = filters.category === "all" || product.category === filters.category;
        const matchesCommission =
          product.commission >= filters.minCommission && product.commission <= filters.maxCommission;
        const matchesAmount =
          product.minAmount >= filters.minAmount && product.maxAmount <= filters.maxAmount;

        const matchesPopular = filters.isPopular === null || product.isPopular === filters.isPopular;
        const matchesNew = filters.isNew === null || product.isNew === filters.isNew;

        let matchesProcessingTime = true;
        if (filters.processingTime !== "all") {
          switch (filters.processingTime) {
            case "instant":
              matchesProcessingTime =
                product.processingTime.includes("minute") || product.processingTime === "Instant";
              break;
            case "1-3 days":
              matchesProcessingTime =
                product.processingTime.includes("1-3") || product.processingTime.includes("2-3");
              break;
            case "1 week":
              matchesProcessingTime =
                product.processingTime.includes("week") || product.processingTime.includes("7");
              break;
            case "2+ weeks":
              matchesProcessingTime =
                product.processingTime.includes("15") || product.processingTime.includes("30");
              break;
          }
        }

        return (
          matchesSearch &&
          matchesCategory &&
          matchesCommission &&
          matchesAmount &&
          matchesPopular &&
          matchesNew &&
          matchesProcessingTime
        );
      });
    },
    clearFilters: () =>
      set({
        filters: {
          category: "all",
          minCommission: 0,
          maxCommission: 20,
          processingTime: "all",
          minAmount: 0,
          maxAmount: 100000000,
          isPopular: null,
          isNew: null,
        },
        searchTerm: "",
      }),

    // Favorites
    addToFavorites: (productId) => set((state) => ({ favorites: [...state.favorites, productId] })),
    removeFromFavorites: (productId) => set((state) => ({ favorites: state.favorites.filter((id) => id !== productId) })),
    toggleFavorite: (productId) => {
      const { favorites } = get();
      if (favorites.includes(productId)) {
        get().removeFromFavorites(productId);
      } else {
        get().addToFavorites(productId);
      }
    },

    // Comparison
    addToComparison: (product) =>
      set((state) => {
        const currentComparison = state.comparison || { products: [], criteria: [] };
        if (currentComparison.products.length >= 3) return state;
        if (currentComparison.products.find((p) => p.id === product.id)) return state;
        return {
          comparison: {
            products: [...currentComparison.products, product],
            criteria: ["commission", "processingTime", "minAmount", "maxAmount", "rating"],
          },
        };
      }),
    removeFromComparison: (productId) =>
      set((state) => {
        if (!state.comparison) return state;
        return {
          comparison: {
            ...state.comparison,
            products: state.comparison.products.filter((p) => p.id !== productId),
          },
        };
      }),
    clearComparison: () => set({ comparison: null }),
    getComparisonData: () => get().comparison,

    // Templates
    getTemplates: () => get().templates,
    getTemplatesByCategory: (category) => get().templates.filter((t) => t.category === category),
    addTemplate: (templateData) =>
      set((state) => ({
        templates: [
          ...state.templates,
          {
            ...templateData,
            id: `template_${Date.now()}`,
          },
        ],
      })),
    updateTemplate: (id, updates) =>
      set((state) => ({
        templates: state.templates.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      })),
    deleteTemplate: (id) => set((state) => ({ templates: state.templates.filter((t) => t.id !== id) })),

    // Recommendations
    getRecommendations: (userProfile) => {
      const { products } = get();
      // Simple recommendation logic based on user profile (can be extended)
      const recommendations = products
        .filter((p) => p.isPopular || p.rating >= 4.5)
        .slice(0, 5)
        .map((product) => ({
          product,
          score: Math.random() * 100,
          reasons: ["High conversion rate", "Popular choice", "Good commission"],
        }));
      return recommendations;
    },
    refreshRecommendations: (userProfile) => {
      const recommendations = get().getRecommendations(userProfile);
      set({ recommendations });
    },

    // Analytics
    getProductAnalytics: (productId) => {
      const product = get().getProductById(productId);
      if (!product) {
        return {
          totalLeads: 0,
          conversionRate: 0,
          avgCommission: 0,
          popularityScore: 0,
        };
      }
      return {
        totalLeads: product.totalLeads,
        conversionRate: product.conversionRate,
        avgCommission: product.commission,
        popularityScore: product.rating * 20,
      };
    },

    getCategoryAnalytics: (category) => {
      const products = get().getProductsByCategory(category);
      return {
        totalProducts: products.length,
        avgCommission: products.reduce((sum, p) => sum + p.commission, 0) / (products.length || 1),
        totalLeads: products.reduce((sum, p) => sum + p.totalLeads, 0),
        avgConversionRate: products.reduce((sum, p) => sum + p.conversionRate, 0) / (products.length || 1),
      };
    },

    // Utility
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
    clearError: () => set({ error: null }),
  }),
    {
      name: "enhanced-product-store",
      partialize: (state) => ({
        products: state.products,
        categories: state.categories,
        favorites: state.favorites,
        templates: state.templates,
      }),
    }
  ));
