"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "./auth-provider";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  User,
  LogOut,
  Settings,
  Shield,
  Crown,
  Star,
  Users,
  ChevronDown,
  Loader2,
  Bell,
  CreditCard,
  HelpCircle,
  MapPin,
  Phone,
  Calendar,
  Package,
  X,
} from "lucide-react";

export function UserMenu({ LeadsCount, conversionrate }) {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  if (!user) return null;

  function getRoleInfo() {
    switch (user.Role) {
      case "admin":
        return {
          label: "Administrator",
          icon: Shield,
          color: "bg-red-100 text-red-800 border-red-200",
        };
        case "manager":
        return {
          label: "Manager",
          icon: Shield,
          color: "bg-red-100 text-red-800 border-red-200",
        };
        case "partner_company":
        return {
          label: "Partner Company",
          icon: Shield,
          color: "bg-red-100 text-red-800 border-red-200",
        };
      case "gold_freelancer":
        return {
          label: "Gold Freelancer",
          icon: Crown,
          color: "bg-yellow-100 text-yellow-800 border-yellow-200",
        };
      case "premium_freelancer":
        return {
          label: "Premium Freelancer",
          icon: Star,
          color: "bg-blue-100 text-blue-800 border-blue-200",
        };
      default:
        return {
          label: "Freelancer",
          icon: Users,
          color: "bg-green-100 text-green-800 border-green-200",
        };
    }
  }

  const roleInfo = getRoleInfo();
  const RoleIcon = roleInfo.icon;

  function genInitials(name) {
    if (!name) return "";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  function formatDate(dateString) {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoggingOut(false);
      setShowLogoutConfirm(false);
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="relative h-12 w-auto px-3 hover:bg-white/50 rounded-xl" variant="ghost">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10 ring-2 ring-white/20">
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
                  {genInitials(user.Name)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-gray-900">{user.Name}</p>
                <p className="text-xs text-gray-500">{roleInfo.label}</p>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-80" align="end" forceMount>
          <DropdownMenuLabel className="p-4">
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg">
                    {genInitials(user.Name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{user.Name}</p>
                  <p className="text-xs text-gray-500">{user.Email}</p>
                  <Badge className={`${roleInfo.color} border text-xs mt-1`}>
                    <RoleIcon className="w-3 h-3 mr-1" />
                    {roleInfo.label}
                  </Badge>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-2 text-xs text-gray-600">
                {user.Location && (
                  <div className="flex items-center">
                    <MapPin className="w-3 h-3 mr-2" />
                    {user.Location}
                  </div>
                )}
                {user.Mobile && (
                  <div className="flex items-center">
                    <Phone className="w-3 h-3 mr-2" />
                    {user.Mobile}
                  </div>
                )}
                {/* <div className="flex items-center">
                  <Calendar className="w-3 h-3 mr-2" />
                  Member since {formatDate(user.joinedDate)}
                </div> */}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-100 text-center">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{LeadsCount}</div>
                  <div className="text-xs">Total Leads</div>
                </div>
                <div className="p-2 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{conversionrate}%</div>
                  <div className="text-xs">Success Rate</div>
                </div>
              </div>

              {user.subscriptionPrice && (
                <div className="pt-2 border-t border-gray-100 text-center text-xs">
                  <div>Subscription</div>
                  <div className="font-semibold text-blue-700">₹{user.subscriptionPrice}/month</div>
                  <Badge
                    className={
                      user.subscriptionStatus === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }
                  >
                    {user.subscriptionStatus}
                  </Badge>
                </div>
              )}
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem className="cursor-pointer">
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" /> Profile Settings
            </Link>
          </DropdownMenuItem>

          {/* <DropdownMenuItem className="cursor-pointer">
            <Bell className="mr-2 h-4 w-4" />
            <div className="flex justify-between w-full">
              Notifications <Badge className="text-xs" variant="secondary">3</Badge>
            </div>
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer">
            <CreditCard className="mr-2 h-4 w-4" /> Billing & Payments
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" /> Account Settings
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer">
            <HelpCircle className="mr-2 h-4 w-4" /> Help & Support
          </DropdownMenuItem> */}

          <DropdownMenuSeparator />

          <DropdownMenuItem
            className="cursor-pointer text-red-600 focus:text-red-600"
            onClick={() => setShowLogoutConfirm(true)}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing out...
              </>
            ) : (
              <>
                <LogOut className="mr-2 h-4 w-4" /> Sign out
              </>
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex flex-col items-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <LogOut className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Confirm Sign Out</h3>
              <p className="text-center text-gray-600">
                Are you sure you want to sign out? You'll need to log in again to access your account.
              </p>
            </div>
            <div className="flex space-x-3">
              <Button onClick={handleLogout} disabled={isLoggingOut} className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                {isLoggingOut ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing out...
                  </>
                ) : (
                  "Yes, Sign out"
                )}
              </Button>
              <Button onClick={() => setShowLogoutConfirm(false)} disabled={isLoggingOut} variant="outline" className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
