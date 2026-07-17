"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { 
  ArrowRight, 
  ShoppingBag, 
  Star, 
  Sparkles, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Clock 
} from "lucide-react";

// Mock products mirroring a high-end tech-lifestyle catalog
const FEATURED_PRODUCTS = [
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
  }
];

const CATEGORIES = [
  { name: "Audio", count: "12 Products", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80" },
  { name: "Workstation", count: "8 Products", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=80" },
  { name: "Accessories", count: "15 Products", image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&auto=format&fit=crop&q=80" },
  { name: "Wearables", count: "6 Products", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&auto=format&fit=crop&q=80" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-background">
      <Header />

      <main className="flex-grow">
        {/* Animated Hero Banner */}
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
          {/* Glowing Gradient Backgrounds */}
          <div className="absolute inset-0 z-0">
            <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[120px] dark:bg-violet-500/5" />
            <div className="absolute top-20 right-20 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-400/5" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Introducing ShopSphere v1.0</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl font-extrabold tracking-tight sm:text-7xl"
            >
              The Future of{" "}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-300">
                Cloud Native
              </span>{" "}
              Shopping
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
            >
              Experience lightning-fast transactions, modern interactive glassmorphism interfaces, and pure serverless reliability powered by AWS.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/95 hover:shadow-lg active:scale-95"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card/65 px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary/45 transition-colors active:scale-95"
              >
                Learn Architecture
              </a>
            </motion.div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 mb-12 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Shop by Category</h2>
              <p className="mt-2 text-sm text-muted-foreground">Sleek organization for modern tech products.</p>
            </div>
            <Link href="/categories" className="group flex items-center text-sm font-semibold text-primary">
              View all categories
              <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card aspect-square"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6"Prefix-="true">
                  <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">{cat.count}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 bg-secondary/15 rounded-3xl border border-border">
          <div className="flex flex-col items-center justify-between gap-4 mb-12 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Featured Gear</h2>
              <p className="mt-2 text-sm text-muted-foreground">Handpicked devices built for performance.</p>
            </div>
            <Link href="/products" className="group flex items-center text-sm font-semibold text-primary">
              See all items
              <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col h-full"
              >
                <div className="relative aspect-square bg-muted">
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
                <div className="p-5 flex-grow flex flex-col">
                  <span className="text-xs font-semibold text-primary tracking-wider uppercase mb-1">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-base line-clamp-1 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 flex-grow">
                    {product.description}
                  </p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-3">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                    <button className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground transition-all duration-200 active:scale-90">
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* AWS Serverless Architecture Feature Highlight */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Under the Hood: Serverless Architecture</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Designed as a professional enterprise cloud-native architecture. 100% serverless, zero cold starts, and cost optimized.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl border border-border bg-card">
              <Zap className="h-8 w-8 text-violet-500 mb-4" />
              <h3 className="font-bold text-lg">Next.js 15 Edge</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                App router pages rendered globally. Fast Time-to-First-Byte with static optimization and dynamic API fallbacks.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card">
              <Cpu className="h-8 w-8 text-indigo-500 mb-4" />
              <h3 className="font-bold text-lg">AWS API & Lambda</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Fully decoupled backend operations executed in microsecond-billing containerless scale matching traffic demand.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card">
              <ShieldCheck className="h-8 w-8 text-emerald-500 mb-4" />
              <h3 className="font-bold text-lg">Cognito Security</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Standard security compliance with Cognito token integration, encrypted credentials, and scoped IAM role boundaries.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card">
              <Clock className="h-8 w-8 text-amber-500 mb-4" />
              <h3 className="font-bold text-lg">Event-Driven Flow</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Asynchronous order processing handled asynchronously via EventBridge, SQS queues, and SNS topics.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
