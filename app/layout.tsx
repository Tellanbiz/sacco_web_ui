import type React from "react";
import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ConditionalLayout } from "@/components/conditional-layout";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  weight: ["300", "400", "500", "600", "700"],
});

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
      <body className={`font-sans ${ibmPlexSans.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <ConditionalLayout>{children}</ConditionalLayout>
        </Suspense>
        <Toaster />
      </body>
    </html>
  );
}
