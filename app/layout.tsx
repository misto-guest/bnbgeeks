import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BNB Geeks - Boost Your Airbnb SEO & Get More Bookings",
  description: "Professional Airbnb SEO services to improve your search ranking, increase visibility, and boost bookings. Get your listing on page 1 with proven optimization strategies.",
  keywords: ["Airbnb SEO", "Airbnb ranking", "Airbnb optimization", "increase Airbnb bookings", "Airbnb listing optimization"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
