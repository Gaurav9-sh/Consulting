import type { Metadata } from "next";
import { Suspense } from "react";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { NavigationProgress } from "@/components/common/NavigationProgress";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXTAUTH_URL || "https://solishospitality.com"
  ),
  title: {
    default: "Solis Hospitality | Restaurant & F&B Consulting Agency",
    template: "%s | Solis Hospitality",
  },
  description:
    "Full-stack hospitality and restaurant consulting to build, scale, and sustain high-margin QSRs, cafes, fine dining venues, and global food franchises.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Solis Hospitality",
    title: "Solis Hospitality | Restaurant & F&B Consulting Agency",
    description:
      "Building, scaling, and sustaining profitable food & beverage brands with culinary R&D, kitchen architecture, SOPs, and franchise modeling.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solis Hospitality | Restaurant & F&B Consulting Agency",
    description:
      "End-to-end restaurant consulting to build, scale, and sustain profitable food brands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('solis-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-white text-[#171717] antialiased transition-colors duration-200 dark:bg-[#0F0F0F] dark:text-[#F5F5F4]">
        <ThemeProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          {children}
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              style: {
                borderRadius: "10px",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
