import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Background from "@/components/Background";
import CursorGlow from "@/components/CursorGlow";

export const metadata: Metadata = {
  title: "Ankur Sharma | Developer Portfolio",
  description:
    "Cinematic futuristic developer portfolio of Ankur Sharma — Software Engineer, Web Developer, ML Enthusiast."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {/* Animated background */}
          <Background />

          {/* Cursor reactive glow */}
          <CursorGlow />

          {/* Navigation */}
          <Navbar />

          {/* Page Content */}
          <main className="relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
