import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinnacle Legal Group | Trusted Legal Counsel",
  description: "Expert legal representation in corporate law, litigation, and estate planning. Serving clients with integrity since 1998.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased text-gray-900">{children}</body>
    </html>
  );
}
