import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PrecisionSQL – SQL Server Performance Engineering",
  description:
    "PrecisionSQL provides elite SQL Server performance tuning, troubleshooting, and migration consulting for mission-critical systems."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
