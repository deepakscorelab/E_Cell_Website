import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { DataProvider } from "@/context/dataContext";
import { SessionProvider } from "next-auth/react";
import AuthProvider from "@/context/AuthProvider";



// The site is served under /e-cell/ on iitrpr.ac.in, so the tab icon must use that prefix too
// (a plain "/favicon.ico" would point at the college's own site root).
const ICON_PREFIX = process.env.NODE_ENV === "production" ? "/e-cell" : "";

export const metadata: Metadata = {
  title: "E-Cell IIT Ropar",
  icons: {
    icon: [
      { url: `${ICON_PREFIX}/E-Summit-27/favicon.ico`, sizes: "any" },
      { url: `${ICON_PREFIX}/E-Summit-27/icon-512.png`, type: "image/png", sizes: "512x512" },
    ],
    apple: `${ICON_PREFIX}/E-Summit-27/apple-icon.png`,
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={` ${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <DataProvider>
              {children}
            </DataProvider>
            <Toaster expand={true} richColors closeButton={true} />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}






