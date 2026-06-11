"use client";
import { useState } from "react";
import { AppView } from "@/app/page";
import { mockProvider, formatCurrency, statusColors, Booking, MONTHS } from "@/lib/data";

interface Props { setView: (v: AppView) => void; }

type Tab = "overview" | "bookings" | "calendar" | "services" | "settings";

export default function Dashboard({ setView }: Props) {
  const [tab, setTab] = useState<Tab>("overview");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const p = mockProvider;

  const totalRevenue = p.bookings.filter(b => b.amountPaid).reduce((a, b) => a + b.service.price, 0);
  const pending = p.bookings.filter(b => b.status === "pending").length;
  const confirmed = p.bookings.filter(b => b.status === "confirmed").length;
  const unpaid = p.bookings.filter(b => !b.amountPaid && b.status !== "cancelled").reduce((a, b) => a + b.service.price, 0);

  const navItems: { key: Tab; label: string; icon: string }[] = [
    { key: "overview", label: "Overview", icon: "⊞" },
    { key: "bookings", label: "Bookings", icon: "📋" },
    { key: "calendar", label: "Calendar", icon: "🗓" },
    { key: "services", label: "Services", icon: "✦" },
    { key: "settings", label: "Settings", icon: "⚙" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: "var(--white)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" }}>
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: 13 }}>B</span>
            </div>
            <span style={{ fontWeight: 800, fontSize: 15, color: "var(--ink)", letterSpacing: "-0.3px" }}>Booker</span>
          </div>
          {/* Provider mini card */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "white", flexShrink: 0 }}>{p.avatar}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name.split(" ")[0]}</div>
              <div style={{ fontSize: 10, color: "var(--ink-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title.split(" ").slice(0, 2).join(" ")}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {navItems.map(n => (
            <button key={n.key} onClick={() => setTab(n.key)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 9,
              padding: "9px 12px", borderRadius: 9, border: "none", cursor: "pointer",
              background: tab === n.key ? "var(--brand-pale)" : "none",
              color: tab === n.key ? "var(--brand)" : "var(--ink-mid)",
              fontSize: 13, fontWeight: tab === n.key ? 700 : 500,
              fontFamily: "Plus Jakarta Sans", marginBottom: 2, transition: "all 0.15s",
              textAlign: "left",
            }}
              onMouseOver={e => { if (tab !== n.key) (e.currentTarget as HTMLButtonElement).style.background = "var(--bg)"; }}
              onMouseOut={e => { if (tab !== n.key) (e.currentTarget as HTMLButtonElement).style.background = "none"; }}
            >
              <span style={{ fontSize: 14 }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>

        {/* Share link */}
        <div style={{ padding: "12px 10px 16px", borderTop: "1px solid var(--border)" }}>
          <button onClick={() => setView("booking")} style={{ width: "100%", background: "var(--brand)", border: "none", color: "white", padding: "9px 12px", borderRadius: 9, cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "Plus Jakarta Sans", display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
            🔗 View booking page
          </button>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-muted)", textAlign: "center", marginTop: 8 }}>booker.ng/{p.slug}</div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Top bar */}
        <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "0 28px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 }}>
          <h1 style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)", textTransform: "capitalize" }}>{tab}</h1>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>June 2025</span>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "white", cursor: "pointer" }}>{p.avatar}</div>
          </div>
        </div>

        <div style={{ padding: "28px" }}>

          {/* OVERVIEW */}
          {tab === "overview" && (
            <div className="fade-up">
              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
                {[
                  { label: "Total Revenue", value: formatCurrency(totalRevenue), sub: "Confirmed payments", accent: true, icon: "💰" },
                  { label: "Awaiting Payment", value: formatCurrency(unpaid), sub: `${p.bookings.filter(b => !b.amountPaid && b.status !== "cancelled").length} bookings unpaid`, accent: false, icon: "⏳" },
                  { label: "Confirmed", value: confirmed.toString(), sub: "Upcoming bookings", accent: false, icon: "✓" },
                  { label: "Pending Review", value: pending.toString(), sub: "Needs your attention", accent: false, icon: "🔔" },
                ].map(c => (
                  <div key={c.label} style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 14, padding: "18px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div className="mono" style={{ fontSize: 9, color: "var(--ink-muted)", letterSpacing: 0.5, textTransform: "uppercase" }}>{c.label}</div>
                      <span style={{ fontSize: 16 }}>{c.icon}</span>
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: c.accent ? "var(--brand)" : "var(--ink)", letterSpacing: "-0.5px", marginBottom: 3 }}>{c.value}</div>
                    <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{c.sub}</div>
                  </div>
                ))}
              </div>

              {/* Recent bookings */}
              <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>Recent bookings</div>
                  <button onClick={() => setTab("bookings")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "var(--brand)", fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>View all →</button>
                </div>
                {p.bookings.slice(0, 4).map((b, i) => (
                  <BookingRow key={b.id} booking={b} last={i === 3} onClick={() => setSelectedBooking(b)} />
                ))}
              </div>

              {/* Revenue by service */}
              <div style={{ marginTop: 16, background: "var(--white)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", marginBottom: 16 }}>Revenue by service</div>
                {p.services.map(s => {
                  const earned = p.bookings.filter(b => b.service.id === s.id && b.amountPaid).reduce((a, b) => a + b.service.price, 0);
                  const max = Math.max(...p.services.map(sv => p.bookings.filter(b => b.service.id === sv.id && b.amountPaid).reduce((a, b) => a + b.service.price, 0)));
                  const pct = max > 0 ? (earned / max) * 100 : 0;
                  return (
                    <div key={s.id} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 12, color: "var(--ink-mid)", fontWeight: 500 }}>{s.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: earned > 0 ? "var(--brand)" : "var(--ink-muted)" }}>{earned > 0 ? formatCurrency(earned) : "—"}</span>
                      </div>
                      <div style={{ height: 4, background: "rgba(0,0,0,0.05)", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, var(--brand-light), var(--brand))", borderRadius: 4, transition: "width 0.5s ease" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* BOOKINGS */}
          {tab === "bookings" && (
            <div className="fade-up">
              <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                {(["all", "pending", "confirmed", "completed", "cancelled"] as const).map(s => (
                  <button key={s} style={{
                    background: s === "all" ? "var(--brand)" : "var(--white)",
                    border: `1px solid ${s === "all" ? "transparent" : "var(--border)"}`,
                    color: s === "all" ? "white" : "var(--ink-mid)",
                    padding: "5px 13px", borderRadius: 100, cursor: "pointer",
                    fontSize: 12, fontWeight: 600, fontFamily: "Plus Jakarta Sans",
                    textTransform: "capitalize",
                  }}>{s === "all" ? `All (${p.bookings.length})` : s}</button>
                ))}
              </div>

              <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
                {p.bookings.map((b, i) => (
                  <BookingRow key={b.id} booking={b} last={i === p.bookings.length - 1} onClick={() => setSelectedBooking(b)} />
                ))}
              </div>
            </div>
          )}

          {/* CALENDAR */}
          {tab === "calendar" && (
            <div className="fade-up">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, color: "var(--ink)" }}>June 2025</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
                    {["S","M","T","W","T","F","S"].map((d, i) => (
                      <div key={i} className="mono" style={{ textAlign: "center", fontSize: 9, color: "var(--ink-muted)", padding: "3px 0" }}>{d}</div>
                    ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
                    {[null, null, null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].map((day, i) => {
                      if (!day) return <div key={i} />;
                      const hasBooking = p.bookings.some(b => b.date === `2025-06-${String(day).padStart(2, "0")}`);
                      return (
                        <div key={i} style={{ aspectRatio: "1", borderRadius: 7, background: hasBooking ? "var(--brand)" : "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: hasBooking ? 700 : 400, color: hasBooking ? "white" : "var(--ink)", cursor: hasBooking ? "pointer" : "default", border: day === 11 ? "2px solid var(--brand-light)" : "1px solid transparent" }}>
                          {day}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: "var(--ink)" }}>Upcoming bookings</div>
                  {p.bookings.filter(b => b.status !== "completed" && b.status !== "cancelled").map(b => (
                    <div key={b.id} onClick={() => setSelectedBooking(b)} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid var(--border)", cursor: "pointer" }}
                      onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.background = "var(--bg)"; }}
                      onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.background = "none"; }}
                    >
                      <div style={{ width: 36, minWidth: 36, background: "var(--brand-pale)", borderRadius: 9, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "5px 0" }}>
                        <div className="mono" style={{ fontSize: 9, color: "var(--brand)", letterSpacing: 0.5 }}>{MONTHS[parseInt(b.date.split("-")[1]) - 1].slice(0, 3).toUpperCase()}</div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: "var(--brand)", lineHeight: 1.1 }}>{b.date.split("-")[2]}</div>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", marginBottom: 2 }}>{b.clientName}</div>
                        <div style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 4 }}>{b.service.name} · {b.time}</div>
                        <div style={{ display: "flex", gap: 6 }}>
                          <StatusBadge status={b.status} />
                          {!b.amountPaid && <span style={{ fontSize: 9, background: "var(--amber-pale)", color: "var(--amber)", border: "1px solid rgba(193,123,42,0.2)", padding: "2px 7px", borderRadius: 20, fontFamily: "DM Mono, monospace" }}>UNPAID</span>}
                        </div>
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)", whiteSpace: "nowrap" }}>{formatCurrency(b.service.price)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SERVICES */}
          {tab === "services" && (
            <div className="fade-up">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 14, color: "var(--ink-muted)" }}>{p.services.length} services listed</div>
                <button style={{ background: "var(--brand)", border: "none", color: "white", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>+ Add service</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {p.services.map(s => (
                  <div key={s.id} style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 14, padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 5 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{s.name}</div>
                        <span className="mono" style={{ fontSize: 10, color: "var(--ink-muted)", background: "var(--bg)", border: "1px solid var(--border)", padding: "2px 8px", borderRadius: 20 }}>{s.duration >= 60 ? `${s.duration / 60}h` : `${s.duration}min`}</span>
                      </div>
                      <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>{s.description}</div>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: "var(--brand)" }}>{formatCurrency(s.price)}</div>
                      <button style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--ink-mid)", padding: "6px 12px", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {tab === "settings" && (
            <div className="fade-up" style={{ maxWidth: 560 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "Full name", value: p.name },
                  { label: "Professional title", value: p.title },
                  { label: "Location", value: p.location },
                  { label: "Booking link", value: `booker.ng/${p.slug}` },
                  { label: "Working hours", value: `${p.workingHours.start} — ${p.workingHours.end}` },
                ].map(f => (
                  <div key={f.label} style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ fontSize: 11, color: "var(--ink-muted)", fontWeight: 600, marginBottom: 5 }}>{f.label}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 14, color: "var(--ink)", fontWeight: 500 }}>{f.value}</span>
                      <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "var(--brand)", fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>Edit</button>
                    </div>
                  </div>
                ))}
                <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px" }}>
                  <div style={{ fontSize: 11, color: "var(--ink-muted)", fontWeight: 600, marginBottom: 10 }}>Working days</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d, i) => (
                      <div key={d} style={{ width: 36, height: 36, borderRadius: 9, background: p.workingDays.includes(i) ? "var(--brand)" : "var(--bg)", border: `1px solid ${p.workingDays.includes(i) ? "transparent" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: p.workingDays.includes(i) ? "white" : "var(--ink-muted)", cursor: "pointer" }}>{d.slice(0,1)}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Booking detail modal */}
      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
}

function BookingRow({ booking: b, last, onClick }: { booking: Booking; last: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 20px", borderBottom: last ? "none" : "1px solid var(--border)", cursor: "pointer", transition: "background 0.15s" }}
      onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.background = "var(--bg)"; }}
      onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.background = "none"; }}
    >
      <div style={{ width: 36, height: 36, borderRadius: 9, background: "var(--brand-pale)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "var(--brand)", flexShrink: 0 }}>
        {b.clientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", marginBottom: 2 }}>{b.clientName}</div>
        <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{b.service.name} · {b.date} · {b.time}</div>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
        <StatusBadge status={b.status} />
        {!b.amountPaid && b.status !== "cancelled" && (
          <span style={{ fontSize: 9, background: "var(--amber-pale)", color: "var(--amber)", border: "1px solid rgba(193,123,42,0.2)", padding: "2px 7px", borderRadius: 20, fontFamily: "DM Mono, monospace" }}>UNPAID</span>
        )}
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", minWidth: 80, textAlign: "right" }}>{formatCurrency(b.service.price)}</span>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Booking["status"] }) {
  const c = statusColors[status];
  return (
    <span style={{ fontSize: 9, background: c.bg, color: c.color, border: `1px solid ${c.border}`, padding: "2px 8px", borderRadius: 20, fontFamily: "DM Mono, monospace", letterSpacing: 0.5, textTransform: "uppercase", fontWeight: 600 }}>{status}</span>
  );
}

function BookingModal({ booking: b, onClose }: { booking: Booking; onClose: () => void }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(20,18,16,0.5)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
      onClick={onClose}>
      <div className="scale-in" style={{ background: "var(--white)", borderRadius: 22, border: "1px solid var(--border)", padding: 32, width: "100%", maxWidth: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", position: "relative" }}
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.05)", border: "none", width: 26, height: 26, borderRadius: "50%", cursor: "pointer", fontSize: 13, color: "var(--ink-mid)", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>

        {/* Client */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 22 }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "white" }}>
            {b.clientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "var(--ink)", marginBottom: 3, letterSpacing: "-0.3px" }}>{b.clientName}</div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <StatusBadge status={b.status} />
              {!b.amountPaid && <span style={{ fontSize: 9, background: "var(--amber-pale)", color: "var(--amber)", border: "1px solid rgba(193,123,42,0.2)", padding: "2px 7px", borderRadius: 20, fontFamily: "DM Mono, monospace" }}>UNPAID</span>}
            </div>
          </div>
        </div>

        {/* Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0, background: "var(--bg)", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", marginBottom: 16 }}>
          {[
            { label: "Service", value: b.service.name },
            { label: "Date", value: b.date },
            { label: "Time", value: b.time },
            { label: "Phone", value: b.clientPhone },
            { label: "Email", value: b.clientEmail },
            { label: "Amount", value: formatCurrency(b.service.price), accent: true },
          ].map((r, i) => (
            <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "11px 16px", borderBottom: i < 5 ? "1px solid var(--border)" : "none" }}>
              <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{r.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: (r as any).accent ? "var(--brand)" : "var(--ink)" }}>{r.value}</span>
            </div>
          ))}
        </div>

        {/* Payment account */}
        <div style={{ background: "var(--brand-pale)", border: "1px solid rgba(78,153,112,0.25)", borderRadius: 12, padding: "14px 16px", marginBottom: 16 }}>
          <div className="mono" style={{ fontSize: 9, color: "var(--brand)", letterSpacing: 1.5, marginBottom: 10, textTransform: "uppercase" }}>Client's unique payment account</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)", letterSpacing: 1 }}>{b.accountNumber}</div>
              <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>{b.bankName}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: b.amountPaid ? "var(--brand)" : "var(--amber)", fontWeight: 700 }}>{b.amountPaid ? "✓ Payment confirmed" : "⏳ Awaiting payment"}</div>
            </div>
          </div>
        </div>

        {b.notes && (
          <div style={{ padding: "12px 14px", background: "var(--bg)", borderRadius: 10, border: "1px solid var(--border)", marginBottom: 16 }}>
            <div style={{ fontSize: 10, color: "var(--ink-muted)", fontWeight: 600, marginBottom: 4 }}>CLIENT NOTES</div>
            <div style={{ fontSize: 13, color: "var(--ink-mid)", lineHeight: 1.6 }}>{b.notes}</div>
          </div>
        )}

        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ flex: 1, background: "var(--bg)", border: "1px solid var(--border)", color: "var(--ink-mid)", padding: "10px", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>Send reminder</button>
          {b.status === "pending" && (
            <button style={{ flex: 1, background: "var(--brand)", border: "none", color: "white", padding: "10px", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>Confirm booking</button>
          )}
          {b.status === "confirmed" && (
            <button style={{ flex: 1, background: "var(--brand)", border: "none", color: "white", padding: "10px", borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>Mark completed</button>
          )}
        </div>
      </div>
    </div>
  );
}
