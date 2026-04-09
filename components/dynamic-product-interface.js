"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Alert, AlertDescription } from "./ui/alert";
import {
  ArrowLeft,
  Search,
  TrendingUp,
  PieChart,
  Shield,
  CreditCard,
  Building2,
  GraduationCap,
  Scale,
  Rocket,
  ArrowRight,
  Star,
  Clock,
  DollarSign,
  Users,
  Zap,
  Target,
  Plus,
  Crown,
  Award,
  Filter,
  Grid3X3,
  List,
  Package,
} from "lucide-react";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useEnhancedProductStore } from "../lib/enhanced-product-store";
import { ProductLeadForm } from "./product-lead-form";
import { useAuth } from "./auth-provider";
import EditProductModal from "./Editproductmodal";

const categoryIcons = {
  TrendingUp,
  PieChart,
  Shield,
  CreditCard,
  Building2,
  GraduationCap,
  Scale,
  Rocket,
};

const colorClasses = {
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    gradient: "from-blue-500 to-blue-600",
    hover: "hover:bg-blue-100",
  },
  green: {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    gradient: "from-green-500 to-green-600",
    hover: "hover:bg-green-100",
  },
  purple: {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    gradient: "from-purple-500 to-purple-600",
    hover: "hover:bg-purple-100",
  },
  orange: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
    gradient: "from-orange-500 to-orange-600",
    hover: "hover:bg-orange-100",
  },
  indigo: {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
    gradient: "from-indigo-500 to-indigo-600",
    hover: "hover:bg-indigo-100",
  },
  pink: {
    bg: "bg-pink-50",
    text: "text-pink-700",
    border: "border-pink-200",
    gradient: "from-pink-500 to-pink-600",
    hover: "hover:bg-pink-100",
  },
};

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '0px solid #000',
  boxShadow: 24,
  p: 4,
};

const comissionstyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '0px solid #000',
  boxShadow: 24,
  p: 4,
};

export function DynamicProductInterface({ onBack, showBackButton = false, backButtonText = "Back" }) {
  const { user } = useAuth();
  const {
    categories,
    selectedCategory,
    selectedProduct,
    setSelectedCategory,
    setSelectedProduct,
    getProductsByCategory,
    getPopularProductsByCategory,
    searchProducts,
    resetSelection,
    fetchCategories
  } = useEnhancedProductStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [displayMode, setDisplayMode] = useState("grid"); // "grid" or "list"
  const [sortBy, setSortBy] = useState("popular");
  const [ProductCommision, setProductCommision] = useState([]);
  const [Products, setProducts] = useState([]);
  const [open, setOpen] = React.useState(false);
  const [productopen, setProductOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [comissionopen, setComissionopen] = useState(false);
  const handleComissionOpen = () => setComissionopen(true);
  const handleComissionClose = () => setComissionopen(false);
  const [producttype, setProducttype] = useState('');
  const [productnames, setProductnames] = useState(['']);
  const [Managercomission, setManagerComission] = useState('');
  const [Partnercomission, setPartnerComission] = useState('');
  const [Goldcomission, setGoldComission] = useState('');
  const [Premiumcomission, setPremiumComission] = useState('');
  const [Leadform, setLeadform] = useState(false);
  const [leadproduct, setLeadProduct] = useState({});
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
  const [options, setOptions] = useState([]);
  // Fetching the commision
  const FetchCommision = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/commision`);
    const data = await response.json();
    setProductCommision(data);
  }

  // Fetching the Products
  const FetchProducts = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
    const data = await response.json();
    setProducts(data);
    const productOptions = data.flatMap(item => item.productnames || []);
    setOptions(productOptions);
  }

  useEffect(() => {
    FetchCommision();
    FetchProducts();
    fetchCategories();
  }, [])

  const handleleadClose = () => {
    setLeadform(false);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLeadData(prev => ({
      ...prev,
      [name]: value,
      SubmittedBy: user?.id
    }));
    setLeadProduct((prev) => ({
    ...prev,
    selectedProduct: e.target.value
  }));
  };

  const handleLeadsSubmit = async () => {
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
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Network error: ' + error.message);
    }
  };

  // Handle change for product names array
  const handleProductnameChange = (index, event) => {
    const values = [...productnames];
    values[index] = event.target.value;
    setProductnames(values);
  };

  // Add another product name input
  const handleAddProductname = () => {
    setProductnames([...productnames, '']);
  };

  // Remove a product name input
  const handleRemoveProductname = (index) => {
    const values = [...productnames];
    values.splice(index, 1);
    setProductnames(values);
  };

  // Submit the form
  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = { producttype, productnames, Partnercomission, Goldcomission, Premiumcomission, Managercomission };
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      alert(result.message || 'Product created!');
      FetchProducts();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // PRODUCT DELETE handler
  const handleProductDelete = async (type) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${type}`, {
        method: 'DELETE'
      });
      const result = await res.json();
      alert(result.message || 'Product Deleted!');
      FetchProducts();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  }

  // GET PRODUCT BY PRODUCTTYPE
  const handleProductById = async (type) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${type}`, {
        method: 'GET'
      });
      const result = await res.json();
      setLeadProduct(result);
      console.log(leadproduct);
      setLeadform(true);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  }


  // Get user role information
  const getUserRoleInfo = () => {
    switch (user?.Role) {
      case "freelancer":
        return {
          label: "Premium Freelancer",
          icon: Star,
          color: "bg-blue-100 text-blue-800",
          share: "65%",
          multiplier: 0.65,
          price: "₹299/year",
        };
      case "gold_freelancer":
        return {
          label: "Gold Freelancer",
          icon: Crown,
          color: "bg-yellow-100 text-yellow-800",
          share: "75%",
          multiplier: 0.75,
          price: "₹999/year",
        };
      case "admin":
        return {
          label: "Administrator",
          icon: Shield,
          color: "bg-red-100 text-red-800",
          share: "Full Access",
          multiplier: 0.6,
          price: "N/A",
        };
      case "partner_company":
        return {
          label: "Partner Company",
          icon: Building2,
          color: "bg-red-100 text-red-800",
          share: "Full Access",
          multiplier: 0.6,
          price: "N/A",
        };
      default:
        return {
          label: "Standard Freelancer",
          icon: Users,
          color: "bg-green-100 text-green-800",
          share: "60%",
          multiplier: 0.6,
          price: "Free",
        };
    }
  };

  const roleInfo = getUserRoleInfo();

  // Get filtered products based on search and category
  // const getFilteredProducts = () => {
  //   if (!selectedCategory) return [];

  //   let products = searchQuery
  //     ? searchProducts(searchQuery, selectedCategory.producttype)
  //     : getProductsByCategory(selectedCategory.producttype);

  //   // Sort products
  //   switch (sortBy) {
  //     case "commission":
  //       products = products.sort((a, b) => b.commissionRate - a.commissionRate);
  //       break;
  //     case "popular":
  //       products = products.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
  //       break;
  //     case "name":
  //       products = products.sort((a, b) => a.name.localeCompare(b.name));
  //       break;
  //     default:
  //       break;
  //   }

  //   return products;
  // };
  const getFilteredProducts = () => {
    if (!selectedCategory) return [];

    let filtered = Products.filter(
      (item) =>
        item.producttype?.trim().toLowerCase() ===
        selectedCategory.producttype?.trim().toLowerCase()
    );

    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.productnames.some((name) =>
          name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();
  const popularProducts = selectedCategory ? getPopularProductsByCategory(selectedCategory.producttype) : [];

  // Handle product selection and lead creation
  const handleCreateLead = (product) => {
    setSelectedProduct(product);
    setShowLeadForm(true);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSearchQuery("");
    setShowLeadForm(false);
    setSelectedProduct(null);
  };

  const handleBackToProducts = () => {
    setShowLeadForm(false);
    setSelectedProduct(null);
  };

  const handleBackToDashboard = () => {
    if (onBack) {
      onBack();
    } else {
      window.location.href = "/dashboard";
    }
  };

  // Calculate earning potential
  const calculateEarning = (product) => {
    const avgDealValue = product.minAmount || 100000;
    return Math.round(((avgDealValue * product.commissionRate) / 100) * roleInfo.multiplier);
  };

  // Lead Form View
  if (showLeadForm && selectedProduct) {
    return (
      <ProductLeadForm
        product={selectedProduct}
        onBack={handleBackToProducts}
        onBackToProducts={handleBackToProducts}
        onBackToDashboard={handleBackToDashboard}
        onClose={() => {
          setShowLeadForm(false);
          setSelectedProduct(null);
        }}
        showNavigationOptions={true}
      />
    );
  }

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex items-center gap-4 flex-1">
          {showBackButton && onBack && (
            <Button variant="ghost" onClick={onBack} className="flex items-center shrink-0">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {backButtonText}
            </Button>
          )}
          {selectedCategory && !showBackButton && (
            <Button variant="ghost" onClick={handleBackToCategories} className="flex items-center shrink-0">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
            </Button>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 truncate">
              {selectedCategory ? selectedCategory.producttype : "Product Categories"}
            </h1>
            <p className="text-gray-600 mt-1 text-sm lg:text-base">
              {selectedCategory
                ? `${filteredProducts.length} products available • Earn ${roleInfo.share} commission`
                : "Choose a category to explore products and create leads"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 ml-4">
          {selectedCategory && (
            <>
              <Button
                variant={displayMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setDisplayMode("grid")}
                className="hidden sm:flex"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={displayMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setDisplayMode("list")}
                className="hidden sm:flex"
              >
                <List className="w-4 h-4" />
              </Button>
            </>
          )}

          <Badge className={roleInfo.color}>
            <roleInfo.icon className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">{roleInfo.label}</span>
          </Badge>
        </div>
      </div>

      {!selectedCategory ? (
        // Category Selection View
        <div className="space-y-8">
          {/* Premium/Gold Freelancer Welcome */}
          {(user?.role === "freelancer" || user?.role === "gold_freelancer") && (
            <Alert className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
              <Award className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>Welcome, {roleInfo.label}!</strong> You earn <strong>{roleInfo.share}</strong> commission on all
                successful leads.
                {user?.role === "gold_freelancer" && " As a Gold member, you get the highest commission rates and priority support!"}
              </AlertDescription>
            </Alert>
          )}

          {/* Welcome Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Start Approving Leads</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Select a product category to browse available products and start generating leads. Your commission rate:{" "}
              <span className="font-semibold text-green-600">{roleInfo.share}</span>
            </p>
          </div>
          {user?.Role === 'admin' && (
            <div className="container-fluid">
              <div className="row">
                <div className="col-12 text-end">
                  <Button onClick={handleOpen}>Add Product</Button>
                </div>
                {/* Adding product Modal */}
                <Modal
                  open={open}
                  onClose={handleClose}
                  aria-labelledby="modal-modal-title"
                  aria-describedby="modal-modal-description"
                >
                  <Box sx={style}>
                    <form onSubmit={handleSubmit}>
                      <div>
                        <label>Product Type:</label>
                        <Input
                          type="text"
                          value={producttype}
                          onChange={e => setProducttype(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label>Product Names:</label>
                        {productnames.map((name, idx) => (
                          <div key={idx}>
                            <Input
                              type="text"
                              value={name}
                              onChange={e => handleProductnameChange(idx, e)}
                              required
                            />
                            {productnames.length > 1 && (
                              <Button type="button" onClick={() => handleRemoveProductname(idx)}>Remove</Button>
                            )}
                          </div>
                        ))}
                        <br />
                        <Button type="button" onClick={handleAddProductname}>Add Product Name</Button>
                      </div>
                      <br />
                      <div>
                        <label>Manager Commission:</label>
                        <Input type="number" step="any" name="Managercomission" value={Managercomission} onChange={(e) => setManagerComission(e.target.value)} required />
                      </div>
                      <div>
                        <label>Partner Commission:</label>
                        <Input type="number" step="any" name="Partnercomission" value={Partnercomission} onChange={(e) => setPartnerComission(e.target.value)} required />
                      </div>
                      <div>
                        <label>Gold Commission:</label>
                        <Input type="number" step="any" name="Goldcomission" value={Goldcomission} onChange={(e) => setGoldComission(e.target.value)} required />
                      </div>
                      <div>
                        <label>Premium Commission:</label>
                        <Input type="number" step="any" name="Premiumcomission" value={Premiumcomission} onChange={(e) => setPremiumComission(e.target.value)} required />
                      </div>
                      <Button type="submit">Submit</Button>
                    </form>
                  </Box>
                </Modal>
                {/* Adding product Modal */}
                <EditProductModal
                  productType={selectedType}
                  isOpen={productopen}
                  onClose={() => setProductOpen(false)}
                  onSuccess={() => {
                    console.log("refresh list");
                  }}
                />
              </div>
            </div>
          )}

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Products.map((category) => {
              const IconComponent = categoryIcons[category.icon];
              const colors = colorClasses[category.color];

              return (
                <Card
                  key={category.producttype}
                  className="bg-white"
                >
                  <div className={``}></div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      {/* <div className={``}>
                        <IconComponent />
                      </div> */}
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{category.productnames.length}</div>
                        <div className="text-xs text-gray-500">Products</div>
                      </div>
                      {user?.Role === 'admin' && (
                        <>
                          <div>
                            <Button
                              onClick={() => {
                                setSelectedType(category.producttype);
                                setProductOpen(true);
                              }}
                            >
                              Edit Product
                            </Button>
                          </div>
                          <div>
                            <Button onClick={() => handleProductDelete(category.producttype)}>Delete</Button>
                          </div>
                        </>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{category.producttype}</h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>

                    {user?.Role === 'freelancer' && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Commission</span>
                        <span className="font-semibold text-green-600">{category.Premiumcomission}%</span>
                      </div>
                    )}

                    {user?.Role === 'gold_freelancer' && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Commission</span>
                        <span className="font-semibold text-green-600">{category.Goldcomission}%</span>
                      </div>
                    )}

                    {user?.Role === 'partner_company' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Commission</span>
                          <span className="font-semibold text-green-600">{category.Partnercomission}%</span>
                        </div>
                      </div>
                    )}

                    {user?.Role === 'admin' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Manager Commission</span>
                          <span className="font-semibold text-green-600">{category.Managercomission}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Partner Commission</span>
                          <span className="font-semibold text-green-600">{category.Partnercomission}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Gold Commission</span>
                          <span className="font-semibold text-green-600">{category.Goldcomission}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Premium Commission</span>
                          <span className="font-semibold text-green-600">{category.Premiumcomission}%</span>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-sm text-gray-500 mb-2">Popular Products:</div>
                      <div className="flex flex-wrap gap-1">
                        {category.productnames.map((name, i) => (
                          <Badge key={i} variant="outline" className="text-xs">{name}</Badge>
                        ))}


                        {/* {Products.productnames && Products.productnames.length > 0 && (
                          <Badge variant="outline" className="text-xs">
                            +{category.popularProducts.length - 3} more
                          </Badge>
                        )} */}
                      </div>
                    </div>
                    {(user?.Role === 'freelancer' || user?.Role === 'gold_freelancer') && (
                      <div className="pt-2">
                        <Modal
                          open={Leadform}
                          onClose={handleleadClose}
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
                                value={leadproduct.selectedProduct || ""}
                                onChange={handleChange}
                                className="mt-2"
                              >
                                <option value="" disabled>
                                  Select a product
                                </option>

                                {leadproduct.productnames?.map((product, index) => (
                                  <option key={index} value={product}>
                                    {product}
                                  </option>
                                ))}
                              </select>

                            </div>
                            <div className="mt-3">
                              <Button onClick={handleLeadsSubmit}>Submit</Button>
                            </div>
                          </Box>
                        </Modal>
                        <Button
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                          onClick={() => handleProductById(category.producttype)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Explore & Add Leads
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Stats Section */}
          {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-sm text-gray-600">Total Products</div>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-2">{roleInfo.share}</div>
              <div className="text-sm text-gray-600">Your Commission Rate</div>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-2">24hrs</div>
              <div className="text-sm text-gray-600">Avg. Processing Time</div>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-2">85%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </Card>
          </div> */}
        </div>
      ) : (
        // Product Selection View
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder={`Search ${selectedCategory?.producttype?.toLowerCase() || "products"}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={sortBy === "popular" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("popular")}
                >
                  <Star className="w-4 h-4 mr-1" />
                  Popular
                </Button>
                <Button
                  variant={sortBy === "commission" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("commission")}
                >
                  <DollarSign className="w-4 h-4 mr-1" />
                  Commission
                </Button>
                <Button variant={sortBy === "name" ? "default" : "outline"} size="sm" onClick={() => setSortBy("name")}>
                  <Filter className="w-4 h-4 mr-1" />
                  Name
                </Button>
              </div>
            </div>
          </div>

          {/* Popular Products Section */}
          {!searchQuery && popularProducts.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Star className="h-5 w-5 text-yellow-500 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Popular {selectedCategory.producttype}</h3>
                <Badge className="ml-2 bg-yellow-100 text-yellow-800 border-0">Trending</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {popularProducts.slice(0, 3).map((product) => (
                  <Card key={product.id} className="border-2 border-yellow-200 bg-yellow-50 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className="bg-yellow-500 text-white border-0">
                          <Star className="h-3 w-3 mr-1" />
                          Popular
                        </Badge>
                        <div className="text-sm font-medium text-green-600">{product.Premiumcomission}% commission</div>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
                      <p className="text-sm text-gray-600 mb-3">{product.shortDescription}</p>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {product.processingTime}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="h-3 w-3 mr-1" />₹{calculateEarning(product).toLocaleString()} earning
                        </div>
                      </div>

                      <Button
                        onClick={() => setLeadform(true)}
                        size="sm"
                        className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white border-0"
                      >
                        <Plus className="h-3 w-3 mr-2" />
                        Create Lead
                        <ArrowRight className="h-3 w-3 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* All Products Grid/List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {searchQuery ? `Search Results (${filteredProducts.length})` : `All ${selectedCategory.producttype}`}
              </h3>
              <div className="text-sm text-gray-500">
                Your commission rate: <span className="font-semibold text-green-600">{roleInfo.share}</span>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <Card className="text-center p-12 border-0 shadow-lg">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-500">
                  {searchQuery
                    ? `No products match "${searchQuery}" in ${selectedCategory.producttype}`
                    : `No products available in ${selectedCategory.producttype} category`}
                </p>
              </Card>
            ) : (
              <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                {filteredProducts.map((product) => {
                  const colors = colorClasses[selectedCategory.color] || colorClasses.blue;
                  const estimatedEarning = calculateEarning(product);

                  return (
                    <Card
                      key={product.id}
                      className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden ${displayMode === "list" ? "flex items-center" : ""
                        }`}
                    >
                      <div className={`h-1 bg-gradient-to-r ${colors.gradient}`}></div>
                      <CardContent
                        className={`p-6 ${displayMode === "list" ? "flex-1 flex items-center justify-between" : ""}`}
                      >
                        <div className={displayMode === "list" ? "flex-1" : ""}>
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-bold text-lg text-gray-900 mb-1">{product.name}</h4>
                              <p className="text-sm text-gray-600">{product.shortDescription}</p>
                            </div>
                            {product.isPopular && (
                              <Badge className="bg-yellow-500 text-white border-0 text-xs">Popular</Badge>
                            )}
                          </div>

                          <div className="space-y-3 mb-4">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-500">Commission Rate</span>
                              <span className="font-semibold text-green-600">{product.Premiumcomission}%</span>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-500">Your Earning</span>
                              <span className="font-semibold text-blue-600">₹{estimatedEarning.toLocaleString()}*</span>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-500">Processing Time</span>
                              <div className="flex items-center text-gray-700">
                                <Clock className="h-3 w-3 mr-1" />
                                {product.processingTime}
                              </div>
                            </div>

                            {product.interestRate && (
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500">Interest Rate</span>
                                <span className="font-medium text-gray-700">{product.interestRate}</span>
                              </div>
                            )}
                          </div>

                          {displayMode === "grid" && (
                            <>
                              {/* <div className="mb-4">
                                <div className="text-xs text-gray-500 mb-2">Key Features:</div>
                                <div className="flex flex-wrap gap-1">
                                  {product.features.slice(0, 3).map((feature, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {feature}
                                    </Badge>
                                  ))}
                                  {product.features.length > 3 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{product.features.length - 3} more
                                    </Badge>
                                  )}
                                </div>
                              </div> */}

                              <div className="text-xs text-gray-500 mb-4">Partner: {product.partnerCompany}</div>
                            </>
                          )}
                        </div>

                        <div className={displayMode === "list" ? "ml-6" : ""}>
                          <Button
                            onClick={() => setLeadform(true)}
                            className={`${displayMode === "list" ? "px-6" : "w-full"} bg-gradient-to-r ${colors.gradient
                              } hover:opacity-90 text-white border-0`}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Create Lead
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>

                          {displayMode === "grid" && (
                            <div className="text-xs text-gray-400 mt-2 text-center">*Estimated earning based on average deal value</div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
