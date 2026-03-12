"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialCompanies = [
  {
    id: "1",
    name: "Alpha Finance",
    category: "Loans",
    profitMargin: 20,
    accessLevel: "premium",
    isActive: true,
    authorizedPersonnel: [
      {
        id: "p1",
        name: "Rajesh Kumar",
        email: "rajesh@alphafinance.com",
        phone: "+91 98765 43210",
        role: "Lead Manager",
        companyId: "1",
        accessLevel: "premium",
        isActive: true,
      },
    ],
    maxLeadsPerMonth: 100,
    currentMonthLeads: 15,
    lastUpdated: new Date().toISOString(),
  },
  // Add other companies similarly ...
];

const initialLeads = [
  {
    id: "1",
    productId: "p1",
    productName: "Home Loan",
    customerName: "Rajesh Kumar",
    customerEmail: "rajesh@alphafinance.com",
    customerPhone: "+91 98765 43210",
    customerLocation: "Delhi",
    investmentAmount: 500000,
    notes: "Looking for home loan, good credit score",
    status: "pending",
    submittedBy: "admin@multiearnhub.com",
    submittedAt: new Date("2024-01-15T10:30:00Z"),
    commissionRate: 0.05,
    estimatedCommission: 25000,
  },
  // Add other leads similarly ...
];

export const useLeadStore = create(
  persist(
    (set, get) => ({
      leads: initialLeads,
      companies: initialCompanies,
      loading: false,
      error: null,
      assignments: [],
      authorizedPersonnel: initialCompanies.flatMap((c) => c.authorizedPersonnel),
      lastSyncTime: new Date().toISOString(),
      isSubmitting: false,

      addLead: async (leadData) => {
        set({ isSubmitting: true, error: null });
        try {
          set({ loading: true, error: null });
          if (!leadData.customerName?.trim()) throw new Error("Customer name is required");
          if (!leadData.customerPhone?.trim()) throw new Error("Customer phone is required");
          if (!leadData.customerEmail?.trim()) throw new Error("Customer email is required");
          if (!leadData.customerLocation?.trim()) throw new Error("Customer location is required");
          if (!leadData.investmentAmount || leadData.investmentAmount <= 0)
            throw new Error("Investment amount must be greater than 0");
          if (!leadData.commissionRate || leadData.commissionRate < 0 || leadData.commissionRate > 1)
            throw new Error("Commission rate must be between 0 and 1");

          await new Promise((resolve) => setTimeout(resolve, 800));

          const leadId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          const newLead = {
            ...leadData,
            id: leadId,
            submittedAt: new Date(),
            status: "pending",
          };

          set((state) => {
            const updatedLeads = [...state.leads, newLead];
            return {
              leads: updatedLeads,
              loading: false,
              lastSyncTime: new Date().toISOString(),
            };
          });

          const addedLead = get().leads.find((l) => l.id === leadId);
          if (!addedLead) throw new Error("Failed to save lead to store");

          set({ isSubmitting: false });
          return true;
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to add lead",
            isSubmitting: false,
          });
          return false;
        }
      },

      updateLead: async (id, updates) => {
        try {
          set({ loading: true, error: null });
          const currentLeads = get().leads;
          const existingLead = currentLeads.find((l) => l.id === id);
          if (!existingLead) throw new Error("Lead not found");

          await new Promise((resolve) => setTimeout(resolve, 300));

          set((state) => ({
            leads: state.leads.map((lead) =>
              lead.id === id ? { ...lead, ...updates, updatedDate: new Date().toISOString() } : lead
            ),
            loading: false,
            lastSyncTime: new Date().toISOString(),
          }));
          return true;
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to update lead",
          });
          return false;
        }
      },

      deleteLead: async (id) => {
        try {
          set({ loading: true, error: null });
          const existingLead = get().leads.find((l) => l.id === id);
          if (!existingLead) throw new Error("Lead not found");

          await new Promise((resolve) => setTimeout(resolve, 300));

          set((state) => ({
            leads: state.leads.filter((lead) => lead.id !== id),
            loading: false,
            lastSyncTime: new Date().toISOString(),
          }));
          return true;
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to delete lead",
          });
          return false;
        }
      },

      getLeadsByUser: (userId) => {
        return get().leads.filter((lead) => lead.submittedBy === userId);
      },
      
      getLeadsByStatus: (status) => {
        return get().leads.filter((lead) => lead.status === status);
      },

      getLeadsByRole: (role) => {
        return get().leads.filter((lead) => lead.submitterRole === role);
      },

      getPendingAssignmentLeads: () => {
        return get().leads.filter((lead) => lead.status === "pending");
      },

      getVisibleCompanies: (userRole) => {
        if (userRole === "admin") {
          return get().companies.filter((company) => company.isActive);
        }
        return [];
      },

      addCompany: async (companyData) => {
        try {
          set({ loading: true, error: null });
          if (!companyData.name || !companyData.category || companyData.profitMargin === undefined) {
            throw new Error("Missing required company fields");
          }
          await new Promise((resolve) => setTimeout(resolve, 300));
          const newCompany = {
            ...companyData,
            id: `company_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            lastUpdated: new Date().toISOString(),
          };
          set((state) => ({
            companies: [...state.companies, newCompany],
            loading: false,
            lastSyncTime: new Date().toISOString(),
          }));
          return true;
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to add company",
          });
          return false;
        }
      },

      // ... other methods like updateCompany, deleteCompany, assignLeadToCompany, etc. converted similarly

      setLoading: (loading) => set({ loading }),

      setError: (error) => set({ error }),

      clearError: () => set({ error: null }),

      syncData: async () => {
        try {
          set({ loading: true, error: null });
          await new Promise((resolve) => setTimeout(resolve, 1000));
          set({
            loading: false,
            lastSyncTime: new Date().toISOString(),
          });
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : "Failed to sync data",
          });
        }
      },

      getLastSyncTime: () => get().lastSyncTime,

      updateLeadStatus: (leadId, status, assignedTo) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === leadId
              ? {
                ...lead,
                status,
                assignedTo,
                assignedAt: assignedTo ? new Date() : lead.assignedAt,
                updatedDate: new Date().toISOString(),
              }
              : lead
          ),
        }));
      },
    }),
    {
      name: "lead-store",
      partialize: (state) => ({
        leads: state.leads,
        companies: state.companies,
        assignments: state.assignments,
        authorizedPersonnel: state.authorizedPersonnel,
      }),
    }
  )
);
