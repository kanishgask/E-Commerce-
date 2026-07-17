"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ClipboardList, Package, Calendar } from "lucide-react";

// Mock customer orders logs
const MOCK_ORDERS = [
  {
    orderId: "ord-8851-2291",
    date: "2026-07-16",
    status: "PAID", // PENDING, PAID, SHIPPED, DELIVERED, CANCELLED
    totalAmount: 297.00,
    paymentMethod: "Visa ending in 4242",
    shippingAddress: "120 Cloud Native Drive, Seattle, WA 98101",
    items: [
      { productId: "prod-1", name: "SphereBuds Pro", quantity: 1, price: 199.00 },
      { productId: "prod-3", name: "DeskPad Minimalist Felt", quantity: 2, price: 49.00 }
    ]
  },
  {
    orderId: "ord-4412-1084",
    date: "2026-07-01",
    status: "DELIVERED",
    totalAmount: 149.00,
    paymentMethod: "Apple Pay",
    shippingAddress: "120 Cloud Native Drive, Seattle, WA 98101",
    items: [
      { productId: "prod-2", name: "KeyCraft Mechanical Keyboard", quantity: 1, price: 149.00 }
    ]
  }
];

export default function OrdersPage() {
  const orders = MOCK_ORDERS;

  // Stepper helper
  const getStatusStep = (status: string) => {
    switch (status) {
      case "PENDING": return 1;
      case "PAID": return 2;
      case "SHIPPED": return 3;
      case "DELIVERED": return 4;
      default: return 0;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6 mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-2">
            <ClipboardList className="h-8 w-8 text-primary" />
            My Orders
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Track deliveries, view past receipts, and manage digital invoices.
          </p>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-10">
            {orders.map((order) => {
              const currentStep = getStatusStep(order.status);
              
              return (
                <div
                  key={order.orderId}
                  className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm flex flex-col"
                >
                  {/* Order header banner */}
                  <div className="bg-secondary/45 px-6 py-5 border-b border-border grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium">
                    <div>
                      <span className="text-muted-foreground block uppercase mb-1">Order Placed</span>
                      <span className="font-bold flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        {order.date}
                      </span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block uppercase mb-1">Total Amount</span>
                      <span className="font-bold text-sm">${order.totalAmount.toFixed(2)}</span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block uppercase mb-1">Ship To</span>
                      <span className="font-bold truncate block">{order.shippingAddress}</span>
                    </div>

                    <div className="text-right flex flex-col items-end justify-center">
                      <span className="text-muted-foreground block uppercase mb-1">Order ID</span>
                      <span className="font-mono font-bold text-primary select-all">{order.orderId}</span>
                    </div>
                  </div>

                  <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Items detail list */}
                    <div className="lg:col-span-2 space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Items Purchased</h4>
                      {order.items.map((item) => (
                        <div key={item.productId} className="flex justify-between items-center text-sm py-2">
                          <div className="flex-grow">
                            <h5 className="font-bold">{item.name}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Quantity: {item.quantity} @ ${item.price.toFixed(2)} each
                            </p>
                          </div>
                          <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Stepper Status Tracking Column */}
                    <div className="bg-secondary/20 p-5 rounded-2xl border border-border">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                        Delivery Status: {order.status}
                      </h4>

                      {/* Visual Stepper */}
                      <div className="space-y-4 relative">
                        {/* Vertical timeline trace line */}
                        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border z-0" />

                        {/* Step 1: Placed */}
                        <div className="flex items-start gap-4 relative z-10">
                          <div className={`h-6.5 w-6.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            currentStep >= 1 ? "bg-primary text-primary-foreground" : "bg-card border border-border"
                          }`}>
                            1
                          </div>
                          <div>
                            <p className="text-xs font-bold">Order Placed</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Payment checkout initialized</p>
                          </div>
                        </div>

                        {/* Step 2: Paid */}
                        <div className="flex items-start gap-4 relative z-10">
                          <div className={`h-6.5 w-6.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            currentStep >= 2 ? "bg-primary text-primary-foreground" : "bg-card border border-border"
                          }`}>
                            2
                          </div>
                          <div>
                            <p className="text-xs font-bold">Authorized & Paid</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Cognito and Gateway verified</p>
                          </div>
                        </div>

                        {/* Step 3: Shipped */}
                        <div className="flex items-start gap-4 relative z-10">
                          <div className={`h-6.5 w-6.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            currentStep >= 3 ? "bg-primary text-primary-foreground" : "bg-card border border-border"
                          }`}>
                            3
                          </div>
                          <div>
                            <p className="text-xs font-bold">Dispatched</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Carrier tracking code issued</p>
                          </div>
                        </div>

                        {/* Step 4: Delivered */}
                        <div className="flex items-start gap-4 relative z-10">
                          <div className={`h-6.5 w-6.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            currentStep >= 4 ? "bg-primary text-primary-foreground" : "bg-card border border-border"
                          }`}>
                            4
                          </div>
                          <div>
                            <p className="text-xs font-bold">Delivered</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Handed over or left at front porch</p>
                          </div>
                        </div>
                      </div>

                      {/* Invoice Download Action */}
                      <button className="w-full h-9 rounded-xl border border-primary text-primary hover:bg-primary/5 text-xs font-bold flex items-center justify-center gap-1.5 mt-6 transition-all">
                        <Package className="h-4 w-4" />
                        Download PDF Invoice
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 bg-secondary/15 rounded-3xl border border-dashed border-border max-w-xl mx-auto">
            <ClipboardList className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-bold text-lg">No orders placed yet</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
              You haven&apos;t initialized any purchase pipelines yet. Discover our premium gear today!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/95 mt-6"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
