"use client";
import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import BookingPage from "@/components/BookingPage";
import LandingPage from "@/components/LandingPage";

export type AppView = "landing" | "dashboard" | "booking";

export default function Home() {
  const [view, setView] = useState<AppView>("landing");
  const [bookingSuccess, setBookingSuccess] = useState<null | { name: string; account: string; bank: string; amount: number; service: string; date: string; time: string }>(null);

  return (
    <main>
      {view === "landing" && <LandingPage setView={setView} />}
      {view === "dashboard" && <Dashboard setView={setView} />}
      {view === "booking" && (
        <BookingPage
          setView={setView}
          onSuccess={(data) => {
            setBookingSuccess(data);
            setView("booking");
          }}
          bookingSuccess={bookingSuccess}
          clearSuccess={() => setBookingSuccess(null)}
        />
      )}
    </main>
  );
}
