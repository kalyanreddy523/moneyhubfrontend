"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Progress } from "./ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { useCompanyStore } from "../lib/enhanced-company-store"
import { useEnhancedProductStore } from "../lib/enhanced-product-store"
import { useLeadStore } from "../lib/lead-store"
import { useAuth } from "./auth-provider"
import { PartnerCompanyManagement } from "./partner-company-management"
import { AdminLeadsManagement } from "./admin-leads-management"
import {
  Users,
  Building2,
  Target,
  DollarSign,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  PieChart,
  Settings,
  UserPlus,
  FileText,
  Shield,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Calendar,
  Award,
  Zap,
  Globe,
  Mail,
  Phone,
  MapPin,
  Star,
  Crown,
  Filter,
  Search,
  Plus,
  Edit,
  Trash2,
  Save,
  X
} from 'lucide-react'
import Modal from '@mui/material/Modal'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from "@mui/material/Typography"
import MenuItem from '@mui/material/MenuItem'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 450,
  overflowY: 'auto',
  maxHeight: '90vh',
  bgcolor: 'background.paper',
  border: '0px solid #000',
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
}

export function ManagerPanel({ completedleads, pendingleads, conversionrate }) {
  const { user } = useAuth()
  const { companies, getFilteredCompanies, loading: companiesLoading } = useCompanyStore()
  const { products, categories, getFilteredProducts } = useEnhancedProductStore()
  const { leads, getLeadsByStatus } = useLeadStore()
  const [activeTab, setActiveTab] = useState("overview")
  const [currentTime, setCurrentTime] = useState(new Date())
  const [usersdata, setUsersdata] = useState([])
  const [leadsdata, setLeadsdata] = useState([])
  const [partnerdata, setpartnerdata] = useState([])
  const [totalinvestment, setTotalInvestment] = useState('')
  const [open, setOpen] = useState(false)

  // Form state for adding new user
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    mobile: '',
    location: '',
    role: '',
    experience:'',
    motivation:''
  })

  const handleOpen = () => setOpen(true)
  const handleClose = () => {
    setOpen(false)
    // Reset form
    setNewUser({
      name: '',
      email: '',
      password: '',
      mobile: '',
      location: '',
      role: 'manager'
    })
  }

  const FetchAgents = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents`)
      .then(response => response.json())
      .then(data => setUsersdata(data))
      .catch(error => console.error('Error fetching agents:', error))
  }

  const FetchLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`)
      .then(response => response.json())
      .then(data => {
        setLeadsdata(data)
        const sumInvestment = data.reduce((acc, item) => acc + (Number(item.Investment) || 0), 0)
        setTotalInvestment(sumInvestment)
      })
      .catch(error => console.error('Error fetching leads:', error))
  }

  const Fetchpartners = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/role`)
      .then(response => response.json())
      .then(data => setpartnerdata(data))
      .catch(error => console.error('Error fetching partners:', error))
  }

  useEffect(() => {
    FetchAgents()
    FetchLeads()
    Fetchpartners()
  }, [])

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewUser(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Submit new user
  const handleSubmitUser = async () => {
    // Validation
    if (!newUser.name || !newUser.email || !newUser.password || !newUser.mobile) {
      alert('Please fill in all required fields')
      return
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Name: newUser.name,
          Email: newUser.email,
          Password: newUser.password,
          Mobile: newUser.mobile,
          Location: newUser.location,
          Role: newUser.role,
          Experience:newUser.experience,
          Motivation:newUser.motivation
        })
      })

      if (response.ok) {
        alert('User added successfully!')
        handleClose()
        FetchAgents() // Refresh the user list
      } else {
        alert('Failed to add user')
      }
    } catch (error) {
      console.error('Error adding user:', error)
      alert('An error occurred while adding the user')
    }
  }

  const handleUserDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return 

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert("User Deleted")
        FetchAgents()
      }
      else {
        alert("Server error")
      }
    }
    catch (error) {
      alert('Some error occurred')
    }
  }

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const pendingLeads = getLeadsByStatus("pending")?.length || 0
  const assignedLeads = getLeadsByStatus("assigned")?.length || 0
  const completedLeads = getLeadsByStatus("completed")?.length || 0
  const rejectedLeads = getLeadsByStatus("rejected")?.length || 0
  const totalLeads = leads?.length || 0

  const activeCompanies = companies?.filter((c) => c.partnershipStatus === "active")?.length || 0
  const totalProducts = products?.length || 0
  const popularProducts = products?.filter((p) => p.isPopular)?.length || 0

  const conversionRate = totalLeads > 0 ? (completedLeads / totalLeads) * 100 : 0
  const avgCommission =
    products && products.length > 0
      ? products.reduce((sum, p) => sum + (p.commission || 0), 0) / products.length
      : 0

  const safeCategories = categories || []

  return (
    <>
      <div className="space-y-8">
        {/* Admin Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 flex items-center">
              <Shield className="w-8 h-8 mr-3 text-red-600" />
              Manager Dashboard
            </h2>
            <p className="text-gray-600 mt-1">
              {formatDate(currentTime)} • {formatTime(currentTime)} • Welcome, {user?.name}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-red-100 text-red-800 border-red-200">
              <Shield className="w-3 h-3 mr-1" />
              Administrator
            </Badge>
            <Button variant="outline" size="sm" onClick={() => {
              FetchAgents()
              FetchLeads()
              Fetchpartners()
            }}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </div>

        {/* Quick Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-blue-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900">{usersdata.length}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-green-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">{totalinvestment}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-purple-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Leads</p>
                  <p className="text-3xl font-bold text-gray-900">{leadsdata.length}</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Partner Companies</p>
                  <p className="text-3xl font-bold text-gray-900">{partnerdata.length}</p>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <Building2 className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg p-2">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 gap-2 bg-transparent">
              <TabsTrigger
                value="overview"
                className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger
                value="users"
                className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md"
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Users</span>
              </TabsTrigger>
              <TabsTrigger
                value="companies"
                className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md"
              >
                <Building2 className="w-4 h-4" />
                <span className="hidden sm:inline">Companies</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="w-5 h-5 mr-2" />
                    Lead Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-sm">Completed</span>
                      </div>
                      <div className="text-sm font-medium">{completedleads || 0}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                        <span className="text-sm">Assigned</span>
                      </div>
                      <div className="text-sm font-medium">{assignedLeads}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                        <span className="text-sm">Pending</span>
                      </div>
                      <div className="text-sm font-medium">{pendingleads}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                        <span className="text-sm">Rejected</span>
                      </div>
                      <div className="text-sm font-medium">{rejectedLeads}</div>
                    </div>
                    <div className="pt-4">
                      <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">{conversionrate}%</div>
                        <div className="text-sm text-gray-600">Overall Conversion Rate</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    User Management
                  </span>
                  <Button onClick={handleOpen} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add User
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <Input placeholder="Search users..." className="w-full" />
                    </div>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="agent">Agent</SelectItem>
                        <SelectItem value="gold_freelancer">Gold Freelancer</SelectItem>
                        <SelectItem value="premium_freelancer">Premium Freelancer</SelectItem>
                        <SelectItem value="freelancer">Freelancer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-3 border-b">
                      <div className="grid grid-cols-3 gap-4 text-sm font-medium text-gray-700">
                        <div>User</div>
                        <div>Role</div>
                        <div>Actions</div>
                      </div>
                    </div>
                    <div className="divide-y">
                      {usersdata.map((user, index) => (
                        <div key={index} className="px-6 py-4">
                          <div className="grid grid-cols-3 gap-4 items-center">
                            <div>
                              <div className="font-medium text-gray-900">{user.Name}</div>
                              <div className="text-sm text-gray-500">{user.Email}</div>
                            </div>
                            <div>
                              <Badge
                                className={
                                  user.Role === "admin"
                                    ? "bg-red-100 text-red-800"
                                    : user.Role === "manager"
                                      ? "bg-orange-100 text-orange-800"
                                      : user.Role === "gold_freelancer"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : user.Role === "premium_freelancer"
                                          ? "bg-blue-100 text-blue-800"
                                          : "bg-green-100 text-green-800"
                                }
                              >
                                {user.Role === "gold_freelancer" && <Crown className="w-3 h-3 mr-1" />}
                                {user.Role === "premium_freelancer" && <Star className="w-3 h-3 mr-1" />}
                                {(user.Role === "admin" || user.Role === "manager") && <Shield className="w-3 h-3 mr-1" />}
                                {user.Role === "freelancer" && <Users className="w-3 h-3 mr-1" />}
                                {user.Role?.replace("_", " ")}
                              </Badge>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="w-3 h-3 mr-2" />
                                View
                              </Button>
                              <Button onClick={() => handleUserDelete(user.id)} variant="outline" size="sm">
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="companies" className="space-y-6">
            <PartnerCompanyManagement />
          </TabsContent>
        </Tabs>

        {/* Add User Modal */}
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography variant="h5" sx={{ textAlign: "center", mb: 3, fontWeight: 'bold' }}>
              Add New User
            </Typography>

            <TextField
              fullWidth
              label="Full Name *"
              name="name"
              value={newUser.name}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter full name"
            />

            <TextField
              fullWidth
              label="Email Address *"
              name="email"
              type="email"
              value={newUser.email}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter email address"
            />

            <TextField
              fullWidth
              label="Password *"
              name="password"
              type="password"
              value={newUser.password}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter password"
            />

            <TextField
              fullWidth
              label="Mobile Number *"
              name="mobile"
              value={newUser.mobile}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter mobile number"
            />

            <TextField
              fullWidth
              label="Location"
              name="location"
              value={newUser.location}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter location"
            />

            <TextField
              fullWidth
              select
              label="Role *"
              name="role"
              value={newUser.role}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            >
              <MenuItem value="agent">Agent</MenuItem>
              <MenuItem value="gold_freelancer">Gold Freelancer</MenuItem>
              <MenuItem value="premium_freelancer">Premium Freelancer</MenuItem>
              <MenuItem value="freelancer">Freelancer</MenuItem>
            </TextField>

             <TextField
              fullWidth
              label="experience"
              name="experience"
              value={newUser.experience}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter location"
            />

             <TextField
              fullWidth
              label="motivation"
              name="motivation"
              value={newUser.motivation}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              placeholder="Enter location"
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button
                onClick={handleClose}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitUser}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Add User
              </Button>
            </Box>
          </Box>
        </Modal>
      </div>
    </>
  )
}