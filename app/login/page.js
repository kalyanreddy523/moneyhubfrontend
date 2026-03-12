"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from '../../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';

import Badge from "@mui/material/Badge";
import { Input } from "../../components/ui/input";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { useAuth } from "../../components/auth-provider";
import { CheckCircle, Mail, Lock, Eye, EyeOff, ArrowLeft, Star, Crown, Users, Shield, AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from '../images/moneymitra.jpg';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        router.push("/dashboard");
      } else {
        setError(result.error || "Login failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async (email) => {
    setError("");
    setIsSubmitting(true);
    setFormData({ email, password: "demo123" });
    try {
      const result = await login(email, "demo123");
      if (result.success) {
        router.push("/dashboard");
      } else {
        setError(result.error || "Demo login failed. Please try again.");
      }
    } catch (err) {
      setError("Demo login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const demoAccounts = [
    {
      email: "freelancer@demo.com",
      name: "Rajesh Kumar",
      role: "Premium Earner",
      commission: "65%",
      icon: Star,
      color: "bg-blue-100 text-blue-800 border-blue-200",
      description: "Premium membership with 65% profit sharing",
    },
    {
      email: "premium@demo.com",
      name: "Priya Sharma",
      role: "Gold Earner",
      commission: "75%",
      icon: Crown,
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      description: "Gold membership with 75% profit sharing",
    },
    {
      email: "partner@demo.com",
      name: "Amit Patel",
      role: "Partner Company",
      commission: "N/A",
      icon: Users,
      color: "bg-green-100 text-green-800 border-green-200",
      description: "Partner company account with full access",
    },
    {
      email: "admin@demo.com",
      name: "Admin User",
      role: "Administrator",
      commission: "Full Access",
      icon: Shield,
      color: "bg-red-100 text-red-800 border-red-200",
      description: "Administrator account with complete system access",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin mr-2" />
        Signing in...
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                <Link href='/'>
                  <Image src={logo} alt="logo" style={{ width: "80px", height: "50px" }} />
                </Link>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Moneymitra Dashboard
                </h1>
              </div>
            </div>
            {/* <div className="flex items-center space-x-4">
              <Button onClick={() => router.push("/login")} variant="outline" className="border-2 hover:bg-gray-50">
                Sign In
              </Button>
              <Button
                onClick={() => router.push("/register")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
              >
                Get Started
              </Button>
            </div> */}
          </div>
        </div>
      </header>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in to your MoneyHub account to continue earning</CardTitle>
          <div>
            Don&apos;t have an account? <Link href="/signup" className="text-blue-600 underline">Sign up here</Link>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              icon={<Mail />}
              required
              autoComplete="email"
            />
            <div className="relative">
              <Input
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                icon={<Lock />}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="absolute right-2 top-2 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" disabled={isSubmitting || isLoading} className="w-full">
              {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : null}
              Sign In
            </Button>
          </form>
          <div className="my-6">
            <div className="mb-2 font-medium">Explore the platform with our demo accounts. All use password: <span className="font-mono">demo123</span></div>
            <div className="flex flex-col gap-2">
              {demoAccounts.map((account) => (
                <div
                  key={account.email}
                  className={`flex items-center justify-between p-2 border rounded ${account.color}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDemoLogin(account.email)}
                >
                  <div className="flex items-center gap-2">
                    <account.icon className="w-5 h-5" />
                    <div>
                      <div className="font-semibold">{account.name}</div>
                      <div className="text-xs">{account.role}</div>
                    </div>
                  </div>
                  <div>
                    <Badge>{account.commission}</Badge>
                    <div className="text-xs">{account.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
