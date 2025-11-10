import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Jaguar van Paemel - Showjumper Stallion",
  description: "Jaguar van Paemel is a 2009 Zangersheide showjumper stallion competing at Grand Prix level with exceptional technique and style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; {new Date().getFullYear()} Jaguar van Paemel. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
