"use client"

import { useAuth } from "@/components/auth-provider"

export function usePermissions() {
  const { user, hasPermission } = useAuth()

  const permissions = {
    // Lead management
    canSubmitLeads: hasPermission("submit_leads"),
    canViewOwnLeads: hasPermission("view_own_leads"),
    canViewAllLeads: hasPermission("view_all_leads"),
    canAssignLeads: hasPermission("assign_leads"),

    // Company management
    canManageCompanies: hasPermission("manage_companies"),

    // User management
    canManageUsers: hasPermission("manage_users"),

    // Reports and analytics
    canViewReports: hasPermission("view_reports"),
    canExportData: hasPermission("export_data"),

    // Earnings
    canViewOwnEarnings: hasPermission("view_own_earnings"),
    canViewAllEarnings: hasPermission("view_all_earnings"),
  }

  const roleFeatures = {
    isAdmin: user?.role === "admin",
    isInvestor: user?.role === "investor",
    isFreelancer: user?.role === "freelancer",
  }

  return {
    ...permissions,
    ...roleFeatures,
    user,
  }
}
