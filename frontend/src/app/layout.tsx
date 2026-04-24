import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MSMP - Multi-tenant School Management Platform",
  description: "End-to-end school management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AuthProvider>
          <nav style={{ padding: '1rem', backgroundColor: '#333', color: 'white', display: 'flex', gap: '1.5rem' }}>
            <Link href="/" style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}>MSMP</Link>
            <Link href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
            <Link href="/schools" style={{ color: 'white', textDecoration: 'none' }}>Schools</Link>
            <Link href="/announcements" style={{ color: 'white', textDecoration: 'none' }}>Announcements</Link>
            <Link href="/users" style={{ color: 'white', textDecoration: 'none' }}>Users</Link>
          </nav>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}


