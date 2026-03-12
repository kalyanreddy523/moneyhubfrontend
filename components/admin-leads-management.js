"use client"

import { useEffect, useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

import { Button } from "./ui/button"

import { Input } from "./ui/input"

import { Label } from "./ui/label"

import { Badge } from "./ui/badge"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog"

import { Alert, AlertDescription } from "./ui/alert"

import { useLeadStore } from "../lib/lead-store"

import {
  Target,
  Search,
  Filter,
  Eye,
  Trash2,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Download,
  RefreshCw,
  ArrowUpDown,
} from "lucide-react"

import { format } from "date-fns"

export function AdminLeadsManagement() {
  const { leads, companies, loading, error, updateLead, deleteLead, assignLeadToCompany, syncData } = useLeadStore()

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [roleFilter, setRoleFilter] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [sortOrder, setSortOrder] = useState("desc")
  const [showDetailsDialog, setShowDetailsDialog] = useState(false)
  const [showAssignDialog, setShowAssignDialog] = useState(false)
  const [selectedLead, setSelectedLead] = useState(null)
  const [selectedCompanyId, setSelectedCompanyId] = useState("")
  const [selectedPersonnelId, setSelectedPersonnelId] = useState("")
  const [assignmentNotes, setAssignmentNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false);
  const[leadsdata,setLeadsdata]=useState([]);

  const FetchLeads=()=>{
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`)
    .then(response=>response.json())
    .then(data => setLeadsdata(data))
  }

  useEffect(()=>{
    FetchLeads()
  },[])

  // Safe formatting functions
  const formatCurrency = (amount) => {
    if (amount === undefined || amount === null || isNaN(amount)) {
      return "₹0"
    }
    return `₹${amount.toLocaleString("en-IN")}`
  }

  const formatDate = (date) => {
    if (!date) return "N/A"
    try {
      const dateObj = typeof date === "string" ? new Date(date) : date
      if (isNaN(dateObj.getTime())) return "N/A"
      return format(dateObj, "MMM dd, yyyy HH:mm")
    } catch (error) {
      console.error("Date formatting error:", error)
      return "N/A"
    }
  }

  // Filter and sort leads
  const filteredAndSortedLeads = leadsdata
    .filter((lead) => {
      if (searchTerm && !lead.Name?.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false
      }
      if (statusFilter !== "all" && lead.Status !== statusFilter) {
        return false
      }
      if (roleFilter !== "all") {
        // Filter by submitter role if available
        const submitterRole = lead.SubmittedBy?.includes("admin")
          ? "admin"
          : lead.submittedBy?.includes("freelancer")
          ? "freelancer"
          : "unknown"
        if (submitterRole !== roleFilter) {
          return false
        }
      }
      return true
    })
    .sort((a, b) => {
      let aValue, bValue
      switch (sortBy) {
        case "date":
          aValue = new Date(a.submittedAt || 0).getTime()
          bValue = new Date(b.submittedAt || 0).getTime()
          break
        case "amount":
          aValue = a.investmentAmount || 0
          bValue = b.investmentAmount || 0
          break
        case "commission":
          aValue = a.estimatedCommission || 0
          bValue = b.estimatedCommission || 0
          break
        case "customer":
          aValue = a.customerName?.toLowerCase() || ""
          bValue = b.customerName?.toLowerCase() || ""
          break
        default:
          aValue = a.customerName?.toLowerCase() || ""
          bValue = b.customerName?.toLowerCase() || ""
      }
      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "assigned":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return Clock
      case "assigned":
        return User
      case "completed":
        return CheckCircle
      case "rejected":
        return XCircle
      default:
        return AlertTriangle
    }
  }

  const handleViewDetails = (lead) => {
    setSelectedLead(lead)
    setShowDetailsDialog(true)
  }

  const handleAssignLead = (lead) => {
    setSelectedLead(lead)
    setSelectedCompanyId("")
    setSelectedPersonnelId("")
    setAssignmentNotes("")
    setShowAssignDialog(true)
  }

  const handleUpdateStatus = async (leadId, newStatus) => {
    setIsSubmitting(true)
    try {
      await updateLead(leadId, { status: newStatus })
    } catch (error) {
      console.error("Failed to update lead status:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteLead = async (leadId) => {
    if (!confirm("Are you sure you want to delete this lead? This action cannot be undone.")) {
      return
    }
    setIsSubmitting(true)
    try {
      await deleteLead(leadId)
    } catch (error) {
      console.error("Failed to delete lead:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAssignToCompany = async () => {
    if (!selectedLead || !selectedCompanyId || !selectedPersonnelId) {
      alert("Please select a company and personnel")
      return
    }
    setIsSubmitting(true)
    try {
      const company = companies.find((c) => c.id === selectedCompanyId)
      if (!company) {
        throw new Error("Company not found")
      }
      await assignLeadToCompany(
        selectedLead.id,
        selectedCompanyId,
        selectedPersonnelId,
        company.accessLevel,
        assignmentNotes,
      )
      setShowAssignDialog(false)
      setSelectedLead(null)
    } catch (error) {
      console.error("Failed to assign lead:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedCompany = companies.find((c) => c.id === selectedCompanyId)

  // Statistics
  const stats = {
    total: filteredAndSortedLeads.length,
    pending: filteredAndSortedLeads.filter((l) => l.status === "pending").length,
    assigned: filteredAndSortedLeads.filter((l) => l.status === "assigned").length,
    completed: filteredAndSortedLeads.filter((l) => l.status === "completed").length,
    rejected: filteredAndSortedLeads.filter((l) => l.status === "rejected").length,
    totalValue: filteredAndSortedLeads.reduce((sum, lead) => sum + (lead.investmentAmount || 0), 0),
    totalCommission: filteredAndSortedLeads.reduce((sum, lead) => sum + (lead.estimatedCommission || 0), 0),
  }

  return (
    <>
      {/* Header */}
      <div>
        <h1>Leads Management</h1>
        <p>Monitor and manage all leads across the platform</p>
        <Button onClick={() => syncData()} variant="outline" disabled={loading} className="flex items-center gap-2">
          <RefreshCw /> Refresh
        </Button>
        <Button variant="outline" disabled={loading} className="flex items-center gap-2">
          <Download /> Export
        </Button>
      </div>

      {/* Statistics Cards */}
      <div>
        <div>{stats.total} Total</div>
        <div>{stats.pending} Pending</div>
        <div>{stats.assigned} Assigned</div>
        <div>{stats.completed} Completed</div>
        <div>{stats.rejected} Rejected</div>
        <div>{formatCurrency(stats.totalValue)} Total Value</div>
        <div>{formatCurrency(stats.totalCommission)} Commission</div>
      </div>

      {/* Filters and Search */}
      <div>
        <h2>Filters & Search</h2>

        <Label htmlFor="search">Search</Label>
        <Input
          id="search"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />

        <Label>Status</Label>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue>{statusFilter === "all" ? "All Status" : statusFilter}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="assigned">Assigned</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>

        <Label>Submitter</Label>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger>
            <SelectValue>{roleFilter === "all" ? "All Roles" : roleFilter}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="freelancer">Freelancer</SelectItem>
          </SelectContent>
        </Select>

        <Label>Sort By</Label>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger>
            <SelectValue>{sortBy}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="customer">Customer</SelectItem>
            <SelectItem value="amount">Amount</SelectItem>
            <SelectItem value="commission">Commission</SelectItem>
          </SelectContent>
        </Select>

        <Label>Order</Label>
        <Select value={sortOrder} onValueChange={setSortOrder}>
          <SelectTrigger>
            <SelectValue>{sortOrder === "asc" ? "Ascending" : "Descending"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="desc">Descending</SelectItem>
            <SelectItem value="asc">Ascending</SelectItem>
          </SelectContent>
        </Select>

        <Button
          onClick={() => {
            setSearchTerm("")
            setStatusFilter("all")
            setRoleFilter("all")
            setSortBy("date")
            setSortOrder("desc")
          }}
        >
          Reset
        </Button>
      </div>

      {/* Leads Table */}
      <div>
        <h2>Leads ({filteredAndSortedLeads.length})</h2>

        {filteredAndSortedLeads.length === 0 ? (
          <p>
            No leads found
            {searchTerm || statusFilter !== "all" || roleFilter !== "all"
              ? "No leads match your current filters."
              : "No leads have been submitted yet."}
          </p>
        ) : (
          filteredAndSortedLeads.map((lead) => {
            const StatusIcon = getStatusIcon(lead.Status)
            return (
              <div key={lead.id} className="lead-row">
                <div>{lead.Name || "Unknown Customer"}</div>
                <Badge className={getStatusColor(lead.Status)}>
                  <StatusIcon /> {lead.Status}
                </Badge>
                <div>{lead.PhoneNo || "No phone"}</div>
                <div>{lead.Email || "No email"}</div>
                <div>{lead.customerLocation || "No location"}</div>
                <div>{formatDate(lead.submittedAt) || "unknown"}</div>
                <div>{formatCurrency(lead.investmentAmount) || "unknown"}</div>
                <div>Commission: {formatCurrency(lead.estimatedCommission)|| "unknown"}</div>
                <div>Product: {lead.Product || "Unknown Product"}</div>
                <div>Submitted by: {lead.SubmittedBy || "Unknown"}</div>

                {lead.notes && (
                  <div>
                    <strong>Notes:</strong> {lead.notes}
                  </div>
                )}

                {lead.status === "pending" && (
                  <Button onClick={() => handleAssignLead(lead)} className="bg-blue-600 hover:bg-blue-700">
                    Assign
                  </Button>
                )}

                <Select
                  value={lead.status}
                  onValueChange={(value) => handleUpdateStatus(lead.id, value)}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue>{lead.status}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={() => handleViewDetails(lead)}>View</Button>
                <Button onClick={() => handleDeleteLead(lead.id)} className="text-red-600 hover:text-red-700">
                  Delete
                </Button>
              </div>
            )
          })
        )}
      </div>

      {/* Lead Details Dialog */}
      {showDetailsDialog && selectedLead && (
        <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Lead Details</DialogTitle>
            </DialogHeader>
            <Card>
              <CardHeader>
                <CardTitle>{selectedLead.customerName}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Status: {selectedLead.status}</p>
                <p>Phone: {selectedLead.customerPhone}</p>
                <p>Email: {selectedLead.customerEmail}</p>
                <p>Location: {selectedLead.customerLocation}</p>
                <p>Product: {selectedLead.productName}</p>
                <p>Investment Amount: {formatCurrency(selectedLead.investmentAmount)}</p>
                <p>Estimated Commission: {formatCurrency(selectedLead.estimatedCommission)}</p>
                <p>Submitted By: {selectedLead.submittedBy}</p>
                <p>Submitted Date: {formatDate(selectedLead.submittedAt)}</p>
                {selectedLead.notes && (
                  <Alert variant="default">
                    <AlertDescription>{selectedLead.notes}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
            <Button onClick={() => setShowDetailsDialog(false)}>Close</Button>
          </DialogContent>
        </Dialog>
      )}

      {/* Assignment Dialog */}
      {showAssignDialog && selectedLead && (
        <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Lead to Company</DialogTitle>
            </DialogHeader>
            <div>
              <p>
                Lead: {selectedLead.customerName}
                <br />
                {selectedLead.productName} • {formatCurrency(selectedLead.investmentAmount)}
              </p>

              <Label>Select Company</Label>
              <Select onValueChange={setSelectedCompanyId} value={selectedCompanyId}>
                <SelectTrigger>
                  <SelectValue>{selectedCompanyId ? companies.find(c => c.id === selectedCompanyId)?.name : "Select a company"}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {companies
                    .filter((c) => c.isActive)
                    .map((company) => (
                      <SelectItem key={company.id} value={company.id}>
                        {company.name} ({company.category})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>

              {selectedCompany && (
                <>
                  <Label>Select Personnel</Label>
                  <Select onValueChange={setSelectedPersonnelId} value={selectedPersonnelId}>
                    <SelectTrigger>
                      <SelectValue>{selectedPersonnelId ? selectedCompany.authorizedPersonnel.find(p => p.id === selectedPersonnelId)?.name : "Select personnel"}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCompany.authorizedPersonnel
                        .filter((p) => p.isActive)
                        .map((person) => (
                          <SelectItem key={person.id} value={person.id}>
                            {person.name} ({person.role})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </>
              )}

              <Label htmlFor="assignmentNotes">Assignment Notes (Optional)</Label>
              <Input
                id="assignmentNotes"
                type="text"
                placeholder="Add any notes for this assignment"
                value={assignmentNotes}
                onChange={(e) => setAssignmentNotes(e.target.value)}
              />

              <div>
                <Button onClick={() => setShowAssignDialog(false)}>Cancel</Button>
                <Button onClick={handleAssignToCompany} disabled={isSubmitting}>
                  {isSubmitting ? "Assigning..." : "Assign Lead"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {error && <Alert variant="destructive">{error}</Alert>}

      {/* Footer messages */}
      <div>
        {filteredAndSortedLeads.length === 0 &&
          (searchTerm || statusFilter !== "all" || roleFilter !== "all"
            ? "No leads match your current filters."
            : "No leads have been submitted yet.")}
      </div>
    </>
  )
}
