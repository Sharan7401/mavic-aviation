import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mavic Aviation — Aerial Mapping, Hydrographic Surveying & Underwater Inspection",
  description:
    "Mavic Aviation delivers precision aerial mapping, high-resolution hydrographic surveys, underwater visual inspections, and Drone-as-a-Service (DaaS).",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Mavic Aviation — Aerial Mapping, Hydrographic Surveying & Underwater Inspection",
    description:
      "Mapping the Future, One Flight at a Time. Commercial aerial mapping, hydrographic surveying, and underwater inspection solutions.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FFFFFF] text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
