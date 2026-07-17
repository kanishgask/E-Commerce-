"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HelpCircle, ChevronDown, Search, MessageCircle, Mail } from "lucide-react";

const FAQ_SECTIONS = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        q: "How do I track my order?",
        a: "Navigate to your Orders page from the profile menu. Each order shows a real-time status stepper tracking your package from placement through to delivery. Our system uses EventBridge events to update statuses automatically as your order progresses through our fulfillment pipeline.",
      },
      {
        q: "What are the shipping options and costs?",
        a: "We offer free standard shipping on all domestic orders over $50. Express shipping (1-2 business days) is available for $9.99. International shipping rates vary by region and are calculated at checkout. All shipments include tracking via SNS notification events.",
      },
      {
        q: "Can I cancel or modify my order?",
        a: "Orders in PENDING status can be cancelled from your Orders page. Once an order status transitions to PAID or SHIPPED (processed by our SQS queue), modifications require contacting support. We process order events through our EventBridge pipeline within minutes.",
      },
    ],
  },
  {
    category: "Payments & Billing",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards (Visa, Mastercard, American Express), Apple Pay, and Google Pay. All payment data is encrypted in transit and at rest. We never store raw card numbers — tokenized references are managed securely through our payment gateway.",
      },
      {
        q: "Is my payment information secure?",
        a: "Absolutely. All transactions are processed over TLS 1.3 encrypted connections. Our API Gateway enforces HTTPS-only, and Cognito JWT tokens authorize every request. Payment tokens are stored in encrypted DynamoDB attributes with AWS KMS customer-managed keys.",
      },
      {
        q: "How do coupon codes and discounts work?",
        a: "Enter your coupon code at checkout in the promo field. Our Lambda function validates the code against the Coupons DynamoDB table, checking expiration dates, usage limits, and minimum order thresholds. Valid discounts are applied instantly to your order total.",
      },
    ],
  },
  {
    category: "Account & Security",
    questions: [
      {
        q: "How do I create an account?",
        a: "Click Sign Up on the authentication page. We use AWS Cognito User Pools for secure registration. After entering your details, you will receive a verification code via email (SES). Once verified, a Post Confirmation Lambda trigger creates your user profile in DynamoDB.",
      },
      {
        q: "I forgot my password. How do I reset it?",
        a: "Use the 'Forgot Password' link on the login page. Cognito will send a password reset code to your registered email. Enter the code and your new password to regain access. All password resets are logged as security events in our EventBridge audit trail.",
      },
      {
        q: "Can I enable two-factor authentication?",
        a: "Yes! Navigate to Profile → Security and click 'Enable MFA'. We support TOTP-based MFA through Cognito, compatible with authenticator apps like Google Authenticator, Authy, or 1Password. MFA adds an additional verification step on every sign-in.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day hassle-free return policy on all products. Items must be in original condition with packaging. Initiate a return from your Orders page — our system publishes a ReturnRequested event to EventBridge, which triggers the returns processing workflow.",
      },
      {
        q: "How long do refunds take to process?",
        a: "Refunds are typically processed within 3-5 business days after we receive the returned item. The refund Lambda handler updates the order status in DynamoDB and publishes an SNS notification to confirm the credit has been issued to your original payment method.",
      },
    ],
  },
  {
    category: "Technical & Platform",
    questions: [
      {
        q: "What technology powers ShopSphere?",
        a: "ShopSphere is built on a fully serverless AWS architecture: Next.js 15 frontend on CloudFront, API Gateway REST endpoints, Node.js Lambda handlers, DynamoDB for persistence, Cognito for auth, S3 for assets, EventBridge for event routing, SQS for async processing, and SNS for notifications. Infrastructure is defined with the Serverless Framework.",
      },
      {
        q: "Does the platform scale automatically?",
        a: "Yes. Every component is auto-scaling by design. DynamoDB uses on-demand capacity, Lambda scales to thousands of concurrent invocations, API Gateway handles burst traffic, and CloudFront caches at 450+ global edge locations. There are zero servers to manage or pre-provision.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredSections = FAQ_SECTIONS.map((section) => ({
    ...section,
    questions: section.questions.filter(
      (item) =>
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((section) => section.questions.length > 0);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow mx-auto max-w-4xl w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-xs font-bold mb-4">
            <HelpCircle className="h-4 w-4" />
            Help Center
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-muted-foreground mt-4 max-w-lg mx-auto">
            Find answers to common questions about orders, payments, security, and our
            cloud-native platform architecture.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 rounded-2xl bg-card border border-border pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all shadow-sm"
            />
          </div>
        </div>

        {/* FAQ Accordion Sections */}
        <div className="space-y-10">
          {filteredSections.map((section) => (
            <div key={section.category}>
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-4 pl-1">
                {section.category}
              </h2>
              <div className="space-y-3">
                {section.questions.map((item, idx) => {
                  const key = `${section.category}-${idx}`;
                  const isOpen = openItems[key];
                  return (
                    <div
                      key={key}
                      className="bg-card border border-border rounded-2xl overflow-hidden transition-all shadow-sm"
                    >
                      <button
                        onClick={() => toggleItem(key)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
                      >
                        <span className="text-sm font-bold pr-4">{item.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-5 pb-5 border-t border-border pt-4">
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredSections.length === 0 && (
            <div className="text-center py-16 bg-secondary/15 rounded-3xl border border-dashed border-border">
              <Search className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <h3 className="font-bold text-base">No matching questions found</h3>
              <p className="text-xs text-muted-foreground mt-1.5">
                Try a different search term or browse all categories.
              </p>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-br from-primary/80 via-primary to-violet-600 rounded-3xl p-8 sm:p-12 text-white text-center">
          <MessageCircle className="h-10 w-10 mx-auto mb-4 text-white/80" />
          <h2 className="text-2xl font-extrabold tracking-tight">Still have questions?</h2>
          <p className="text-sm text-white/70 mt-2 max-w-md mx-auto">
            Our cloud support team is available 24/7 to help with any technical or order-related inquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <a
              href="mailto:support@shopsphere.cloud"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary px-6 py-3 rounded-xl text-sm font-bold hover:bg-white/95 transition-all shadow-md active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" />
              Email Support
            </a>
            <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-white/20 transition-all">
              <MessageCircle className="h-4 w-4" />
              Live Chat
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
