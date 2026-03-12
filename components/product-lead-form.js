"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { Alert, AlertDescription } from "../components/ui/alert";
import { useToast } from "../hooks/use-toast";
import { useAuth } from "./auth-provider";
import { useLeadStore } from "../lib/lead-store";
import {
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Loader2,
  DollarSign,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Home,
  Package,
  Grid3,
  X,
  Save,
  AlertTriangle,
} from "lucide-react";

export function ProductLeadForm({
  product,
  onBack,
  onClose,
  onBackToProducts,
  onBackToDashboard,
  showNavigationOptions = true,
}) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { addLead, isSubmitting, error, clearError } = useLeadStore();

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerLocation: "",
    investmentAmount: product.minAmount || 100000,
    notes: "",
    priority: "medium",
  });

  const [formErrors, setFormErrors] = useState({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showSuccessView, setShowSuccessView] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);

  const estimatedCommission = useMemo(() => {
    const baseCommission = (formData.investmentAmount * product.commissionRate) / 100;
    const multiplier =
      user?.role === "premium_freelancer" ? 0.65 : user?.role === "gold_freelancer" ? 0.75 : 0.6;
    return baseCommission * multiplier;
  }, [formData.investmentAmount, product.commissionRate, user?.role]);

  const userRoleInfo = useMemo(() => {
    switch (user?.role) {
      case "premium_freelancer":
        return {
          label: "Premium Freelancer",
          icon: "Star",
          color: "bg-blue-100 text-blue-800",
          share: "65%",
          benefits: ["Priority Support", "Advanced Analytics"],
        };
      case "gold_freelancer":
        return {
          label: "Gold Freelancer",
          icon: "Crown",
          color: "bg-yellow-100 text-yellow-800",
          share: "75%",
          benefits: ["VIP Support", "Premium Analytics", "Early Access"],
        };
      default:
        return {
          label: "Freelancer",
          icon: "User",
          color: "bg-green-100 text-green-800",
          share: "60%",
          benefits: ["Standard Support"],
        };
    }
  }, [user?.role]);

  const handleInputChange = useCallback(
    (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      setHasUnsavedChanges(true);

      if (formErrors[field]) {
        setFormErrors(prev => ({ ...prev, [field]: "" }));
      }

      clearError && clearError();
    },
    [formErrors, clearError]
  );

  const validateForm = useCallback(() => {
    const errors = {};

    if (!formData.customerName.trim()) errors.customerName = "Customer name is required";

    if (!formData.customerEmail.trim()) {
      errors.customerEmail = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      errors.customerEmail = "Please enter a valid email address";
    }

    if (!formData.customerPhone.trim()) {
      errors.customerPhone = "Phone number is required";
    } else if (!/^[+]?[1-9][\d]{0,15}$/.test(formData.customerPhone.replace(/[\s\-()]/g, ""))) {
      errors.customerPhone = "Please enter a valid phone number";
    }

    if (!formData.customerLocation.trim()) errors.customerLocation = "Customer location is required";

    if (!formData.investmentAmount || formData.investmentAmount < product.minAmount) {
      errors.investmentAmount = `Investment amount must be at least ₹${product.minAmount.toLocaleString()}`;
    }

    if (product.maxAmount && formData.investmentAmount > product.maxAmount) {
      errors.investmentAmount = `Investment amount cannot exceed ₹${product.maxAmount.toLocaleString()}`;
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData, product]);


  const handleNavigationWithWarning = useCallback(
    (navigationFunc) => {
      if (hasUnsavedChanges && !showSuccessView) {
        setPendingNavigation(() => navigationFunc);
        setShowUnsavedWarning(true);
      } else {
        navigationFunc();
      }
    },
    [hasUnsavedChanges, showSuccessView]
  );

  const confirmNavigation = useCallback(() => {
    if (pendingNavigation) {
      pendingNavigation();
      setPendingNavigation(null);
    }
    setShowUnsavedWarning(false);
  }, [pendingNavigation]);

  const cancelNavigation = useCallback(() => {
    setPendingNavigation(null);
    setShowUnsavedWarning(false);
  }, []);

  const handleBack = useCallback(() => {
    handleNavigationWithWarning(onBack);
  }, [handleNavigationWithWarning, onBack]);

  const handleBackToProducts = useCallback(() => {
    if (onBackToProducts) handleNavigationWithWarning(onBackToProducts);
    else handleNavigationWithWarning(onBack);
  }, [handleNavigationWithWarning, onBackToProducts, onBack]);

  const handleBackToDashboard = useCallback(() => {
    if (onBackToDashboard) handleNavigationWithWarning(onBackToDashboard);
    else handleNavigationWithWarning(() => (window.location.href = "/dashboard"));
  }, [handleNavigationWithWarning, onBackToDashboard]);

  const handleClose = useCallback(() => {
    if (onClose) handleNavigationWithWarning(onClose);
    else handleNavigationWithWarning(onBack);
  }, [handleNavigationWithWarning, onClose, onBack]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to submit a lead.",
        variant: "destructive",
      });
      return;
    }

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix errors before submitting the form.",
        variant: "destructive",
      });
      return;
    }

    const leadData = {
      productId: product.id,
      productName: product.name,
      customerName: formData.customerName.trim(),
      customerEmail: formData.customerEmail.trim(),
      customerPhone: formData.customerPhone.trim(),
      customerLocation: formData.customerLocation.trim(),
      investmentAmount: formData.investmentAmount,
      notes: formData.notes.trim(),
      submittedBy: user.email,
      commissionRate: product.commissionRate,
      estimatedCommission,
    };

    const success = await addLead(leadData);

    if (success) {
      setSubmittedLead({ ...leadData, id: `temp_${Date.now()}` });
      setShowSuccessView(true);
      setHasUnsavedChanges(false);
      toast({ title: "Lead Submitted!", description: `Your lead for ${product.name} was submitted.` });
    } else {
      toast({ title: "Submission Failed", description: error || "Please try again.", variant: "destructive" });
    }
  };

  const resetForm = useCallback(() => {
    setFormData({
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      customerLocation: "",
      investmentAmount: product.minAmount || 100000,
      notes: "",
      priority: "medium",
    });
    setFormErrors({});
    setHasUnsavedChanges(false);
    setShowSuccessView(false);
    setSubmittedLead(null);
  }, [product.minAmount]);

  const isFormValid = useMemo(() => {
    return (
      formData.customerName.trim() &&
      formData.customerEmail.trim() &&
      formData.customerPhone.trim() &&
      formData.customerLocation.trim() &&
      formData.investmentAmount >= product.minAmount &&
      (!product.maxAmount || formData.investmentAmount <= product.maxAmount)
    );
  }, [formData, product]);

  if (showUnsavedWarning) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center text-orange-600">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Unsaved Changes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>You have unsaved changes. Are you sure you want to leave? Changes will be lost.</p>
            <div className="flex gap-3">
              <Button onClick={cancelNavigation} className="flex-1" variant="outline">
                Stay Here
              </Button>
              <Button onClick={confirmNavigation} className="flex-1" variant="destructive">
                Leave Anyway
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showSuccessView) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Lead Submitted Successfully!</h2>
              <p>Your lead is pending review.</p>
            </div>
          </div>
          {userRoleInfo && (
            <Badge className={userRoleInfo.color}>
              <userRoleInfo.icon className="w-4 h-4 mr-1" />
              {userRoleInfo.label}
            </Badge>
          )}
        </div>

        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center text-green-800">
              <CheckCircle className="w-5 h-5 mr-2" />
              Submission Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Details here */}
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          {showNavigationOptions && onBackToProducts && (
            <Button onClick={onBackToProducts} variant="outline" className="flex items-center">
              <Package className="w-4 h-4 mr-2" />
              Back to Products
            </Button>
          )}
          {showNavigationOptions && (
            <Button onClick={onBackToDashboard} variant="outline" className="flex items-center">
              <Home className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          )}
          <Button onClick={resetForm} className="flex items-center">
            <User className="w-4 h-4 mr-2" />
            Submit Another Lead
          </Button>
          {onClose && (
            <Button onClick={onClose} variant="ghost" className="flex items-center">
              <X className="w-4 h-4 mr-2" />
              Close
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Customer Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="customerName">Customer Name *</Label>
                      <Input
                        id="customerName"
                        value={formData.customerName}
                        onChange={(e) => handleInputChange("customerName", e.target.value)}
                        placeholder="Enter customer's full name"
                        className={formErrors.customerName ? "border-red-500" : ""}
                        required
                      />
                      {formErrors.customerName && <p className="text-sm text-red-600 mt-1">{formErrors.customerName}</p>}
                    </div>
      
                    <div>
                      <Label htmlFor="customerEmail">Email Address *</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="customerEmail"
                          type="email"
                          value={formData.customerEmail}
                          onChange={(e) => handleInputChange("customerEmail", e.target.value)}
                          placeholder="customer@example.com"
                          className={`pl-10 ${formErrors.customerEmail ? "border-red-500" : ""}`}
                          required
                        />
                      </div>
                      {formErrors.customerEmail && <p className="text-sm text-red-600 mt-1">{formErrors.customerEmail}</p>}
                    </div>
      
                    <div>
                      <Label htmlFor="customerPhone">Phone Number *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="customerPhone"
                          value={formData.customerPhone}
                          onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                          placeholder="+91 98765 43210"
                          className={`pl-10 ${formErrors.customerPhone ? "border-red-500" : ""}`}
                          required
                        />
                      </div>
                      {formErrors.customerPhone && <p className="text-sm text-red-600 mt-1">{formErrors.customerPhone}</p>}
                    </div>
      
                    <div>
                      <Label htmlFor="customerLocation">Location *</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="customerLocation"
                          value={formData.customerLocation}
                          onChange={(e) => handleInputChange("customerLocation", e.target.value)}
                          placeholder="City, State"
                          className={`pl-10 ${formErrors.customerLocation ? "border-red-500" : ""}`}
                          required
                        />
                      </div>
                      {formErrors.customerLocation && (
                        <p className="text-sm text-red-600 mt-1">{formErrors.customerLocation}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
      
              {/* Investment Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Investment Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="investmentAmount">Investment Amount (₹) *</Label>
                    <Input
                      id="investmentAmount"
                      type="number"
                      value={formData.investmentAmount}
                      onChange={(e) => handleInputChange("investmentAmount", Number(e.target.value))}
                      min={product.minAmount}
                      max={product.maxAmount}
                      className={formErrors.investmentAmount ? "border-red-500" : ""}
                      required
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Range: ₹{product.minAmount.toLocaleString()}
                      {product.maxAmount && ` - ₹${product.maxAmount.toLocaleString()}`}
                    </p>
                    {formErrors.investmentAmount && (
                      <p className="text-sm text-red-600 mt-1">{formErrors.investmentAmount}</p>
                    )}
                  </div>
      
                  <div>
                    <Label htmlFor="priority">Lead Priority</Label>
                    <Select value={formData.priority} onValueChange={() => handleInputChange("priority", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
      
                  {/* Commission Calculator */}
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green-700 font-medium">Your Estimated Commission:</span>
                      <span className="text-green-900 font-bold text-lg">₹{estimatedCommission.toLocaleString()}</span>
                    </div>
                    <div className="text-sm text-green-600 space-y-1">
                      <p>
                        Base Commission: {product.commissionRate}% = ₹
                        {((formData.investmentAmount * product.commissionRate) / 100).toLocaleString()}
                      </p>
                      <p>
                        Your Share ({userRoleInfo?.share}): ₹{estimatedCommission.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
      
              {/* Additional Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Additional Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      placeholder="Any additional information about the customer or specific requirements..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
      
              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  className="flex items-center bg-transparent"
                  disabled={isSubmitting}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
      
                {showNavigationOptions && onBackToProducts && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBackToProducts}
                    className="flex items-center bg-transparent"
                    disabled={isSubmitting}
                  >
                    <Grid3X3 className="w-4 h-4 mr-2" />
                    Back to Products
                  </Button>
                )}
      
                <Button type="submit" disabled={!isFormValid || isSubmitting} className="flex items-center flex-1">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting Lead...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Submit Lead
                    </>
                  )}
                </Button>
              </div>
    </form>
  );
}
