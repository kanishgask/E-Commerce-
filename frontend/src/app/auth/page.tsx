"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ShieldCheck, Mail, Lock, User, CheckCircle2, AlertCircle } from "lucide-react";

// Form schemas using Zod
const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
});

const verifySchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  code: z.string().min(6, "Verification code must be 6 digits").max(6),
});

export default function AuthPage() {
  const router = useRouter();
  const { signIn, signUp, confirmSignUp } = useAuth();
  
  // Tab states: 'login' | 'register' | 'verify'
  const [tab, setTab] = useState<"login" | "register" | "verify">("login");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const signupForm = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const verifyForm = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: { email: "", code: "" },
  });

  const onLoginSubmit = async (data: z.infer<typeof loginSchema>) => {
    setLoading(true);
    setFormError(null);
    try {
      await signIn(data.email, data.password);
      setFormSuccess("Login successful! Redirecting...");
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (err: unknown) {
      console.error(err);
      const error = err as Error & { name?: string };
      if (error.name === "UserNotConfirmedException") {
        setRegisteredEmail(data.email);
        verifyForm.setValue("email", data.email);
        setFormError("Account is not verified yet. Please check your email and confirm your registration.");
        setTab("verify");
      } else {
        setFormError(error.message || "Invalid email or password.");
      }
    } finally {
      setLoading(false);
    }
  };

  const onSignupSubmit = async (data: z.infer<typeof signupSchema>) => {
    setLoading(true);
    setFormError(null);
    try {
      await signUp(data.email, data.name, data.password);
      setRegisteredEmail(data.email);
      verifyForm.setValue("email", data.email);
      setFormSuccess("Registration successful! Please check your email for a verification code.");
      setTimeout(() => {
        setFormSuccess(null);
        setTab("verify");
      }, 2000);
    } catch (err: unknown) {
      console.error(err);
      setFormError((err as Error).message || "An error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  const onVerifySubmit = async (data: z.infer<typeof verifySchema>) => {
    setLoading(true);
    setFormError(null);
    try {
      await confirmSignUp(data.email, data.code);
      setFormSuccess("Email verification successful! You can now log in.");
      setTimeout(() => {
        setFormSuccess(null);
        setTab("login");
      }, 2000);
    } catch (err: unknown) {
      console.error(err);
      setFormError((err as Error).message || "Invalid verification code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-grow flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl dark:bg-background/40">
          {/* Header Title */}
          <div className="flex flex-col items-center mb-8">
            <ShieldCheck className="h-10 w-10 text-primary mb-2" />
            <h1 className="text-2xl font-bold tracking-tight">
              {tab === "login" && "Welcome back"}
              {tab === "register" && "Create your account"}
              {tab === "verify" && "Confirm registration"}
            </h1>
            <p className="text-xs text-muted-foreground mt-1.5 text-center">
              {tab === "login" && "Access your ShopSphere Cloud space"}
              {tab === "register" && "Step into the future of eCommerce"}
              {tab === "verify" && `We sent a code to ${registeredEmail || "your email"}`}
            </p>
          </div>

          {/* Feedback Messages */}
          {formError && (
            <div className="mb-6 flex items-start gap-2 rounded-xl bg-destructive/10 border border-destructive/20 p-3.5 text-xs text-destructive">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          {formSuccess && (
            <div className="mb-6 flex items-start gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3.5 text-xs text-emerald-500">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formSuccess}</span>
            </div>
          )}

          {/* Login Form */}
          {tab === "login" && (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    {...loginForm.register("email")}
                    className="w-full h-10 rounded-xl bg-secondary/50 border border-input pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {loginForm.formState.errors.email && (
                  <p className="text-[10px] text-destructive mt-1">{loginForm.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    {...loginForm.register("password")}
                    className="w-full h-10 rounded-xl bg-secondary/50 border border-input pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {loginForm.formState.errors.password && (
                  <p className="text-[10px] text-destructive mt-1">{loginForm.formState.errors.password.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/95 active:scale-[0.98] transition-all disabled:opacity-50 mt-2"
              >
                {loading ? "Authenticating..." : "Sign In"}
              </button>

              <div className="text-center mt-6">
                <span className="text-xs text-muted-foreground">New to ShopSphere? </span>
                <button
                  type="button"
                  onClick={() => setTab("register")}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Create an account
                </button>
              </div>
            </form>
          )}

          {/* Register Form */}
          {tab === "register" && (
            <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Your Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="John Doe"
                    {...signupForm.register("name")}
                    className="w-full h-10 rounded-xl bg-secondary/50 border border-input pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {signupForm.formState.errors.name && (
                  <p className="text-[10px] text-destructive mt-1">{signupForm.formState.errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    {...signupForm.register("email")}
                    className="w-full h-10 rounded-xl bg-secondary/50 border border-input pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {signupForm.formState.errors.email && (
                  <p className="text-[10px] text-destructive mt-1">{signupForm.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    {...signupForm.register("password")}
                    className="w-full h-10 rounded-xl bg-secondary/50 border border-input pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {signupForm.formState.errors.password && (
                  <p className="text-[10px] text-destructive mt-1 leading-normal">{signupForm.formState.errors.password.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/95 active:scale-[0.98] transition-all disabled:opacity-50 mt-2"
              >
                {loading ? "Registering..." : "Sign Up"}
              </button>

              <div className="text-center mt-6">
                <span className="text-xs text-muted-foreground">Already have an account? </span>
                <button
                  type="button"
                  onClick={() => setTab("login")}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Sign In
                </button>
              </div>
            </form>
          )}

          {/* Verification Code Form */}
          {tab === "verify" && (
            <form onSubmit={verifyForm.handleSubmit(onVerifySubmit)} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Email Address</label>
                <input
                  type="email"
                  disabled
                  {...verifyForm.register("email")}
                  className="w-full h-10 rounded-xl bg-secondary/30 border border-input px-4 text-sm text-muted-foreground cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">6-Digit Code</label>
                <input
                  type="text"
                  placeholder="123456"
                  {...verifyForm.register("code")}
                  className="w-full h-10 rounded-xl bg-secondary/50 border border-input px-4 text-center tracking-widest font-mono text-lg focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  maxLength={6}
                />
                {verifyForm.formState.errors.code && (
                  <p className="text-[10px] text-destructive mt-1 text-center">{verifyForm.formState.errors.code.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/95 active:scale-[0.98] transition-all disabled:opacity-50 mt-2"
              >
                {loading ? "Confirming..." : "Verify Code"}
              </button>

              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setTab("login")}
                  className="text-xs text-muted-foreground hover:text-foreground hover:underline"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
