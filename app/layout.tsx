import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { ToastProviderWrapper } from "@/components/toast-provider";

export const metadata: Metadata = {
  title: "Sacco Management System",
  description: "Complete Sacco Management Solution",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ToastProviderWrapper>
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
          <Toaster />
        </ToastProviderWrapper>
      </body>
    </html>
  );
}
