"use client";
import { AppView } from "@/app/page";

interface Props { setView: (v: AppView) => void; }

export default function LandingPage({ setView }: Props) {
  const features = [
    { icon: "🔗", title: "Your booking link", desc: "Share one link anywhere — Instagram bio, WhatsApp, SMS. Clients book directly without calling you." },
    { icon: "🗓", title: "Smart calendar", desc: "Clients only see your real available days and times. No double bookings. No back-and-forth." },
    { icon: "🏦", title: "Unique account per booking", desc: "Every client gets their own virtual account number. Payments are matched automatically. No confusion." },
    { icon: "📊", title: "Revenue dashboard", desc: "See every naira you've earned. Who paid, who hasn't. Your real revenue — always verified." },
    { icon: "🧾", title: "Auto invoices", desc: "Professional invoice generated and sent to every client automatically. No more manual receipts." },
    { icon: "📱", title: "Works on any phone", desc: "Clients book from any device. No app to download. Just a link that works." },
  ];

  const steps = [
    { n: "01", title: "Create your profile", desc: "Add your services, prices and working hours in 5 minutes." },
    { n: "02", title: "Share your link", desc: "Post it on Instagram, WhatsApp, anywhere. One link does everything." },
    { n: "03", title: "Client books & pays", desc: "They pick a service, pick a date, get a unique account and pay directly." },
    { n: "04", title: "You get paid", desc: "Money confirmed instantly. Revenue tracked automatically. You focus on the work." },
  ];

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(249,248,246,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid var(--border)", padding: "0 28px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "white", fontWeight: 800, fontSize: 14 }}>B</span>
          </div>
          <span style={{ fontWeight: 800, fontSize: 16, color: "var(--ink)", letterSpacing: "-0.3px" }}>Booker</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setView("dashboard")} style={{ background: "none", border: "1px solid var(--border)", color: "var(--ink-mid)", padding: "7px 16px", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>Sign in</button>
          <button onClick={() => setView("dashboard")} style={{ background: "var(--brand)", border: "none", color: "white", padding: "7px 18px", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "Plus Jakarta Sans" }}>Get started free</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 28px 60px", textAlign: "center" }}>
        <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "var(--brand-pale)", border: "1px solid rgba(78,153,112,0.25)", borderRadius: 100, padding: "5px 14px", marginBottom: 28 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand-light)" }} />
          <span className="mono" style={{ fontSize: 11, color: "var(--brand)", letterSpacing: 0.5 }}>For Nigerian service providers</span>
        </div>

        <h1 className="fade-up d1 serif" style={{ fontSize: "clamp(38px, 6vw, 68px)", fontWeight: 400, lineHeight: 1.07, letterSpacing: "-2px", color: "var(--ink)", marginBottom: 22 }}>
          Get booked.<br />
          <em style={{ color: "var(--brand)" }}>Get paid.</em><br />
          Track everything.
        </h1>

        <p className="fade-up d2" style={{ fontSize: 17, color: "var(--ink-mid)", lineHeight: 1.7, maxWidth: 500, margin: "0 auto 40px", fontWeight: 400 }}>
          Share one link. Clients book your services, get a unique bank account, and pay directly. Every naira tracked. No more WhatsApp chaos.
        </p>

        <div className="fade-up d3" style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
          <button onClick={() => setView("dashboard")} style={{ background: "var(--brand)", border: "none", color: "white", padding: "14px 32px", borderRadius: 9, cursor: "pointer", fontSize: 15, fontWeight: 700, fontFamily: "Plus Jakarta Sans", transition: "all 0.2s" }}
            onMouseOver={e => { (e.target as HTMLButtonElement).style.background = "var(--brand-mid)"; (e.target as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
            onMouseOut={e => { (e.target as HTMLButtonElement).style.background = "var(--brand)"; (e.target as HTMLButtonElement).style.transform = "translateY(0)"; }}
          >Create your booking page →</button>
          <button onClick={() => setView("booking")} style={{ background: "var(--white)", border: "1px solid var(--border-mid)", color: "var(--ink)", padding: "13px 28px", borderRadius: 9, cursor: "pointer", fontSize: 15, fontWeight: 600, fontFamily: "Plus Jakarta Sans" }}>See a demo booking page</button>
        </div>

        <p className="fade-up d4" style={{ fontSize: 12, color: "var(--ink-muted)" }}>Free to start · No credit card · Works on any phone</p>

        {/* Mock booking link card */}
        <div className="fade-up d5" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "var(--white)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 16px", marginTop: 40 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--brand-light)" }} />
          <span className="mono" style={{ fontSize: 12, color: "var(--ink-mid)" }}>booker.ng/<strong style={{ color: "var(--brand)" }}>yourname</strong></span>
          <span style={{ fontSize: 11, background: "var(--brand-pale)", color: "var(--brand)", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Your link</span>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: "var(--white)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "80px 28px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: 2, color: "var(--brand-light)", textTransform: "uppercase", marginBottom: 10 }}>Everything you need</div>
            <h2 className="serif" style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 400, letterSpacing: "-0.8px", color: "var(--ink)" }}>Built for how you actually work.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
            {features.map((f, i) => (
              <div key={i} style={{ padding: "26px 24px", borderRadius: 14, border: "1px solid var(--border)", background: "var(--bg)", transition: "box-shadow 0.2s, transform 0.2s" }}
                onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 24px rgba(0,0,0,0.07)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)"; }}
                onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: 24, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.65 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "80px 28px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: 2, color: "var(--brand-light)", textTransform: "uppercase", marginBottom: 10 }}>How it works</div>
            <h2 className="serif" style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 400, letterSpacing: "-0.8px", color: "var(--ink)" }}>Up and running in minutes.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 0 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ padding: "24px 20px", position: "relative" }}>
                {i < steps.length - 1 && <div style={{ position: "absolute", top: 36, right: 0, width: "50%", height: 1, background: "var(--border)", display: "block" }} />}
                <div className="mono" style={{ fontSize: 11, color: "var(--brand-light)", marginBottom: 12, letterSpacing: 1 }}>{s.n}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--brand)", padding: "72px 28px", textAlign: "center" }}>
        <h2 className="serif" style={{ fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 400, color: "white", marginBottom: 14, letterSpacing: "-0.8px" }}>
          Your clients are waiting.
        </h2>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", marginBottom: 32, lineHeight: 1.6 }}>Stop losing bookings to WhatsApp confusion. Start today for free.</p>
        <button onClick={() => setView("dashboard")} style={{ background: "white", border: "none", color: "var(--brand)", padding: "14px 36px", borderRadius: 9, cursor: "pointer", fontSize: 15, fontWeight: 800, fontFamily: "Plus Jakarta Sans" }}>
          Create your booking page →
        </button>
      </section>

      {/* Footer */}
      <footer style={{ padding: "24px 28px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "white", fontWeight: 800, fontSize: 11 }}>B</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 13, color: "var(--ink)" }}>Booker</span>
        </div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>© 2025 Booker · A Realm Technology product</span>
      </footer>
    </div>
  );
}
