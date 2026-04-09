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
import { AdminLeadsManagement } from "./admin-leads-management";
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
import { data } from "autoprefixer"
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from "@mui/material/Typography";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  overflowY: 'auto',
  maxHeight: 300,
  bgcolor: 'background.paper',
  border: '0px solid #000',
  boxShadow: 24,
  p: 4,
};

export function AdminPanel({ completedleads, pendingleads, conversionrate }) {
  const { user } = useAuth()
  const { companies, getFilteredCompanies, loading: companiesLoading } = useCompanyStore()
  const { products, categories, getFilteredProducts } = useEnhancedProductStore()
  const { leads, getLeadsByStatus } = useLeadStore();
  const [activeTab, setActiveTab] = useState("overview")
  const [currentTime, setCurrentTime] = useState(new Date());
  const [usersdata, setUsersdata] = useState([]);
  const [leadsdata, setLeadsdata] = useState([]);
  const [partnerdata, setpartnerdata] = useState([]);
  const [totalinvestment, setTotalInvestment] = useState('');
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Password: "",
    Mobile: "",
    Location: "",
    Role: ""
  });


  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const FetchAgents = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents`)
      .then(response => response.json())
      .then(data => setUsersdata(data))
  }

  const FetchLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`)
      .then(response => response.json())
      .then(data => {
        setLeadsdata(data);
        const sumInvestment = data.reduce((acc, item) => acc + (Number(item.Investment) || 0), 0);
        setTotalInvestment(sumInvestment);
      })
  }

  const Fetchpartners = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/role`)
      .then(response => response.json())
      .then(data => setpartnerdata(data))
  }

  useEffect(() => {
    FetchAgents();
    FetchLeads();
    Fetchpartners();
  }, [])

  // Deleting the users
  const handleUserDelete = async (id) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        alert("User Deleted");
        FetchAgents();
      }
      else {
        alert("server error");
      }
    }
    catch (error) {
      alert('some error occured');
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

  // Calculate statistics with proper null checks
  const totalUsers = 1250 // Mock data
  const activeUsers = 890
  const totalRevenue = 2450000
  const monthlyGrowth = 15.8

  const pendingLeads = getLeadsByStatus("pending")?.length || 0
  const assignedLeads = getLeadsByStatus("assigned")?.length || 0
  const completedLeads = getLeadsByStatus("completed")?.length || 0
  const rejectedLeads = getLeadsByStatus("rejected")?.length || 0
  const totalLeads = leads?.length || 0

  const activeCompanies = companies?.filter((c) => c.partnershipStatus === "active")?.length || 0
  const totalProducts = products?.length || 0
  const popularProducts = products?.filter((p) => p.isPopular)?.length || 0

  // Safe calculations with fallbacks
  const conversionRate = totalLeads > 0 ? (completedLeads / totalLeads) * 100 : 0
  const avgCommission =
    products && products.length > 0
      ? products.reduce((sum, p) => sum + (p.commission || 0), 0) / products.length
      : 0

  // Safe category calculations
  const safeCategories = categories || []

  const handleSubmit = async () => {
    console.log("🔥 FORM SUBMITTED");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/addpartner`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      console.log("Response status:", response.status);

      const data = await response.json();
      console.log("Response data:", data);

      if (response.status === 201) {  // ✅ FIXED
        alert("Manager Created Successfully");
        handleClose();

        setFormData({
          Name: "",
          Email: "",
          Password: "",
          Mobile: "",
          Location: "",
          Role: ""
        });
      }

    } catch (err) {
      console.error(err);
      alert("Error creating manager");
    }
  };

  return (
    <>
      <div className="space-y-8">
        {/* Admin Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 flex items-center">
              <Shield className="w-8 h-8 mr-3 text-red-600" />
              Admin Dashboard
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
            <Button variant="outline" size="sm">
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
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 gap-2 bg-transparent">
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
              {/* <TabsTrigger
                    value="leads"
                    className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md"
                  >
                    <Target className="w-4 h-4" />
                    <span className="hidden sm:inline">Leads</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="products"
                    className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md"
                  >
                    <FileText className="w-4 h-4" />
                    <span className="hidden sm:inline">Products</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="settings"
                    className="flex items-center space-x-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline">Settings</span>
                  </TabsTrigger> */}
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            {/* System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Activity className="w-5 h-5 mr-2" />
                        System Health
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Server Performance</span>
                          <span>98.5%</span>
                        </div>
                        <Progress value={98.5} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Database Health</span>
                          <span>95.2%</span>
                        </div>
                        <Progress value={95.2} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>API Response Time</span>
                          <span>120ms</span>
                        </div>
                        <Progress value={85} className="h-2" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-lg font-bold text-green-600">99.9%</div>
                          <div className="text-xs text-gray-600">Uptime</div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-lg font-bold text-blue-600">2.1s</div>
                          <div className="text-xs text-gray-600">Avg Load</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card> */}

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

            {/* Recent Activity */}
            {/* <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Clock className="w-5 h-5 mr-2" />
                        Recent Activity
                      </span>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View All
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          type: "user",
                          message: "New user registration: Priya Sharma",
                          time: "2 minutes ago",
                          icon: UserPlus,
                          color: "text-green-600",
                        },
                        {
                          type: "lead",
                          message: "Lead completed: Personal Loan - ₹5,00,000",
                          time: "15 minutes ago",
                          icon: CheckCircle,
                          color: "text-blue-600",
                        },
                        {
                          type: "company",
                          message: "New partner company: Beta Financial Services",
                          time: "1 hour ago",
                          icon: Building2,
                          color: "text-purple-600",
                        },
                        {
                          type: "alert",
                          message: "System maintenance scheduled for tonight",
                          time: "2 hours ago",
                          icon: AlertTriangle,
                          color: "text-orange-600",
                        },
                      ].map((activity, index) => {
                        const ActivityIcon = activity.icon
                        return (
                          <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                            <div className={`p-2 rounded-full bg-white ${activity.color}`}>
                              <ActivityIcon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                              <p className="text-xs text-gray-500">{activity.time}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card> */}
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    User Management
                  </span>
                  <div className="flex space-x-2 mb-3">
                    <Button onClick={handleOpen} size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add User
                    </Button>
                    {/* Manager Addition */}
                    <Modal
                      open={open}
                      onClose={handleClose}
                      aria-labelledby="modal-modal-title"
                      aria-describedby="modal-modal-description"
                    >
                      <Box sx={style}>
                        <Typography variant="h5" sx={{ textAlign: "center" }}>Add Manager</Typography>
                        <br />
                        <TextField
                          label="Enter the Name"
                          variant="standard"
                          fullWidth
                          name="Name"
                          value={formData.Name}
                          onChange={handleChange}
                        />

                        <br /><br />

                        <TextField
                          label="Enter the Mail"
                          variant="standard"
                          fullWidth
                          name="Email"
                          value={formData.Email}
                          onChange={handleChange}
                        />

                        <br /><br />

                        <TextField
                          label="Enter the Password"
                          variant="standard"
                          type="password"
                          fullWidth
                          name="Password"
                          value={formData.Password}
                          onChange={handleChange}
                        />

                        <br /><br />

                        <TextField
                          label="Enter the Mobile"
                          variant="standard"
                          fullWidth
                          name="Mobile"
                          value={formData.Mobile}
                          onChange={handleChange}
                        />

                        <br /><br />

                        <TextField
                          label="Enter the Location"
                          variant="standard"
                          fullWidth
                          name="Location"
                          value={formData.Location}
                          onChange={handleChange}
                        />

                        <br /><br />

                        <TextField
                          label="Enter the Role"
                          variant="standard"
                          fullWidth
                          name="Role"
                          value={formData.Role}
                          onChange={handleChange}
                        />

                        <br /><br />

                        <Button
                          type="button"
                          onClick={handleSubmit}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                        >
                          Submit
                        </Button>
                      </Box>
                    </Modal>
                    {/* Manager Addition */}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-blue-600">{totalUsers}</div>
                          <div className="text-sm text-blue-700">Total Users</div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-green-600">{activeUsers}</div>
                          <div className="text-sm text-green-700">Active Users</div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-yellow-600">125</div>
                          <div className="text-sm text-yellow-700">Premium Users</div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-purple-600">45</div>
                          <div className="text-sm text-purple-700">Gold Users</div>
                        </CardContent>
                      </Card>
                    </div> */}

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
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="gold_freelancer">Gold Freelancer</SelectItem>
                        <SelectItem value="premium_freelancer">Premium Freelancer</SelectItem>
                        <SelectItem value="freelancer">Freelancer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-3 border-b">
                      <div className="grid grid-cols-6 gap-4 text-sm font-medium text-gray-700">
                        <div>User</div>
                        <div>Role</div>
                        {/* <div>Leads</div>
                            <div>Earnings</div>
                            <div>Status</div> */}
                        <div>Actions</div>
                      </div>
                    </div>
                    <div className="divide-y">
                      {usersdata.map((user, index) => (
                        <div key={index} className="px-6 py-4">
                          <div className="grid grid-cols-6 gap-4 items-center">
                            <div>
                              <div className="font-medium text-gray-900">{user.Name}</div>
                              <div className="text-sm text-gray-500">{user.Email}</div>
                            </div>
                            <div>
                              <Badge
                                className={
                                  user.Role === "gold_freelancer"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : user.Role === "premium_freelancer"
                                      ? "bg-blue-100 text-blue-800"
                                      : "bg-green-100 text-green-800"
                                }
                              >
                                {user.Role === "gold_freelancer" && <Crown className="w-3 h-3 mr-1" />}
                                {user.Role === "premium_freelancer" && <Star className="w-3 h-3 mr-1" />}
                                {user.role === "freelancer" && <Users className="w-3 h-3 mr-1" />}
                                {/* {user.role.replace("_", " ")} */}
                              </Badge>
                            </div>
                            {/* <div className="text-sm text-gray-900">{user.leads}</div> */}
                            {/* <div className="text-sm text-gray-900">{formatCurrency(user.earnings)}</div> */}
                            {/* <div>
                                  <Badge className={user.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                                    {user.status}
                                  </Badge>
                                </div> */}
                            <div className="flex space-x-2">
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

          <TabsContent value="leads" className="space-y-6">
            <AdminLeadsManagement />
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Product Management
                  </span>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{totalProducts}</div>
                      <div className="text-sm text-blue-700">Total Products</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{popularProducts}</div>
                      <div className="text-sm text-green-700">Popular Products</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">{avgCommission.toFixed(1)}%</div>
                      <div className="text-sm text-purple-700">Avg Commission</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    {safeCategories.map((category) => (
                      <Card key={category.name} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4 text-center">
                          <div className="text-lg font-bold text-gray-900">{category.count || 0}</div>
                          <div className="text-sm text-gray-600">{category.name}</div>
                          <div className="text-xs text-green-600 mt-1">
                            {(category.avgCommission || 0).toFixed(1)}% avg
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-3 border-b">
                      <div className="grid grid-cols-7 gap-4 text-sm font-medium text-gray-700">
                        <div>Product</div>
                        <div>Category</div>
                        <div>Commission</div>
                        <div>Processing</div>
                        <div>Leads</div>
                        <div>Conversion</div>
                        <div>Actions</div>
                      </div>
                    </div>
                    <div className="divide-y">
                      {products && products.slice(0, 10).map((product) => (
                        <div key={product.id} className="px-6 py-4">
                          <div className="grid grid-cols-7 gap-4 items-center">
                            <div>
                              <div className="font-medium text-gray-900">{product.name}</div>
                              <div className="text-sm text-gray-500 truncate">
                                {product.description?.substring(0, 50)}...
                              </div>
                            </div>
                            <div>
                              <Badge variant="outline">{product.category}</Badge>
                            </div>
                            <div className="text-sm font-medium text-green-600">{product.commission || 0}%</div>
                            <div className="text-sm text-gray-600">{product.processingTime || 'N/A'}</div>
                            <div className="text-sm text-gray-900">{product.totalLeads || 0}</div>
                            <div className="text-sm text-gray-900">{product.conversionRate || 0}%</div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Eye className="w-3 h-3" />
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

          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    System Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="site-name">Site Name</Label>
                    <Input id="site-name" defaultValue="Moneyhub Dashboard" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Admin Email</Label>
                    <Input id="admin-email" type="email" defaultValue="admin@multiearnhub.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-leads">Max Leads Per User</Label>
                    <Input id="max-leads" type="number" defaultValue="100" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="commission-rate">Default Commission Rate (%)</Label>
                    <Input id="commission-rate" type="number" defaultValue="5.0" step="0.1" />
                  </div>
                  <Button className="w-full">
                    <Save className="w-4 h-4 mr-2" />
                    Save Settings
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="session-timeout">Session Timeout (hours)</Label>
                    <Input id="session-timeout" type="number" defaultValue="24" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
                    <Input id="max-login-attempts" type="number" defaultValue="5" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="backup-frequency">Backup Frequency</Label>
                    <Select defaultValue="daily">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="two-factor" className="rounded" />
                    <Label htmlFor="two-factor">Enable Two-Factor Authentication</Label>
                  </div>
                  <Button className="w-full">
                    <Save className="w-4 h-4 mr-2" />
                    Update Security
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="w-5 h-5 mr-2" />
                  Data Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Download className="w-6 h-6" />
                    <span>Export Data</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Upload className="w-6 h-6" />
                    <span>Import Data</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <RefreshCw className="w-6 h-6" />
                    <span>Sync Database</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
