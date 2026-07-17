"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Cloud,
  Zap,
  Shield,
  Globe,
  Server,
  Database,
  ArrowRight,
  Rocket,
} from "lucide-react";

const ARCHITECTURE_PILLARS = [
  {
    icon: Zap,
    title: "Operational Excellence",
    description: "Fully automated CI/CD pipelines, structured logging with CloudWatch, and X-Ray distributed tracing across every Lambda invocation.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Cognito-managed JWT authorization, least-privilege IAM roles, encrypted DynamoDB tables at rest, and TLS-enforced API endpoints.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Server,
    title: "Reliability",
    description: "Multi-AZ DynamoDB, SQS dead-letter queues for failed events, SNS fan-out notifications, and EventBridge decoupled event routing.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Rocket,
    title: "Performance Efficiency",
    description: "Edge-cached CloudFront distributions, Lambda provisioned concurrency for hot paths, and DynamoDB on-demand scaling.",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    icon: Database,
    title: "Cost Optimization",
    description: "True pay-per-request pricing across all compute and storage. Zero idle infrastructure costs with serverless-first architecture.",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "Serverless workloads consume resources only when active, minimizing carbon footprint and aligning with AWS sustainability best practices.",
    color: "text-teal-500",
    bg: "bg-teal-500/10",
  },
];

const TEAM_MEMBERS = [
  {
    name: "ShopSphere Engineering",
    role: "Cloud Architecture Team",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80",
  },
  {
    name: "DevOps Pipeline",
    role: "CI/CD & Monitoring",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&auto=format&fit=crop&q=80",
  },
  {
    name: "Product Design",
    role: "UI/UX & Accessibility",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&auto=format&fit=crop&q=80",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/90 via-primary to-violet-600 text-white py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
          <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
              <Cloud className="h-4 w-4" />
              Built on AWS Serverless
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              About ShopSphere Cloud
            </h1>
            <p className="text-lg text-white/70 mt-6 max-w-2xl mx-auto leading-relaxed">
              ShopSphere Cloud is a production-grade, enterprise serverless eCommerce platform
              demonstrating deep expertise in AWS architecture, cloud-native patterns, and modern
              full-stack engineering.
            </p>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Our Mission</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
                Redefining Commerce with Cloud-Native Innovation
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mt-6">
                We believe the future of eCommerce is event-driven, infinitely scalable, and requires
                zero server management. ShopSphere demonstrates that a single developer can architect
                and build an enterprise-grade commerce platform using AWS managed services — from
                Cognito authentication to DynamoDB persistence, EventBridge choreography, and
                CloudFront global delivery.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                Every architectural decision follows the AWS Well-Architected Framework, ensuring
                security, reliability, performance, cost optimization, and operational excellence
                at every layer.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 mt-8 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-bold hover:bg-primary/95 transition-all shadow-md active:scale-[0.98]"
              >
                Explore the Platform
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80"
                alt="Cloud infrastructure visualization"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </section>

        {/* Well-Architected Pillars */}
        <section className="bg-secondary/20 border-y border-border py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Architecture</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
                AWS Well-Architected Pillars
              </h2>
              <p className="text-sm text-muted-foreground mt-3 max-w-lg mx-auto">
                Every component of ShopSphere is designed against the six pillars of the AWS
                Well-Architected Framework.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ARCHITECTURE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all group"
                >
                  <div className={`h-12 w-12 rounded-xl ${pillar.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <pillar.icon className={`h-6 w-6 ${pillar.color}`} />
                  </div>
                  <h3 className="font-bold text-base mb-2">{pillar.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">The Team</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
              Built by Engineers, for Engineers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                </div>
                <h3 className="font-bold text-sm">{member.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Banner */}
        <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
              Technology Stack
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto mb-10">
              A modern, serverless-first stack combining the best of AWS managed services with
              cutting-edge frontend frameworks.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Next.js 15", "TypeScript", "Tailwind CSS", "AWS Lambda",
                "API Gateway", "DynamoDB", "Cognito", "S3", "CloudFront",
                "EventBridge", "SQS", "SNS", "Serverless Framework"
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-xs font-semibold backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
