"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  User,
  Mail,
  MapPin,
  Shield,
  Camera,
  Save,
  Bell,
  Eye,
  EyeOff,
  Package,
  Heart,
  CreditCard,
  LogOut,
} from "lucide-react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"general" | "security" | "notifications">("general");
  const [showPassword, setShowPassword] = useState(false);

  // Mock user data
  const [profile, setProfile] = useState({
    firstName: "Alex",
    lastName: "Nguyen",
    email: "alex.nguyen@shopsphere.cloud",
    phone: "+1 (206) 555-0147",
    address: "120 Cloud Native Drive",
    city: "Seattle",
    state: "WA",
    postalCode: "98101",
    country: "United States",
    bio: "Principal Solutions Architect passionate about serverless tech.",
  });

  const tabs = [
    { key: "general" as const, label: "General", icon: User },
    { key: "security" as const, label: "Security", icon: Shield },
    { key: "notifications" as const, label: "Notifications", icon: Bell },
  ];

  const stats = [
    { label: "Orders", value: "12", icon: Package },
    { label: "Wishlist", value: "5", icon: Heart },
    { label: "Cards Saved", value: "2", icon: CreditCard },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile updated successfully!");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/80 via-primary to-violet-600 p-8 sm:p-12 mb-10 text-white">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoMnY0aC0yem0tNiA2aC0ydi00aDJ2NHptMC02di00aDJ2NGgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="relative group">
              <div className="h-24 w-24 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center text-3xl font-extrabold backdrop-blur-sm">
                AN
              </div>
              <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-white text-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Camera className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-grow">
              <h1 className="text-3xl font-extrabold tracking-tight">{profile.firstName} {profile.lastName}</h1>
              <p className="text-sm text-white/70 mt-1">{profile.email}</p>
              <p className="text-xs text-white/50 mt-2 max-w-md">{profile.bio}</p>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10">
                  <s.icon className="h-5 w-5 mx-auto mb-1 text-white/80" />
                  <p className="text-lg font-extrabold">{s.value}</p>
                  <p className="text-[10px] text-white/60 uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabbed Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <div className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}

            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold bg-card border border-border text-destructive hover:bg-destructive/10 transition-all mt-4">
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-3">
            {activeTab === "general" && (
              <form onSubmit={handleSave} className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Personal Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">First Name</label>
                    <input
                      type="text"
                      value={profile.firstName}
                      onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Last Name</label>
                    <input
                      type="text"
                      value={profile.lastName}
                      onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full h-10 rounded-xl bg-secondary/50 border border-input pl-10 pr-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Phone</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <hr className="border-border" />

                <h3 className="text-base font-bold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Shipping Address
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Street Address</label>
                    <input
                      type="text"
                      value={profile.address}
                      onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">City</label>
                    <input
                      type="text"
                      value={profile.city}
                      onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">State</label>
                    <input
                      type="text"
                      value={profile.state}
                      onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Postal Code</label>
                    <input
                      type="text"
                      value={profile.postalCode}
                      onChange={(e) => setProfile({ ...profile, postalCode: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Country</label>
                    <input
                      type="text"
                      value={profile.country}
                      onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-10 px-8 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/95 transition-all shadow-md active:scale-[0.98] flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </button>
              </form>
            )}

            {activeTab === "security" && (
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Security Settings
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Current Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter current password"
                        className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">New Password</label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="Repeat new password"
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <button className="h-10 px-8 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/95 transition-all shadow-md active:scale-[0.98] flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Update Password
                </button>

                <hr className="border-border" />

                <div className="flex items-center justify-between bg-secondary/30 p-4 rounded-xl border border-border">
                  <div>
                    <h4 className="text-sm font-bold">Multi-Factor Authentication (MFA)</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Adds an extra security layer via Cognito TOTP.</p>
                  </div>
                  <button className="px-4 py-2 rounded-xl border border-primary text-primary text-xs font-bold hover:bg-primary/5 transition-all">
                    Enable MFA
                  </button>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notification Preferences
                </h2>

                {[
                  { title: "Order Confirmations", desc: "Email notifications when an order is placed or shipped.", defaultOn: true },
                  { title: "Promotional Offers", desc: "Receive limited-time discount codes and campaigns.", defaultOn: false },
                  { title: "Product Restocks", desc: "Get alerted when out-of-stock wishlist items are available.", defaultOn: true },
                  { title: "Security Alerts", desc: "Cognito login attempts from new devices or locations.", defaultOn: true },
                ].map((item) => (
                  <div key={item.title} className="flex items-center justify-between bg-secondary/20 p-4 rounded-xl border border-border">
                    <div>
                      <h4 className="text-sm font-bold">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.defaultOn} className="sr-only peer" />
                      <div className="w-10 h-5.5 bg-border rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4.5 after:w-4.5 after:transition-all" />
                    </label>
                  </div>
                ))}

                <button className="h-10 px-8 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/95 transition-all shadow-md active:scale-[0.98] flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Preferences
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
