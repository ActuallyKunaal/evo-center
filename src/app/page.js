'use client';
import { useState, useEffect } from "react";

// ─── DATA ───
const PRODUCTS = [
  { id: 1, name: "Retatrutide", dose: "10mg", category: "GLP-1", retailPrice: 160, resellerPrice: 50, img: "💉", hot: true, stock: "In Stock" },
  { id: 2, name: "Retatrutide", dose: "20mg", category: "GLP-1", retailPrice: 220, resellerPrice: 70, img: "💉", hot: true, stock: "In Stock" },
  { id: 3, name: "Tirzepatide", dose: "10mg", category: "GLP-1", retailPrice: 140, resellerPrice: 48, img: "💉", hot: true, stock: "In Stock" },
  { id: 4, name: "Tirzepatide", dose: "30mg", category: "GLP-1", retailPrice: 220, resellerPrice: 75, img: "💉", hot: false, stock: "In Stock" },
  { id: 5, name: "Semaglutide", dose: "5mg", category: "GLP-1", retailPrice: 140, resellerPrice: 45, img: "💉", hot: false, stock: "In Stock" },
  { id: 6, name: "Semaglutide", dose: "10mg", category: "GLP-1", retailPrice: 160, resellerPrice: 50, img: "💉", hot: true, stock: "In Stock" },
  { id: 7, name: "BPC-157", dose: "10mg", category: "Recovery", retailPrice: 100, resellerPrice: 40, img: "🧬", hot: false, stock: "In Stock" },
  { id: 8, name: "TB-500", dose: "10mg", category: "Recovery", retailPrice: 100, resellerPrice: 40, img: "🧬", hot: false, stock: "In Stock" },
  { id: 9, name: "GHK-Cu", dose: "50mg", category: "Skin", retailPrice: 100, resellerPrice: 40, img: "✨", hot: false, stock: "In Stock" },
  { id: 10, name: "CJC-1295 + Ipamorelin", dose: "Blend", category: "Growth", retailPrice: 140, resellerPrice: 50, img: "⚡", hot: false, stock: "In Stock" },
  { id: 11, name: "NAD+", dose: "500mg", category: "Anti-Aging", retailPrice: 140, resellerPrice: 50, img: "🔬", hot: false, stock: "In Stock" },
  { id: 12, name: "Tesamorelin", dose: "5mg", category: "Growth", retailPrice: 120, resellerPrice: 45, img: "⚡", hot: false, stock: "In Stock" },
  { id: 13, name: "MOTS-C", dose: "10mg", category: "Metabolic", retailPrice: 100, resellerPrice: 40, img: "🔥", hot: false, stock: "In Stock" },
  { id: 14, name: "PT-141", dose: "10mg", category: "Other", retailPrice: 100, resellerPrice: 40, img: "💊", hot: false, stock: "In Stock" },
  { id: 15, name: "MK-677", dose: "25mg/mL", category: "SARMs", retailPrice: 140, resellerPrice: 50, img: "💪", hot: false, stock: "In Stock" },
  { id: 16, name: "Wolverine Stack", dose: "BPC+TB", category: "Stacks", retailPrice: 140, resellerPrice: 55, img: "🐺", hot: true, stock: "In Stock" },
  { id: 17, name: "Glow Stack", dose: "BPC+TB+GHK", category: "Stacks", retailPrice: 140, resellerPrice: 55, img: "✨", hot: false, stock: "In Stock" },
  { id: 18, name: "Klow Stack", dose: "BPC+TB+GHK+KPV", category: "Stacks", retailPrice: 150, resellerPrice: 60, img: "🌟", hot: false, stock: "In Stock" },
];

const CATEGORIES = ["All", "GLP-1", "Recovery", "Stacks", "Skin", "Growth", "Anti-Aging", "Metabolic", "SARMs", "Other"];
const GOLD = "#c9a227";
const GOLD_LIGHT = "#e4c85c";
const GOLD_DIM = "#8b7020";

// ─── SMS DEMO ───
const SMSDemo = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);

  const botReply = (text, delay = 1200) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { from: "bot", text }]);
    }, delay);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg = input.trim();
    setMessages(prev => [...prev, { from: "user", text: msg }]);
    setInput("");

    if (step === 0) {
      botReply("Got it! Here's your order:\n\n5× Retatrutide 10mg — $250.00\n\nReply YES to confirm, ADD to keep shopping, or CANCEL.");
      setStep(1);
    } else if (step === 1 && msg.toLowerCase().includes("yes")) {
      botReply("✅ Order #EVO-1847 confirmed!\n\n💳 Pay here → pay.evocenter.com/1847\n\nShips same day once paid. Thanks! 🙏", 1500);
      setStep(2);
    } else if (step === 1 && msg.toLowerCase().includes("add")) {
      botReply("No problem! Text the next item + quantity.\nExample: \"3 BPC-157\" or \"2 Wolverine Stack\"");
      setStep(0);
    } else if (step === 2) {
      botReply("Your order #EVO-1847 is confirmed! Text NEW to start a fresh order.");
    } else {
      botReply("Hmm, didn't catch that. Try:\n\"5 RT 10mg\"\n\"3 BPC-157\"\n\"2 Wolverine Stack\"", 800);
    }
  };

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        from: "bot",
        text: "Hey! 👋 Welcome to EVO Center.\n\nText your order like:\n\"5 RT 10mg\"\n\"3 BPC-157\"\n\"2 Wolverine Stack\"\n\nTry it below ↓"
      }]);
    }
  }, []);

  return (
    <div style={{ background: "#0d0c0a", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(201,162,39,0.08)" }}>
      <div style={{
        background: "rgba(201,162,39,0.06)", padding: "12px 16px",
        borderBottom: "1px solid rgba(201,162,39,0.08)",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DIM})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, fontWeight: 800, color: "#000",
        }}>EVO</div>
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>EVO Center</div>
          <div style={{ color: GOLD_DIM, fontSize: 11 }}>SMS Orders</div>
        </div>
      </div>
      <div style={{ padding: 16, minHeight: 240, maxHeight: 300, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start", marginBottom: 10 }}>
            <div style={{
              maxWidth: "80%", padding: "10px 14px", borderRadius: 14,
              background: m.from === "user" ? `rgba(201,162,39,0.15)` : "rgba(255,255,255,0.06)",
              border: `1px solid ${m.from === "user" ? "rgba(201,162,39,0.25)" : "rgba(255,255,255,0.08)"}`,
              color: m.from === "user" ? GOLD_LIGHT : "#bbb",
              fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-line",
            }}>{m.text}</div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", marginBottom: 10 }}>
            <div style={{ padding: "10px 18px", borderRadius: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "#555", fontSize: 13 }}>
              typing...
            </div>
          </div>
        )}
      </div>
      <div style={{ padding: "10px 12px", borderTop: "1px solid rgba(201,162,39,0.08)", display: "flex", gap: 8 }}>
        <input type="text" value={input} onChange={e => setInput(e.target.value)}
          placeholder={step === 0 ? 'Try: "5 RT 10mg"' : step === 1 ? "YES, ADD, or CANCEL" : "NEW for another order"}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          style={{ flex: 1, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 10, padding: "10px 14px", color: "#fff", fontSize: 13, outline: "none" }}
        />
        <button onClick={sendMessage} style={{
          background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DIM})`,
          border: "none", borderRadius: 10, padding: "10px 16px", color: "#000", fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>Send</button>
      </div>
    </div>
  );
};

// ─── AUTH ───
const AuthScreen = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inp = {
    width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.5)",
    border: "1px solid rgba(201,162,39,0.12)", borderRadius: 10,
    padding: "13px 16px", color: "#fff", fontSize: 14, outline: "none",
  };
  const lbl = { display: "block", color: GOLD_DIM, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 8 };

  const handleLogin = () => {
    setLoading(true); setError("");
    setTimeout(() => {
      setLoading(false);
      if (email.toLowerCase().includes("wholesale") || email.toLowerCase().includes("reseller")) onLogin("reseller");
      else if (email && password) onLogin("retail");
      else setError("Invalid email or password");
    }, 800);
  };

  const handleRegister = () => {
    if (!name || !email || !password || !phone) { setError("All fields required"); return; }
    setLoading(true); setError("");
    setTimeout(() => { setLoading(false); setMode("pending"); }, 1000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at 30% 0%, rgba(201,162,39,0.06) 0%, transparent 50%), linear-gradient(175deg, #000 0%, #070707 40%, #0a0908 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Outfit', 'DM Sans', -apple-system, sans-serif", padding: 20,
    }}>
      <div style={{ width: "100%", maxWidth: 440, textAlign: "center" }}>
        {/* Logo */}
        <div style={{ marginBottom: 32 }}>
          <span style={{ fontSize: 52, fontWeight: 900, letterSpacing: "6px", background: `linear-gradient(160deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EVO</span>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "6px", color: GOLD_DIM, marginTop: -2 }}>CENTER</div>
          <div style={{ width: 60, height: 1, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "14px auto 0" }} />
        </div>

        {mode !== "sms" && mode !== "pending" && (
          <button onClick={() => setMode("sms")} style={{
            background: "rgba(201,162,39,0.06)", border: `1px solid rgba(201,162,39,0.12)`,
            borderRadius: 12, padding: "10px 20px", color: GOLD_DIM, fontSize: 13,
            cursor: "pointer", marginBottom: 20, display: "inline-flex", alignItems: "center", gap: 8,
          }}>📱 See how SMS ordering works</button>
        )}

        {/* LOGIN */}
        {mode === "login" && (
          <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 18, padding: 32, textAlign: "left" }}>
            <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px", textAlign: "center" }}>Sign In</h2>
            <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 24px", textAlign: "center" }}>Access your EVO Center account</p>
            {error && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 16 }}>{error}</div>}
            <div style={{ marginBottom: 16 }}><label style={lbl}>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" style={inp} /></div>
            <div style={{ marginBottom: 22 }}><label style={lbl}>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={inp} /></div>
            <button onClick={handleLogin} disabled={loading} style={{ width: "100%", background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <div style={{ marginTop: 18, textAlign: "center" }}>
              <span style={{ color: "#5a5549", fontSize: 13 }}>New? </span>
              <button onClick={() => { setMode("register"); setError(""); }} style={{ background: "none", border: "none", color: GOLD, fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "underline" }}>Create Account</button>
            </div>
            <p style={{ color: "#2a2620", fontSize: 11, marginTop: 14, textAlign: "center" }}>Demo: "wholesale@" for reseller view, anything else for retail</p>
          </div>
        )}

        {/* REGISTER */}
        {mode === "register" && (
          <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 18, padding: 32, textAlign: "left" }}>
            <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px", textAlign: "center" }}>Create Account</h2>
            <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 24px", textAlign: "center" }}>Request access to EVO Center</p>
            {error && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 16 }}>{error}</div>}
            <div style={{ marginBottom: 14 }}><label style={lbl}>Full Name</label><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Smith" style={inp} /></div>
            <div style={{ marginBottom: 14 }}><label style={lbl}>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" style={inp} /></div>
            <div style={{ marginBottom: 14 }}><label style={lbl}>Phone</label><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(555) 123-4567" style={inp} /></div>
            <div style={{ marginBottom: 22 }}><label style={lbl}>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 8 characters" style={inp} /></div>
            <button onClick={handleRegister} disabled={loading} style={{ width: "100%", background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
              {loading ? "Submitting..." : "Request Access"}
            </button>
            <div style={{ marginTop: 18, textAlign: "center" }}>
              <span style={{ color: "#5a5549", fontSize: 13 }}>Have an account? </span>
              <button onClick={() => { setMode("login"); setError(""); }} style={{ background: "none", border: "none", color: GOLD, fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "underline" }}>Sign In</button>
            </div>
          </div>
        )}

        {/* PENDING */}
        {mode === "pending" && (
          <div style={{ background: "rgba(201,162,39,0.04)", border: "1px solid rgba(201,162,39,0.12)", borderRadius: 18, padding: 36, textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>⏳</div>
            <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 8px" }}>Pending Approval</h2>
            <p style={{ color: "#6b6355", fontSize: 14, margin: "0 0 24px", lineHeight: 1.6 }}>
              Your account is under review. Once approved you'll be assigned your pricing tier and notified by email.
            </p>
            <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: 20, textAlign: "left" }}>
              <div style={{ fontSize: 12, color: GOLD_DIM, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>What happens next</div>
              {["Owner reviews your application", "You're assigned Wholesale or Retail pricing", "Login credentials activated via email", "Start ordering online or via SMS"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: i < 3 ? 12 : 0 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 6, flexShrink: 0, background: `rgba(201,162,39,0.1)`, border: `1px solid rgba(201,162,39,0.2)`, display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, fontSize: 11, fontWeight: 700 }}>{i + 1}</div>
                  <span style={{ color: "#999", fontSize: 13 }}>{t}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setMode("login")} style={{ marginTop: 22, background: "rgba(201,162,39,0.08)", border: `1px solid rgba(201,162,39,0.15)`, borderRadius: 10, padding: "10px 22px", color: GOLD_DIM, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>← Back to Sign In</button>
          </div>
        )}

        {/* SMS DEMO */}
        {mode === "sms" && (
          <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 18, padding: 28, textAlign: "left" }}>
            <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px", textAlign: "center" }}>📱 SMS Ordering</h2>
            <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 20px", textAlign: "center" }}>Text your orders — no app needed</p>
            <SMSDemo />
            <div style={{ marginTop: 20, padding: 16, background: "rgba(0,0,0,0.3)", borderRadius: 12 }}>
              <div style={{ color: "#8b8070", fontSize: 13, lineHeight: 1.6 }}>
                Text the <span style={{ color: GOLD }}>EVO Center number</span>, we confirm your order and send a payment link. Once paid, same-day shipping.
              </div>
              <div style={{ color: "#4a4438", fontSize: 12, marginTop: 8 }}>Requires an approved account.</div>
            </div>
            <button onClick={() => setMode("login")} style={{ width: "100%", marginTop: 16, background: "rgba(201,162,39,0.08)", border: `1px solid rgba(201,162,39,0.15)`, borderRadius: 10, padding: "11px", color: GOLD_DIM, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>← Back to Sign In</button>
          </div>
        )}

        <div style={{ marginTop: 40, color: "#201e1a", fontSize: 11, letterSpacing: "1px" }}>EVO CENTER · Research Use Only</div>
      </div>
    </div>
  );
};

// ─── CHECKOUT ───
const CheckoutModal = ({ cart, getPrice, onClose, onComplete }) => {
  const [step, setStep] = useState("review");
  const [shipping, setShipping] = useState({ name: "", address: "", city: "", state: "", zip: "" });

  const items = Object.entries(cart).map(([id, qty]) => {
    const p = PRODUCTS.find(p => p.id === parseInt(id));
    return p ? { ...p, qty, total: getPrice(p) * qty } : null;
  }).filter(Boolean);
  const total = items.reduce((s, i) => s + i.total, 0);

  const inp = { width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: 13, outline: "none" };
  const lbl = { display: "block", color: GOLD_DIM, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', 'DM Sans', -apple-system, sans-serif", padding: 20 }}>
      <div style={{ background: "#0a0908", border: `1px solid rgba(201,162,39,0.12)`, borderRadius: 22, padding: 30, width: "100%", maxWidth: 480, maxHeight: "90vh", overflow: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ color: "#fff", fontSize: 18, fontWeight: 700, margin: 0 }}>
            {step === "review" ? "Review Order" : step === "shipping" ? "Shipping Info" : step === "payment" ? "Payment" : "Confirmed!"}
          </h2>
          {step !== "confirmed" && <button onClick={onClose} style={{ background: "rgba(201,162,39,0.08)", border: `1px solid rgba(201,162,39,0.15)`, borderRadius: 8, padding: "5px 12px", color: GOLD_DIM, cursor: "pointer", fontSize: 13 }}>✕</button>}
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
          {["review", "shipping", "payment", "confirmed"].map((s, i) => (
            <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: ["review", "shipping", "payment", "confirmed"].indexOf(step) >= i ? GOLD : "rgba(255,255,255,0.06)", transition: "background 0.3s" }} />
          ))}
        </div>

        {step === "review" && (<>
          {items.map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(201,162,39,0.05)" }}>
              <div><div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{item.name} {item.dose}</div><div style={{ color: "#5a5549", fontSize: 12 }}>Qty: {item.qty} × ${getPrice(item)}</div></div>
              <div style={{ color: GOLD, fontSize: 15, fontWeight: 700 }}>${item.total}</div>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, paddingTop: 14, borderTop: `1px solid rgba(201,162,39,0.1)` }}>
            <span style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>Total</span>
            <span style={{ color: GOLD_LIGHT, fontSize: 22, fontWeight: 800 }}>${total.toLocaleString()}</span>
          </div>
          <button onClick={() => setStep("shipping")} style={{ width: "100%", marginTop: 18, background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Continue →</button>
        </>)}

        {step === "shipping" && (<>
          {[{ k: "name", l: "Full Name", p: "John Smith" }, { k: "address", l: "Address", p: "123 Main St" }, { k: "city", l: "City", p: "Los Angeles" }].map(f => (
            <div key={f.k} style={{ marginBottom: 14 }}><label style={lbl}>{f.l}</label><input value={shipping[f.k]} onChange={e => setShipping(prev => ({ ...prev, [f.k]: e.target.value }))} placeholder={f.p} style={inp} /></div>
          ))}
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}><label style={lbl}>State</label><input value={shipping.state} onChange={e => setShipping(prev => ({ ...prev, state: e.target.value }))} placeholder="CA" style={inp} /></div>
            <div style={{ flex: 1 }}><label style={lbl}>ZIP</label><input value={shipping.zip} onChange={e => setShipping(prev => ({ ...prev, zip: e.target.value }))} placeholder="90001" style={inp} /></div>
          </div>
          <button onClick={() => setStep("payment")} style={{ width: "100%", marginTop: 22, background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Continue →</button>
          <button onClick={() => setStep("review")} style={{ width: "100%", marginTop: 6, background: "none", border: "none", color: "#5a5549", fontSize: 13, cursor: "pointer", padding: 8 }}>← Back</button>
        </>)}

        {step === "payment" && (<>
          <div style={{ background: "rgba(201,162,39,0.04)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 12, padding: 18, marginBottom: 18 }}>
            {items.map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#8b8070", marginBottom: 5 }}>
                <span>{item.qty}× {item.name}</span><span style={{ color: GOLD }}>${item.total}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(201,162,39,0.08)", fontWeight: 700 }}>
              <span style={{ color: "#fff" }}>Total</span><span style={{ color: GOLD_LIGHT, fontSize: 18 }}>${total.toLocaleString()}</span>
            </div>
          </div>
          <div style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.12)", borderRadius: 12, padding: 16, textAlign: "center", marginBottom: 18 }}>
            <div style={{ color: "#60a5fa", fontSize: 14, fontWeight: 600 }}>Secure Checkout via Stripe</div>
            <div style={{ color: "#4b6b9a", fontSize: 12, marginTop: 2 }}>Redirects to secure payment page</div>
          </div>
          <button onClick={() => setStep("confirmed")} style={{ width: "100%", background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Pay ${total.toLocaleString()} →</button>
          <button onClick={() => setStep("shipping")} style={{ width: "100%", marginTop: 6, background: "none", border: "none", color: "#5a5549", fontSize: 13, cursor: "pointer", padding: 8 }}>← Back</button>
        </>)}

        {step === "confirmed" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>✅</div>
            <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 6px" }}>Order Confirmed!</h3>
            <p style={{ color: GOLD, fontSize: 15, margin: "0 0 20px", fontWeight: 600 }}>Order #EVO-{Math.floor(1000 + Math.random() * 9000)}</p>
            <div style={{ background: "rgba(201,162,39,0.04)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 12, padding: 16, textAlign: "left", marginBottom: 20 }}>
              {items.map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#8b8070", marginBottom: 5 }}>
                  <span>{item.qty}× {item.name}</span><span style={{ color: GOLD }}>${item.total}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(201,162,39,0.08)", color: "#fff", fontWeight: 700 }}>
                <span>Paid</span><span style={{ color: GOLD_LIGHT }}>${total.toLocaleString()}</span>
              </div>
            </div>
            <p style={{ color: "#5a5549", fontSize: 13, marginBottom: 18 }}>Confirmation email sent · Same-day shipping before 2 PM</p>
            <button onClick={() => { onComplete(); onClose(); }} style={{ width: "100%", background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Continue Shopping</button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── STOREFRONT ───
const Storefront = ({ tier, onLogout }) => {
  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const isReseller = tier === "reseller";
  const filtered = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
  const getPrice = (p) => isReseller ? p.resellerPrice : p.retailPrice;

  const addToCart = (id) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart(prev => { const n = { ...prev }; if (n[id] > 1) n[id]--; else delete n[id]; return n; });

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === parseInt(id));
    return sum + (p ? getPrice(p) * qty : 0);
  }, 0);

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% -20%, rgba(201,162,39,0.04) 0%, transparent 60%), linear-gradient(175deg, #000 0%, #070707 40%, #0a0908 100%)", fontFamily: "'Outfit', 'DM Sans', -apple-system, sans-serif", color: "#fff" }}>
      {showCheckout && <CheckoutModal cart={cart} getPrice={getPrice} onClose={() => setShowCheckout(false)} onComplete={() => setCart({})} />}

      {/* Nav */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(20px)", borderBottom: `1px solid rgba(201,162,39,0.08)`, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
            <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: "3px", background: `linear-gradient(160deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EVO</span>
            <span style={{ fontSize: 7, fontWeight: 600, letterSpacing: "3.5px", color: GOLD_DIM, marginTop: -1 }}>CENTER</span>
          </div>
          <div style={{ width: 1, height: 28, background: `rgba(201,162,39,0.15)`, margin: "0 4px" }} />
          <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", padding: "4px 12px", borderRadius: 6, background: isReseller ? `rgba(201,162,39,0.1)` : "rgba(255,255,255,0.06)", color: isReseller ? GOLD : "#888", border: `1px solid ${isReseller ? `rgba(201,162,39,0.2)` : "rgba(255,255,255,0.08)"}` }}>
            {isReseller ? "Wholesale" : "Retail"}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setShowCart(!showCart)} style={{ background: cartCount > 0 ? `rgba(201,162,39,0.1)` : "rgba(255,255,255,0.04)", border: `1px solid ${cartCount > 0 ? `rgba(201,162,39,0.25)` : "rgba(255,255,255,0.06)"}`, borderRadius: 10, padding: "8px 14px", color: cartCount > 0 ? GOLD : "#5a5549", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            🛒 {cartCount > 0 && `${cartCount} · $${cartTotal.toLocaleString()}`}
          </button>
          <button onClick={onLogout} style={{ background: "none", border: "none", color: "#3d3830", fontSize: 12, cursor: "pointer" }}>Sign Out</button>
        </div>
      </div>

      {/* Hero */}
      <div style={{ padding: "40px 20px 0", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ background: `linear-gradient(145deg, rgba(201,162,39,0.06), rgba(201,162,39,0.02))`, border: `1px solid rgba(201,162,39,0.1)`, borderRadius: 22, padding: "34px 32px", position: "relative", overflow: "hidden" }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 8px" }}>{isReseller ? "Wholesale Catalog" : "Research Peptides"}</h1>
          <p style={{ color: "#6b6355", fontSize: 14, margin: 0, lineHeight: 1.6 }}>{isReseller ? "Exclusive wholesale pricing · COA-verified · Same-day fulfillment" : "Third-party tested · COA included · Research use only"}</p>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "20px 20px 0", maxWidth: 1100, margin: "0 auto", display: "flex", gap: 7, flexWrap: "wrap" }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} style={{ background: activeCategory === cat ? `rgba(201,162,39,0.12)` : "rgba(255,255,255,0.02)", border: `1px solid ${activeCategory === cat ? `rgba(201,162,39,0.25)` : "rgba(255,255,255,0.05)"}`, borderRadius: 10, padding: "7px 16px", color: activeCategory === cat ? GOLD : "#5a5549", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Products */}
      <div style={{ padding: "18px 20px", maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 12 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: "rgba(201,162,39,0.02)", border: `1px solid rgba(201,162,39,0.06)`, borderRadius: 16, padding: 22, position: "relative" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = `rgba(201,162,39,0.15)`}
            onMouseLeave={e => e.currentTarget.style.borderColor = `rgba(201,162,39,0.06)`}>
            {p.hot && <div style={{ position: "absolute", top: 12, right: 12, background: `rgba(201,162,39,0.12)`, border: `1px solid rgba(201,162,39,0.25)`, borderRadius: 6, padding: "3px 8px", color: GOLD, fontSize: 9, fontWeight: 700, textTransform: "uppercase" }}>🔥 Popular</div>}
            <div style={{ fontSize: 32, marginBottom: 12 }}>{p.img}</div>
            <div style={{ fontSize: 10, color: GOLD_DIM, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 4 }}>{p.category} · {p.dose}</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>{p.name}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: GOLD_LIGHT, marginBottom: 14 }}>${getPrice(p)}</div>
            <div style={{ fontSize: 11, color: "#4a7a4a", marginBottom: 14 }}>● {p.stock}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {cart[p.id] ? (<>
                <button onClick={() => removeFromCart(p.id)} style={{ width: 34, height: 34, background: "rgba(255,255,255,0.04)", border: `1px solid rgba(201,162,39,0.1)`, borderRadius: 8, color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                <span style={{ fontSize: 15, fontWeight: 700, minWidth: 24, textAlign: "center" }}>{cart[p.id]}</span>
                <button onClick={() => addToCart(p.id)} style={{ width: 34, height: 34, background: `rgba(201,162,39,0.12)`, border: `1px solid rgba(201,162,39,0.25)`, borderRadius: 8, color: GOLD, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
              </>) : (
                <button onClick={() => addToCart(p.id)} style={{ flex: 1, background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 10, padding: "10px", color: "#000", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Add to Cart</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Float Cart */}
      {showCart && cartCount > 0 && (
        <div style={{ position: "fixed", bottom: 20, right: 20, left: 20, maxWidth: 400, marginLeft: "auto", background: "#0a0908", border: `1px solid rgba(201,162,39,0.15)`, borderRadius: 20, padding: 24, zIndex: 200, boxShadow: `0 20px 60px rgba(0,0,0,0.6)` }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 14px" }}>Cart</h3>
          {Object.entries(cart).map(([id, qty]) => {
            const p = PRODUCTS.find(p => p.id === parseInt(id));
            if (!p) return null;
            return <div key={id} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid rgba(201,162,39,0.05)`, fontSize: 13 }}>
              <span style={{ color: "#8b8070" }}>{p.name} {p.dose} × {qty}</span>
              <span style={{ color: GOLD, fontWeight: 700 }}>${(getPrice(p) * qty).toLocaleString()}</span>
            </div>;
          })}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 14, borderTop: `1px solid rgba(201,162,39,0.12)` }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>Total</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: GOLD_LIGHT }}>${cartTotal.toLocaleString()}</span>
          </div>
          <button onClick={() => { setShowCheckout(true); setShowCart(false); }} style={{ width: "100%", marginTop: 14, background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "14px", color: "#000", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Checkout →</button>
        </div>
      )}

      {/* Footer */}
      <div style={{ padding: "40px 20px", textAlign: "center", borderTop: `1px solid rgba(201,162,39,0.05)`, marginTop: 36 }}>
        <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: "3px", background: `linear-gradient(160deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EVO</span>
          <span style={{ fontSize: 7, letterSpacing: "3px", color: GOLD_DIM, fontWeight: 600 }}>CENTER</span>
        </div>
        <p style={{ color: "#2a2620", fontSize: 11, lineHeight: 1.6, maxWidth: 500, margin: "0 auto" }}>All products for research use only. Not for human consumption. Third-party COA available. Not evaluated by the FDA.</p>
        <p style={{ color: "#1a1815", fontSize: 11, marginTop: 8 }}>© 2026 EVO Center</p>
      </div>
    </div>
  );
};

function App() {
  const [view, setView] = useState("auth");
  const [tier, setTier] = useState(null);
  if (view === "auth") return <AuthScreen onLogin={(t) => { setTier(t); setView("store"); }} />;
  return <Storefront tier={tier} onLogout={() => { setView("auth"); setTier(null); }} />;
}

export default App;
