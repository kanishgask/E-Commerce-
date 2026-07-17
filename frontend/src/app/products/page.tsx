"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Star, ShoppingBag, Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

// Mock products mirroring a high-end tech-lifestyle catalog
const ALL_PRODUCTS = [
  {
    id: "prod-1",
    name: "SphereBuds Pro",
    description: "Active noise cancellation with raw acoustic precision.",
    price: 199.00,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=80",
    category: "Audio",
    badge: "New"
  },
  {
    id: "prod-2",
    name: "KeyCraft Mechanical Keyboard",
    description: "Sleek gasket-mounted design with hot-swappable switches.",
    price: 149.00,
    rating: 4.9,
    reviews: 82,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&auto=format&fit=crop&q=80",
    category: "Workstation",
    badge: "Popular"
  },
  {
    id: "prod-3",
    name: "DeskPad Minimalist Felt",
    description: "Premium merino wool felt desk mat to organize your space.",
    price: 49.00,
    rating: 4.6,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=500&auto=format&fit=crop&q=80",
    category: "Accessories",
    badge: null
  },
  {
    id: "prod-4",
    name: "Chrono Smart Watch v2",
    description: "Always-on sapphire display with advanced health analytics.",
    price: 349.00,
    rating: 4.7,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=80",
    category: "Wearables",
    badge: "Sale"
  },
  {
    id: "prod-5",
    name: "Luna Ambient Lamp",
    description: "Multi-tonal warm lighting with responsive gesture touch.",
    price: 89.00,
    rating: 4.5,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=80",
    category: "Accessories",
    badge: null
  },
  {
    id: "prod-6",
    name: "Aero Stand Laptop Mount",
    description: "CNC aluminum vertical stand optimized for thermal flow.",
    price: 79.00,
    rating: 4.7,
    reviews: 108,
    image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=500&auto=format&fit=crop&q=80",
    category: "Workstation",
    badge: "New"
  }
];

const CATEGORIES = ["All", "Audio", "Workstation", "Accessories", "Wearables"];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured"); // 'featured' | 'price-low' | 'price-high' | 'rating'

  // Apply filters and sort values
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...ALL_PRODUCTS];

    // Category Filter
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search Query Filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Sort Logic
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="border-b border-border pb-6 mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight">Our Catalog</h1>
          <p className="text-sm text-muted-foreground mt-2">
            State-of-the-art tech and workstation accessories tailored for modern creators.
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-4 border-b border-border/60">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                  selectedCategory === cat
                    ? "bg-primary border-primary text-primary-foreground shadow-sm"
                    : "bg-card border-border hover:bg-secondary/40 text-muted-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search and Sort Toolbar */}
          <div className="flex items-center gap-4 w-full md:w-auto max-w-md ml-auto">
            {/* Search Input */}
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Filter catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 rounded-xl bg-secondary/40 border border-input pl-10 pr-4 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
              />
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            </div>

            {/* Sort Dropdown */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 rounded-xl bg-secondary/40 border border-input px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer pr-8 appearance-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ArrowUpDown className="absolute right-3.5 top-3 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col h-full"
              >
                <div className="relative aspect-video bg-muted overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <span className="text-xs font-semibold text-primary tracking-wider uppercase mb-1">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed flex-grow">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-1 mt-4">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-5 border-t border-border">
                    <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-bold active:scale-95 transition-all">
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/10 rounded-2xl border border-dashed border-border">
            <SlidersHorizontal className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-bold text-lg">No products found</h3>
            <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
