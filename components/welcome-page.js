"use client";

import { useState, useEffect } from "react";
import {Button} from './ui/button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from "@mui/material/CardHeader";
import { CardTitle } from "./ui/card";
import Badge from "@mui/material/Badge";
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
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logo from '../app/images/moneymitra.jpg';
import MoneyhubBanner from "./Banner";

export function WelcomePage() {
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [animatedEarnings, setAnimatedEarnings] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedEarnings((prev) => {
        const target = 150000;
        const increment = target / 100;
        return prev < target ? prev + increment : target;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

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

  // Updated membership tiers - removed Basic Earner, updated pricing
  const membershipTiers = [
    {
      name: "Premium Earner",
      price: "₹299",
      period: "per year",
      originalPrice: "₹599",
      discount: "50% OFF",
      profitShare: "65%",
      icon: Star,
      color: "from-blue-500 to-blue-600",
      borderColor: "border-blue-200",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      popular: true,
      features: [
        "65% profit sharing on all leads",
        "Access to premium products",
        "Priority customer support",
        "Advanced analytics dashboard",
        "Monthly performance reports",
        "Training and certification",
        "Mobile app access",
        "Email marketing tools",
      ],
      benefits: [
        "Higher commission rates",
        "Exclusive product access",
        "Dedicated support team",
        "Performance bonuses",
      ],
    },
    {
      name: "Gold Earner",
      price: "₹999",
      period: "per year",
      originalPrice: "₹1,999",
      discount: "50% OFF",
      profitShare: "75%",
      icon: Crown,
      color: "from-yellow-500 to-yellow-600",
      borderColor: "border-yellow-200",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-600",
      popular: true,
      features: [
        "75% profit sharing on all leads",
        "Access to all premium products",
        "24/7 priority support",
        "Advanced analytics & insights",
        "Weekly performance reports",
        "Personal account manager",
        "Mobile app with premium features",
        "Complete marketing suite",
        "Lead generation tools",
        "Custom branding options",
      ],
      benefits: [
        "Maximum commission rates",
        "All product categories",
        "Personal account manager",
        "Custom marketing materials",
        "Priority lead assignments",
      ],
    },
  ];

  const stats = [
    {
      label: "Active Members",
      value: "25,000+",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Total Earnings Paid",
      value: "₹50+ Crores",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      label: "Success Rate",
      value: "94%",
      icon: Target,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      label: "Products Available",
      value: "500+",
      icon: Award,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Gold Earner Member",
      location: "Mumbai",
      earnings: "₹45,000/month",
      quote: "MoneyHub transformed my financial career. The 75% profit sharing is incredible!",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Premium Earner Member",
      location: "Delhi",
      earnings: "₹28,000/month",
      quote: "Best decision I made! The support team is amazing and products are top-notch.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      role: "Gold Earner Member",
      location: "Bangalore",
      earnings: "₹52,000/month",
      quote: "From zero to hero in 6 months. The training and tools provided are excellent.",
      rating: 5,
    },
  ];

  const productCategories = [
    {
      name: "Loans & Credit",
      icon: Building,
      count: "150+ Products",
      commission: "Up to 8.5%",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Insurance",
      icon: Shield,
      count: "200+ Products",
      commission: "Up to 4.5%",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "Investments",
      icon: TrendingUp,
      count: "100+ Products",
      commission: "Up to 2.8%",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "Digital Services",
      icon: Globe,
      count: "50+ Products",
      commission: "Up to 30%",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
         {/* Header */}
         <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-sm">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-between items-center h-16">
               <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                  <Link href='/'>
                  <Image src={logo} style={{width:"80px",height:"50px"}}/>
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
   
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           {/* Hero Section */}
           <MoneyhubBanner/>
           {/* <div className="text-center mb-16">
             <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-sm font-medium text-blue-800 mb-6">
               <Sparkles className="w-4 h-4 mr-2" />
               India's #1 Financial Cooperative Platform
             </div>
   
             <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6">
               Earn Big with
               <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                 Financial Products
               </span>
             </h1>
   
             <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
               Join thousands of successful members earning substantial income by promoting premium financial products.
               Start your journey to financial freedom today!
             </p>
   
             Animated Earnings Display
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
               <Card className="border-0 shadow-xl bg-gradient-to-br from-green-500 to-green-600 text-white">
                 <CardContent className="p-6 text-center">
                   <div className="text-3xl font-bold mb-2">{formatCurrency(animatedEarnings)}</div>
                   <div className="text-green-100">Average Monthly Earnings</div>
                 </CardContent>
               </Card>
               <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                 <CardContent className="p-6 text-center">
                   <div className="text-3xl font-bold mb-2">75%</div>
                   <div className="text-blue-100">Maximum Profit Share</div>
                 </CardContent>
               </Card>
               <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                 <CardContent className="p-6 text-center">
                   <div className="text-3xl font-bold mb-2">500+</div>
                   <div className="text-purple-100">Premium Products</div>
                 </CardContent>
               </Card>
             </div>
   
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Button
                 onClick={() => router.push("/register")}
                 size="lg"
                 className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-8 py-4 text-lg"
               >
                 <Rocket className="w-5 h-5 mr-2" />
                 Start Earning Now
                 <ArrowRight className="w-5 h-5 ml-2" />
               </Button>
               <Button
                 onClick={() => router.push("/login")}
                 size="lg"
                 className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-8 py-4 text-lg"
               >
                 <Users className="w-5 h-5 mr-2" />
                 Member Login
               </Button>
             </div>
           </div> */}
   
           {/* Stats Section */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
             {stats.map((stat, index) => {
               const IconComponent = stat.icon
               return (
                 <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                   <CardContent className="p-6 text-center">
                     <div
                       className={`inline-flex items-center justify-center w-12 h-12 ${stat.bgColor} rounded-full mb-4`}
                     >
                       <IconComponent className={`w-6 h-6 ${stat.color}`} />
                     </div>
                     <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                     <div className="text-sm text-gray-600">{stat.label}</div>
                   </CardContent>
                 </Card>
               )
             })}
           </div>
   
           {/* Membership Plans */}
           <div className="mb-16">
             <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose Your Success Plan</h2>
               <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                 Select the perfect plan to maximize your earning potential with our premium financial products
               </p>
             </div>
   
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
               {membershipTiers.map((tier, index) => {
                 const IconComponent = tier.icon
                 return (
                   <Card
                     key={index}
                     className={`relative border-2 ${tier.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300 ${
                       tier.popular ? "ring-2 ring-blue-500 ring-opacity-50 p-3" : ""
                     }`}
                   >
                     {tier.popular && (
                       <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 pt-4">
                         <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1">
                           <Star className="w-3 h-3 mr-1" />
                           Most Popular
                         </Badge>
                       </div>
                     )}
   
                     <CardHeader className={`${tier.bgColor} rounded-t-lg`}>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-3">
                           <div className={`p-3 bg-white rounded-full shadow-md`}>
                             <IconComponent className={`w-6 h-6 ${tier.textColor}`} />
                           </div>
                           <div>
                             <CardTitle className="text-xl font-bold text-gray-900">{tier.name}</CardTitle>
                             <div className="text-sm text-gray-600">
                               <span className="font-semibold text-green-600">{tier.profitShare}</span> profit sharing
                             </div>
                           </div>
                         </div>
                         <div className="text-right">
                           <div className="text-2xl font-bold text-gray-900">{tier.price}</div>
                           <div className="text-sm text-gray-600">{tier.period}</div>
                           {tier.originalPrice && (
                             <div className="text-xs text-gray-500">
                               <span className="line-through">{tier.originalPrice}</span>
                               <span className="ml-2 text-green-600 font-semibold">{tier.discount}</span>
                             </div>
                           )}
                         </div>
                       </div>
                     </CardHeader>
   
                     <CardContent className="p-6">
                       <div className="space-y-4 mb-6">
                         {tier.features.map((feature, featureIndex) => (
                           <div key={featureIndex} className="flex items-center space-x-3">
                             <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                             <span className="text-gray-700">{feature}</span>
                           </div>
                         ))}
                       </div>
   
                       <div className="space-y-3 mb-6">
                         <h4 className="font-semibold text-gray-900">Key Benefits:</h4>
                         {tier.benefits.map((benefit, benefitIndex) => (
                           <div key={benefitIndex} className="flex items-center space-x-3">
                             <Gift className="w-4 h-4 text-blue-500 flex-shrink-0" />
                             <span className="text-sm text-gray-600">{benefit}</span>
                           </div>
                         ))}
                       </div>
   
                       <Button
                         onClick={() => router.push("/register")}
                         className={`w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white border-0 py-3`}
                       >
                         <Zap className="w-4 h-4 mr-2" />
                         Choose {tier.name}
                       </Button>
                     </CardContent>
                   </Card>
                 )
               })}
             </div>
           </div>
   
           {/* Product Categories */}
           <div className="mb-16">
             <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Premium Product Categories</h2>
               <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                 Explore our diverse range of high-commission financial products
               </p>
             </div>
   
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {productCategories.map((category, index) => {
                 const IconComponent = category.icon
                 return (
                   <Card
                     key={index}
                     className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                   >
                     <CardContent className="p-6 text-center">
                       <div
                         className={`inline-flex items-center justify-center w-16 h-16 ${category.bgColor} rounded-full mb-4`}
                       >
                         <IconComponent className={`w-8 h-8 ${category.color}`} />
                       </div>
                       <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                       <p className="text-sm text-gray-600 mb-2">{category.count}</p>
                       <Badge className="bg-green-100 text-green-800">{category.commission} Commission</Badge>
                     </CardContent>
                   </Card>
                 )
               })}
             </div>
           </div>
   
           {/* Testimonials */}
           <div className="mb-16">
             <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
               <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                 Hear from our successful members who are earning substantial income
               </p>
             </div>
   
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {testimonials.map((testimonial, index) => (
                 <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                   <CardContent className="p-6">
                     <div className="flex items-center mb-4">
                       {[...Array(testimonial.rating)].map((_, i) => (
                         <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                       ))}
                     </div>
                     <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
                     <div className="border-t pt-4">
                       <div className="flex items-center justify-between">
                         <div>
                           <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                           <p className="text-sm text-gray-600">{testimonial.role}</p>
                           <p className="text-xs text-gray-500">{testimonial.location}</p>
                         </div>
                         <div className="text-right">
                           <div className="text-lg font-bold text-green-600">{testimonial.earnings}</div>
                           <div className="text-xs text-gray-500">Monthly Earnings</div>
                         </div>
                       </div>
                     </div>
                   </CardContent>
                 </Card>
               ))}
             </div>
           </div>
   
           {/* How It Works */}
           <div className="mb-16">
             <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
               <p className="text-xl text-gray-600 max-w-2xl mx-auto">Start earning in just 3 simple steps</p>
             </div>
   
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 {
                   step: "1",
                   title: "Sign Up & Choose Plan",
                   description: "Register and select your preferred membership plan to get started",
                   icon: Users,
                   color: "text-blue-600",
                   bgColor: "bg-blue-100",
                 },
                 {
                   step: "2",
                   title: "Browse & Promote Products",
                   description: "Access our premium product catalog and start promoting to your network",
                   icon: Target,
                   color: "text-purple-600",
                   bgColor: "bg-purple-100",
                 },
                 {
                   step: "3",
                   title: "Earn Commissions",
                   description: "Get paid instantly when your referrals convert into successful sales",
                   icon: Trophy,
                   color: "text-green-600",
                   bgColor: "bg-green-100",
                 },
               ].map((step, index) => {
                 const IconComponent = step.icon
                 return (
                   <Card
                     key={index}
                     className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                   >
                     <CardContent className="p-8">
                       <div
                         className={`inline-flex items-center justify-center w-16 h-16 ${step.bgColor} rounded-full mb-6`}
                       >
                         <IconComponent className={`w-8 h-8 ${step.color}`} />
                       </div>
                       <div className="text-4xl font-bold text-gray-300 mb-2">0{step.step}</div>
                       <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                       <p className="text-gray-600">{step.description}</p>
                     </CardContent>
                   </Card>
                 )
               })}
             </div>
           </div>
   
           {/* CTA Section */}
           <div className="text-center mb-16">
             <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
               <CardContent className="p-12">
                 <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
                 <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                   Join thousands of successful members who are already earning substantial income with our platform
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <Button
                     onClick={() => router.push("/register")}
                     size="lg"
                     className="bg-white text-blue-600 hover:bg-gray-100 border-0 px-8 py-4 text-lg font-semibold"
                   >
                     <Rocket className="w-5 h-5 mr-2" />
                     Start Your Journey
                     <ArrowRight className="w-5 h-5 ml-2" />
                   </Button>
                   <Button
                     onClick={() => router.push("/login")}
                     size="lg"
                     className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg"
                   >
                     <Users className="w-5 h-5 mr-2" />
                     Member Login
                   </Button>
                 </div>
               </CardContent>
             </Card>
           </div>
   
           {/* Footer */}
           <footer className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg p-8">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               <div>
                 <div className="flex items-center space-x-3 mb-4">
                   <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                     <CheckCircle className="h-6 w-6 text-white" />
                   </div>
                   <h3 className="text-lg font-bold text-gray-900">MoneyHub</h3>
                 </div>
                 <p className="text-gray-600 text-sm">
                   India's leading financial cooperative platform helping thousands earn substantial income through premium
                   financial products.
                 </p>
               </div>
   
               <div>
                 <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
                 <div className="space-y-2">
                   <button
                     onClick={() => router.push("/register")}
                     className="block text-sm text-gray-600 hover:text-blue-600"
                   >
                     Get Started
                   </button>
                   <button
                     onClick={() => router.push("/login")}
                     className="block text-sm text-gray-600 hover:text-blue-600"
                   >
                     Member Login
                   </button>
                   <a href="#" className="block text-sm text-gray-600 hover:text-blue-600">
                     About Us
                   </a>
                   <a href="#" className="block text-sm text-gray-600 hover:text-blue-600">
                     Contact
                   </a>
                 </div>
               </div>
   
               <div>
                 <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
                 <div className="space-y-2">
                   <a href="#" className="block text-sm text-gray-600 hover:text-blue-600">
                     Help Center
                   </a>
                   <a href="#" className="block text-sm text-gray-600 hover:text-blue-600">
                     Training Materials
                   </a>
                   <a href="#" className="block text-sm text-gray-600 hover:text-blue-600">
                     Terms of Service
                   </a>
                   <a href="#" className="block text-sm text-gray-600 hover:text-blue-600">
                     Privacy Policy
                   </a>
                 </div>
               </div>
   
               <div>
                 <h4 className="font-semibold text-gray-900 mb-4">Contact Info</h4>
                 <div className="space-y-3">
                   <div className="flex items-center space-x-2">
                     <Phone className="w-4 h-4 text-gray-500" />
                     <span className="text-sm text-gray-600">+91 98765 43210</span>
                   </div>
                   <div className="flex items-center space-x-2">
                     <Mail className="w-4 h-4 text-gray-500" />
                     <span className="text-sm text-gray-600">support@moneyhub.in</span>
                   </div>
                   <div className="flex items-center space-x-2">
                     <MapPin className="w-4 h-4 text-gray-500" />
                     <span className="text-sm text-gray-600">Mumbai, India</span>
                   </div>
                 </div>
               </div>
             </div>
   
             <div className="border-t border-gray-200 mt-8 pt-8 text-center">
               <p className="text-sm text-gray-600">
                 © 2024 MoneyHub Cooperative. All rights reserved. | Made with{" "}
                 <Heart className="w-4 h-4 inline text-red-500" /> in India
               </p>
             </div>
           </footer>
         </div>
       </div>
  );
}
