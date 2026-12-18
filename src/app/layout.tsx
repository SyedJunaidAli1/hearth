import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hearth — Five apps, one home",
  description: "Projects, Clients, Finance, Hiring and Sales in one design system.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Suspense fallback={<NavbarSkeleton />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">
          <Suspense fallback={null}>{children}</Suspense>
        </main>
      </body>
    </html>
  );
}

function NavbarSkeleton() {
  return (
    <nav className="sticky top-0 z-40 border-b border-background bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="p-4 flex items-center justify-between gap-4">
        <div className="h-8 w-24 rounded-lg bg-muted animate-pulse" />
        <div className="flex-1 h-10 rounded-lg bg-muted animate-pulse" />
        <div className="h-10 w-32 rounded-lg bg-muted animate-pulse" />
      </div>
    </nav>
  );
}
