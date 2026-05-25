import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetainIQ – Reduce Subscription Churn with Smart Retention Offers",
  description: "Detect cancellation attempts and present personalized retention offers like discounts, pauses, or downgrades. Reduce churn for SaaS and subscription businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2dba0249-5f3f-464f-8497-9c2e51bfb2e5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
