"use client";

import React, { useState } from "react";

const INITIAL_INVENTORY = [
  { id: 1, name: "Classic T-Shirt", category: "Tops", stock: 45, price: 24.99 },
  { id: 2, name: "Denim Jeans", category: "Bottoms", stock: 28, price: 69.99 },
  { id: 3, name: "Leather Jacket", category: "Outerwear", stock: 12, price: 149.99 },
  { id: 4, name: "Summer Dress", category: "Dresses", stock: 35, price: 54.99 },
  { id: 5, name: "Cargo Pants", category: "Bottoms", stock: 22, price: 59.99 },
];

export default function InventorySection({ setCurrentSection }) {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    stock: "",
    price: "",
  });

  const handleDelete = (id) => {
    setInventory(inventory.filter((item) => item.id !== id));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (newItem.name && newItem.category && newItem.stock && newItem.price) {
      setInventory([
        ...inventory,
        {
          id: Math.max(...inventory.map((i) => i.id), 0) + 1,
          name: newItem.name,
          category: newItem.category,
          stock: parseInt(newItem.stock),
          price: parseFloat(newItem.price),
        },
      ]);
      setNewItem({ name: "", category: "", stock: "", price: "" });
      setShowAddForm(false);
    }
  };

  const totalItems = inventory.reduce((sum, item) => sum + item.stock, 0);
  const lowStockCount = inventory.filter((item) => item.stock <= 15).length;
  const totalValue = inventory.reduce((sum, item) => sum + item.stock * item.price, 0);
  const categoryCount = new Set(inventory.map((item) => item.category)).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="px-6 py-8 mx-auto max-w-7xl">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-gray-900">Inventory Management</h2>
              <p className="mt-2 text-gray-600">Track and manage your clothing stock efficiently</p>
            </div>
            <button
              onClick={() => setCurrentSection("dashboard")}
              className="px-6 py-2 font-medium text-gray-900 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              ← Back
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Items</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{totalItems}</p>
                </div>
                <div className="text-2xl text-yellow-400">📦</div>
              </div>
            </div>

            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Categories</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{categoryCount}</p>
                </div>
                <div className="text-2xl text-blue-400">🏷️</div>
              </div>
            </div>

            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
                  <p className="mt-2 text-3xl font-bold text-red-600">{lowStockCount}</p>
                </div>
                <div className="text-2xl text-red-400">⚠️</div>
              </div>
            </div>

            <div className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Value</p>
                  <p className="mt-2 text-3xl font-bold text-green-600">
                    ₱{totalValue.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </p>
                </div>
                <div className="text-2xl text-green-400">💰</div>
              </div>
            </div>
          </div>

          {/* Add Item Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-6 py-3 font-semibold text-gray-900 transition-shadow rounded-lg shadow-md bg-gradient-to-r from-yellow-400 to-yellow-500 hover:shadow-lg"
            >
              + Add New Item
            </button>
          </div>

          {/* Add Form */}
          {showAddForm && (
            <div className="p-8 bg-white border border-gray-200 shadow-md rounded-xl">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Add New Inventory Item</h3>
              <form onSubmit={handleAddItem} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Item Name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                />
                <input
                  type="number"
                  placeholder="Stock Count"
                  value={newItem.stock}
                  onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  step="0.01"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-3 font-semibold text-gray-900 transition-colors bg-yellow-400 rounded-lg md:col-span-2 hover:bg-yellow-500"
                >
                  Add Item
                </button>
              </form>
            </div>
          )}

          {/* Inventory Table */}
          <div className="overflow-hidden bg-white border border-gray-200 shadow-md rounded-xl">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-yellow-50 to-gray-50">
              <h3 className="text-lg font-bold text-gray-900">All Items ({inventory.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Item Name</th>
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Category</th>
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Stock</th>
                    <th className="px-6 py-4 text-sm font-semibold text-left text-gray-900">Price</th>
                    <th className="px-6 py-4 text-sm font-semibold text-center text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item) => (
                    <tr key={item.id} className="transition-colors border-b border-gray-200 hover:bg-yellow-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 text-gray-600">{item.category}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            item.stock > 20
                              ? "bg-green-100 text-green-700"
                              : item.stock > 10
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.stock} units
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        ₱{item.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200">
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="px-3 py-1 text-sm font-medium text-red-700 bg-red-100 rounded-lg hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
