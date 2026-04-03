"use client";

import React, { useEffect, useState } from "react";

export default function EditProductModal({ productType, isOpen, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    productnames: [""],
    Partnercomission: "",
    Goldcomission: "",
    Premiumcomission: "",
    Managercomission: "",
  });

  // ✅ Fetch existing product data
  useEffect(() => {
    if (!isOpen) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${productType}`);
        const data = await res.json();

        setForm({
          productnames: data.productnames || [""],
          Partnercomission: data.Partnercomission || "",
          Goldcomission: data.Goldcomission || "",
          Premiumcomission: data.Premiumcomission || "",
          Managercomission: data.Managercomission || "",
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [isOpen, productType]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle product name change (array)
  const handleProductNameChange = (index, value) => {
    const updated = [...form.productnames];
    updated[index] = value;
    setForm({ ...form, productnames: updated });
  };

  // ✅ Add new product name field
  const addProductField = () => {
    setForm({ ...form, productnames: [...form.productnames, ""] });
  };

  // ✅ Remove product name field
  const removeProductField = (index) => {
    const updated = form.productnames.filter((_, i) => i !== index);
    setForm({ ...form, productnames: updated });
  };

  // ✅ Submit form
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${productType}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Updated successfully");
      onSuccess && onSuccess();
      onClose();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-[500px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Edit Product</h2>

        {/* Product Names */}
        <label className="font-semibold">Product Names</label>
        {form.productnames.map((name, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={name}
              onChange={(e) => handleProductNameChange(index, e.target.value)}
              className="border p-2 flex-1 rounded"
            />
            <button onClick={() => removeProductField(index)} className="text-red-500">X</button>
          </div>
        ))}
        <button onClick={addProductField} className="text-blue-500 mb-4">
          + Add Product
        </button>

        {/* Commission Fields */}
        {[
          "Partnercomission",
          "Goldcomission",
          "Premiumcomission",
          "Managercomission",
        ].map((field) => (
          <div key={field} className="mb-3">
            <label className="block font-semibold">{field}</label>
            <input
              type="number"
              name={field}
              value={form[field]}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>
        ))}

        {/* Actions */}
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </div>
      </div>
    </div>
  );
}