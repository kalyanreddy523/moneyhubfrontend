"use client";

import { useAuth } from "../../components/auth-provider";
import { ProtectedRoute } from "../../components/protected-route";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { UserMenu } from "../../components/user-menu";
import { LeadsList } from "../../components/leads-list";
import { EarningsDashboard } from "../../components/earnings-dashboard";
import { AdminPanel } from "../../components/admin-panel";
import { ManagerPanel } from "../../components/manager-panel";
import { DynamicProductInterface } from "../../components/dynamic-product-interface";
import {
  LayoutDashboard,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  Target,
  CheckCircle,
  Clock,
  Star,
  Crown,
  Shield,
  Eye,
  BarChart3,
  Activity,
  Calendar,
  Award,
  Zap,
  FileText,
  ShoppingCart,
  Briefcase,
  PieChart,
} from "lucide-react";
import { useState, useEffect } from "react";
import { data } from "autoprefixer";
import Image from 'next/image';
import logo from '../images/moneymitra.jpg';
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [recentOrders, setRecentOrders] = useState([
    {
      "ID": 10,
      "Name": "Nikhil",
      "Email": "nikki@gmail.com",
      "PhoneNo": "9191919191",
      "Product": "Personal Loan",
      "Investment": "21000.00",
      "Date": "2025-08-28T18:30:00.000Z",
      "Notes": "good",
      "CreatedDate": "2025-08-29T15:39:10.000Z",
      "Status": "pending",
      "SubmittedBy": "2"
    }
  ]);
  const [LeadsCount, setLeadsCount] = useState('');
  const [PendingLeadsCount, setPendngLeadsCount] = useState('');
  const [CompletedLeads, setCompletedleads] = useState('');
  const [Adminleadscount, setAdminleadscount] = useState('');
  const[adminpending,setAdminpending]=useState('');
  const[admincompleted,setAdmincompleted]=useState('');
  const[partnerleadscount,setPartnersleadcount]=useState('');
  const[partnerpending,setPartnerpending]=useState('');
  const[partnercompleted,setPartnercompleted]=useState('');
  const [AgentId, setAgentId] = useState('');
  const[totalinvestment,setTotalInvestment]=useState('');
  const[companyname,setcompanyname]=useState('');

  useEffect(() => {
    const Agent = localStorage.getItem("user");
    if (Agent) {
      const agentdata = JSON.parse(Agent);
      setAgentId(agentdata.id);
      setcompanyname(agentdata.CompanyName);
    } else {
      console.log("No user data found in localStorage.");
    }
  }, []);

  const fetchLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`)
      .then(response => response.json())
      .then(data => setAdminleadscount(data.length))
  }

  const fetchpartnerleads=()=>{
     fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/assignedto/${companyname}`)
    .then(response=>response.json())
    .then(data=>setPartnersleadcount(data.length))
  }

  const fetchpartnerpendingorders=()=>{
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partnerleads/pending/${companyname}`)
    .then(response=>response.json())
    .then(data=>setPartnerpending(data.length))
  }

  const fetchpartnercompletedorders=()=>{
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partnerleads/completed/${companyname}`)
    .then(response=>response.json())
    .then(data=>setPartnercompleted(data.length))
  }

  useEffect(()=>{
    fetchpartnerleads();
    fetchpartnercompletedorders();
    fetchpartnerpendingorders();
  },[companyname])

  const fetchadminpendingorders=()=>{
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/pending`)
    .then(response=>response.json())
    .then(data=>setAdminpending(data.length))
  }

  const fetchadmincompletedorders=()=>{
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/completed`)
    .then(response=>response.json())
    .then(data=>setAdmincompleted(data.length))
  }
 const fetchRecentorders = () => {
  if (!AgentId) return;
  fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/${AgentId}`)
    .then(response => response.json())
    .then(data => {
      console.log('API Response:', data); // Add this to see what you're getting
      
      // Check if data is an array or if the array is nested in the response
      const leadsArray = Array.isArray(data) ? data : (data.leads || data.data || []);
      
      setRecentOrders(leadsArray);
      setLeadsCount(leadsArray.length);
      
      const sumInvestment = leadsArray.reduce((acc, item) => acc + (Number(item.Investment) || 0), 0);
      setTotalInvestment(sumInvestment);
    })
    .catch(error => {
      console.error('Error fetching leads:', error);
      // Set default values on error
      setRecentOrders([]);
      setLeadsCount(0);
      setTotalInvestment(0);
    });
};

  const fetchpendingleads = () => {
    if (!AgentId) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/pending/${AgentId}`)
      .then(response => response.json())
      .then(data => {
        setPendngLeadsCount(data.length);
      })
  }

  const fetchcompletedleads = () => {
    if (!AgentId) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/completed/${AgentId}`)
      .then(response => response.json())
      .then(data => setCompletedleads(data.length));
  }

  useEffect(() => {
    fetchRecentorders();
    fetchpendingleads();
    fetchcompletedleads();
  }, [AgentId])

  useEffect(()=>{
    fetchLeads();
    fetchadminpendingorders();
    fetchadmincompletedorders();
  },[])

  const conversionrate = CompletedLeads / LeadsCount * 100;

  const adminconversion=admincompleted/Adminleadscount*100;

  const partnerconversion=partnercompleted/partnerleadscount*100;

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getRoleInfo = () => {
    switch (user?.Role) {
      case "admin":
        return {
          label: "Administrator",
          icon: Shield,
          color: "bg-red-100 text-red-800 border-red-200",
          gradient: "from-red-500 to-red-600",
          commission: "Full Access",
        };
        case "manager":
        return {
          label: "Manager",
          icon: Shield,
          color: "bg-red-100 text-red-800 border-red-200",
          gradient: "from-red-500 to-red-600",
          commission: "Full Access",
        };
      case "gold_freelancer":
        return {
          label: "Gold Freelancer",
          icon: Crown,
          color: "bg-yellow-100 text-yellow-800 border-yellow-200",
          gradient: "from-yellow-500 to-yellow-600",
          commission: "75%",
        };
      case "premium_freelancer":
        return {
          label: "Premium Freelancer",
          icon: Star,
          color: "bg-blue-100 text-blue-800 border-blue-200",
          gradient: "from-blue-500 to-blue-600",
          commission: "65%",
        };
      case "partner_company":
        return {
          label: "Partner Company",
          icon: Star,
          color: "bg-blue-100 text-blue-800 border-blue-200",
          gradient: "from-orange-500 to-orange-600",
          commission: "5%",
        }
        case "freelancer":
        return {
          label: "Freelancer",
          icon: Star,
          color: "bg-blue-100 text-blue-800 border-blue-200",
          gradient: "from-orange-500 to-orange-600",
          commission: "5%",
        }
      default:
        return {
          label: "Freelancer",
          icon: Users,
          color: "bg-green-100 text-green-800 border-green-200",
          gradient: "from-green-500 to-green-600",
          commission: "60%",
        };
    }
  };

  const roleInfo = getRoleInfo();
  const RoleIcon = roleInfo.icon;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Mock order data
  // const recentOrders = [
  //   {
  //     id: "ORD-001",
  //     customerName: "Rajesh Kumar",
  //     product: "Personal Loan",
  //     amount: 500000,
  //     status: "Processing",
  //     date: "2024-01-15",
  //     commission: 7500,
  //   },
  //   {
  //     id: "ORD-002",
  //     customerName: "Priya Sharma",
  //     product: "Health Insurance",
  //     amount: 25000,
  //     status: "Completed",
  //     date: "2024-01-14",
  //     commission: 2500,
  //   },
  //   {
  //     id: "ORD-003",
  //     customerName: "Amit Patel",
  //     product: "Mutual Fund",
  //     amount: 100000,
  //     status: "Under Review",
  //     date: "2024-01-13",
  //     commission: 3000,
  //   },
  // ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Processing":
        return "bg-blue-100 text-blue-800";
      case "Under Review":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                  <Link href='/'>
                  <Image src={logo} style={{width:"80px",height:"50px"}} alt="image not found" />
                  </Link>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Moneymitra Dashboard
                  </h1>
                  <p className="text-xs text-gray-500">
                    {formatDate(currentTime)} • {formatTime(currentTime)}
                  </p>
                </div>
              </div>
              {(user?.Role==='premium_freelancer' || user?.Role==='gold_freelancer') && (
                <UserMenu LeadsCount={LeadsCount} conversionrate={conversionrate} />
              )}
              {(user?.Role==='freelancer') && (
                <UserMenu LeadsCount={LeadsCount} conversionrate={conversionrate} />
              )}
              {(user?.Role==='partner_company') && (
                <UserMenu LeadsCount={partnerleadscount} conversionrate={partnerconversion} />
              )}
              {(user?.Role==='admin') && (
                <UserMenu LeadsCount={Adminleadscount} conversionrate={adminconversion} />
              )}
              {(user?.Role==='manager') && (
                <UserMenu LeadsCount={Adminleadscount} conversionrate={adminconversion} />
              )}
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white overflow-hidden">
              {/* <div className="absolute inset-0 bg-black/10"></div> */}
              <CardContent className="relative p-8">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <RoleIcon className="w-8 h-8 mr-3" />
                      <div>
                        <h2 className="text-3xl font-bold">Welcome back, {user?.Name}!</h2>
                        <p className="text-blue-100 mt-1">Ready to manage your leads and grow your earnings?</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6">
                      {(user?.Role === 'premium_freelancer' || user?.Role === 'gold_freelancer') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{LeadsCount}</div>
                          <div className="text-blue-100 text-sm">Total Leads</div>
                        </div>
                      )}
                      {(user?.Role === 'freelancer') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{LeadsCount}</div>
                          <div className="text-blue-100 text-sm">Total Leads</div>
                        </div>
                      )}
                      {/* Partnerleadcount */}
                       {(user?.Role === 'partner_company') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{partnerleadscount}</div>
                          <div className="text-blue-100 text-sm">Total Leads</div>
                        </div>
                      )}
                      {/* AdminLeadcount */}
                      {(user?.Role === 'admin') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{Adminleadscount}</div>
                          <div className="text-blue-100 text-sm">Total Leads</div>
                        </div>
                      )}

                      {(user?.Role === 'premium_freelancer' || user?.Role === 'gold_freelancer') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{PendingLeadsCount}</div>
                          <div className="text-blue-100 text-sm">Active</div>
                        </div>
                      )}

                      {(user?.Role === 'freelancer') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{PendingLeadsCount}</div>
                          <div className="text-blue-100 text-sm">Active</div>
                        </div>
                      )}

                      {/* partner pending leads */}
                      {(user?.Role === 'partner_company') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{partnerpending}</div>
                          <div className="text-blue-100 text-sm">Active</div>
                        </div>
                      )}

                      {/* Admin pending leads */}
                      {(user?.Role === 'admin') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{adminpending}</div>
                          <div className="text-blue-100 text-sm">Active</div>
                        </div>
                      )}

                      {(user?.Role === 'premium_freelancer' || user?.Role === 'gold_freelancer') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{conversionrate}%</div>
                          <div className="text-blue-100 text-sm">Success Rate</div>
                        </div>
                      )}

                      {(user?.Role === 'freelancer') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{conversionrate}%</div>
                          <div className="text-blue-100 text-sm">Success Rate</div>
                        </div>
                      )}
                      {/* partner conversion */}
                      {(user?.Role === 'partner_company') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{partnerconversion}%</div>
                          <div className="text-blue-100 text-sm">Success Rate</div>
                        </div>
                      )}
                      {/* Admin conversion */}
                      {(user?.Role === 'admin') && (
                        <div className="text-center">
                          <div className="text-2xl font-bold">{adminconversion||0}%</div>
                          <div className="text-blue-100 text-sm">Success Rate</div>
                        </div>
                      )}

                      {/* <div className="text-center">
                        <div className="text-2xl font-bold">{roleInfo.commission}</div>
                        <div className="text-blue-100 text-sm">Commission</div>
                      </div> */}
                    </div>
                  </div>
                  <div className="hidden lg:block">
                    <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <RoleIcon className="w-16 h-16 text-white/70" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Tabs */}
       { /* In your dashboard page component, update the Navigation Tabs section: */}

{/* Navigation Tabs */}
<div className="mb-8">
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg p-2">
    <div className="flex flex-wrap gap-2">
      {[
        // Overview tab - shown for all except admin and manager
        ...(user?.Role !== "admin" && user?.Role !== "manager" 
          ? [{ id: "overview", label: "Overview", icon: LayoutDashboard }] 
          : []),

        // Order Overview - for partner_company
        ...(user?.Role === "partner_company"
          ? [{ id: "orders", label: "Order Overview", icon: ShoppingCart }]
          : []),

        // Products - for freelancers, admin, and manager
        ...(user?.Role === "freelancer" ||
        user?.Role === "gold_freelancer" ||
        user?.Role === "admin" ||
        user?.Role === "manager"
          ? [{ id: "products", label: "Products", icon: Package }]
          : []),

        // My Leads - for all roles
        { id: "leads", label: "My Leads", icon: Target },

        // Earnings - for freelancers, admin, and manager
        ...(user?.Role === "freelancer" ||
        user?.Role === "gold_freelancer" ||
        user?.Role === "admin" ||
        user?.Role === "manager"
          ? [{ id: "earnings", label: "Earnings", icon: DollarSign }]
          : []),

        // Admin Panel - only for admin
        ...(user?.Role === "admin"
          ? [{ id: "admin", label: "Admin", icon: Shield }]
          : []),

        // Manager Panel - only for manager
        ...(user?.Role === "manager"
          ? [{ id: "manager", label: "Manager", icon: Shield }]
          : []),
      ].map((tab) => {
        const TabIcon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 min-w-0 ${
              activeSection === tab.id
                ? "bg-white text-blue-600 shadow-md"
                : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
            }`}
          >
            <TabIcon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline truncate">{tab.label}</span>
          </button>
        );
      })}
    </div>
  </div>
</div>

{ /*Then update the content sections to include manager panel:*/}
{/* {activeSection === "manager" && user?.Role === "manager" && (
  <ManagerPanel 
    completedleads={admincompleted} 
    pendingleads={adminpending} 
    conversionrate={adminconversion} 
  />
)} */}


          {/* Content Sections */}
          <div className="min-h-screen pb-8">
            {activeSection === "overview" && (
              <>
                {(user?.Role === "freelancer" || user?.Role === "gold_freelancer") && (
                  <div className="space-y-8">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-purple-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                              <p className="text-3xl font-bold text-gray-900">{totalinvestment}</p>
                              <p className="text-sm text-purple-600 flex items-center mt-1">
                                <Calendar className="w-3 h-3 mr-1" />
                                Leads Investments
                              </p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-full">
                              <BarChart3 className="w-6 h-6 text-purple-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Active Leads</p>
                              <p className="text-3xl font-bold text-gray-900">{PendingLeadsCount}</p>
                              <p className="text-sm text-orange-600 flex items-center mt-1">
                                <Activity className="w-3 h-3 mr-1" />
                                In progress
                              </p>
                            </div>
                            <div className="p-3 bg-orange-100 rounded-full">
                              <Target className="w-6 h-6 text-orange-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-indigo-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Success Rate</p>
                              <p className="text-3xl font-bold text-gray-900">{conversionrate}%</p>
                              <p className="text-sm text-indigo-600 flex items-center mt-1">
                                <Award className="w-3 h-3 mr-1" />
                                Conversion rate
                              </p>
                            </div>
                            <div className="p-3 bg-indigo-100 rounded-full">
                              <PieChart className="w-6 h-6 text-indigo-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    {/* Performance Chart */}
                    <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center">
                            <BarChart3 className="w-5 h-5 mr-2" />
                            Performance Overview
                          </span>
                          <Badge className={roleInfo.color}>
                            <RoleIcon className="w-3 h-3 mr-1" />
                            {roleInfo.label}
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-2">
                            <span>Conversion Rate</span>
                            <span>{conversionrate}%</span>
                          </div>
                          <Progress value={conversionrate || 0} className="h-3" />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 pt-4">
                          <div className="text-center p-4 bg-green-50 rounded-xl">
                            <div className="text-2xl font-bold text-green-600">{CompletedLeads}</div>
                            <div className="text-sm text-gray-600">Completed</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 rounded-xl">
                            <div className="text-2xl font-bold text-blue-600">{PendingLeadsCount}</div>
                            <div className="text-sm text-gray-600">Active</div>
                          </div>
                          {/* <div className="text-center p-4 bg-purple-50 rounded-xl">
                            <div className="text-2xl font-bold text-purple-600">{roleInfo.commission}</div>
                            <div className="text-sm text-gray-600">Commission</div>
                          </div> */}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Zap className="w-5 h-5 mr-2" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Button
                            onClick={() => setActiveSection("leads")}
                            className="h-20 flex flex-col items-center justify-center space-y-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0"
                          >
                            <Target className="w-6 h-6" />
                            <span>Manage Leads</span>
                          </Button>
                          <Button
                            onClick={() => setActiveSection("products")}
                            variant="outline"
                            className="h-20 flex flex-col items-center justify-center space-y-2 border-2 hover:bg-gray-50"
                          >
                            <Package className="w-6 h-6" />
                            <span>Browse Products</span>
                          </Button>
                          <Button
                            onClick={() => setActiveSection("earnings")}
                            variant="outline"
                            className="h-20 flex flex-col items-center justify-center space-y-2 border-2 hover:bg-gray-50"
                          >
                            <DollarSign className="w-6 h-6" />
                            <span>View Earnings</span>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
                {(user?.Role === "partner_company") && (
                  <div className="space-y-8">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                      {/* <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-purple-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">This Month</p>
                              <p className="text-3xl font-bold text-gray-900">{formatCurrency(user?.thisMonthEarnings || 0)}</p>
                              <p className="text-sm text-purple-600 flex items-center mt-1">
                                <Calendar className="w-3 h-3 mr-1" />
                                Current month
                              </p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-full">
                              <BarChart3 className="w-6 h-6 text-purple-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card> */}
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Active Leads</p>
                              <p className="text-3xl font-bold text-gray-900">{partnerpending}</p>
                              <p className="text-sm text-orange-600 flex items-center mt-1">
                                <Activity className="w-3 h-3 mr-1" />
                                In progress
                              </p>
                            </div>
                            <div className="p-3 bg-orange-100 rounded-full">
                              <Target className="w-6 h-6 text-orange-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-indigo-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Success Rate</p>
                              <p className="text-3xl font-bold text-gray-900">{partnerconversion}%</p>
                              <p className="text-sm text-indigo-600 flex items-center mt-1">
                                <Award className="w-3 h-3 mr-1" />
                                Conversion rate
                              </p>
                            </div>
                            <div className="p-3 bg-indigo-100 rounded-full">
                              <PieChart className="w-6 h-6 text-indigo-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    {/* Performance Chart */}
                    <Card className="border-0 shadow-lg p-2">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center">
                            <BarChart3 className="w-5 h-5 mr-2" />
                            Performance Overview
                          </span>
                          <Badge className={roleInfo.color}>
                            <RoleIcon className="w-3 h-3 mr-1" />
                            {roleInfo.label}
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-2">
                            <span>Conversion Rate</span>
                            <span>{partnerconversion}%</span>
                          </div>
                          <Progress value={partnerconversion || 0} className="h-3" />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 pt-4">
                          <div className="text-center p-4 bg-green-50 rounded-xl">
                            <div className="text-2xl font-bold text-green-600">{partnercompleted}</div>
                            <div className="text-sm text-gray-600">Completed</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 rounded-xl">
                            <div className="text-2xl font-bold text-blue-600">{partnerpending}</div>
                            <div className="text-sm text-gray-600">Active</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    {/* <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Zap className="w-5 h-5 mr-2" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Button
                            onClick={() => setActiveSection("leads")}
                            className="h-20 flex flex-col items-center justify-center space-y-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0"
                          >
                            <Target className="w-6 h-6" />
                            <span>Manage Leads</span>
                          </Button>
                          <Button
                            onClick={() => setActiveSection("products")}
                            variant="outline"
                            className="h-20 flex flex-col items-center justify-center space-y-2 border-2 hover:bg-gray-50"
                          >
                            <Package className="w-6 h-6" />
                            <span>Browse Products</span>
                          </Button>
                          <Button
                            onClick={() => setActiveSection("earnings")}
                            variant="outline"
                            className="h-20 flex flex-col items-center justify-center space-y-2 border-2 hover:bg-gray-50"
                          >
                            <DollarSign className="w-6 h-6" />
                            <span>View Earnings</span>
                          </Button>
                        </div>
                      </CardContent>
                    </Card> */}
                  </div>
                )}
              </>
            )}

            {activeSection === "orders" && (
              <>
                {(user?.Role === "partner_company") && (
                  <div className="space-y-8">
                    Order Overview Header
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">Order Overview</h2>
                        <p className="text-gray-600 mt-1">Track and manage your customer orders</p>
                      </div>
                      <Badge className={roleInfo.color}>
                        <RoleIcon className="w-4 h-4 mr-1" />
                        {roleInfo.label}
                      </Badge>
                    </div>

                    Order Stats
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-blue-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Total Orders</p>
                              <p className="text-3xl font-bold text-gray-900">2</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-full">
                              <ShoppingCart className="w-6 h-6 text-blue-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-green-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Completed</p>
                              <p className="text-3xl font-bold text-gray-900">
                                {Array.isArray(recentOrders) ? recentOrders.filter(order => order.Status === "completed").length : 0}
                              </p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-full">
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-yellow-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Processing</p>
                              <p className="text-3xl font-bold text-gray-900">
                                {Array.isArray(recentOrders) ? recentOrders.filter(order => order.Status === "pending").length : 0}
                              </p>
                            </div>
                            <div className="p-3 bg-yellow-100 rounded-full">
                              <Clock className="w-6 h-6 text-yellow-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-purple-50">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Total Value</p>
                              <p className="text-3xl font-bold text-gray-900">
                                {Array.isArray(recentOrders) ?
                                  formatCurrency(
                                    recentOrders.reduce((sum, order) => sum + parseFloat(order.Investment), 0)
                                  )
                                  : formatCurrency(0)
                                }
                              </p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-full">
                              <DollarSign className="w-6 h-6 text-purple-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    Recent Orders
                    <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span className="flex items-center">
                            <FileText className="w-5 h-5 mr-2" />
                            Recent Orders
                          </span>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View All
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {Array.isArray(recentOrders) ? (
                            recentOrders.map((order) => (
                              <div
                                key={order.ID}
                                className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-all"
                              >
                                <div className="flex items-center space-x-4">
                                  <div className="p-3 bg-blue-100 rounded-full">
                                    <Briefcase className="w-5 h-5 text-blue-600" />
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-gray-900">{order.Name}</h4>
                                    <p className="text-sm text-gray-600">{order.Product}</p>
                                    <p className="text-xs text-gray-500">Order ID: {order.ID}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-semibold text-gray-900">{formatCurrency(order.Investment)}</div>
                                </div>
                              </div>
                            ))) : (
                            <p>No data Found</p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </>
            )}

            {activeSection === "products" && <DynamicProductInterface />}
            {activeSection === "leads" && <LeadsList PendingLeadsCount={PendingLeadsCount} CompletedLeadsCount={CompletedLeads} />}
            {activeSection === "earnings" && <EarningsDashboard LeadsCount={LeadsCount} CompletedLeadsCount={CompletedLeads} conversionrate={conversionrate} />}
            {activeSection === "admin" && user?.Role === "admin" && <AdminPanel completedleads={admincompleted} pendingleads={adminpending} conversionrate={adminconversion} />}
            {activeSection === "manager" && user?.Role === "manager" && <ManagerPanel completedleads={admincompleted} pendingleads={adminpending} conversionrate={adminconversion} />}

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
