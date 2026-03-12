"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Star,
  Crown,
  Users,
  TrendingUp,
  DollarSign,
  Target,
  Award,
  Zap,
  ArrowRight,
  Sparkles,
  Trophy,
  Gift,
  Shield,
  Heart,
  Rocket,
  Building,
  Globe,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../../components/auth-provider";
import { useToast } from "../../hooks/use-toast";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import Link from "next/link";
import Image from "next/image";
import logo from '../images/moneymitra.jpg';

const roleOptions = [
  {
    value: "premium_freelancer",
    label: "Premium Earner",
    icon: Star,
    color: "border-blue-500 bg-blue-50",
    badgeColor: "bg-blue-100 text-blue-800",
    price: 299,
    priceDisplay: "₹299",
    profitShare: "65%",
    features: ["Priority Support", "Analytics Dashboard", "Advanced Tools"],
    description: "Enhanced features for serious income builders",
    popular: true,
  },
  {
    value: "gold_freelancer",
    label: "Gold Earner",
    icon: Crown,
    color: "border-yellow-500 bg-yellow-50",
    badgeColor: "bg-yellow-100 text-yellow-800",
    price: 999,
    priceDisplay: "₹999",
    profitShare: "75%",
    features: ["VIP Support", "Advanced Analytics", "Exclusive Leads"],
    description: "Maximum earning potential with premium benefits",
  },
];

const indianStates = [
  "Andhra Pradesh",
  "Delhi",
  "Gujarat",
  "Karnataka",
  "Maharashtra",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { toast } = useToast();
  const [currentTime, setCurrentTime] = useState(new Date());

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    location: "",
    role: "",
    experience: "",
    motivation: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Valid email required";
    if (!/^[6-9]\d{9}$/.test(formData.mobile.replace(/\D/g, "")))
      newErrors.mobile = "Valid 10-digit mobile number required";
    if (!formData.location) newErrors.location = "Select a state";
    if (!formData.role) newErrors.role = "Choose a plan";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:9000/agents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Password: formData.password,
          Mobile: formData.mobile,
          Location: formData.location,
          Role: formData.role,
          Experience: formData.experience || "null",
          Motivation: formData.motivation || "null"
        })
      });

      const data = await response.json();
      if (response.ok) {
        alert("User Added Successfully");
      } else {
        alert("Problem with the server");
      }

    } catch {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const selectedRole = roleOptions.find((r) => r.value === formData.role);

  return (
    <div className="register-page">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                <Link href='/'>
                  <Image src={logo} style={{ width: "80px", height: "50px" }} />
                </Link>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Moneymitra
                </h1>
                <p className="text-xs text-gray-500">
                  {formatDate(currentTime)} • {formatTime(currentTime)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => router.push("/login")} variant="outline" className="border-2 hover:bg-gray-50">
                Sign In
              </Button>
              <Button
                onClick={() => router.push("/register")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>
      <h1 className="text-center fw-bold mt-5"><u>Join Moneyhub Today</u></h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Create Your Account</CardTitle>
            <p>Fill in your details to get started</p>
          </CardHeader>
          <CardContent>
            <Label>Full Name *</Label>
            <Input
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <div className="text-red-500">{errors.name}</div>}
            <Label>Email *</Label>
            <Input
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && <div className="text-red-500">{errors.email}</div>}
            <Label>Password *</Label>
            <Input
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className={errors.password ? "border-red-500" : ""}
            />
            {errors.password && <div className="text-red-500">{errors.password}</div>}
            <Label>Mobile *</Label>
            <Input
              value={formData.mobile}
              onChange={(e) => handleInputChange("mobile", e.target.value)}
              className={errors.mobile ? "border-red-500" : ""}
            />
            {errors.mobile && <div className="text-red-500">{errors.mobile}</div>}
            <Label>Location *</Label>
            <Select onValueChange={(v) => handleInputChange("location", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a state" />
              </SelectTrigger>
              <SelectContent>
                {indianStates.map((st) => (
                  <SelectItem value={st} key={st}>
                    {st}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.location && <div className="text-red-500">{errors.location}</div>}
            <Label>Choose Your Plan *</Label>
            <div className="space-y-4">
              {roleOptions.map((role) => (
                <Card
                  key={role.value}
                  className={`relative cursor-pointer p-4 ${role.color} ${formData.role === role.value ? "ring-2 ring-primary" : "border"}`}
                  onClick={() => handleInputChange("role", role.value)}
                >
                  {role.popular && (
                    <Badge className="absolute top-4 right-4">Popular</Badge>
                  )}
                  <div className="flex items-center space-x-3">
                    <role.icon className="w-8 h-8" />
                    <div>
                      <div className="font-bold">{role.label}</div>
                      <div className="text-xs">{role.description}</div>
                    </div>
                  </div>
                  <div>
                    {role.price > 0 && <span>{role.priceDisplay}</span>}
                    <span>{role.price > 0 ? "/mo" : ""}</span>
                  </div>
                  <div>{role.profitShare} Profit Share</div>
                  <div className="flex gap-2 flex-wrap">
                    {role.features.map((f) => (
                      <Badge key={f} className={role.badgeColor}>
                        {f}
                      </Badge>
                    ))}
                  </div>
                  <input
                    type="radio"
                    checked={formData.role === role.value}
                    onChange={() => handleInputChange("role", role.value)}
                    className="absolute top-4 right-4"
                  />
                </Card>
              ))}
              {errors.role && <div className="text-red-500">{errors.role}</div>}
            </div>
            <Label>Experience (optional)</Label>
            <Textarea
              value={formData.experience}
              onChange={(e) => handleInputChange("experience", e.target.value)}
            />
            <Label>Motivation (optional)</Label>
            <Textarea
              value={formData.motivation}
              onChange={(e) => handleInputChange("motivation", e.target.value)}
            />
            <Button type="submit" className="w-full mt-4" disabled={isLoading}>
              {isLoading
                ? "Creating Account…"
                : selectedRole?.price
                  ? `Join for ${selectedRole.priceDisplay}/mo`
                  : "Join Free"}
            </Button>
          </CardContent>
        </Card>
      </form>
      <div className="sidebar">
        {selectedRole && (
          <div className="selected-plan p-4 border rounded mt-4">
            <div className="font-bold">Selected Plan</div>
            <div>{selectedRole.label}</div>
            <div>{selectedRole.description}</div>
            <div>
              Price: {selectedRole.priceDisplay}
              {selectedRole.price > 0 && "/month"}
            </div>
            <div>Profit Share: {selectedRole.profitShare}</div>
          </div>
        )}
        <div className="p-4">
          <div className="font-bold">Why Moneyhub?</div>
          <ul className="list-disc pl-5">
            <li>Secure &amp; reliable earnings tracking.</li>
            <li>Transparent, fair revenue sharing.</li>
            <li>Powerful analytics to grow your income.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
