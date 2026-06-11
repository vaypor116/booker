"use client";
import { useState } from "react";
import { AppView } from "@/app/page";
import { mockProvider, formatCurrency, getMonthDays, MONTHS, DAYS, generateAccountNumber } from "@/lib/data";

interface Props {
  setView: (v: AppView) => void;
  onSuccess: (data: any) => void;
  bookingSuccess: any;
  clearSuccess: () => void;
}

const TIMES = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30"];

export default function BookingPage({ setView, onSuccess, bookingSuccess, clearSuccess }: Props) {
  const p = mockProvider;
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState(p.services[0]);
  const [step, setStep] = useState<"select" | "details" | "payment" | "success">(bookingSuccess ? "success" : "select");
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [accountNumber] = useState(generateAccountNumber());

  const days = getMonthDays(year, month);

  const isUnavailable = (day: number) => {
    const d = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dow = new Date(year, month, day).getDay();
    const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return isPast || !p.workingDays.includes(dow) || p.unavailableDates.includes(d);
  };

  const formatDate = (d: string) => {
    const dt = new Date(d + "T00:00:00");
    return dt.toLocaleDateString("en-NG", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  };

  if (step === "success" && bookingSuccess) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div className="scale-in" style={{ background: "var(--white)", borderRadius: 24, border: "1px solid var(--border)", padding: "44px 36px", maxWidth: 480, width: "100%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "var(--brand-pale)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 28 }}>✓</div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--ink)", marginBottom: 6, letterSpacing: "-0.3px" }}>Booking confirmed!</h2>
          <p style={{ fontSize: 14, color: "var(--ink-muted)", marginBottom: 28, lineHeight: 1.6 }}>Hi {bookingSuccess.name}, your booking with {p.name} is confirmed. Pay into the account below to secure your slot.</p>

          {/* Payment details */}
          <div style={{ background: "var(--brand-pale)", border: "1px solid rgba(78,153,112,0.25)", borderRadius: 16, padding: "22px 24px", marginBottom: 20, textAlign: "left" }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--brand)", letterSpacing: 1.5, marginBottom: 14, textTransform: "uppercase" }}>Your unique payment account</div>
            {[
              { label: "Account Number", value: bookingSuccess.account, big: true },
              { label: "Bank", value: bookingSuccess.bank },
              { label: "Account Name", value: p.name },
              { label: "Amount", value: formatCurrency(bookingSuccess.amount), accent: true },
              { label: "Reference", value: `BOOKER-${bookingSuccess.account.slice(-4)}` },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(78,153,112,0.12)" }}>
                <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{r.label}</span>
                <span style={{ fontSize: r.big ? 16 : 13, fontWeight: r.big ? 800 : 600, color: r.accent ? "var(--brand)" : "var(--ink)", fontFamily: r.big ? "DM Mono, monospace" : "inherit", letterSpacing: r.big ? 1 : 0 }}>{r.value}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { clearSuccess(); setStep("select"); }} style={{ flex: 1, background: "var(--bg)", border: "1px solid var(--border)", color: "var(--ink)", padding: "11px", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>Book another</button>
            <button onClick={() => setView("landing")} style={{ flex: 1, background: "var(--brand)", border: "none", color: "white", padding: "11px", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>Done</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Header */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => setView("landing")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-muted)", fontSize: 13, fontWeight: 500 }}>← Back</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "white", fontWeight: 800, fontSize: 11 }}>B</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>Booker</span>
        </div>
        <div style={{ width: 60 }} />
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 24, alignItems: "flex-start" }}>
        {/* Provider info */}
        <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, position: "sticky", top: 24 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "white", marginBottom: 14 }}>{p.avatar}</div>
          <h2 style={{ fontSize: 17, fontWeight: 800, color: "var(--ink)", marginBottom: 3, letterSpacing: "-0.3px" }}>{p.name}</h2>
          <div style={{ fontSize: 13, color: "var(--brand)", fontWeight: 600, marginBottom: 4 }}>{p.title}</div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 16 }}>📍 {p.location}</div>
          <p style={{ fontSize: 13, color: "var(--ink-mid)", lineHeight: 1.65, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid var(--border)" }}>{p.bio}</p>

          {/* Service selector */}
          <div className="mono" style={{ fontSize: 10, letterSpacing: 1.5, color: "var(--ink-muted)", textTransform: "uppercase", marginBottom: 12 }}>Select a service</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {p.services.map(s => (
              <button key={s.id} onClick={() => setSelectedService(s)} style={{
                background: selectedService.id === s.id ? "var(--brand-pale)" : "var(--bg)",
                border: `1.5px solid ${selectedService.id === s.id ? "rgba(78,153,112,0.35)" : "var(--border)"}`,
                borderRadius: 10, padding: "11px 13px", cursor: "pointer", textAlign: "left", transition: "all 0.15s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: selectedService.id === s.id ? "var(--brand)" : "var(--ink)" }}>{s.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: "var(--brand)", marginLeft: 8, whiteSpace: "nowrap" }}>{formatCurrency(s.price)}</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{s.duration >= 60 ? `${s.duration / 60}h` : `${s.duration}min`}</div>
              </button>
            ))}
          </div>

          {selectedDate && selectedTime && (
            <div style={{ marginTop: 20, padding: "14px 16px", background: "var(--brand)", borderRadius: 12 }}>
              <div className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", letterSpacing: 1, marginBottom: 6 }}>SELECTED SLOT</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 2 }}>{formatDate(selectedDate)}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>at {selectedTime}</div>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div>
          {step === "select" && (
            <div className="fade-up">
              {/* Calendar */}
              <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 20, padding: 24, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <button onClick={() => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); }} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 7, width: 32, height: 32, cursor: "pointer", fontSize: 14, color: "var(--ink-mid)" }}>‹</button>
                  <span style={{ fontWeight: 700, fontSize: 15, color: "var(--ink)" }}>{MONTHS[month]} {year}</span>
                  <button onClick={() => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); }} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 7, width: 32, height: 32, cursor: "pointer", fontSize: 14, color: "var(--ink-mid)" }}>›</button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
                  {DAYS.map(d => <div key={d} className="mono" style={{ textAlign: "center", fontSize: 10, color: "var(--ink-muted)", padding: "4px 0", letterSpacing: 0.5 }}>{d}</div>)}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
                  {days.map((day, i) => {
                    if (!day) return <div key={i} />;
                    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                    const unavail = isUnavailable(day);
                    const selected = selectedDate === dateStr;
                    return (
                      <button key={i} onClick={() => !unavail && setSelectedDate(dateStr)} disabled={unavail} style={{
                        aspectRatio: "1", borderRadius: 8, border: selected ? "2px solid var(--brand)" : "1px solid transparent",
                        background: selected ? "var(--brand)" : unavail ? "transparent" : "var(--bg)",
                        color: selected ? "white" : unavail ? "var(--ink-muted)" : "var(--ink)",
                        cursor: unavail ? "default" : "pointer", fontSize: 13, fontWeight: selected ? 700 : 500,
                        opacity: unavail ? 0.35 : 1, transition: "all 0.15s",
                        textDecoration: unavail && !selected ? "line-through" : "none",
                      }}
                        onMouseOver={e => { if (!unavail && !selected) (e.currentTarget as HTMLButtonElement).style.background = "var(--brand-pale)"; }}
                        onMouseOut={e => { if (!unavail && !selected) (e.currentTarget as HTMLButtonElement).style.background = "var(--bg)"; }}
                      >{day}</button>
                    );
                  })}
                </div>

                <div style={{ display: "flex", gap: 14, marginTop: 14, flexWrap: "wrap" }}>
                  {[{ color: "var(--brand)", label: "Selected" }, { color: "rgba(0,0,0,0.12)", label: "Unavailable" }, { color: "var(--brand-pale)", label: "Available" }].map(l => (
                    <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
                      <span style={{ fontSize: 11, color: "var(--ink-muted)" }}>{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Times */}
              {selectedDate && (
                <div className="fade-up" style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 20, padding: 24 }}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: 1.5, color: "var(--ink-muted)", textTransform: "uppercase", marginBottom: 14 }}>Available times</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(75px, 1fr))", gap: 8 }}>
                    {TIMES.map(t => (
                      <button key={t} onClick={() => setSelectedTime(t)} style={{
                        padding: "9px 0", borderRadius: 8, border: `1.5px solid ${selectedTime === t ? "var(--brand)" : "var(--border)"}`,
                        background: selectedTime === t ? "var(--brand)" : "var(--bg)",
                        color: selectedTime === t ? "white" : "var(--ink-mid)",
                        cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "Plus Jakarta Sans", transition: "all 0.15s",
                      }}>{t}</button>
                    ))}
                  </div>

                  {selectedTime && (
                    <button className="fade-up" onClick={() => setStep("details")} style={{ width: "100%", marginTop: 20, background: "var(--brand)", border: "none", color: "white", padding: "13px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>
                      Continue — {formatCurrency(selectedService.price)} →
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {step === "details" && (
            <div className="fade-up" style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 20, padding: 28 }}>
              <button onClick={() => setStep("select")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-muted)", fontSize: 13, marginBottom: 20, fontFamily: "Plus Jakarta Sans" }}>← Back</button>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "var(--ink)", marginBottom: 6, letterSpacing: "-0.3px" }}>Your details</h3>
              <p style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 24 }}>Tell us who you are so we can confirm your booking.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { key: "name", placeholder: "Full name", type: "text" },
                  { key: "email", placeholder: "Email address", type: "email" },
                  { key: "phone", placeholder: "Phone number", type: "tel" },
                ].map(f => (
                  <div key={f.key}>
                    <input value={(form as any)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} type={f.type} style={{ width: "100%", background: "var(--bg)", border: "1.5px solid var(--border)", borderRadius: 9, padding: "11px 14px", color: "var(--ink)", fontSize: 14, fontFamily: "Plus Jakarta Sans", outline: "none", transition: "border-color 0.2s" }}
                      onFocus={e => { (e.target as HTMLInputElement).style.borderColor = "var(--brand)"; }}
                      onBlur={e => { (e.target as HTMLInputElement).style.borderColor = "var(--border)"; }}
                    />
                  </div>
                ))}
                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any notes for the provider? (optional)" rows={3} style={{ width: "100%", background: "var(--bg)", border: "1.5px solid var(--border)", borderRadius: 9, padding: "11px 14px", color: "var(--ink)", fontSize: 14, fontFamily: "Plus Jakarta Sans", outline: "none", resize: "vertical" }}
                  onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = "var(--brand)"; }}
                  onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = "var(--border)"; }}
                />
              </div>

              {/* Summary */}
              <div style={{ marginTop: 20, padding: "16px", background: "var(--bg)", borderRadius: 12, border: "1px solid var(--border)" }}>
                {[
                  { label: "Service", value: selectedService.name },
                  { label: "Date", value: selectedDate ? formatDate(selectedDate) : "" },
                  { label: "Time", value: selectedTime || "" },
                  { label: "Amount", value: formatCurrency(selectedService.price), accent: true },
                ].map(r => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--border)" }}>
                    <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{r.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: (r as any).accent ? "var(--brand)" : "var(--ink)" }}>{r.value}</span>
                  </div>
                ))}
              </div>

              <button onClick={() => {
                if (form.name && form.email && form.phone) {
                  onSuccess({ name: form.name, account: accountNumber, bank: "Wema Bank", amount: selectedService.price, service: selectedService.name, date: selectedDate, time: selectedTime });
                  setStep("success");
                }
              }} style={{ width: "100%", marginTop: 16, background: "var(--brand)", border: "none", color: "white", padding: "13px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>
                Confirm booking →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
