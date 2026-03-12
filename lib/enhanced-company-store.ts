"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type CompanyAccessLevel = "basic" | "standard" | "premium" | "enterprise"
export type PartnershipStatus = "pending" | "active" | "suspended" | "terminated"
export type DocumentStatus = "pending" | "approved" | "rejected"

export interface CompanyContact {
  id: string
  name: string
  email: string
  phone: string
  role: string
  isPrimary: boolean
  isActive: boolean
}

export interface CompanyDocument {
  id: string
  name: string
  type: string
  url: string
  uploadedAt: string
  status: DocumentStatus
  approvedBy?: string
  approvedAt?: string
  notes?: string
}

export interface CompanyAddress {
  street: string
  city: string
  state: string
  pincode: string
  country: string
}

export interface CompanyPerformance {
  totalLeads: number
  convertedLeads: number
  conversionRate: number
  averageResponseTime: number // in hours
  customerSatisfactionScore: number // 1-5
  monthlyTarget: number
  currentMonthLeads: number
}

export interface OperatingHours {
  monday: { open: string; close: string; isOpen: boolean }
  tuesday: { open: string; close: string; isOpen: boolean }
  wednesday: { open: string; close: string; isOpen: boolean }
  thursday: { open: string; close: string; isOpen: boolean }
  friday: { open: string; close: string; isOpen: boolean }
  saturday: { open: string; close: string; isOpen: boolean }
  sunday: { open: string; close: string; isOpen: boolean }
}

export interface CommissionStructure {
  baseRate: number
  tierRates: {
    tier1: { min: number; max: number; rate: number }
    tier2: { min: number; max: number; rate: number }
    tier3: { min: number; max: number; rate: number }
  }
  bonusIncentives: {
    volumeBonus: number // percentage bonus for high volume
    qualityBonus: number // percentage bonus for high conversion
  }
}

export interface Company {
  id: string
  name: string
  category: string
  description: string
  website?: string
  logo?: string
  
  // Contact Information
  contacts: CompanyContact[]
  address: CompanyAddress
  
  // Partnership Details
  partnershipStatus: PartnershipStatus
  accessLevel: CompanyAccessLevel
  partnershipStartDate: string
  contractEndDate?: string
  
  // Business Details
  businessRegistrationNumber: string
  gstNumber?: string
  panNumber: string
  
  // Performance Metrics
  performance: CompanyPerformance
  
  // Operational Details
  operatingHours: OperatingHours
  servicesOffered: string[]
  targetMarkets: string[]
  
  // Financial Details
  commissionStructure: CommissionStructure
  paymentTerms: string
  
  // Documents
  documents: CompanyDocument[]
  
  // System Fields
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy: string
  lastModifiedBy: string
  
  // Additional Metadata
  tags: string[]
  notes: string
  priority: "low" | "medium" | "high"
}

interface CompanyStore {
  companies: Company[]
  loading: boolean
  error: string | null
  searchQuery: string
  filterStatus: PartnershipStatus | "all"
  filterAccessLevel: CompanyAccessLevel | "all"
  
  // Company CRUD operations
  addCompany: (company: Omit<Company, "id" | "createdAt" | "updatedAt">) => Promise<boolean>
  updateCompany: (id: string, updates: Partial<Company>) => Promise<boolean>
  deleteCompany: (id: string) => Promise<boolean>
  getCompanyById: (id: string) => Company | undefined
  
  // Contact management
  addContact: (companyId: string, contact: Omit<CompanyContact, "id">) => Promise<boolean>
  updateContact: (companyId: string, contactId: string, updates: Partial<CompanyContact>) => Promise<boolean>
  deleteContact: (companyId: string, contactId: string) => Promise<boolean>
  
  // Document management
  addDocument: (companyId: string, document: Omit<CompanyDocument, "id" | "uploadedAt" | "status">) => Promise<boolean>
  updateDocumentStatus: (companyId: string, documentId: string, status: DocumentStatus, approvedBy?: string, notes?: string) => Promise<boolean>
  deleteDocument: (companyId: string, documentId: string) => Promise<boolean>
  
  // Performance tracking
  updatePerformance: (companyId: string, performance: Partial<CompanyPerformance>) => Promise<boolean>
  
  // Filtering and search
  setSearchQuery: (query: string) => void
  setFilterStatus: (status: PartnershipStatus | "all") => void
  setFilterAccessLevel: (level: CompanyAccessLevel | "all") => void
  getFilteredCompanies: () => Company[]
  
  // Analytics
  getCompanyStats: () => {
    total: number
    active: number
    pending: number
    suspended: number
    byAccessLevel: Record<CompanyAccessLevel, number>
    averagePerformance: {
      conversionRate: number
      responseTime: number
      satisfaction: number
    }
  }
  
  // Utility functions
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

const defaultOperatingHours: OperatingHours = {
  monday: { open: "09:00", close: "18:00", isOpen: true },
  tuesday: { open: "09:00", close: "18:00", isOpen: true },
  wednesday: { open: "09:00", close: "18:00", isOpen: true },
  thursday: { open: "09:00", close: "18:00", isOpen: true },
  friday: { open: "09:00", close: "18:00", isOpen: true },
  saturday: { open: "10:00", close: "16:00", isOpen: true },
  sunday: { open: "10:00", close: "16:00", isOpen: false },
}

const defaultCommissionStructure: CommissionStructure = {
  baseRate: 5.0,
  tierRates: {
    tier1: { min: 0, max: 100000, rate: 5.0 },
    tier2: { min: 100001, max: 500000, rate: 6.0 },
    tier3: { min: 500001, max: Infinity, rate: 7.0 },
  },
  bonusIncentives: {
    volumeBonus: 1.0,
    qualityBonus: 0.5,
  },
}

const initialCompanies: Company[] = [
  {
    id: "comp_1",
    name: "Alpha Financial Services",
    category: "Financial Services",
    description: "Leading provider of personal and business loans with competitive rates and quick processing.",
    website: "https://alphafinancial.com",
    logo: "/placeholder.svg?height=60&width=60",
    
    contacts: [
      {
        id: "contact_1",
        name: "Rajesh Kumar",
        email: "rajesh@alphafinancial.com",
        phone: "+91 98765 43210",
        role: "Partnership Manager",
        isPrimary: true,
        isActive: true,
      },
      {
        id: "contact_2",
        name: "Sneha Patel",
        email: "sneha@alphafinancial.com",
        phone: "+91 98765 43211",
        role: "Operations Head",
        isPrimary: false,
        isActive: true,
      },
    ],
    
    address: {
      street: "123 Business District, Tower A, Floor 15",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India",
    },
    
    partnershipStatus: "active",
    accessLevel: "premium",
    partnershipStartDate: "2023-01-15",
    contractEndDate: "2025-01-14",
    
    businessRegistrationNumber: "U65923MH2020PTC123456",
    gstNumber: "27ABCDE1234F1Z5",
    panNumber: "ABCDE1234F",
    
    performance: {
      totalLeads: 450,
      convertedLeads: 315,
      conversionRate: 70.0,
      averageResponseTime: 2.5,
      customerSatisfactionScore: 4.6,
      monthlyTarget: 50,
      currentMonthLeads: 38,
    },
    
    operatingHours: defaultOperatingHours,
    servicesOffered: ["Personal Loans", "Business Loans", "Home Loans", "Car Loans"],
    targetMarkets: ["Mumbai", "Delhi", "Bangalore", "Chennai"],
    
    commissionStructure: {
      baseRate: 6.5,
      tierRates: {
        tier1: { min: 0, max: 200000, rate: 6.5 },
        tier2: { min: 200001, max: 1000000, rate: 7.5 },
        tier3: { min: 1000001, max: Infinity, rate: 8.5 },
      },
      bonusIncentives: {
        volumeBonus: 1.5,
        qualityBonus: 1.0,
      },
    },
    
    paymentTerms: "Net 30 days",
    
    documents: [
      {
        id: "doc_1",
        name: "Business Registration Certificate",
        type: "registration",
        url: "/documents/alpha_registration.pdf",
        uploadedAt: "2023-01-10T10:00:00Z",
        status: "approved",
        approvedBy: "admin@multiearnhub.com",
        approvedAt: "2023-01-12T14:30:00Z",
      },
      {
        id: "doc_2",
        name: "GST Certificate",
        type: "tax",
        url: "/documents/alpha_gst.pdf",
        uploadedAt: "2023-01-10T10:05:00Z",
        status: "approved",
        approvedBy: "admin@multiearnhub.com",
        approvedAt: "2023-01-12T14:35:00Z",
      },
    ],
    
    isActive: true,
    createdAt: "2023-01-10T09:00:00Z",
    updatedAt: "2024-01-15T16:30:00Z",
    createdBy: "admin@multiearnhub.com",
    lastModifiedBy: "admin@multiearnhub.com",
    
    tags: ["premium", "high-volume", "financial"],
    notes: "Excellent partner with consistent performance and quick response times.",
    priority: "high",
  },
  
  {
    id: "comp_2",
    name: "Beta Insurance Solutions",
    category: "Insurance",
    description: "Comprehensive insurance solutions for individuals and businesses with 24/7 customer support.",
    website: "https://betainsurance.com",
    logo: "/placeholder.svg?height=60&width=60",
    
    contacts: [
      {
        id: "contact_3",
        name: "Priya Sharma",
        email: "priya@betainsurance.com",
        phone: "+91 98765 43220",
        role: "Business Development Manager",
        isPrimary: true,
        isActive: true,
      },
    ],
    
    address: {
      street: "456 Insurance Plaza, Block B, Floor 8",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
      country: "India",
    },
    
    partnershipStatus: "active",
    accessLevel: "standard",
    partnershipStartDate: "2023-03-20",
    contractEndDate: "2025-03-19",
    
    businessRegistrationNumber: "U66010DL2021PTC234567",
    gstNumber: "07FGHIJ5678K2L6",
    panNumber: "FGHIJ5678K",
    
    performance: {
      totalLeads: 280,
      convertedLeads: 182,
      conversionRate: 65.0,
      averageResponseTime: 3.2,
      customerSatisfactionScore: 4.3,
      monthlyTarget: 35,
      currentMonthLeads: 28,
    },
    
    operatingHours: defaultOperatingHours,
    servicesOffered: ["Health Insurance", "Life Insurance", "Vehicle Insurance", "Travel Insurance"],
    targetMarkets: ["Delhi", "Gurgaon", "Noida", "Faridabad"],
    
    commissionStructure: defaultCommissionStructure,
    paymentTerms: "Net 15 days",
    
    documents: [
      {
        id: "doc_3",
        name: "IRDAI License",
        type: "license",
        url: "/documents/beta_irdai.pdf",
        uploadedAt: "2023-03-15T11:00:00Z",
        status: "approved",
        approvedBy: "admin@multiearnhub.com",
        approvedAt: "2023-03-18T15:00:00Z",
      },
    ],
    
    isActive: true,
    createdAt: "2023-03-15T10:00:00Z",
    updatedAt: "2024-01-10T12:00:00Z",
    createdBy: "admin@multiearnhub.com",
    lastModifiedBy: "admin@multiearnhub.com",
    
    tags: ["insurance", "standard", "reliable"],
    notes: "Good partner with steady performance. Room for improvement in response times.",
    priority: "medium",
  },
  
  {
    id: "comp_3",
    name: "Gamma Education Consultants",
    category: "Education",
    description: "Expert education consultancy services for higher education, skill development, and professional courses.",
    website: "https://gammaeducation.com",
    logo: "/placeholder.svg?height=60&width=60",
    
    contacts: [
      {
        id: "contact_4",
        name: "Dr. Amit Verma",
        email: "amit@gammaeducation.com",
        phone: "+91 98765 43230",
        role: "Director",
        isPrimary: true,
        isActive: true,
      },
      {
        id: "contact_5",
        name: "Kavya Reddy",
        email: "kavya@gammaeducation.com",
        phone: "+91 98765 43231",
        role: "Counselor",
        isPrimary: false,
        isActive: true,
      },
    ],
    
    address: {
      street: "789 Education Hub, Wing C, Floor 3",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      country: "India",
    },
    
    partnershipStatus: "active",
    accessLevel: "premium",
    partnershipStartDate: "2023-06-01",
    contractEndDate: "2025-05-31",
    
    businessRegistrationNumber: "U80302KA2022PTC345678",
    gstNumber: "29KLMNO9012P3Q7",
    panNumber: "KLMNO9012P",
    
    performance: {
      totalLeads: 320,
      convertedLeads: 256,
      conversionRate: 80.0,
      averageResponseTime: 1.8,
      customerSatisfactionScore: 4.8,
      monthlyTarget: 40,
      currentMonthLeads: 42,
    },
    
    operatingHours: defaultOperatingHours,
    servicesOffered: ["MBA Admissions", "Engineering Admissions", "Study Abroad", "Skill Development"],
    targetMarkets: ["Bangalore", "Hyderabad", "Chennai", "Pune"],
    
    commissionStructure: {
      baseRate: 8.0,
      tierRates: {
        tier1: { min: 0, max: 50000, rate: 8.0 },
        tier2: { min: 50001, max: 200000, rate: 9.0 },
        tier3: { min: 200001, max: Infinity, rate: 10.0 },
      },
      bonusIncentives: {
        volumeBonus: 2.0,
        qualityBonus: 1.5,
      },
    },
    
    paymentTerms: "Net 7 days",
    
    documents: [
      {
        id: "doc_4",
        name: "Education License",
        type: "license",
        url: "/documents/gamma_education_license.pdf",
        uploadedAt: "2023-05-25T09:00:00Z",
        status: "approved",
        approvedBy: "admin@multiearnhub.com",
        approvedAt: "2023-05-28T11:00:00Z",
      },
      {
        id: "doc_5",
        name: "Accreditation Certificate",
        type: "certification",
        url: "/documents/gamma_accreditation.pdf",
        uploadedAt: "2023-05-25T09:05:00Z",
        status: "approved",
        approvedBy: "admin@multiearnhub.com",
        approvedAt: "2023-05-28T11:05:00Z",
      },
    ],
    
    isActive: true,
    createdAt: "2023-05-25T08:00:00Z",
    updatedAt: "2024-01-20T14:00:00Z",
    createdBy: "admin@multiearnhub.com",
    lastModifiedBy: "admin@multiearnhub.com",
    
    tags: ["education", "premium", "high-conversion"],
    notes: "Outstanding partner with excellent conversion rates and customer satisfaction.",
    priority: "high",
  },
]

export const useCompanyStore = create<CompanyStore>()(
  persist(
    (set, get) => ({
      companies: initialCompanies,
      loading: false,
      error: null,
      searchQuery: "",
      filterStatus: "all",
      filterAccessLevel: "all",

      addCompany: async (companyData) => {
        try {
          set({ loading: true, error: null })
          
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 500))
          
          const newCompany: Company = {
            ...companyData,
            id: `comp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
          
          set((state) => ({
            companies: [...state.companies, newCompany],
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to add company",
          })
          return false
        }
      },

      updateCompany: async (id, updates) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === id
                ? { ...company, ...updates, updatedAt: new Date().toISOString() }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to update company",
          })
          return false
        }
      },

      deleteCompany: async (id) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.filter((company) => company.id !== id),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to delete company",
          })
          return false
        }
      },

      getCompanyById: (id) => {
        return get().companies.find((company) => company.id === id)
      },

      addContact: async (companyId, contactData) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          const newContact: CompanyContact = {
            ...contactData,
            id: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          }
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    contacts: [...company.contacts, newContact],
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to add contact",
          })
          return false
        }
      },

      updateContact: async (companyId, contactId, updates) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    contacts: company.contacts.map((contact) =>
                      contact.id === contactId ? { ...contact, ...updates } : contact
                    ),
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to update contact",
          })
          return false
        }
      },

      deleteContact: async (companyId, contactId) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    contacts: company.contacts.filter((contact) => contact.id !== contactId),
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to delete contact",
          })
          return false
        }
      },

      addDocument: async (companyId, documentData) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          const newDocument: CompanyDocument = {
            ...documentData,
            id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            uploadedAt: new Date().toISOString(),
            status: "pending",
          }
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    documents: [...company.documents, newDocument],
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to add document",
          })
          return false
        }
      },

      updateDocumentStatus: async (companyId, documentId, status, approvedBy, notes) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    documents: company.documents.map((doc) =>
                      doc.id === documentId
                        ? {
                            ...doc,
                            status,
                            approvedBy,
                            approvedAt: status === "approved" ? new Date().toISOString() : undefined,
                            notes,
                          }
                        : doc
                    ),
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to update document status",
          })
          return false
        }
      },

      deleteDocument: async (companyId, documentId) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    documents: company.documents.filter((doc) => doc.id !== documentId),
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to delete document",
          })
          return false
        }
      },

      updatePerformance: async (companyId, performance) => {
        try {
          set({ loading: true, error: null })
          
          await new Promise((resolve) => setTimeout(resolve, 300))
          
          set((state) => ({
            companies: state.companies.map((company) =>
              company.id === companyId
                ? {
                    ...company,
                    performance: { ...company.performance, ...performance },
                    updatedAt: new Date().toISOString(),
                  }
                : company
            ),
            loading: false,
          }))
          
          return true
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to update performance",
          })
          return false
        }
      },

      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterStatus: (status) => set({ filterStatus: status }),
      setFilterAccessLevel: (level) => set({ filterAccessLevel: level }),

      getFilteredCompanies: () => {
        const { companies, searchQuery, filterStatus, filterAccessLevel } = get()
        
        return companies.filter((company) => {
          const matchesSearch = !searchQuery || 
            company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            company.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            company.description.toLowerCase().includes(searchQuery.toLowerCase())
          
          const matchesStatus = filterStatus === "all" || company.partnershipStatus === filterStatus
          const matchesAccessLevel = filterAccessLevel === "all" || company.accessLevel === filterAccessLevel
          
          return matchesSearch && matchesStatus && matchesAccessLevel
        })
      },

      getCompanyStats: () => {
        const companies = get().companies
        
        const stats = {
          total: companies.length,
          active: companies.filter((c) => c.partnershipStatus === "active").length,
          pending: companies.filter((c) => c.partnershipStatus === "pending").length,
          suspended: companies.filter((c) => c.partnershipStatus === "suspended").length,
          byAccessLevel: {
            basic: companies.filter((c) => c.accessLevel === "basic").length,
            standard: companies.filter((c) => c.accessLevel === "standard").length,
            premium: companies.filter((c) => c.accessLevel === "premium").length,
            enterprise: companies.filter((c) => c.accessLevel === "enterprise").length,
          } as Record<CompanyAccessLevel, number>,
          averagePerformance: {
            conversionRate: companies.reduce((sum, c) => sum + c.performance.conversionRate, 0) / companies.length || 0,
            responseTime: companies.reduce((sum, c) => sum + c.performance.averageResponseTime, 0) / companies.length || 0,
            satisfaction: companies.reduce((sum, c) => sum + c.performance.customerSatisfactionScore, 0) / companies.length || 0,
          },
        }
        
        return stats
      },

      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "company-store",
      partialize: (state) => ({
        companies: state.companies,
      }),
    }
  )
)
