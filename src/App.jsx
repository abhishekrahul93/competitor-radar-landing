import { useState, useEffect, useRef } from "react";

const L = {
  bg: "#030308",
  surface: "rgba(255,255,255,0.02)",
  border: "rgba(255,255,255,0.05)",
  text: "#c8d0e0",
  white: "#f0f2f8",
  muted: "#5a6378",
  indigo: "#6366f1",
  cyan: "#22d3ee",
  emerald: "#34d399",
  rose: "#f43f5e",
  amber: "#fbbf24",
  glow: "rgba(99,102,241,0.08)",
};

function Counter({ target, suffix = "", prefix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let s = 0;
        const iv = setInterval(() => {
          s++;
          const p = 1 - Math.pow(1 - s / 40, 3);
          setVal(Math.round(target * p));
          if (s >= 40) clearInterval(iv);
        }, 35);
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{prefix}{val}{suffix}</span>;
}

function Orbs() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)", animation: "float1 20s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "-10%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,211,238,0.05) 0%, transparent 70%)", animation: "float2 25s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: "40%", right: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,63,94,0.04) 0%, transparent 70%)", animation: "float3 18s ease-in-out infinite" }} />
    </div>
  );
}

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navOpacity = Math.min(scrollY / 200, 0.95);

  const features = [
    { icon: "🔍", title: "Multi-Page Scraping", desc: "Tracks homepage, pricing, careers, and docs pages. Catches every move your competitors make across their entire web presence.", color: L.indigo },
    { icon: "⚡", title: "Smart Change Detection", desc: "13 types of changes detected with significance scoring. Pricing changes scored at 95%, content updates at 45%. No noise, only signal.", color: L.cyan },
    { icon: "🧠", title: "AI Strategic Briefs", desc: "GPT-4 analyzes every change and writes actionable intelligence briefs. What changed, why it matters, what you should do, and threat level.", color: L.emerald },
    { icon: "🔔", title: "Email Alerts", desc: "Get notified the moment a competitor changes their pricing, launches a new product, or starts hiring for a new team.", color: L.rose },
    { icon: "⏰", title: "Auto-Scanning", desc: "Runs every 12 hours automatically. No manual work. Wake up to fresh competitive intelligence in your inbox every morning.", color: L.amber },
    { icon: "📊", title: "Intelligence Dashboard", desc: "Beautiful dark-mode dashboard showing all competitors, changes, AI briefs, and threat levels at a glance. Built for speed.", color: L.indigo },
  ];

  const changeTypes = [
    { type: "Pricing Changed", sig: "95%", color: L.rose, example: "Pro plan: $19 → $29/mo" },
    { type: "New Jobs Posted", sig: "82%", color: L.amber, example: "4 ML Engineer roles added" },
    { type: "Messaging Shift", sig: "72%", color: L.cyan, example: "\"AI Content\" → \"AI Agent\"" },
    { type: "New Enterprise Tier", sig: "88%", color: L.emerald, example: "SOC 2 badge + custom pricing" },
  ];

  return (
    <div style={{ background: L.bg, color: L.text, fontFamily: "'Outfit', system-ui, sans-serif", minHeight: "100vh", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        @keyframes float1 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(60px,-40px); } }
        @keyframes float2 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-50px,30px); } }
        @keyframes float3 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(30px,50px); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        @keyframes scanline { 0% { top: -2px; } 100% { top: 100%; } }
        .fade-up { animation: fadeUp 0.8s ease-out forwards; opacity: 0; }
        .d1 { animation-delay: 0.1s; } .d2 { animation-delay: 0.2s; } .d3 { animation-delay: 0.3s; }
        .d4 { animation-delay: 0.4s; }
        .glow-btn { position: relative; overflow: hidden; }
        .glow-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(99,102,241,0.3); }
        .feature-card:hover { border-color: rgba(255,255,255,0.12); transform: translateY(-4px); }
        .feature-card { transition: all 0.3s ease; }
        a { color: ${L.indigo}; text-decoration: none; }
        ::selection { background: rgba(99,102,241,0.3); }
      `}</style>

      <Orbs />

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "14px 0",
        background: `rgba(3,3,8,${navOpacity})`,
        backdropFilter: navOpacity > 0.1 ? "blur(20px)" : "none",
        borderBottom: navOpacity > 0.3 ? `1px solid ${L.border}` : "1px solid transparent",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${L.indigo}, ${L.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🎯</div>
            <span style={{ fontSize: 16, fontWeight: 800, color: L.white }}>Competitor<span style={{ color: L.indigo }}>Radar</span></span>
          </div>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <a href="#features" style={{ fontSize: 13, color: L.muted, fontWeight: 500 }}>Features</a>
            <a href="#how" style={{ fontSize: 13, color: L.muted, fontWeight: 500 }}>How It Works</a>
            <a href="#pricing" style={{ fontSize: 13, color: L.muted, fontWeight: 500 }}>Pricing</a>
            <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener"
              style={{ padding: "8px 20px", borderRadius: 8, background: L.indigo, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "none" }}>
              Launch App →
            </a>
          </div>
        </div>
      </nav>

      <section style={{ paddingTop: 160, paddingBottom: 100, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
          <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 30, background: L.glow, border: `1px solid rgba(99,102,241,0.15)`, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: L.emerald, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: L.indigo, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5 }}>NOW LIVE ON PRODUCT HUNT</span>
          </div>

          <h1 className="fade-up d1" style={{ fontSize: 58, fontWeight: 900, color: L.white, lineHeight: 1.1, letterSpacing: -2, marginBottom: 20 }}>
            Know what your<br />competitors do<br />
            <span style={{ background: `linear-gradient(135deg, ${L.indigo}, ${L.cyan})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>before they announce it</span>
          </h1>

          <p className="fade-up d2" style={{ fontSize: 18, color: L.muted, lineHeight: 1.7, maxWidth: 560, margin: "0 auto 36px" }}>
            AI-powered competitive intelligence that scrapes competitor websites, detects changes, and writes strategic briefs while you sleep.
          </p>

          <div className="fade-up d3" style={{ display: "flex", justifyContent: "center", gap: 14, marginBottom: 48 }}>
            <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener" className="glow-btn"
              style={{ padding: "14px 32px", borderRadius: 10, background: `linear-gradient(135deg, ${L.indigo}, #4f46e5)`, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", textDecoration: "none", transition: "all 0.3s", position: "relative", zIndex: 1 }}>
              Start Free — Track 5 Competitors
            </a>
            <a href="#how" style={{ padding: "14px 28px", borderRadius: 10, border: `1px solid ${L.border}`, color: L.text, fontSize: 15, fontWeight: 500, cursor: "pointer", textDecoration: "none" }}>
              See How It Works
            </a>
          </div>

          <div className="fade-up d4" style={{ display: "flex", justifyContent: "center", gap: 48 }}>
            {[
              { n: 13, s: "", l: "Change Types Detected" },
              { n: 12, s: "h", l: "Auto-Scan Interval" },
              { n: 4, s: "", l: "Pages Per Competitor" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: L.white, fontFamily: "'JetBrains Mono', monospace" }}><Counter target={s.n} suffix={s.s} /></div>
                <div style={{ fontSize: 11, color: L.muted, fontWeight: 500, letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", borderRadius: 16, border: `1px solid ${L.border}`, background: "rgba(8,8,26,0.8)", padding: 3, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${L.indigo}, transparent)`, animation: "scanline 4s linear infinite", zIndex: 2, opacity: 0.3 }} />
          <div style={{ borderRadius: 14, overflow: "hidden", background: "#08081a", padding: "20px 24px" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
              <span style={{ fontSize: 11, color: L.muted, marginLeft: 8, fontFamily: "'JetBrains Mono', monospace" }}>competitor-radar-frontend.vercel.app</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
              {[
                { l: "TRACKING", v: "4", c: L.indigo },
                { l: "CHANGES", v: "9", c: L.rose },
                { l: "AI BRIEFS", v: "5", c: L.emerald },
                { l: "HIGH PRIORITY", v: "3", c: L.amber },
              ].map((s, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${L.border}`, borderRadius: 10, padding: "12px 8px", textAlign: "center" }}>
                  <div style={{ fontSize: 8, fontWeight: 700, color: L.muted, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>{s.l}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: s.c, marginTop: 2 }}>{s.v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${L.border}`, borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: L.white, marginBottom: 10 }}>Recent Changes</div>
                {changeTypes.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${L.border}` }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: "#cbd5e1" }}>{c.example}</div>
                      <div style={{ fontSize: 9, color: L.muted }}>{c.type} · {c.sig}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${L.border}`, borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: L.white, marginBottom: 10 }}>AI Brief Preview</div>
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 8, fontWeight: 700, color: L.indigo, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>WHAT CHANGED</div>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3, lineHeight: 1.5 }}>Writesonic raised Pro from $19 to $29/mo — a 53% increase...</div>
                </div>
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 8, fontWeight: 700, color: L.amber, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>WHY IT MATTERS</div>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3, lineHeight: 1.5 }}>Opens a gap in the budget segment. Their churn will spike...</div>
                </div>
                <div>
                  <div style={{ fontSize: 8, fontWeight: 700, color: L.emerald, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>WHAT TO DO</div>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3, lineHeight: 1.5 }}>Target "Writesonic alternative" in SEO immediately...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: L.indigo, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>FEATURES</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, color: L.white, letterSpacing: -1 }}>Everything you need to<br />outmaneuver competitors</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {features.map((f, i) => (
              <div key={i} className="feature-card" style={{ background: L.surface, border: `1px solid ${L.border}`, borderRadius: 14, padding: 24, cursor: "default" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${f.color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: L.white, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: L.muted, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: L.cyan, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>HOW IT WORKS</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, color: L.white, letterSpacing: -1 }}>Three steps to<br />competitive advantage</h2>
          </div>
          <div style={{ display: "grid", gap: 20 }}>
            {[
              { n: "01", title: "Add Your Competitors", desc: "Enter their website, pricing page, and careers page URLs. We track homepage, pricing, careers, docs — up to 4 pages per competitor.", time: "30 seconds" },
              { n: "02", title: "We Scan Automatically", desc: "Every 12 hours, our scraper visits every tracked page, extracts structured content, and compares it against the last snapshot using 13 change detection algorithms.", time: "Automatic" },
              { n: "03", title: "Get AI Intelligence Briefs", desc: "When changes are detected, GPT-4 analyzes the significance and writes a strategic brief: What Changed, Why It Matters, What You Should Do, and Threat Level. Delivered to your inbox.", time: "Instant" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 20, padding: 24, background: L.surface, border: `1px solid ${L.border}`, borderRadius: 14 }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: "rgba(99,102,241,0.15)", fontFamily: "'JetBrains Mono', monospace", lineHeight: 1, flexShrink: 0, width: 60 }}>{s.n}</div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: L.white }}>{s.title}</h3>
                    <span style={{ fontSize: 10, fontWeight: 600, color: L.cyan, background: "rgba(34,211,238,0.08)", padding: "2px 8px", borderRadius: 20, fontFamily: "'JetBrains Mono', monospace" }}>{s.time}</span>
                  </div>
                  <p style={{ fontSize: 14, color: L.muted, lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: L.rose, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>DETECTION</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, color: L.white, letterSpacing: -1 }}>Every signal, captured</h2>
            <p style={{ fontSize: 14, color: L.muted, marginTop: 10 }}>13 change types with significance scoring from 0% to 100%</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { type: "Pricing Change", sig: 95, cat: "pricing" },
              { type: "Plan Added", sig: 90, cat: "pricing" },
              { type: "Plan Removed", sig: 88, cat: "pricing" },
              { type: "New Departments", sig: 80, cat: "hiring" },
              { type: "Jobs Added", sig: 78, cat: "hiring" },
              { type: "Title Change", sig: 72, cat: "messaging" },
              { type: "CTA Change", sig: 68, cat: "conversion" },
              { type: "Headings Added", sig: 62, cat: "messaging" },
              { type: "Meta Description", sig: 52, cat: "seo" },
              { type: "Content Added", sig: 48, cat: "content" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: L.surface, border: `1px solid ${L.border}`, borderRadius: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: L.white }}>{c.type}</div>
                  <div style={{ fontSize: 10, color: L.muted, fontFamily: "'JetBrains Mono', monospace" }}>{c.cat}</div>
                </div>
                <div style={{ width: 100, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.05)" }}>
                  <div style={{ width: `${c.sig}%`, height: "100%", borderRadius: 2, background: c.sig >= 80 ? L.rose : c.sig >= 60 ? L.amber : L.emerald }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.sig >= 80 ? L.rose : c.sig >= 60 ? L.amber : L.emerald, fontFamily: "'JetBrains Mono', monospace", width: 32, textAlign: "right" }}>{c.sig}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: L.emerald, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>PRICING</div>
            <h2 style={{ fontSize: 38, fontWeight: 800, color: L.white, letterSpacing: -1 }}>Simple, transparent pricing</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { name: "Starter", price: "Free", period: "forever", features: ["5 competitors", "Manual scans", "Basic change detection", "Dashboard access"], cta: "Start Free", highlight: false },
              { name: "Pro", price: "$29", period: "/month", features: ["25 competitors", "Auto-scan every 12h", "AI strategic briefs", "Email alerts", "Priority support"], cta: "Start Pro Trial", highlight: true },
              { name: "Team", price: "$79", period: "/month", features: ["Unlimited competitors", "Auto-scan every 6h", "AI briefs + weekly reports", "Slack integration", "API access", "Team dashboard"], cta: "Contact Us", highlight: false },
            ].map((p, i) => (
              <div key={i} style={{
                background: p.highlight ? "rgba(99,102,241,0.05)" : L.surface,
                border: `1px solid ${p.highlight ? "rgba(99,102,241,0.3)" : L.border}`,
                borderRadius: 14, padding: 28, position: "relative",
              }}>
                {p.highlight && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: L.indigo, color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 12px", borderRadius: 20, letterSpacing: 1 }}>POPULAR</div>}
                <div style={{ fontSize: 14, fontWeight: 600, color: L.muted, marginBottom: 8 }}>{p.name}</div>
                <div style={{ marginBottom: 20 }}>
                  <span style={{ fontSize: 42, fontWeight: 900, color: L.white }}>{p.price}</span>
                  <span style={{ fontSize: 14, color: L.muted }}>{p.period}</span>
                </div>
                <div style={{ marginBottom: 24 }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", gap: 8, alignItems: "center", padding: "6px 0", fontSize: 13, color: L.text }}>
                      <span style={{ color: L.emerald, fontSize: 12 }}>✓</span> {f}
                    </div>
                  ))}
                </div>
                <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener"
                  style={{
                    display: "block", textAlign: "center", padding: "12px 0", borderRadius: 8,
                    background: p.highlight ? L.indigo : "transparent",
                    border: p.highlight ? "none" : `1px solid ${L.border}`,
                    color: p.highlight ? "#fff" : L.text,
                    fontSize: 14, fontWeight: 600, cursor: "pointer", textDecoration: "none",
                  }}>{p.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: L.white, letterSpacing: -1, marginBottom: 16 }}>Stop guessing.<br />Start knowing.</h2>
          <p style={{ fontSize: 15, color: L.muted, marginBottom: 32, lineHeight: 1.7 }}>Join founders who wake up every morning knowing exactly what their competitors changed overnight.</p>
          {!submitted ? (
            <div style={{ display: "flex", gap: 10, maxWidth: 440, margin: "0 auto" }}>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@startup.com"
                style={{ flex: 1, padding: "14px 18px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: `1px solid ${L.border}`, color: L.white, fontSize: 14, fontFamily: "'Outfit', sans-serif", outline: "none" }}
                onKeyDown={e => { if (e.key === "Enter" && email) setSubmitted(true); }} />
              <button onClick={() => email && setSubmitted(true)}
                style={{ padding: "14px 24px", borderRadius: 10, background: `linear-gradient(135deg, ${L.indigo}, #4f46e5)`, color: "#fff", fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'Outfit', sans-serif", whiteSpace: "nowrap" }}>
                Get Started →
              </button>
            </div>
          ) : (
            <div style={{ padding: "16px 24px", borderRadius: 10, background: "rgba(52,211,153,0.08)", border: `1px solid rgba(52,211,153,0.2)`, color: L.emerald, fontSize: 15, fontWeight: 600 }}>
              ✓ You're in! Check your inbox for next steps.
            </div>
          )}
        </div>
      </section>

      <footer style={{ padding: "30px 24px", borderTop: `1px solid ${L.border}`, position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 14 }}>🎯</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: L.muted }}>CompetitorRadar</span>
          </div>
          <div style={{ fontSize: 11, color: L.muted }}>Built by Abhishek R.</div>
        </div>
      </footer>
    </div>
  );
}