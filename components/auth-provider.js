"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

// Demo users with updated commission rates
const demoUsers = [
  {
    id: "1",
    name: "Rajesh Kumar",
    email: "freelancer@demo.com",
    role: "premium_freelancer",
    membershipTier: "premium",
    commissionRate: 65, // Updated to 65% for Premium Earner
    totalEarnings: 125000,
    thisMonthEarnings: 28000,
    totalLeads: 45,
    activeLeads: 12,
    completedLeads: 33,
    conversionRate: 73,
    joinDate: "2024-01-15",
    lastLogin: new Date().toISOString(),
    isActive: true,
  },
  {
    id: "2",
    name: "Priya Sharma",
    email: "premium@demo.com",
    role: "gold_freelancer",
    membershipTier: "gold",
    commissionRate: 75, // Updated to 75% for Gold Earner
    totalEarnings: 285000,
    thisMonthEarnings: 52000,
    totalLeads: 78,
    activeLeads: 18,
    completedLeads: 60,
    conversionRate: 77,
    joinDate: "2023-11-20",
    lastLogin: new Date().toISOString(),
    isActive: true,
  },
  {
    id: "3",
    name: "Amit Patel",
    email: "partner@demo.com",
    role: "partner_company",
    membershipTier: "partner",
    commissionRate: 0,
    totalEarnings: 0,
    thisMonthEarnings: 0,
    totalLeads: 156,
    activeLeads: 34,
    completedLeads: 122,
    conversionRate: 78,
    joinDate: "2023-08-10",
    lastLogin: new Date().toISOString(),
    isActive: true,
  },
  {
    id: "4",
    name: "Admin User",
    email: "admin@demo.com",
    role: "admin",
    membershipTier: "admin",
    commissionRate: 100,
    totalEarnings: 0,
    thisMonthEarnings: 0,
    totalLeads: 0,
    activeLeads: 0,
    completedLeads: 0,
    conversionRate: 0,
    joinDate: "2023-01-01",
    lastLogin: new Date().toISOString(),
    isActive: true,
  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("user")
    const sessionExpiry = localStorage.getItem("sessionExpiry")

    if (storedUser && sessionExpiry) {
      const now = new Date().getTime()
      const expiry = Number.parseInt(sessionExpiry)
      if (now < expiry) {
        setUser(JSON.parse(storedUser))
      } else {
        // Session expired, clear storage
        localStorage.removeItem("user")
        localStorage.removeItem("sessionExpiry")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address");
        return { success: false, error: "Invalid email format" };
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Email: email, Password: password }),
      });

      const result = await response.json();
      console.log(result);

      if (response.ok && result.success) {
        const sessionExpiry = new Date().getTime() + 24 * 60 * 60 * 1000
        setUser(result.user);
        localStorage.setItem("user", JSON.stringify(result.user))
        localStorage.setItem("sessionExpiry", sessionExpiry.toString())
        alert("Login successful!");
        return { success: true };
      } else {
        alert(result.error || "Login failed.");
        return { success: false, error: result.error || "Login failed." };
      }
    } catch (error) {
      alert("Login failed. Please try again.");
      return { success: false, error: "Login failed. Please try again." };
    } finally {
      setIsLoading(false);
    }
  }

  const partnerLogin = async (email, password) => {
  setIsLoading(true);
  try {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return { success: false, error: "Invalid email format" };
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: email, Password: password }),
    });

    const result = await response.json();
    setUser(result.partner);

    if (response.ok && !result.error) {
      const sessionExpiry = new Date().getTime() + 24 * 60 * 60 * 1000;
      setUser(result.partner);
      localStorage.setItem("user", JSON.stringify(result.partner));
      localStorage.setItem("sessionExpiry", sessionExpiry.toString());
      alert("Login successful!");
      return { success: true };
    } else {
      alert(result.error || "Login failed.");
      return { success: false, error: result.error || "Login failed." };
    }
  } catch (error) {
    alert("Login failed. Please try again.");
    return { success: false, error: "Login failed. Please try again." };
  } finally {
    setIsLoading(false);
  }
};




  const register = async (userData) => {
    setIsLoading(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Validate required fields
      if (!userData.name || !userData.email || !userData.phone || !userData.membershipTier) {
        return { success: false, error: "Please fill in all required fields" }
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(userData.email)) {
        return { success: false, error: "Please enter a valid email address" }
      }

      // Check if email already exists (demo accounts)
      const existingUser = demoUsers.find((u) => u.email.toLowerCase() === userData.email.toLowerCase())
      if (existingUser) {
        return { success: false, error: "Email already registered. Please use a different email or login." }
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        role: userData.membershipTier === "gold" ? "gold_freelancer" : "premium_freelancer",
        membershipTier: userData.membershipTier,
        commissionRate: userData.membershipTier === "gold" ? 75 : 65,
        totalEarnings: 0,
        thisMonthEarnings: 0,
        totalLeads: 0,
        activeLeads: 0,
        completedLeads: 0,
        conversionRate: 0,
        joinDate: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        isActive: true,
      }
      setUser(newUser)
      // Store session (24 hours)
      const sessionExpiry = new Date().getTime() + 24 * 60 * 60 * 1000
      localStorage.setItem("user", JSON.stringify(newUser))
      localStorage.setItem("sessionExpiry", sessionExpiry.toString())
      return { success: true }
    } catch (error) {
      return { success: false, error: "Registration failed. Please try again." }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    localStorage.removeItem("sessionExpiry")
  }

  return (
    <AuthContext.Provider value={{ user, login,partnerLogin, logout, register, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
