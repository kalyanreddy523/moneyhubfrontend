"use client";

import React, { useState, useEffect, useCallback, memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { useAuth } from "./auth-provider";
import { useLeadStore } from "../lib/lead-store";
import { DynamicProductInterface } from "./dynamic-product-interface";
import {
  Search,
  Filter,
  Calendar,
  DollarSign,
  User,
  Building2,
  Phone,
  Mail,
  Plus,
  ArrowLeft,
  Star,
  Crown,
  Shield,
  Users,
  Target,
  TrendingUp,
  Activity,
} from "lucide-react";
import { format } from "date-fns";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { data } from "autoprefixer";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '0px solid #000',
  borderRadius: '20px',
  boxShadow: 24,
  p: 4,
};

export const LeadsList = memo(({ PendingLeadsCount, CompletedLeadsCount }) => {
  const { user } = useAuth();
  const { loading, error, syncData } = useLeadStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showAddLead, setShowAddLead] = useState(false);
  const [Leadform, setLeadform] = useState(false);
  const [leads, setLeads] = useState([]);
  const [adminleads, setAdminleads] = useState([]);
  const[managerleads,setManagerleads]=useState([]);
  const [partnerleads, setPartnerLeads] = useState([]);
  const [partnerdata, setPartnerdata] = useState([]);
  const [AgentId, setAgentId] = useState('');
  const [Leaddata, setLeadData] = useState({
    Name: '',
    Email: '',
    PhoneNo: '',
    Product: '',
    Investment: '',
    Date: '',
    Notes: '',
    SubmittedBy: '',
  });
  const [assignedTo, setAssignedTo] = React.useState('');
  const [Status, setStatus] = React.useState('');
  const [options, setOptions] = React.useState([]);



  const Agent = localStorage.getItem("user");
  const agentdata = JSON.parse(Agent);
  const agentid = agentdata.id;
  const CompanyName = agentdata.CompanyName;

  const fetchProducts = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
      .then(response => response.json())
      .then(data => {
        const productOptions = data.flatMap(item => item.productnames || []);
        setOptions(productOptions); // Set to your React state for options
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  }


  const fetchLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/${agentid}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setLeads(data);
        console.log(data);
        // You can update state or UI here with the fetched data
      })
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      });
  };

  useEffect(() => {
    fetchLeads();
    fetchProducts();
  }, [agentid])

  // Partnerleads
  const fetchPartnerLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/assignedto/${CompanyName}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setPartnerLeads(data);
        console.log(data);
        // You can update state or UI here with the fetched data
      })
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      });
  };

  useEffect(() => {
    fetchPartnerLeads();
  }, [CompanyName])

  // Fetch leads for admin
  const FetchAdminLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setAdminleads(data);
        console.log(data);
        // You can update state or UI here with the fetched data
      })
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      });
  }

    const FetchManagerLeads = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/managers/leads?managerid=${user?.id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setManagerleads(data);
        console.log(data);
        // You can update state or UI here with the fetched data
      })
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      });
  }

  const FetchPartners = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/role`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setPartnerdata(data);
        console.log(data);
        // You can update state or UI here with the fetched data
      })
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      });


  }

  useEffect(() => {
    FetchAdminLeads();
    FetchManagerLeads();
    FetchPartners();
  }, [])

  const handleassignedChange = (event, leadid) => {
    setAssignedTo(event.target.value);
    updateAssignedTo(event.target.value, leadid);
  };

  const updateAssignedTo = async (value, id) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/${id}/update-assignedto`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignedto: value })
      });
      const data = await response.json();
      if (response.ok) {
        alert('AssignedTo updated successfully');
      } else {
        alert('Error updating assignedTo: ' + data.error);
      }
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };

  const handlestatusChange = (event, leadid) => {
    setStatus(event.target.value);
    updateStatus(event.target.value, leadid);
  };

  const updateStatus = async (value, id) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads/${id}/update-status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: value })
      });
      const data = await response.json();
      if (response.ok) {
        alert('Status updated successfully');
      } else {
        alert('Error updating assignedTo: ' + data.error);
      }
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setLeadData(prev => ({
      ...prev,
      [name]: value,
      SubmittedBy: agentid
    }));
  };

  // Handle select change
  const handleSelectChange = (value) => {
    setLeadData(prev => ({
      ...prev,
      Product: value
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(Leaddata)
      });

      const data = await response.json();

      if (response.ok) {
        alert('Lead created successfully with ID: ' + data.insertId);
        // Optionally reset form here
        setLeadData({
          ID: '',
          Name: '',
          Email: '',
          PhoneNo: '',
          Product: '',
          Investment: '',
          Date: '',
          Notes: '',
          SubmittedBy: '',
          CreatedDate: ''
        });
        setLeadform(false);
        fetchLeads();
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };


  const handleSyncData = useCallback(() => {
    syncData();
  }, [syncData]);

  useEffect(() => {
    handleSyncData();
  }, [handleSyncData]);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleStatusFilterChange = useCallback((value) => {
    setStatusFilter(value);
  }, []);

  const handleCategoryFilterChange = useCallback((value) => {
    setCategoryFilter(value);
  }, []);

  const handleAddLead = useCallback(() => {
    setLeadform(true);
  }, []);

  const handleClose = () => {
    setLeadform(false);
  }

  const handleBackToLeads = useCallback(() => {
    setShowAddLead(false);
  }, []);

  // Get user role information
  const getUserRoleInfo = () => {
    switch (user?.Role) {
      case "freelancer":
        return {
          label: "Freelancer",
          icon: Star,
          color: "bg-blue-100 text-blue-800",
          share: "65%",
        };
      case "gold_freelancer":
        return {
          label: "Gold Freelancer",
          icon: Crown,
          color: "bg-yellow-100 text-yellow-800",
          share: "75%",
        };
      case "partner_company":
        return {
          label: "Partner Company",
          icon: Crown,
          color: "bg-yellow-100 text-yellow-800",
          share: "5%",
        };
      case "admin":
        return {
          label: "Administrator",
          icon: Shield,
          color: "bg-red-100 text-red-800",
          share: "Full Access",
        };
      default:
        return {
          label: "Freelancer",
          icon: Users,
          color: "bg-green-100 text-green-800",
          share: "60%",
        };
    }
  };

  const roleInfo = getUserRoleInfo();

  // Safe number formatting function
  const formatCurrency = (amount) => {
    if (amount === undefined || amount === null || isNaN(amount)) {
      return "₹0";
    }
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  // Safe date formatting function
  const formatDate = (date) => {
    if (!date) return "N/A";

    try {
      const dateObj = typeof date === "string" ? new Date(date) : date;
      if (isNaN(dateObj.getTime())) return "N/A";
      return format(dateObj, "MMM dd, yyyy");
    } catch (error) {
      console.error("Date formatting error:", error);
      return "N/A";
    }
  };

  // Filter leads based on user role
  const filteredLeads = leads.filter((lead) => {
    // For non-admin users, only show their own leads
    // if (user?.Role !== "admin" && lead.SubmittedBy !== user?.Email) {
    //   return false;
    // }

    // Apply search filter
    if (searchTerm && !lead.Name?.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Apply status filter
    if (statusFilter !== "all" && lead.Status !== statusFilter) {
      return false;
    }

    // Apply category filter - handle undefined productName
    const leadCategory = lead.Product || lead.category || "Uncategorized";
    if (categoryFilter !== "all" && leadCategory !== categoryFilter) {
      return false;
    }

    return true;
  });

  // Filter leads based on user role
  const filteredAdminLeads = adminleads.filter((lead) => {
    // For non-admin users, only show their own leads
    // if (user?.Role !== "admin" && lead.SubmittedBy !== user?.Email) {
    //   return false;
    // }

    // Apply search filter
    if (searchTerm && !lead.Name?.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Apply status filter
    if (statusFilter !== "all" && lead.Status !== statusFilter) {
      return false;
    }

    // Apply category filter - handle undefined productName
    const leadCategory = lead.Product || lead.category || "Uncategorized";
    if (categoryFilter !== "all" && leadCategory !== categoryFilter) {
      return false;
    }

    return true;
  });

    const filteredManagerLeads = managerleads.filter((lead) => {
    // For non-admin users, only show their own leads
    // if (user?.Role !== "admin" && lead.SubmittedBy !== user?.Email) {
    //   return false;
    // }

    // Apply search filter
    if (searchTerm && !lead.Name?.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Apply status filter
    if (statusFilter !== "all" && lead.Status !== statusFilter) {
      return false;
    }

    // Apply category filter - handle undefined productName
    const leadCategory = lead.Product || lead.category || "Uncategorized";
    if (categoryFilter !== "all" && leadCategory !== categoryFilter) {
      return false;
    }

    return true;
  });

  // Filter leads based on user role
  const filteredPartnerLeads = partnerleads.filter((lead) => {
    // For non-admin users, only show their own leads
    // if (user?.Role !== "admin" && lead.SubmittedBy !== user?.Email) {
    //   return false;
    // }

    // Apply search filter
    if (searchTerm && !lead.Name?.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Apply status filter
    if (statusFilter !== "all" && lead.Status !== statusFilter) {
      return false;
    }

    // Apply category filter - handle undefined productName
    const leadCategory = lead.Product || lead.category || "Uncategorized";
    if (categoryFilter !== "all" && leadCategory !== categoryFilter) {
      return false;
    }

    return true;
  });

  const getStatusColor = (Status) => {
    switch (Status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "assigned":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get unique categories from leads, handling undefined values
  const categories = [
    ...new Set(leads.map((lead) => lead.Product || lead.category || "Uncategorized").filter(Boolean)),
  ];

  // Show Add Lead interface
  if (showAddLead) {
    return (
      <div className="space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <Button variant="ghost" onClick={handleBackToLeads} className="flex items-center shrink-0">
              <ArrowLeft className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Back to My Leads</span>
            </Button>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 truncate">Add New Lead</h2>
              <p className="text-gray-600 text-sm lg:text-base">Browse products and create leads to earn commissions</p>
            </div>
          </div>
          <Badge className={roleInfo.color}>
            <roleInfo.icon className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">
              {roleInfo.label}
            </span>
          </Badge>
        </div>

        {/* Add Lead Interface */}
        <DynamicProductInterface />
      </div>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2">Loading leads...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-red-600">
            <p>Error loading leads: {error}</p>
            <Button onClick={syncData} className="mt-2">
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 truncate">
            {user?.Role === "admin" ? "All Leads" : "My Leads"}
          </h2>
          <p className="text-gray-600 mt-1 text-sm lg:text-base">
            {user?.Role === "admin"
              ? `Manage all leads across the platform (${filteredLeads.length} total)`
              : `Track your leads and earnings `}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 ml-4">
          <Badge className={roleInfo.color}>
            <roleInfo.icon className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">{roleInfo.label}</span>
          </Badge>
          {/* Adding the Leads form */}
          <Modal
            open={Leadform}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <Typography variant="h5" sx={{ textAlign: "center" }}>Add Lead</Typography>
              <div className="d-flex flex-col align-items-around">
                <Input
                  name="Name"
                  type="text"
                  className="mt-2"
                  placeholder="Enter the Name"
                  value={Leaddata.Name}
                  onChange={handleChange}
                />
                <Input
                  name="Email"
                  type="email"
                  className="mt-2"
                  placeholder="Enter the Email"
                  value={Leaddata.Email}
                  onChange={handleChange}
                />
                <Input
                  name="PhoneNo"
                  type="number"
                  className="mt-2"
                  placeholder="Enter the PhoneNo"
                  value={Leaddata.PhoneNo}
                  onChange={handleChange}
                />
                <Input
                  name="Investment"
                  type="number"
                  className="mt-2"
                  placeholder="Enter the investment"
                  value={Leaddata.Investment}
                  onChange={handleChange}
                />
                <Input
                  name="Date"
                  type="date"
                  className="mt-2"
                  placeholder="Enter the investment"
                  value={Leaddata.Date}
                  onChange={handleChange}
                />
                <Input
                  name="Notes"
                  type="text"
                  className="mt-2"
                  placeholder="Enter the Notes"
                  value={Leaddata.Notes}
                  onChange={handleChange}
                />
                {/* Product could be text or select; here using Select control */}
                <select
                  value={Leaddata.Product}
                  onChange={(e) => handleSelectChange(e.target.value)}
                  className="mt-2"
                >
                  {options.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

              </div>
              <div className="mt-3">
                <Button onClick={handleSubmit}>Submit</Button>
              </div>
            </Box>
          </Modal>
          {/* Adding the Leads form */}
          {/* Add Lead Button - Available for all user types */}
          {(user?.Role === "freelancer" || user?.Role === "gold_freelancer") && (
            <Button
              onClick={handleAddLead}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Add Lead</span>
            </Button>
          )}
        </div>
      </div>

      {/* Role-specific Welcome Message */}
      {(user?.Role === "freelancer" || user?.Role === "gold_freelancer") && (
        <Alert className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <Target className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <strong>Welcome, {roleInfo.label}!</strong>
            {user?.Role === "gold_freelancer" &&
              " As a Gold member, you get the highest commission rates and priority support!"}
          </AlertDescription>
        </Alert>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Leads</p>
                <p className="text-2xl font-bold text-gray-900">{filteredLeads.length}</p>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Leads</p>
                <p className="text-2xl font-bold text-gray-900">
                  {PendingLeadsCount}
                </p>
              </div>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Activity className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {CompletedLeadsCount}
                </p>
              </div>
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Commission Rate</p>
                <p className="text-2xl font-bold text-gray-900">{roleInfo.share}</p>
              </div>
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card> */}
      </div>

      {/* Filters */}
      {(user?.Role === "freelancer" || user?.Role === "gold_freelancer") && (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-white to-purple-50 p-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by customer name..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={categoryFilter} onValueChange={handleCategoryFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleSyncData} variant="outline" className="w-full bg-transparent">
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {(user?.Role === "partner_company") && (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-white to-purple-50 p-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by customer name..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={categoryFilter} onValueChange={handleCategoryFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleSyncData} variant="outline" className="w-full bg-transparent">
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {(user?.Role === "admin") && (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-white to-purple-50 p-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by customer name..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={categoryFilter} onValueChange={handleCategoryFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleSyncData} variant="outline" className="w-full bg-transparent">
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {(user?.Role === "manager") && (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-white to-purple-50 p-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by customer name..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={categoryFilter} onValueChange={handleCategoryFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleSyncData} variant="outline" className="w-full bg-transparent">
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leads List */}
      <Card className="shadow-lg border-0 p-3">
        <CardHeader className="bg-gradient-to-r from-white to-blue-50">
          <CardTitle className="flex items-center justify-between">
            <span>
              {user?.Role === "admin" ? "All Leads" : "My Leads"} ({filteredLeads.length})
            </span>
            <Badge variant="outline">{leads.length} Total</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {(user?.Role === "freelancer" || user?.Role === "gold_freelancer") && (
            filteredLeads.length === 0 ? (
              <div className="text-center py-12">
                <Target className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No leads found</h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm || statusFilter !== "all" || categoryFilter !== "all"
                    ? "No leads match your current filters."
                    : "You haven't created any leads yet. Start by adding your first lead!"}
                </p>
                <Button onClick={handleAddLead} className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Lead
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => (
                  <div
                    key={lead.ID}
                    className="border rounded-lg p-4 bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {lead.Name || "Unknown Customer"}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {lead.PhoneNo || "No phone"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(lead.Date)}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={getStatusColor(lead.Status)}>{lead.Status || "Unknown"}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">
                          <strong>Product:</strong> {lead.Product || "Unknown Product"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">
                          <strong>Email:</strong> {lead.Email || "No email"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">
                          <strong>Investment:</strong> {formatCurrency(lead.Investment)}
                        </span>
                      </div>
                    </div>

                    {lead.notes && (
                      <div className="mb-3">
                        <p className="text-sm text-gray-600">
                          <strong>Notes:</strong> {lead.Notes}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>Submitted by: {lead.SubmittedBy || "Unknown"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <span>Est. Commission: {formatCurrency(lead.estimatedCommission)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
          {/* Partnerleads */}
          {(user?.Role === "partner_company") && (
            <div className="space-y-4">
              {filteredPartnerLeads.map((lead) => (
                <div
                  key={lead.ID}
                  className="border rounded-lg p-4 bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {lead.Name || "Unknown Customer"}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {lead.PhoneNo || "No phone"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(lead.Date)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="fw-bold">Status:</label>
                      <select value={Status} onChange={(event) => handlestatusChange(event, lead.ID)}>
                        <option value={lead.Status}>{lead.Status}</option>
                        <option value="open">Open</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                    {/* <div className="flex flex-col items-end gap-2">
                      <Badge className={getStatusColor(lead.Status)}>{lead.Status || "Unknown"}</Badge>
                    </div> */}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Product:</strong> {lead.Product || "Unknown Product"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Email:</strong> {lead.Email || "No email"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Investment:</strong> {formatCurrency(lead.Investment)}
                      </span>
                    </div>
                  </div>

                  {lead.notes && (
                    <div className="mb-3">
                      <p className="text-sm text-gray-600">
                        <strong>Notes:</strong> {lead.Notes}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>Submitted by: {lead.SubmittedBy || "Unknown"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <span>Est. Commission: {formatCurrency(lead.estimatedCommission)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {/* Partnerleads */}
          {(user?.Role === "admin") && (
            <div className="space-y-4">
              {filteredAdminLeads.map((lead) => (
                <div
                  key={lead.ID}
                  className="border rounded-lg p-4 bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {lead.Name || "Unknown Customer"}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {lead.PhoneNo || "No phone"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(lead.Date)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="fw-bold">AssignTo:</label>
                      <select value={assignedTo} onChange={(event) => handleassignedChange(event, lead.ID)}>
                        <option value={lead.assignedto}>{lead.assignedto}</option>
                        {partnerdata.map((partner) => (
                          <option key={partner.CompanyName} value={partner.CompanyName}>
                            {partner.CompanyName}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getStatusColor(lead.Status)}>{lead.Status || "Unknown"}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Product:</strong> {lead.Product || "Unknown Product"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Email:</strong> {lead.Email || "No email"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Investment:</strong> {formatCurrency(lead.Investment)}
                      </span>
                    </div>
                  </div>

                  {lead.notes && (
                    <div className="mb-3">
                      <p className="text-sm text-gray-600">
                        <strong>Notes:</strong> {lead.Notes}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>Submitted by: {lead.SubmittedBy || "Unknown"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <span>Est. Commission: {formatCurrency(lead.estimatedCommission)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {(user?.Role === "manager") && (
            <div className="space-y-4">
              {filteredManagerLeads.map((lead) => (
                <div
                  key={lead.ID}
                  className="border rounded-lg p-4 bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {lead.Name || "Unknown Customer"}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {lead.PhoneNo || "No phone"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(lead.Date)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="fw-bold">AssignTo:</label>
                      <select value={assignedTo} onChange={(event) => handleassignedChange(event, lead.ID)}>
                        <option value={lead.assignedto}>{lead.assignedto}</option>
                        {partnerdata.map((partner) => (
                          <option key={partner.CompanyName} value={partner.CompanyName}>
                            {partner.CompanyName}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getStatusColor(lead.Status)}>{lead.Status || "Unknown"}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Product:</strong> {lead.Product || "Unknown Product"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Email:</strong> {lead.Email || "No email"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        <strong>Investment:</strong> {formatCurrency(lead.Investment)}
                      </span>
                    </div>
                  </div>

                  {lead.notes && (
                    <div className="mb-3">
                      <p className="text-sm text-gray-600">
                        <strong>Notes:</strong> {lead.Notes}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>Submitted by: {lead.SubmittedBy || "Unknown"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <span>Est. Commission: {formatCurrency(lead.estimatedCommission)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
});

LeadsList.displayName = "LeadsList";
