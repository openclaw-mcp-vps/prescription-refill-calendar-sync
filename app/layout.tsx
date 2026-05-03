import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RxSync — Sync Prescription Refills with Your Calendar",
  description: "Automatically add prescription refill reminders to Google or Apple Calendar. Never miss a refill again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3b85b41b-4ab4-47f9-9def-f8885513562e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
