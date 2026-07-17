"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CheckCircle2 
} from "lucide-react";

// Mock products database
const PRODUCT_CATALOG = {
  "prod-1": {
    name: "SphereBuds Pro",
    description: "Active noise cancellation with raw acoustic precision. Experience rich deep bass, clean crisp treble, and dynamic ambient sound control. Engineered with hybrid multi-mic transparency, customized acoustic drivers, and up to 30 hours of total playtime.",
    price: 199.00,
    rating: 4.8,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
    category: "Audio",
    stock: 12,
    badge: "New",
    features: [
      "Hybrid Active Noise Cancellation",
      "Dynamic Head Tracking Audio",
      "IPX4 Sweat and Water Resistance",
      "Wireless charging case compatible"
    ]
  },
  "prod-2": {
    name: "KeyCraft Mechanical Keyboard",
    description: "Sleek gasket-mounted layout featuring hot-swappable switches and dual-mode connectivity. Built with a premium CNC aluminum chassis, double-shot PBT keycaps, and pre-lubed linear switches for a soft, ultra-quiet typing experience.",
    price: 149.00,
    rating: 4.9,
    reviewsCount: 82,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80",
    category: "Workstation",
    stock: 3,
    badge: "Popular",
    features: [
      "Hot-swappable 5-pin key switches",
      "CNC milled anodized aluminum frame",
      "Bluetooth 5.1 and Wired USB-C",
      "South-facing RGB backlighting"
    ]
  },
  "prod-3": {
    name: "DeskPad Minimalist Felt",
    description: "Premium merino wool felt desk mat designed to define and organize your creative workspace. Provides a soft, warm surface for your hands, dampens keyboard echo, and protects your desk surface from scrapes and spills.",
    price: 49.00,
    rating: 4.6,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=800&auto=format&fit=crop&q=80",
    category: "Accessories",
    stock: 45,
    badge: null,
    features: [
      "100% genuine merino wool felt",
      "Non-slip natural rubber backing",
      "Laser-trimmed borders to prevent fraying",
      "Dampens acoustic workspace echo"
    ]
  }
};

const MOCK_REVIEWS = [
  { id: "r1", name: "David K.", rating: 5, date: "2026-07-10", comment: "Outstanding sound profile and premium build. Easily beats other leading ANC earbuds." },
  { id: "r2", name: "Sarah M.", rating: 4, date: "2026-07-08", comment: "Super comfortable for long workspace calls. Noise cancellation is top notch." }
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewName, setReviewName] = useState("");
  const [reviewsList, setReviewsList] = useState(MOCK_REVIEWS);

  const product = useMemo(() => {
    const prodId = Array.isArray(id) ? id[0] : id;
    return PRODUCT_CATALOG[prodId as keyof typeof PRODUCT_CATALOG] || PRODUCT_CATALOG["prod-1"];
  }, [id]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    const newReview = {
      id: `r-${Date.now()}`,
      name: reviewName,
      rating: reviewRating,
      date: new Date().toISOString().substring(0, 10),
      comment: reviewComment
    };

    setReviewsList(prev => [newReview, ...prev]);
    setReviewName("");
    setReviewComment("");
    alert("Thank you! Review submitted successfully.");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Catalog
          </Link>
        </div>

        {/* Product Details Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images Column */}
          <div className="space-y-4">
            <div className="relative aspect-video sm:aspect-square bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Gallery Placeholders */}
            <div className="grid grid-cols-3 gap-4">
              {[product.image, product.image, product.image].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-video rounded-2xl overflow-hidden border bg-card transition-all ${
                    activeImageIdx === idx ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-foreground/30"
                  }`}
                >
                  <Image
                    src={img}
                    alt={product.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Configuration Column */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category and Badges */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary/80 text-foreground border border-border px-2.5 py-0.5 rounded-full">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Title & Ratings */}
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-1.5 mb-6">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s <= Math.floor(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold">{product.rating}</span>
                <span className="text-xs text-muted-foreground">({product.reviewsCount} verified reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-extrabold">${product.price.toFixed(2)}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Highlight Features */}
              <div className="space-y-3.5 mb-8">
                {product.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs font-medium">
                    <CheckCircle2 className="h-4.5 w-4.5 text-primary shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA panel */}
            <div className="border-t border-border pt-6 mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground uppercase">Availability</span>
                <span className={`text-xs font-bold ${product.stock > 5 ? "text-emerald-500" : "text-amber-500"}`}>
                  {product.stock > 5 ? `In Stock (Ready to Ship)` : `Low Stock: Only ${product.stock} left!`}
                </span>
              </div>

              <div className="flex gap-4">
                {/* Quantity selector */}
                <div className="flex items-center border border-border rounded-xl px-2 h-11">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-2 hover:text-primary transition-colors font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    className="p-2 hover:text-primary transition-colors font-bold"
                  >
                    +
                  </button>
                </div>

                <button className="flex-grow h-11 bg-primary text-primary-foreground rounded-xl flex items-center justify-center gap-2 font-bold text-sm hover:bg-primary/95 transition-all shadow-md active:scale-[0.98]">
                  <ShoppingBag className="h-4.5 w-4.5" />
                  Add to Cart
                </button>

                <button className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 transition-colors text-muted-foreground hover:text-foreground">
                  <Heart className="h-5 w-5" />
                </button>
              </div>

              {/* Service Badges */}
              <div className="grid grid-cols-3 gap-2 border-t border-border/60 pt-6 mt-6 text-[10px] text-muted-foreground text-center">
                <div className="flex flex-col items-center">
                  <Truck className="h-5 w-5 text-primary mb-1.5" />
                  <span>Free Express Delivery</span>
                </div>
                <div className="flex flex-col items-center">
                  <RotateCcw className="h-5 w-5 text-primary mb-1.5" />
                  <span>30-Day Free Returns</span>
                </div>
                <div className="flex flex-col items-center">
                  <ShieldCheck className="h-5 w-5 text-primary mb-1.5" />
                  <span>2-Year Full Warranty</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="border-t border-border pt-12">
          <h2 className="text-2xl font-bold tracking-tight mb-8">Customer Reviews</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Reviews Column */}
            <div className="lg:col-span-2 space-y-6">
              {reviewsList.map((rev) => (
                <div key={rev.id} className="bg-card border border-border p-5 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-sm">{rev.name}</h4>
                    <span className="text-[10px] text-muted-foreground font-mono">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          s <= rev.rating ? "fill-amber-400 text-amber-400" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>

            {/* Write a Review Column */}
            <div className="bg-card border border-border p-6 rounded-2xl h-fit">
              <h3 className="font-bold text-base mb-4">Share your thoughts</h3>
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John D."
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full h-9 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Rating</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full h-9 rounded-xl bg-secondary/50 border border-input px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value={5}>5 Stars - Outstanding</option>
                    <option value={4}>4 Stars - Good</option>
                    <option value={3}>3 Stars - Average</option>
                    <option value={2}>2 Stars - Poor</option>
                    <option value={1}>1 Star - Very Bad</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase block mb-1">Review</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="What did you like or dislike about this product?"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full rounded-xl bg-secondary/50 border border-input p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-9 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-bold active:scale-[0.98] transition-all"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
