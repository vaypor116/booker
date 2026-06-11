export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Service {
  id: string;
  name: string;
  duration: number; // minutes
  price: number;
  description: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  service: Service;
  date: string;
  time: string;
  status: BookingStatus;
  accountNumber: string;
  bankName: string;
  amountPaid: boolean;
  createdAt: string;
  notes?: string;
}

export interface Provider {
  name: string;
  title: string;
  location: string;
  bio: string;
  avatar: string;
  slug: string;
  services: Service[];
  bookings: Booking[];
  unavailableDates: string[];
  workingHours: { start: string; end: string };
  workingDays: number[]; // 0=Sun, 1=Mon...
}

export const mockProvider: Provider = {
  name: "Rinji Richard John",
  title: "Commercial Photographer & Videographer",
  location: "Abuja, FCT",
  bio: "Professional photographer and videographer with 5+ years experience covering corporate events, brand films, product shoots and documentary content across Nigeria.",
  avatar: "RJ",
  slug: "rinji",
  workingDays: [1, 2, 3, 4, 5, 6],
  workingHours: { start: "09:00", end: "18:00" },
  unavailableDates: ["2025-06-18", "2025-06-25", "2025-07-02"],
  services: [
    { id: "s1", name: "Brand Photography Session", duration: 120, price: 85000, description: "Full brand shoot — products, team, workspace. Up to 30 edited images delivered." },
    { id: "s2", name: "Event Coverage", duration: 480, price: 150000, description: "Full day event coverage. Video highlights + photos. Perfect for corporate events and conferences." },
    { id: "s3", name: "Corporate Video", duration: 240, price: 200000, description: "2–3 minute brand film. Scripted, shot and edited. Delivered in 7 working days." },
    { id: "s4", name: "Headshot Session", duration: 60, price: 35000, description: "Professional headshots for executives and professionals. 5 edited images delivered same day." },
    { id: "s5", name: "Documentary Production", duration: 960, price: 450000, description: "Multi-day documentary production. Pre-production planning included. Full edit and colour grade." },
  ],
  bookings: [
    { id: "b1", clientName: "Amaka Okafor", clientEmail: "amaka@freshco.ng", clientPhone: "08031234567", service: { id: "s1", name: "Brand Photography Session", duration: 120, price: 85000, description: "" }, date: "2025-06-16", time: "10:00", status: "confirmed", accountNumber: "7712345601", bankName: "Wema Bank", amountPaid: true, createdAt: "2025-06-10", notes: "Product shoot for new skincare line" },
    { id: "b2", clientName: "Emeka Nwachukwu", clientEmail: "emeka@buildright.ng", clientPhone: "08097654321", service: { id: "s2", name: "Event Coverage", duration: 480, price: 150000, description: "" }, date: "2025-06-20", time: "08:00", status: "confirmed", accountNumber: "7712345602", bankName: "Wema Bank", amountPaid: false, createdAt: "2025-06-11", notes: "Annual company dinner" },
    { id: "b3", clientName: "Fatima Aliyu", clientEmail: "fatima@radiance.ng", clientPhone: "08154321098", service: { id: "s4", name: "Headshot Session", duration: 60, price: 35000, description: "" }, date: "2025-06-14", time: "14:00", status: "completed", accountNumber: "7712345603", bankName: "Wema Bank", amountPaid: true, createdAt: "2025-06-08" },
    { id: "b4", clientName: "Tunde Bello", clientEmail: "tunde@techbridge.ng", clientPhone: "08065432109", service: { id: "s3", name: "Corporate Video", duration: 240, price: 200000, description: "" }, date: "2025-06-25", time: "09:00", status: "pending", accountNumber: "7712345604", bankName: "Wema Bank", amountPaid: false, createdAt: "2025-06-12" },
    { id: "b5", clientName: "Ngozi Eze", clientEmail: "ngozi@luxehair.ng", clientPhone: "08178901234", service: { id: "s1", name: "Brand Photography Session", duration: 120, price: 85000, description: "" }, date: "2025-06-13", time: "11:00", status: "completed", accountNumber: "7712345605", bankName: "Wema Bank", amountPaid: true, createdAt: "2025-06-07" },
  ],
};

export const generateAccountNumber = () => {
  return "77" + Math.floor(10000000 + Math.random() * 90000000).toString();
};

export const formatCurrency = (amount: number) =>
  "₦" + amount.toLocaleString("en-NG");

export const getMonthDays = (year: number, month: number) => {
  const days = [];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  return days;
};

export const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export const statusColors: Record<BookingStatus, { bg: string; color: string; border: string }> = {
  pending: { bg: "var(--amber-pale)", color: "var(--amber)", border: "rgba(193,123,42,0.2)" },
  confirmed: { bg: "var(--brand-pale)", color: "var(--brand)", border: "rgba(78,153,112,0.25)" },
  completed: { bg: "rgba(0,0,0,0.04)", color: "var(--ink-mid)", border: "var(--border)" },
  cancelled: { bg: "var(--red-pale)", color: "var(--red)", border: "rgba(192,57,43,0.2)" },
};
