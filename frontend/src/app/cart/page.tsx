"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, Tag } from "lucide-react";

// Mock Cart Items
const INITIAL_CART = [
  {
    id: "prod-1",
    name: "SphereBuds Pro",
    price: 199.00,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&auto=format&fit=crop&q=80",
    category: "Audio",
  },
  {
    id: "prod-3",
    name: "DeskPad Minimalist Felt",
    price: 49.00,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=200&auto=format&fit=crop&q=80",
    category: "Accessories",
  }
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === "CLOUD10") {
      setDiscount(10); // 10% discount
    } else {
      alert("Invalid coupon code. Try CLOUD10");
    }
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = subtotal * (discount / 100);
  const shipping = subtotal > 150 ? 0 : 15.00;
  const total = subtotal - discountAmount + shipping;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6 mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight">Shopping Cart</h1>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Items Column */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-card border border-border p-4 sm:p-5 rounded-2xl"
                >
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 bg-muted rounded-xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="flex-grow">
                    <span className="text-[10px] font-semibold text-primary uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base">{item.name}</h3>
                    <p className="text-sm font-bold text-muted-foreground mt-1">${item.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center border border-border rounded-xl px-2 h-9">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 hover:text-primary transition-colors active:scale-90"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:text-primary transition-colors active:scale-90"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-all"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary Column */}
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4">Order Summary</h3>

                {/* Subtotals */}
                <div className="space-y-3.5 text-sm pb-4 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-500">
                      <span>Discount ({discount}%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold">
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center py-4 text-base font-bold">
                  <span>Total</span>
                  <span className="text-xl">${total.toFixed(2)}</span>
                </div>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  className="group w-full h-11 bg-primary text-primary-foreground rounded-xl flex items-center justify-center gap-2 font-semibold text-sm hover:bg-primary/95 transition-all shadow-md active:scale-[0.98] mt-4"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Coupon Code Panel */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <label className="text-xs font-semibold text-muted-foreground block mb-2">Have a Promo Code?</label>
                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      placeholder="e.g. CLOUD10"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full h-10 rounded-xl bg-secondary/40 border border-input pl-9 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary uppercase tracking-wider"
                    />
                    <Tag className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  </div>
                  <button
                    onClick={applyCoupon}
                    className="h-10 px-4 rounded-xl border border-primary text-primary hover:bg-primary/5 text-xs font-bold transition-all"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-secondary/15 rounded-3xl border border-dashed border-border max-w-xl mx-auto">
            <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-bold text-lg">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
              Add some of our state-of-the-art tech devices to your workspace.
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
