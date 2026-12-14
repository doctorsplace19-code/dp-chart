import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WorkOccMed Examiner — FMCSA DOT Physical Platform",
  description: "Powered by WorkOccMed. Manage DOT physicals, MCSA-5875 forms, and FMCSA submissions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`min-h-full ${dmSans.className}`}>{children}</body>
    </html>
  );
}
