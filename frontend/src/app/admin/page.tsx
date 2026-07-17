"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { 
  BarChart3, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Plus 
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

// Mock analytics sales history data
const ANALYTICS_DATA = [
  { date: "Jul 01", sales: 1200 },
  { date: "Jul 02", sales: 1900 },
  { date: "Jul 03", sales: 1500 },
  { date: "Jul 04", sales: 2400 },
  { date: "Jul 05", sales: 3100 },
  { date: "Jul 06", sales: 2800 },
  { date: "Jul 07", sales: 3450 },
];

const MOCK_ORDERS = [
  { id: "ord-1250", customer: "Sophia Martinez", date: "2026-07-06", amount: 199.00, status: "PAID" },
  { id: "ord-1249", customer: "Liam Johnson", date: "2026-07-06", amount: 98.00, status: "SHIPPED" },
  { id: "ord-1248", customer: "Emma Watson", date: "2026-07-05", amount: 349.00, status: "DELIVERED" },
  { id: "ord-1247", customer: "Oliver Brown", date: "2026-07-04", amount: 49.00, status: "PENDING" },
];

const MOCK_INVENTORY = [
  { id: "prod-1", name: "SphereBuds Pro", stock: 12, price: 199.00, status: "In Stock" },
  { id: "prod-2", name: "KeyCraft Keyboard", stock: 3, price: 149.00, status: "Low Stock" },
  { id: "prod-3", name: "DeskPad Minimalist", stock: 45, price: 49.00, status: "In Stock" },
  { id: "prod-4", name: "Chrono Smart Watch", stock: 0, price: 349.00, status: "Out of Stock" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "inventory" | "orders">("overview");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Dashboard Title Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">Admin Terminal</h1>
            <p className="text-sm text-muted-foreground mt-2">
              System monitoring, order management, and catalog control logs.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("overview")}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition-all ${
                activeTab === "overview"
                  ? "bg-primary border-primary text-primary-foreground shadow-sm"
                  : "bg-card border-border hover:bg-secondary/45"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("inventory")}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition-all ${
                activeTab === "inventory"
                  ? "bg-primary border-primary text-primary-foreground shadow-sm"
                  : "bg-card border-border hover:bg-secondary/45"
              }`}
            >
              Inventory
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition-all ${
                activeTab === "orders"
                  ? "bg-primary border-primary text-primary-foreground shadow-sm"
                  : "bg-card border-border hover:bg-secondary/45"
              }`}
            >
              Orders Registry
            </button>
          </div>
        </div>

        {/* Tab 1: Overview Panel */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Gross Revenue
                  </span>
                  <BarChart3 className="h-5 w-5 text-violet-500" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold">$14,580.00</span>
                  <span className="text-xs text-emerald-500 font-bold flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3" /> +12%
                  </span>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Total Transactions
                  </span>
                  <ShoppingBag className="h-5 w-5 text-indigo-500" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold">342 Orders</span>
                  <span className="text-xs text-emerald-500 font-bold flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3" /> +8%
                  </span>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Total Customers
                  </span>
                  <Users className="h-5 w-5 text-emerald-500" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold">1,124</span>
                  <span className="text-xs text-emerald-500 font-bold flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3" /> +15%
                  </span>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    System Alerts
                  </span>
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold">2 Low Stock</span>
                  <span className="text-xs text-amber-500 font-semibold">Verify</span>
                </div>
              </div>
            </div>

            {/* Sales Chart Area */}
            <div className="bg-card border border-border rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg">Sales Trend</h3>
                  <p className="text-xs text-muted-foreground">Daily transaction volumes for the current period.</p>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ANALYTICS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(262.1 83.3% 57.8%)" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="hsl(262.1 83.3% 57.8%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                    <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", borderColor: "var(--color-border)", borderRadius: "12px" }} />
                    <Area type="monotone" dataKey="sales" stroke="hsl(262.1 83.3% 57.8%)" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Inventory Panel */}
        {activeTab === "inventory" && (
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Stock Management</h3>
                <p className="text-xs text-muted-foreground">Manage catalog item availability logs.</p>
              </div>
              <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/95 transition-all">
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/45 border-b border-border text-xs uppercase font-semibold text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3.5">Product Name</th>
                    <th className="px-6 py-3.5">Price</th>
                    <th className="px-6 py-3.5">Stock Count</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {MOCK_INVENTORY.map((item) => (
                    <tr key={item.id} className="hover:bg-secondary/15 transition-colors">
                      <td className="px-6 py-4 font-semibold">{item.name}</td>
                      <td className="px-6 py-4 text-muted-foreground">${item.price.toFixed(2)}</td>
                      <td className="px-6 py-4 font-mono">{item.stock} units</td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          item.status === "In Stock" && "bg-emerald-500/10 text-emerald-500"
                        } ${
                          item.status === "Low Stock" && "bg-amber-500/10 text-amber-500"
                        } ${
                          item.status === "Out of Stock" && "bg-destructive/10 text-destructive"
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-xs font-bold text-primary hover:underline mr-4">Edit Stock</button>
                        <button className="text-xs font-bold text-destructive hover:underline">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Orders Panel */}
        {activeTab === "orders" && (
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-border">
              <h3 className="font-bold text-lg">Sales Orders</h3>
              <p className="text-xs text-muted-foreground">Complete historical trace of customer order transactions.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/45 border-b border-border text-xs uppercase font-semibold text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3.5">Order ID</th>
                    <th className="px-6 py-3.5">Customer</th>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {MOCK_ORDERS.map((ord) => (
                    <tr key={ord.id} className="hover:bg-secondary/15 transition-colors">
                      <td className="px-6 py-4 font-mono font-semibold">{ord.id}</td>
                      <td className="px-6 py-4">{ord.customer}</td>
                      <td className="px-6 py-4 text-muted-foreground">{ord.date}</td>
                      <td className="px-6 py-4 font-semibold">${ord.amount.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          ord.status === "PAID" || ord.status === "DELIVERED" ? "bg-emerald-500/10 text-emerald-500" : ""
                        } ${
                          ord.status === "SHIPPED" ? "bg-blue-500/10 text-blue-500" : ""
                        } ${
                          ord.status === "PENDING" ? "bg-amber-500/10 text-amber-500" : ""
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link href={`/admin/orders/${ord.id}`} className="text-xs font-bold text-primary hover:underline">
                          View details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
