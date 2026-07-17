"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Trash2, ShoppingBag, Heart, ArrowRight } from "lucide-react";

// Mock Wishlist Items
const INITIAL_WISHLIST = [
  {
    id: "prod-1",
    name: "SphereBuds Pro",
    price: 199.00,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&auto=format&fit=crop&q=80",
    category: "Audio",
    inStock: true,
  },
  {
    id: "prod-2",
    name: "KeyCraft Mechanical Keyboard",
    price: 149.00,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=300&auto=format&fit=crop&q=80",
    category: "Workstation",
    inStock: true,
  }
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST);

  const removeItem = (id: string) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6 mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-2">
            <Heart className="h-8 w-8 text-primary fill-primary" />
            My Wishlist
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Keep track of items you are eyeing for your digital setup.
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col h-full"
              >
                <div className="relative aspect-video bg-muted overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  <button
                    onClick={() => removeItem(item.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-background/80 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-primary uppercase tracking-wider block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm font-bold mt-2">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {item.inStock ? "Available Now" : "Out of Stock"}
                    </span>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-bold transition-all active:scale-95">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-secondary/15 rounded-3xl border border-dashed border-border max-w-xl mx-auto">
            <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-bold text-lg">Your wishlist is empty</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
              Save your favorite items here while browsing our tech catalog.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/95 mt-6"
            >
              Discover Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
