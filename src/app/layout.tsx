import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Creative Agency - Diseño Digital Innovador",
  description: "Agencia creativa especializada en diseño digital, branding y experiencias web excepcionales. Transformamos ideas en realidades digitales impactantes.",
  keywords: ["agencia creativa", "diseño web", "branding", "diseño digital", "experiencia de usuario", "desarrollo web"],
  authors: [{ name: "Creative Agency Team" }],
  openGraph: {
    title: "Creative Agency - Diseño Digital Innovador",
    description: "Transformamos ideas en realidades digitales impactantes",
    url: "https://creative-agency.com",
    siteName: "Creative Agency",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Agency - Diseño Digital Innovador",
    description: "Transformamos ideas en realidades digitales impactantes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
