"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Grid3X3 } from "lucide-react";

const CATEGORIES = [
  {
    name: "Audio",
    count: "12 Products",
    description: "Sleek acoustics, active noise cancellation, and high-fidelity sound gear.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
    slug: "audio"
  },
  {
    name: "Workstation",
    count: "8 Products",
    description: "Mechanical keyboards, vertical stands, and desktop organizing instruments.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=80",
    slug: "workstation"
  },
  {
    name: "Accessories",
    count: "15 Products",
    description: "Merino felt desk pads, custom key organizers, and portable water flasks.",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=500&auto=format&fit=crop&q=80",
    slug: "accessories"
  },
  {
    name: "Wearables",
    count: "6 Products",
    description: "Sapphire glass smartwatch trackers and modern biometric devices.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format&fit=crop&q=80",
    slug: "wearables"
  }
];

export default function CategoriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6 mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-2">
            <Grid3X3 className="h-8 w-8 text-primary" />
            Product Categories
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Explore curated tech-lifestyle items tailored to your specific setup requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card aspect-[16/10] flex flex-col justify-end"
            >
              {/* Overlay background image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              </div>

              {/* Text content card */}
              <div className="relative z-10 p-8 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-primary px-3 py-1 rounded-full">
                  {cat.count}
                </span>
                <h2 className="text-2xl font-bold mt-4">{cat.name}</h2>
                <p className="text-sm text-slate-300 mt-2 max-w-md leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={`/products?categoryId=${cat.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold bg-white/10 hover:bg-white/20 hover:text-white text-white px-4 py-2.5 rounded-full transition-all border border-white/10 backdrop-blur-sm"
                  >
                    Browse Category
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
