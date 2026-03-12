"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { useAuth } from "./auth-provider";
import {
  DollarSign,
  TrendingUp,
  Target,
  Award,
  Calendar,
  Users,
  Star,
  Crown,
  BarChart3,
  Trophy,
} from "lucide-react";
import { Button } from "./ui/button";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Input } from "./ui/input";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  minHeight: 300,
  bgcolor: 'background.paper',
  border: '0px solid #000',
  boxShadow: 24,
  p: 4,
};

export function EarningsDashboard({ LeadsCount, CompletedLeadsCount, conversionrate }) {
  const { user } = useAuth();
  const [payoutdate, setPayoutdate] = useState('');
  const [payoutmethod, setPayoutmethod] = useState('');
  const [payoutdata, setPayoutdata] = useState([]);
  const [currentpayout, setCurrentpayout] = useState([]);
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const fetchpayoutdata = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payouts`)
      .then(response => response.json())
      .then(data => setPayoutdata(data))
  }

  const fetchcurrentpayout = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payouts/currentmonth`)
      .then(response => response.json())
      .then(data => setCurrentpayout(data))
  }

  useEffect(() => {
    fetchpayoutdata();
    fetchcurrentpayout();
  }, [])

  // Mock earnings data - in real app, this would come from API
  const earningsData = {
    totalEarnings: 45000,
    thisMonth: 12000,
    lastMonth: 8500,
    leadsSubmitted: 24,
    successfulLeads: 18,
    conversionRate: 75,
    avgCommission: 2500,
    nextPayout: "2024-01-15",
    rank: user?.Role === "gold_freelancer" ? 5 : user?.Role === "premium_freelancer" ? 12 : 25,
  };

  const getProfitShare = () => {
    switch (user?.Role) {
      case "freelancer":
        return { percentage: 60, tier: "Standard", price: "Free" };
      case "premium_freelancer":
        return { percentage: 65, tier: "Premium", price: "₹299/year" };
      case "gold_freelancer":
        return { percentage: 75, tier: "Gold", price: "₹999/year" };
      default:
        return { percentage: 0, tier: "N/A", price: "N/A" };
    }
  };

  const profitShare = getProfitShare();

  const getRoleIcon = () => {
    switch (user?.Role) {
      case "premium_freelancer":
        return Star;
      case "gold_freelancer":
        return Crown;
      default:
        return Users;
    }
  };

  const RoleIcon = getRoleIcon();

  const getRoleColor = () => {
    switch (user?.Role) {
      case "freelancer":
        return "text-green-600";
      case "premium_freelancer":
        return "text-blue-600";
      case "gold_freelancer":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  const handlepayoutsubmit = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ payoutdate, payoutmethod }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit payout');
      }

      const result = await response.json();
      console.log('Payout submitted successfully:', result);
    }
    catch (error) {
      console.log(error);
    }
  }

  const isFreelancer = user?.Role !== "admin";

  if (!isFreelancer) {
    return (
      <>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 text-center">
              <p>Admin Earnings Overview</p>
            </div>
            <div className="col-12 text-end">
              <Button onClick={handleOpen}>Add Payout</Button>
            </div>
            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <label>Payout Date:</label>
                <Input type="date" placeholder="Enter the Payoutdate" value={payoutdate} onChange={(e) => setPayoutdate(e.target.value)} />
                <br />
                <label>Payout Method</label>
                <Input type="text" placeholder="bank Transfer,UPI,Etc" value={payoutmethod} onChange={(e) => setPayoutmethod(e.target.value)} />
                <br />
                <Button onClick={handlepayoutsubmit}>Submit</Button>
              </Box>
            </Modal>
            {payoutdata.length > 0 ? (
              payoutdata.map((item) => (
                <div
                  key={item.id}
                  className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4 col-xxl-4 pt-3"
                >
                  <Card className="bg-white">
                    <CardTitle>S.No:{item.id}</CardTitle>
                    <CardContent>
                      <p><b className="text-primary">Payout Date:</b> {item.payoutdate}</p>
                      <p><b className="text-primary">Payout Method:</b> {item.payoutmethod}</p>
                    </CardContent>
                  </Card>

                </div>
              ))
            ) : (
              <p>Nothing Found</p>
            )}

          </div>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Role Info */}
      <Card className="bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 border-0 shadow-lg animate-fade-in-up">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gradient mb-2">Earnings Dashboard</h2>
              <div className="flex items-center space-x-4 animate-fade-in-left delay-200">
                <Badge className={`bg-white ${getRoleColor()} shadow-md hover-scale`}>
                  <RoleIcon className="w-4 h-4 mr-1" />
                  {profitShare.tier} Tier
                </Badge>
                {user?.role === "gold_freelancer" && (
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white animate-glow">
                    <Trophy className="w-3 h-3 mr-1" />
                    Top Performer
                  </Badge>
                )}
              </div>
            </div>
            <div className={`p-4 rounded-full bg-gradient-to-br from-white to-purple-50 ${getRoleColor()} shadow-lg animate-float`}>
              <RoleIcon className="w-8 h-8" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {/* <Card className="card-hover animate-fade-in-up delay-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-600 animate-float" />
          </CardHeader>
          <CardContent className="bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="text-2xl font-bold text-gradient">₹{earningsData.totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Lifetime earnings</p>
          </CardContent>
        </Card> */}

        {/* <Card className="card-hover animate-fade-in-up delay-200 p-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-blue-50 to-indigo-50">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600 animate-float" style={{ animationDelay: "0.5s" }} />
          </CardHeader>
          <CardContent className="bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="text-2xl font-bold text-gradient-secondary">₹{earningsData.thisMonth.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{Math.round(((earningsData.thisMonth - earningsData.lastMonth) / earningsData.lastMonth) * 100)}% from last month
            </p>
          </CardContent>
        </Card> */}

        <Card className="card-hover animate-fade-in-up delay-300 p-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-purple-50 to-pink-50">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-purple-600 animate-float" style={{ animationDelay: "1s" }} />
          </CardHeader>
          <CardContent className="bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="text-2xl font-bold text-gradient">{conversionrate}%</div>
            <p className="text-xs text-muted-foreground">
              {CompletedLeadsCount} of {LeadsCount} leads
            </p>
          </CardContent>
        </Card>

        {/* <Card className="card-hover animate-fade-in-up delay-400">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-yellow-50 to-orange-50">
            <CardTitle className="text-sm font-medium">Avg Commission</CardTitle>
            <Award className="h-4 w-4 text-yellow-600 animate-float" style={{ animationDelay: "1.5s" }} />
          </CardHeader>
          <CardContent className="bg-gradient-to-br from-yellow-50 to-orange-50">
            <div className="text-2xl font-bold text-gradient-secondary">₹{earningsData.avgCommission.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Per successful lead</p>
          </CardContent>
        </Card> */}
      </div>

      {/* Performance Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Monthly Target Progress</span>
                <span>{earningsData.leadsSubmitted}/30 leads</span>
              </div>
              <Progress value={(earningsData.leadsSubmitted / 30) * 100} className="h-2" />
            </div> */}

            <div>
              <div className="flex justify-between text-sm mb-2 mt-2">
                <span>Conversion Rate</span>
                <span>{conversionrate}%</span>
              </div>
              <Progress value={conversionrate} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-lg font-bold text-green-600">{CompletedLeadsCount}</div>
                <div className="text-xs text-gray-600">Successful Leads</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-lg font-bold text-blue-600">{LeadsCount}</div>
                <div className="text-xs text-gray-600">Total Leads</div>
              </div>
            </div>
          </CardContent>
        </Card>
        {currentpayout.map((item) => (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Payout Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Next Payout</h4>
                <p className="text-sm text-blue-700">Scheduled for {item.payoutdate}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Payment Method:</span>
                  <span className="font-medium">{item.payoutmethod}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {/* <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Payout Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Next Payout</h4>
              <p className="text-sm text-blue-700">Scheduled for {earningsData.nextPayout}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Payment Method:</span>
                <span className="font-medium">Bank Transfer</span>
              </div>
            </div>
          </CardContent>
        </Card> */}
      </div>

      {/* Tier-specific Benefits */}
      {/* {(user?.Role === "premium_freelancer" || user?.Role === "gold_freelancer") && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RoleIcon className="h-5 w-5" />
              {profitShare.tier} Tier Benefits ({profitShare.price})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Enhanced Profit Share</h4>
                <p className="text-sm text-green-700">
                  Earn {profitShare.percentage}% on all successful leads vs 60% standard rate
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Priority Support</h4>
                <p className="text-sm text-blue-700">
                  {user?.role === "gold_freelancer"
                    ? "24/7 dedicated support with instant response"
                    : "Email support within 24 hours"}
                </p>
              </div>

              {user?.Role === "gold_freelancer" && (
                <>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-900 mb-2">Advanced Analytics</h4>
                    <p className="text-sm text-yellow-700">Real-time insights and market trends analysis</p>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">VIP Benefits</h4>
                    <p className="text-sm text-orange-700">Exclusive events, bonus opportunities, and premium resources</p>
                  </div>

                  <div className="p-4 bg-pink-50 rounded-lg">
                    <h4 className="font-semibold text-pink-900 mb-2">Strategy Consultations</h4>
                    <p className="text-sm text-pink-700">Weekly performance reviews and optimization recommendations</p>
                  </div>
                </>
              )}

              {user?.Role === "premium_freelancer" && (
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">Analytics Dashboard</h4>
                  <p className="text-sm text-purple-700">Enhanced reporting and performance tracking</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )} */}
    </div>
  );
}
