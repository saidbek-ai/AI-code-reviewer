import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./global.css"

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans", // This creates a CSS variable called --font-sans
});

// Optional: Configure a monospace font for code blocks
const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "CodeReview AI — Powered by Gemini",
  description:
    "Instant AI-powered code reviews using Google Gemini and the Vercel AI SDK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontMono.variable} ${fontSans.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-background antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
