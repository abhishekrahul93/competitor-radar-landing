import { useState, useEffect, useRef, useCallback } from "react";

/* ── palette ────────────────────────────────────────────────── */
const C = {
  bg: "#06060e",
  surface: "rgba(255,255,255,0.025)",
  surfaceHover: "rgba(255,255,255,0.045)",
  border: "rgba(255,255,255,0.06)",
  borderHover: "rgba(255,255,255,0.14)",
  text: "#9ca3b8",
  white: "#eef0f6",
  muted: "#525b72",
  indigo: "#818cf8",
  indigoBold: "#6366f1",
  cyan: "#22d3ee",
  emerald: "#34d399",
  rose: "#fb7185",
  amber: "#fbbf24",
};

/* ── scroll-reveal hook ─────────────────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, y = 32, style = {}, className = "" }) {
  const [ref, visible] = useReveal(0.12);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/* ── animated counter ───────────────────────────────────────── */
function Counter({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let f = 0;
        const iv = setInterval(() => {
          f++;
          const p = 1 - Math.pow(1 - f / 36, 3);
          setVal(Math.round(target * p));
          if (f >= 36) clearInterval(iv);
        }, 30);
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ── background effects ─────────────────────────────────────── */
function Atmosphere() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      {/* grain overlay */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.025, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat", backgroundSize: 180 }} />
      {/* orbs */}
      <div style={{ position: "absolute", top: "-18%", left: "-6%", width: 640, height: 640, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 65%)", animation: "drift1 22s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "-8%", right: "-8%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 65%)", animation: "drift2 28s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: "45%", right: "15%", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,113,133,0.04) 0%, transparent 65%)", animation: "drift3 19s ease-in-out infinite" }} />
      {/* top horizon line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.12), transparent)" }} />
    </div>
  );
}

/* ── main landing page ──────────────────────────────────────── */
export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navSolid = Math.min(scrollY / 180, 1);

  const features = [
    { icon: "🔍", title: "Multi-Page Scraping", desc: "Tracks homepage, pricing, careers, and docs. Catches every move across their entire web presence.", accent: C.indigo },
    { icon: "⚡", title: "Smart Change Detection", desc: "13 change types with significance scoring. Pricing changes at 95%, content updates at 45%. Signal, not noise.", accent: C.cyan },
    { icon: "🧠", title: "AI Strategic Briefs", desc: "GPT-4 analyzes every change and writes actionable briefs — what changed, why it matters, what to do next.", accent: C.emerald },
    { icon: "🔔", title: "Instant Email Alerts", desc: "Get notified the moment a competitor changes pricing, launches a product, or starts hiring a new team.", accent: C.rose },
    { icon: "⏰", title: "Auto-Scanning 24/7", desc: "Runs every 12 hours automatically. Wake up to fresh competitive intelligence in your inbox every morning.", accent: C.amber },
    { icon: "📊", title: "Intelligence Dashboard", desc: "Dark-mode dashboard showing all competitors, changes, AI briefs, and threat levels at a glance.", accent: C.indigo },
  ];

  const changeTypes = [
    { type: "Pricing Changed", sig: "95%", color: C.rose, example: "Pro plan: $19 → $29/mo" },
    { type: "New Jobs Posted", sig: "82%", color: C.amber, example: "4 ML Engineer roles added" },
    { type: "Messaging Shift", sig: "72%", color: C.cyan, example: '"AI Content" → "AI Agent"' },
    { type: "New Enterprise Tier", sig: "88%", color: C.emerald, example: "SOC 2 badge + custom pricing" },
  ];

  const handleSubmit = useCallback(() => {
    if (email.trim()) setSubmitted(true);
  }, [email]);

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${C.bg}; overflow-x: hidden; }
        ::selection { background: rgba(129,140,248,0.3); color: #fff; }
        a { color: inherit; text-decoration: none; }
        @keyframes drift1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(50px,-35px) scale(1.05); } }
        @keyframes drift2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-40px,25px) scale(0.95); } }
        @keyframes drift3 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(25px,40px); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        @keyframes scanline { 0% { top: -2px; } 100% { top: 100%; } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }

        .nav-link { color: ${C.muted}; font-size: 13px; font-weight: 500; transition: color 0.25s; position: relative; }
        .nav-link:hover { color: ${C.white}; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; right: 0; height: 1px; background: ${C.indigo}; transform: scaleX(0); transition: transform 0.25s ease; }
        .nav-link:hover::after { transform: scaleX(1); }

        .cta-primary { 
          position: relative; display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 32px; border-radius: 12px; border: none;
          background: linear-gradient(135deg, ${C.indigoBold}, #4f46e5);
          color: #fff; font-size: 15px; font-weight: 600; cursor: pointer;
          font-family: 'DM Sans', sans-serif; transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
          text-decoration: none; box-shadow: 0 0 0 0 rgba(99,102,241,0), 0 2px 8px rgba(0,0,0,0.3);
        }
        .cta-primary:hover { transform: translateY(-2px); box-shadow: 0 0 32px rgba(99,102,241,0.25), 0 8px 24px rgba(0,0,0,0.4); }
        .cta-primary:active { transform: translateY(0); }

        .cta-ghost {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 28px; border-radius: 12px;
          border: 1px solid ${C.border}; background: transparent;
          color: ${C.text}; font-size: 15px; font-weight: 500; cursor: pointer;
          font-family: 'DM Sans', sans-serif; transition: all 0.3s ease; text-decoration: none;
        }
        .cta-ghost:hover { border-color: ${C.borderHover}; color: ${C.white}; background: rgba(255,255,255,0.02); }

        .feat-card {
          background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 16px;
          padding: 28px; cursor: default; transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
        }
        .feat-card:hover { border-color: ${C.borderHover}; background: ${C.surfaceHover}; transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.2); }

        .step-card {
          display: flex; gap: 24px; padding: 28px; background: ${C.surface};
          border: 1px solid ${C.border}; border-radius: 16px;
          transition: all 0.35s ease;
        }
        .step-card:hover { border-color: ${C.borderHover}; background: ${C.surfaceHover}; }

        .sig-bar { height: 5px; border-radius: 3px; background: rgba(255,255,255,0.04); overflow: hidden; }
        .sig-fill { height: 100%; border-radius: 3px; transition: width 1.2s cubic-bezier(0.16,1,0.3,1); }

        .price-card {
          background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 18px;
          padding: 32px; position: relative; transition: all 0.35s ease;
        }
        .price-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.2); }
        .price-card.featured { background: rgba(99,102,241,0.04); border-color: rgba(99,102,241,0.25); }
        .price-card.featured:hover { border-color: rgba(99,102,241,0.4); box-shadow: 0 16px 48px rgba(99,102,241,0.1); }

        .input-field {
          flex: 1; padding: 14px 18px; border-radius: 12px;
          background: rgba(255,255,255,0.03); border: 1px solid ${C.border};
          color: ${C.white}; font-size: 14px; font-family: 'DM Sans', sans-serif;
          outline: none; transition: border-color 0.25s ease;
        }
        .input-field:focus { border-color: rgba(129,140,248,0.4); }
        .input-field::placeholder { color: ${C.muted}; }

        .mobile-menu-btn { display: none; background: none; border: none; color: ${C.white}; cursor: pointer; padding: 8px; }

        @media (max-width: 768px) {
          .mobile-menu-btn { display: block; }
          .nav-links-desktop { display: none !important; }
          .hero-h1 { font-size: 36px !important; letter-spacing: -1px !important; }
          .hero-sub { font-size: 16px !important; }
          .hero-ctas { flex-direction: column !important; align-items: stretch !important; }
          .hero-ctas a, .hero-ctas button { width: 100%; text-align: center; justify-content: center; }
          .hero-stats { gap: 24px !important; }
          .hero-stats > div { min-width: 0; }
          .grid-3 { grid-template-columns: 1fr !important; }
          .grid-2 { grid-template-columns: 1fr !important; }
          .section-h2 { font-size: 28px !important; }
          .step-card { flex-direction: column; gap: 16px; }
          .step-num { width: auto !important; }
          .dash-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
          .dash-grid-2 { grid-template-columns: 1fr !important; }
          .footer-inner { flex-direction: column; gap: 12px; text-align: center; }
          .cta-form { flex-direction: column !important; }
          .mobile-menu-overlay { display: flex !important; }
        }
      `}</style>

      <Atmosphere />

      {/* ── NAV ────────────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "14px 0",
        background: `rgba(6,6,14,${navSolid * 0.92})`,
        backdropFilter: navSolid > 0.1 ? "blur(24px) saturate(1.2)" : "none",
        borderBottom: `1px solid rgba(255,255,255,${navSolid * 0.06})`,
        transition: "all 0.35s ease",
      }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${C.indigoBold}, ${C.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, boxShadow: "0 2px 12px rgba(99,102,241,0.25)" }}>🎯</div>
            <span style={{ fontSize: 17, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white }}>Competitor<span style={{ color: C.indigo }}>Radar</span></span>
          </a>
          <div className="nav-links-desktop" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            <a href="#features" className="nav-link">Features</a>
            <a href="#how" className="nav-link">How It Works</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener" className="cta-primary" style={{ padding: "9px 22px", fontSize: 13, borderRadius: 9 }}>
              Launch App <span style={{ fontSize: 14 }}>→</span>
            </a>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={mobileMenu ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
        {/* Mobile menu */}
        {mobileMenu && (
          <div className="mobile-menu-overlay" style={{ display: "flex", flexDirection: "column", gap: 4, padding: "12px 24px 20px", background: "rgba(6,6,14,0.97)", borderTop: `1px solid ${C.border}` }}>
            {[["Features", "#features"], ["How It Works", "#how"], ["Pricing", "#pricing"]].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMobileMenu(false)}
                style={{ padding: "12px 0", fontSize: 15, color: C.text, fontWeight: 500, borderBottom: `1px solid ${C.border}` }}>{label}</a>
            ))}
            <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener" className="cta-primary"
              style={{ marginTop: 8, textAlign: "center", justifyContent: "center" }}>Launch App →</a>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section style={{ paddingTop: 160, paddingBottom: 100, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 24px" }}>
          <Reveal delay={0}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 30, background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.12)", marginBottom: 32 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.emerald, animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: C.indigo, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>LIVE — TRACK COMPETITORS NOW</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="hero-h1" style={{
              fontSize: 60, fontWeight: 800, fontFamily: "'Syne', sans-serif",
              color: C.white, lineHeight: 1.08, letterSpacing: -2.5, marginBottom: 22,
            }}>
              Know what competitors do{" "}
              <span style={{
                background: `linear-gradient(135deg, ${C.indigo}, ${C.cyan})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>before they announce it</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="hero-sub" style={{ fontSize: 18, color: C.text, lineHeight: 1.7, maxWidth: 540, margin: "0 auto 40px" }}>
              AI-powered competitive intelligence that scrapes competitor websites, detects changes, and writes strategic briefs — while you sleep.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="hero-ctas" style={{ display: "flex", justifyContent: "center", gap: 14, marginBottom: 56 }}>
              <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener" className="cta-primary">
                🚀 Get Started Free
              </a>
              <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener" className="cta-ghost">
                ▶ Try Demo
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="hero-stats" style={{ display: "flex", justifyContent: "center", gap: 56 }}>
              {[
                { n: 13, s: "", l: "Change Types" },
                { n: 12, s: "h", l: "Scan Interval" },
                { n: 4, s: "", l: "Pages / Competitor" },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 34, fontWeight: 700, color: C.white, fontFamily: "'JetBrains Mono', monospace" }}>
                    <Counter target={s.n} suffix={s.s} />
                  </div>
                  <div style={{ fontSize: 10, color: C.muted, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 6 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── DASHBOARD PREVIEW ──────────────────────────────────── */}
      <Reveal y={40}>
        <section style={{ padding: "0 24px 110px", position: "relative", zIndex: 1 }}>
          <div style={{
            maxWidth: 920, margin: "0 auto", borderRadius: 18,
            border: `1px solid ${C.border}`,
            background: "rgba(8,8,22,0.85)", padding: 3, position: "relative", overflow: "hidden",
            boxShadow: "0 24px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03) inset",
          }}>
            <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${C.indigo}, transparent)`, animation: "scanline 5s linear infinite", zIndex: 2, opacity: 0.25 }} />
            <div style={{ borderRadius: 15, overflow: "hidden", background: "#0a0a1e", padding: "22px 26px" }}>
              {/* browser chrome */}
              <div style={{ display: "flex", gap: 8, marginBottom: 18, alignItems: "center" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
                <span style={{ fontSize: 11, color: C.muted, marginLeft: 10, fontFamily: "'JetBrains Mono', monospace" }}>competitor-radar-frontend.vercel.app</span>
              </div>
              {/* stat cards */}
              <div className="dash-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 14 }}>
                {[
                  { l: "TRACKING", v: "4", c: C.indigo },
                  { l: "CHANGES", v: "9", c: C.rose },
                  { l: "AI BRIEFS", v: "5", c: C.emerald },
                  { l: "HIGH PRIORITY", v: "3", c: C.amber },
                ].map((s, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 10px", textAlign: "center" }}>
                    <div style={{ fontSize: 8, fontWeight: 700, color: C.muted, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>{s.l}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: s.c, fontFamily: "'Syne', sans-serif", marginTop: 2 }}>{s.v}</div>
                  </div>
                ))}
              </div>
              {/* two-col content */}
              <div className="dash-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.white, marginBottom: 12 }}>Recent Changes</div>
                  {changeTypes.map((c, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0", borderBottom: i < changeTypes.length - 1 ? `1px solid rgba(255,255,255,0.04)` : "none" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, color: "#cbd5e1", fontWeight: 500 }}>{c.example}</div>
                        <div style={{ fontSize: 9, color: C.muted, fontFamily: "'JetBrains Mono', monospace", marginTop: 1 }}>{c.type} · {c.sig}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.white, marginBottom: 12 }}>AI Brief Preview</div>
                  {[
                    { label: "WHAT CHANGED", color: C.indigo, text: "Writesonic raised Pro from $19 to $29/mo — a 53% increase..." },
                    { label: "WHY IT MATTERS", color: C.amber, text: "Opens a gap in the budget segment. Their churn will spike..." },
                    { label: "WHAT TO DO", color: C.emerald, text: 'Target "Writesonic alternative" in SEO immediately...' },
                  ].map((b, i) => (
                    <div key={i} style={{ marginBottom: i < 2 ? 10 : 0 }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: b.color, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>{b.label}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3, lineHeight: 1.55 }}>{b.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FEATURES ───────────────────────────────────────────── */}
      <section id="features" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.indigo, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 14 }}>FEATURES</div>
              <h2 className="section-h2" style={{ fontSize: 40, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white, letterSpacing: -1 }}>
                Everything you need to<br />outmaneuver competitors
              </h2>
            </div>
          </Reveal>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {features.map((f, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="feat-card" style={{ height: "100%" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `${f.accent}10`,
                    border: `1px solid ${f.accent}18`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, marginBottom: 16,
                  }}>{f.icon}</div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: C.white, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 13.5, color: C.text, lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────── */}
      <section id="how" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.cyan, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 14 }}>HOW IT WORKS</div>
              <h2 className="section-h2" style={{ fontSize: 40, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white, letterSpacing: -1 }}>
                Three steps to<br />competitive advantage
              </h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gap: 16 }}>
            {[
              { n: "01", title: "Add Your Competitors", desc: "Enter their website, pricing page, and careers page URLs. We track homepage, pricing, careers, docs — up to 4 pages per competitor.", time: "30 seconds" },
              { n: "02", title: "We Scan Automatically", desc: "Every 12 hours, our scraper visits every tracked page, extracts structured content, and compares it against the last snapshot with 13 detection algorithms.", time: "Automatic" },
              { n: "03", title: "Get AI Intelligence", desc: "When changes are detected, GPT-4 writes a strategic brief: What Changed, Why It Matters, What You Should Do, and Threat Level. Delivered to your inbox.", time: "Instant" },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="step-card">
                  <div className="step-num" style={{ fontSize: 40, fontWeight: 800, color: "rgba(129,140,248,0.12)", fontFamily: "'Syne', sans-serif", lineHeight: 1, flexShrink: 0, width: 60 }}>{s.n}</div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
                      <h3 style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: C.white }}>{s.title}</h3>
                      <span style={{ fontSize: 10, fontWeight: 600, color: C.cyan, background: "rgba(34,211,238,0.08)", padding: "3px 10px", borderRadius: 20, fontFamily: "'JetBrains Mono', monospace" }}>{s.time}</span>
                    </div>
                    <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7 }}>{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── DETECTION GRID ─────────────────────────────────────── */}
      <section style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.rose, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 14 }}>DETECTION</div>
              <h2 className="section-h2" style={{ fontSize: 40, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white, letterSpacing: -1 }}>Every signal, captured</h2>
              <p style={{ fontSize: 14, color: C.muted, marginTop: 12 }}>13 change types with significance scoring from 0% to 100%</p>
            </div>
          </Reveal>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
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
              <Reveal key={i} delay={i * 0.04}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, transition: "border-color 0.25s" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.white }}>{c.type}</div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>{c.cat}</div>
                  </div>
                  <div className="sig-bar" style={{ width: 110 }}>
                    <div className="sig-fill" style={{ width: `${c.sig}%`, background: c.sig >= 80 ? C.rose : c.sig >= 60 ? C.amber : C.emerald }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: c.sig >= 80 ? C.rose : c.sig >= 60 ? C.amber : C.emerald, fontFamily: "'JetBrains Mono', monospace", width: 34, textAlign: "right" }}>{c.sig}%</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ────────────────────────────────────────────── */}
      <section id="pricing" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.emerald, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", marginBottom: 14 }}>PRICING</div>
              <h2 className="section-h2" style={{ fontSize: 40, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white, letterSpacing: -1 }}>Simple, transparent pricing</h2>
            </div>
          </Reveal>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { name: "Starter", price: "Free", period: "forever", features: ["5 competitors", "Manual scans", "Basic change detection", "Dashboard access"], cta: "Start Free", highlight: false },
              { name: "Pro", price: "$29", period: "/month", features: ["25 competitors", "Auto-scan every 12h", "AI strategic briefs", "Email alerts", "Priority support"], cta: "Start Pro Trial", highlight: true },
              { name: "Team", price: "$79", period: "/month", features: ["Unlimited competitors", "Auto-scan every 6h", "AI briefs + weekly reports", "Slack integration", "API access", "Team dashboard"], cta: "Contact Us", highlight: false },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className={`price-card${p.highlight ? " featured" : ""}`}>
                  {p.highlight && (
                    <div style={{
                      position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)",
                      background: `linear-gradient(135deg, ${C.indigoBold}, #4f46e5)`,
                      color: "#fff", fontSize: 10, fontWeight: 700, padding: "4px 14px", borderRadius: 20, letterSpacing: 1,
                      boxShadow: "0 2px 12px rgba(99,102,241,0.3)",
                    }}>POPULAR</div>
                  )}
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.muted, marginBottom: 10 }}>{p.name}</div>
                  <div style={{ marginBottom: 24 }}>
                    <span style={{ fontSize: 46, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white }}>{p.price}</span>
                    <span style={{ fontSize: 14, color: C.muted, marginLeft: 2 }}>{p.period}</span>
                  </div>
                  <div style={{ marginBottom: 28 }}>
                    {p.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0", fontSize: 13.5, color: C.text }}>
                        <span style={{ color: C.emerald, fontSize: 13, flexShrink: 0 }}>✓</span> {f}
                      </div>
                    ))}
                  </div>
                  <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener"
                    className={p.highlight ? "cta-primary" : "cta-ghost"}
                    style={{ display: "block", textAlign: "center", width: "100%", justifyContent: "center", padding: "13px 0" }}>
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px 120px", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{
            maxWidth: 640, margin: "0 auto", textAlign: "center",
            padding: "56px 40px", borderRadius: 24,
            background: "rgba(99,102,241,0.03)", border: `1px solid rgba(99,102,241,0.1)`,
          }}>
            <h2 style={{ fontSize: 38, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: C.white, letterSpacing: -1, marginBottom: 16, lineHeight: 1.15 }}>
              Stop guessing.<br />Start knowing.
            </h2>
            <p style={{ fontSize: 15, color: C.text, marginBottom: 32, lineHeight: 1.7 }}>
              Join founders who wake up every morning knowing exactly what their competitors changed overnight.
            </p>
            {/* Primary CTAs */}
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
              <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener noreferrer" className="cta-primary">
                🚀 Get Started Free
              </a>
              <a href="https://competitor-radar-frontend.vercel.app" target="_blank" rel="noopener noreferrer" className="cta-ghost">
                ▶ Try Demo
              </a>
            </div>
            <p style={{ fontSize: 12, color: C.muted, marginBottom: 28 }}>No credit card required · Free to explore</p>
            {/* Email waitlist */}
            {!submitted ? (
              <div className="cta-form" style={{ display: "flex", gap: 10, maxWidth: 460, margin: "0 auto" }}>
                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@startup.com — stay updated"
                  className="input-field"
                  onKeyDown={e => { if (e.key === "Enter") handleSubmit(); }}
                />
                <button onClick={handleSubmit} className="cta-primary" style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
                  Notify Me <span>→</span>
                </button>
              </div>
            ) : (
              <div style={{ padding: "16px 24px", borderRadius: 12, background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.18)", color: C.emerald, fontSize: 15, fontWeight: 600 }}>
                ✓ You're in! Check your inbox for next steps.
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer style={{ padding: "28px 24px", borderTop: `1px solid ${C.border}`, position: "relative", zIndex: 1 }}>
        <div className="footer-inner" style={{ maxWidth: 1040, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 14 }}>🎯</span>
            <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "'Syne', sans-serif", color: C.muted }}>CompetitorRadar</span>
          </div>
          <div style={{ fontSize: 11, color: C.muted }}>Built by Abhishek R.</div>
        </div>
      </footer>
    </div>
  );
}
