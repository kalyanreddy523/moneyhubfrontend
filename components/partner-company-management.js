"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "./ui/dialog";
import { Alert, AlertDescription } from "./ui/alert";
import { useAuth } from "./auth-provider";

import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Users,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
} from "lucide-react";

import { useLeadStore } from "../lib/lead-store";
import { data } from "autoprefixer";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


export function PartnerCompanyManagement() {
  const {
    loading,
    error,
    addCompany,
    updateCompany,
    deleteCompany,
    addAuthorizedPersonnel,
    updatePersonnel,
    deletePersonnel,
  } = useLeadStore();


  const [showAddDialog, setShowAddDialog] = useState(false);
  const { user } = useAuth();


  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Password: "",
    Mobile: "",
    Location: "",
    Role: "partner_company",
    Experience: "N/A",
    Motivation: "N/A",
    CompanyName: "",
  });


  const [companies, setCompanies] = useState([]);

  const fetchCompanies = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/role`)
      .then(response => response.json())
      .then(data => {
        setCompanies(data);
      })
  }

  useEffect(() => {
    fetchCompanies();
  }, [])


  // Filter companies
  const filteredCompanies = companies;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCompany = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/addpartner`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Partner Added Successfully");
        setShowAddDialog(false);
        fetchCompanies();
        setFormData({
          CompanyName: "",
          Name: "",
          Email: "",
          Password: "",
          Mobile: "",
          Location: "",
          Role: "partner_company",
          Experience: "N/A",
          Motivation: "N/A"
        });
      }
    } catch (error) {
      console.error("Failed to add company:", error);
    }
  };



  const handleDeleteCompany = async (companyId) => {
    if (!confirm("Are you sure you want to delete this company? This action cannot be undone.")) {
      return;
    }
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/partner/${companyId}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        alert("Partner Deleted Succesfully");
        fetchCompanies();
      }
    } catch (error) {
      console.error("Failed to delete company:", error);
    }
  };





  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Building2 className="h-6 w-6" />
            Partner Companies
          </h3>
          <p className="text-gray-600 mt-1">Manage partner companies and their authorized personnel</p>
        </div>
        {user?.Role === 'admin' && (
          <>
            <Button onClick={() => setShowAddDialog(true)} className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Company
            </Button>
            <Modal
              open={showAddDialog}
              onClose={() => setShowAddDialog(false)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <div className="">
                  <div className="p-4">
                    <Input type="text" name="CompanyName" value={formData.CompanyName} onChange={handleChange} placeholder="enter the company name" className="w-full border rounded px-3 py-2" />
                    <br />
                    <Input type="text" name="Name" value={formData.Name} onChange={handleChange} placeholder="enter the Manager Name" className="w-full border rounded px-3 py-2" />
                    <br />
                    <Input type="text" name="Email" value={formData.Email} onChange={handleChange} placeholder="enter the Email" className="w-full border rounded px-3 py-2" />
                    <br />
                    <Input type="text" name="Password" value={formData.Password} onChange={handleChange} placeholder="enter the password" className="w-full border rounded px-3 py-2" />
                    <br />
                    <Input type="text" name="Mobile" value={formData.Mobile} onChange={handleChange} placeholder="enter the mobile no" className="w-full border rounded px-3 py-2" />
                    <br />
                    <Input type="text" name="Location" value={formData.Location} onChange={handleChange} placeholder="enter the Address" className="w-full border rounded px-3 py-2" />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                    <Button onClick={handleAddCompany}>
                      AddCompany
                    </Button>
                  </div>
                </div>
              </Box>
            </Modal>
          </>
        )}

      </div>

      {/* Filters */}
      {/* ...Filters UI here... */}

      {/* Companies List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <Card key={company.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow p-2 bg-white">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    {company.CompanyName}
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Address: {company.Location}</p>
                  <p className="text-sm text-gray-600 mt-1">Contact: {company.Mobile}</p>
                </div>
                {user?.Role === 'admin' && (
                  <Button onClick={() => handleDeleteCompany(company.id)} >Delete</Button>
                )}
                {/* <div className="flex items-center gap-2">
                  <Badge className={getAccessLevelColor(company.accessLevel)}>{company.accessLevel}</Badge>
                  {company.isActive ? (
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  ) : (
                    <Badge className="bg-red-100 text-red-800">
                      <XCircle className="w-3 h-3 mr-1" />
                      Inactive
                    </Badge>
                  )}
                </div> */}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Company stats and authorized personnel */}
              {/* Actions Edit, Delete */}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Other dialogs and alerts */}
      {/* Error Alert */}
      {error && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
