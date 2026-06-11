import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Booker — Professional booking for African service providers",
  description: "Share your link. Get booked. Get paid. Every client gets a unique account. Every naira is tracked.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
