"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authService, CognitoUserInfo } from "@/lib/auth";

interface AuthContextType {
  user: CognitoUserInfo | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<CognitoUserInfo>;
  signUp: (email: string, name: string, password: string) => Promise<unknown>;
  confirmSignUp: (email: string, code: string) => Promise<string>;
  signOut: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CognitoUserInfo | null>({
    userId: "mock-user-123",
    email: "demo@shopsphere.cloud",
    name: "Demo User",
    role: "Admin"
  });
  const [isLoading, setIsLoading] = useState(false);

  const refreshUser = async () => {
    setIsLoading(false);
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const signIn = async (email: string, password: string) => {
    const mockUser: CognitoUserInfo = {
      userId: "mock-user-123",
      email,
      name: "Demo User",
      role: "Admin"
    };
    setUser(mockUser);
    return mockUser;
  };

  const signUp = async (email: string, name: string, password: string) => {
    return Promise.resolve("mock-signup");
  };

  const confirmSignUp = async (email: string, code: string) => {
    return Promise.resolve("mock-confirm");
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signUp,
        confirmSignUp,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
