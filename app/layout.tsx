import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Tic Tac Toe | Next.js Game",
  description: "A sophisticated Tic Tac Toe game built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Play against a friend or challenge the AI with multiple difficulty levels.",
  keywords: ["tic tac toe", "game", "next.js", "react", "ai", "minimax"],
  authors: [{ name: "Next.js Tic Tac Toe" }],
  openGraph: {
    title: "Tic Tac Toe | Next.js Game",
    description: "A sophisticated Tic Tac Toe game with AI opponent and beautiful animations",
    type: "website",
  },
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
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-50 font-sans">
        {children}
      </body>
    </html>
  );
}
