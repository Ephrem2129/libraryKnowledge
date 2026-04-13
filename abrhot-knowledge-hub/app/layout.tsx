import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "../lib/context/AppContext";

export const metadata: Metadata = {
  title: "Abrehot Knowledge Hub — AKH",
  description: "Knowledge Management System for Abrehot Public Library, Addis Ababa, Ethiopia",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
