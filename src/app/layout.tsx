import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/components/ReactQueryProvider";
import { Tv, Calendar, Home } from "lucide-react";
import Link from "next/link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Greek TV Streaming",
  description: "Live Greek TV streams with EPG",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <ReactQueryProvider>
          <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-80 transition-opacity">
                <Tv className="w-6 h-6" />
                <span>Greek TV</span>
              </Link>
              
              <nav className="flex items-center gap-6 text-sm font-medium">
                <Link href="/" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Home className="w-4 h-4" />
                  <span className="hidden sm:inline">Home</span>
                </Link>
                <Link href="/schedule" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">Schedule</span>
                </Link>
              </nav>
            </div>
          </header>
          
          <main className="flex-1">
            {children}
          </main>
          
          <footer className="border-t border-border py-6 mt-12 bg-card">
            <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
              <p>Data provided by public open-source iptv-org lists.</p>
            </div>
          </footer>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
