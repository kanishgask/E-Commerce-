"use client";

import React, { useState } from "react";
// Link reserved for future navigation enhancements
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CreditCard, Truck, CheckCircle2, Lock } from "lucide-react";

// Checkout form validation schema
const checkoutSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  line1: z.string().min(5, "Address line must be at least 5 characters"),
  city: z.string().min(2, "City name must be at least 2 characters"),
  state: z.string().min(2, "State name must be at least 2 characters"),
  postalCode: z.string().min(5, "Postal code must be at least 5 characters"),
  country: z.string().min(2, "Country name must be at least 2 characters"),
  cardName: z.string().min(3, "Name on card is required"),
  cardNumber: z.string().regex(/^\d{16}$/, "Card number must be 16 digits"),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, "Expiration must be MM/YY"),
  cardCvv: z.string().regex(/^\d{3}$/, "CVV must be 3 digits"),
});

export default function CheckoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      line1: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvv: "",
    },
  });

  const onCheckoutSubmit = async (_data: z.infer<typeof checkoutSchema>) => {
    setLoading(true);
    try {
      // Simulate API checkout process
      await new Promise(resolve => setTimeout(resolve, 2500));
      setSuccess(true);
      setTimeout(() => {
        router.push("/orders");
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6 mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight">Secure Checkout</h1>
        </div>

        {success ? (
          <div className="text-center py-20 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl max-w-xl mx-auto space-y-4">
            <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto animate-bounce" />
            <h2 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">Order Placed Successfully!</h2>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              We sent a purchase confirmation to your email. Redirecting to your orders log...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onCheckoutSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Form */}
              <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  Shipping Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Full Name</label>
                    <input
                      type="text"
                      {...register("fullName")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.fullName && <p className="text-[10px] text-destructive mt-1">{errors.fullName.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Email Address</label>
                    <input
                      type="email"
                      {...register("email")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.email && <p className="text-[10px] text-destructive mt-1">{errors.email.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Street Address</label>
                    <input
                      type="text"
                      {...register("line1")}
                      placeholder="e.g. 120 Cloud Native Drive"
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.line1 && <p className="text-[10px] text-destructive mt-1">{errors.line1.message}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">City</label>
                    <input
                      type="text"
                      {...register("city")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.city && <p className="text-[10px] text-destructive mt-1">{errors.city.message}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">State / Province</label>
                    <input
                      type="text"
                      {...register("state")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.state && <p className="text-[10px] text-destructive mt-1">{errors.state.message}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Postal / ZIP Code</label>
                    <input
                      type="text"
                      {...register("postalCode")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.postalCode && <p className="text-[10px] text-destructive mt-1">{errors.postalCode.message}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Country</label>
                    <input
                      type="text"
                      {...register("country")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.country && <p className="text-[10px] text-destructive mt-1">{errors.country.message}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Form */}
              <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Profile
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      {...register("cardName")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.cardName && <p className="text-[10px] text-destructive mt-1">{errors.cardName.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      {...register("cardNumber")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.cardNumber && <p className="text-[10px] text-destructive mt-1">{errors.cardNumber.message}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Expiration Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      {...register("cardExpiry")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.cardExpiry && <p className="text-[10px] text-destructive mt-1">{errors.cardExpiry.message}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Security Code (CVV)</label>
                    <input
                      type="text"
                      placeholder="123"
                      {...register("cardCvv")}
                      className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.cardCvv && <p className="text-[10px] text-destructive mt-1">{errors.cardCvv.message}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky summary */}
            <div className="space-y-6">
              <div className="bg-card border border-border p-6 rounded-2xl shadow-sm sticky top-24">
                <h3 className="font-bold text-lg mb-4">Summary</h3>
                <div className="space-y-3.5 text-xs pb-4 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SphereBuds Pro</span>
                    <span className="font-semibold">$199.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">DeskPad felt mat</span>
                    <span className="font-semibold">$98.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-emerald-500">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 text-base font-bold">
                  <span>Total</span>
                  <span className="text-xl">$297.00</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/95 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98] disabled:opacity-50 mt-4"
                >
                  <Lock className="h-4 w-4" />
                  {loading ? "Processing Securely..." : "Pay $297.00"}
                </button>
              </div>
            </div>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
