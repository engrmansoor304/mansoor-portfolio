import type { Metadata } from "next";
// @ts-ignore: CSS module import declarations are handled by Next.js
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import MouseFollowLight from "@/components/ui/MouseFollowLight";
import ScrollProgress from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  title: "Mansoor Ali | AI Engineer & Full-Stack Developer",
  description:
    "Personal portfolio of Mansoor Ali — AI Engineer, Machine Learning Engineer, Computer Vision Engineer, Frontend & App Developer. BS AI student at UMT Lahore.",
  keywords: [
    "Mansoor Ali", "AI Engineer", "Machine Learning", "Computer Vision",
    "Deep Learning", "Flutter Developer", "Next.js", "TensorFlow",
    "PyTorch", "UMT Lahore", "Portfolio",
  ],
  authors: [{ name: "Mansoor Ali" }],
  openGraph: {
    title: "Mansoor Ali | AI Engineer",
    description: "Futuristic AI Engineer Portfolio",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground antialiased overflow-x-hidden">
        <LenisProvider>
          <CustomCursor />
          <MouseFollowLight />
          <ScrollProgress />
          <main className="relative">{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}