import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ecru-two-45.vercel.app"),
  title: "Manan Patel — Software Engineer & Full-Stack Web Developer",
  description:
    "Full-stack web developer specializing in Node.js, React.js, Next.js and TypeScript — building scalable APIs and AI-powered web applications.",
  openGraph: {
    title: "Manan Patel — Software Engineer & Full-Stack Web Developer",
    description:
      "Full-stack web developer specializing in Node.js, React.js, Next.js and TypeScript — building scalable APIs and AI-powered web applications.",
    url: "https://portfolio-ecru-two-45.vercel.app",
    siteName: "Manan Patel — Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Manan Patel — Software Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manan Patel — Software Engineer & Full-Stack Web Developer",
    description:
      "Full-stack web developer specializing in Node.js, React.js, Next.js and TypeScript.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}