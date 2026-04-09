'use client';
import { useState } from "react";

const GOLD = "#c9a227";
const GOLD_LIGHT = "#e4c85c";
const GOLD_DIM = "#8b7020";

// ─── MOCK DATA ───
const MOCK_REQUESTS = [
  { id: 1, name: "Marcus Rivera", email: "marcus@email.com", phone: "(909) 555-1234", date: "Apr 9", status: "pending" },
  { id: 2, name: "Sarah Kim", email: "sarah@medspa.com", phone: "(714) 555-8821", date: "Apr 8", status: "pending" },
  { id: 3, name: "David Chen", email: "david@clinic.com", phone: "(626) 555-3390", date: "Apr 7", status: "pending" },
  { id: 4, name: "Lisa Park", email: "lisa@wellness.co", phone: "(951) 555-7712", date: "Apr 5", status: "approved", tier: "wholesale" },
  { id: 5, name: "James Wilson", email: "james@email.com", phone: "(310) 555-4456", date: "Apr 4", status: "approved", tier: "retail" },
];

const MOCK_CUSTOMERS = [
  { id: 1, name: "Lisa Park", email: "lisa@wellness.co", phone: "(951) 555-7712", tier: "wholesale", orders: 12, spent: 4820, lastOrder: "Apr 8" },
  { id: 2, name: "James Wilson", email: "james@email.com", phone: "(310) 555-4456", tier: "retail", orders: 3, spent: 420, lastOrder: "Apr 6" },
  { id: 3, name: "Tony Reyes", email: "tony@fitness.com", phone: "(562) 555-9981", tier: "wholesale", orders: 28, spent: 11200, lastOrder: "Apr 9" },
  { id: 4, name: "Amanda Foster", email: "amanda@email.com", phone: "(818) 555-2234", tier: "retail", orders: 7, spent: 980, lastOrder: "Apr 3" },
  { id: 5, name: "Mike Tran", email: "mike@bodyshop.io", phone: "(657) 555-6678", tier: "wholesale", orders: 45, spent: 22500, lastOrder: "Apr 9" },
  { id: 6, name: "Rachel Adams", email: "rachel@spa.com", phone: "(949) 555-3321", tier: "wholesale", orders: 19, spent: 7600, lastOrder: "Apr 7" },
  { id: 7, name: "Carlos Mendez", email: "carlos@gym.net", phone: "(323) 555-8844", tier: "retail", orders: 5, spent: 640, lastOrder: "Apr 2" },
  { id: 8, name: "Nina Patel", email: "nina@health.com", phone: "(213) 555-1199", tier: "wholesale", orders: 33, spent: 16500, lastOrder: "Apr 8" },
];

const MOCK_ORDERS = [
  { id: "EVO-2041", customer: "Mike Tran", tier: "wholesale", items: [{ name: "Retatrutide 10mg", qty: 20, price: 50 }, { name: "Tirzepatide 10mg", qty: 10, price: 48 }], total: 1480, status: "shipped", date: "Apr 9", time: "11:42 AM", method: "web" },
  { id: "EVO-2040", customer: "Tony Reyes", tier: "wholesale", items: [{ name: "Retatrutide 10mg", qty: 15, price: 50 }, { name: "BPC-157 10mg", qty: 5, price: 40 }], total: 950, status: "paid", date: "Apr 9", time: "10:18 AM", method: "sms" },
  { id: "EVO-2039", customer: "Nina Patel", tier: "wholesale", items: [{ name: "Wolverine Stack", qty: 8, price: 55 }, { name: "Semaglutide 10mg", qty: 10, price: 50 }], total: 940, status: "paid", date: "Apr 9", time: "9:05 AM", method: "web" },
  { id: "EVO-2038", customer: "Lisa Park", tier: "wholesale", items: [{ name: "GHK-Cu 50mg", qty: 10, price: 40 }, { name: "Glow Stack", qty: 5, price: 55 }], total: 675, status: "shipped", date: "Apr 8", time: "3:22 PM", method: "sms" },
  { id: "EVO-2037", customer: "James Wilson", tier: "retail", items: [{ name: "Retatrutide 10mg", qty: 2, price: 160 }], total: 320, status: "shipped", date: "Apr 8", time: "1:15 PM", method: "web" },
  { id: "EVO-2036", customer: "Amanda Foster", tier: "retail", items: [{ name: "BPC-157 10mg", qty: 1, price: 100 }, { name: "NAD+ 500mg", qty: 1, price: 140 }], total: 240, status: "delivered", date: "Apr 7", time: "11:30 AM", method: "web" },
  { id: "EVO-2035", customer: "Rachel Adams", tier: "wholesale", items: [{ name: "Klow Stack", qty: 12, price: 60 }], total: 720, status: "delivered", date: "Apr 7", time: "9:48 AM", method: "sms" },
  { id: "EVO-2034", customer: "Mike Tran", tier: "wholesale", items: [{ name: "Retatrutide 20mg", qty: 25, price: 70 }], total: 1750, status: "delivered", date: "Apr 6", time: "2:11 PM", method: "web" },
];

// ─── LOGIN ───
const AdminLogin = ({ onLogin }) => {
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 30% 0%, rgba(201,162,39,0.05) 0%, transparent 50%), #000", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', 'DM Sans', -apple-system, sans-serif", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 380, textAlign: "center" }}>
        <div style={{ marginBottom: 32 }}>
          <span style={{ fontSize: 44, fontWeight: 900, letterSpacing: "5px", background: `linear-gradient(160deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EVO</span>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "5px", color: GOLD_DIM, marginTop: -2 }}>CENTER</div>
          <div style={{ width: 50, height: 1, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "12px auto 0" }} />
        </div>
        <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 18, padding: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "2px", marginBottom: 20 }}>Admin Portal</div>
          {error && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "8px 12px", color: "#ef4444", fontSize: 12, marginBottom: 14 }}>Invalid password</div>}
          <input type="password" value={pass} onChange={e => { setPass(e.target.value); setError(false); }} placeholder="Admin password"
            onKeyDown={e => { if (e.key === "Enter") { if (pass.length > 0) onLogin(); else setError(true); }}}
            style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.5)", border: "1px solid rgba(201,162,39,0.12)", borderRadius: 10, padding: "13px 16px", color: "#fff", fontSize: 14, outline: "none", marginBottom: 16 }} />
          <button onClick={() => { if (pass.length > 0) onLogin(); else setError(true); }} style={{ width: "100%", background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, border: "none", borderRadius: 12, padding: "13px", color: "#000", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Sign In</button>
          <p style={{ color: "#2a2620", fontSize: 11, marginTop: 12 }}>Demo: type anything to enter</p>
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ───
const Sidebar = ({ active, setActive, collapsed }) => {
  const items = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "requests", icon: "🔔", label: "Requests", badge: 3 },
    { id: "customers", icon: "👥", label: "Customers" },
    { id: "orders", icon: "📦", label: "Orders" },
    { id: "sms", icon: "📱", label: "SMS Blast" },
  ];
  return (
    <div style={{ width: collapsed ? 64 : 220, flexShrink: 0, background: "rgba(201,162,39,0.02)", borderRight: "1px solid rgba(201,162,39,0.06)", padding: "20px 0", display: "flex", flexDirection: "column", transition: "width 0.2s" }}>
      <div style={{ padding: collapsed ? "0 0 24px" : "0 20px 24px", textAlign: "center" }}>
        <span style={{ fontSize: collapsed ? 16 : 20, fontWeight: 900, letterSpacing: "3px", background: `linear-gradient(160deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EVO</span>
        {!collapsed && <span style={{ fontSize: 8, display: "block", letterSpacing: "3px", color: GOLD_DIM, fontWeight: 600, marginTop: -2 }}>ADMIN</span>}
      </div>
      {items.map(item => (
        <button key={item.id} onClick={() => setActive(item.id)} style={{
          display: "flex", alignItems: "center", gap: collapsed ? 0 : 12,
          justifyContent: collapsed ? "center" : "flex-start",
          padding: collapsed ? "12px" : "10px 20px", margin: "2px 8px",
          background: active === item.id ? "rgba(201,162,39,0.1)" : "transparent",
          border: `1px solid ${active === item.id ? "rgba(201,162,39,0.15)" : "transparent"}`,
          borderRadius: 10, color: active === item.id ? GOLD_LIGHT : "#6b6355",
          fontSize: 13, fontWeight: active === item.id ? 600 : 400, cursor: "pointer",
          transition: "all 0.15s", position: "relative",
        }}>
          <span style={{ fontSize: 16 }}>{item.icon}</span>
          {!collapsed && <span>{item.label}</span>}
          {item.badge && (
            <span style={{ position: collapsed ? "absolute" : "static", top: collapsed ? 6 : "auto", right: collapsed ? 6 : "auto", marginLeft: collapsed ? 0 : "auto", background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 10, padding: "2px 7px", minWidth: 16, textAlign: "center" }}>{item.badge}</span>
          )}
        </button>
      ))}
    </div>
  );
};

// ─── OVERVIEW ───
const Overview = ({ setActive }) => {
  const stats = [
    { label: "Revenue Today", value: "$3,370", sub: "+18% vs yesterday", color: GOLD_LIGHT },
    { label: "Orders Today", value: "3", sub: "2 wholesale · 1 retail", color: GOLD_LIGHT },
    { label: "Pending Requests", value: "3", sub: "Tap to review →", color: "#ef4444", click: () => setActive("requests") },
    { label: "Active Customers", value: "8", sub: "5 wholesale · 3 retail", color: GOLD_LIGHT },
  ];
  const weekData = [
    { day: "Mon", rev: 2100 }, { day: "Tue", rev: 3400 }, { day: "Wed", rev: 1800 },
    { day: "Thu", rev: 4200 }, { day: "Fri", rev: 3100 }, { day: "Sat", rev: 2600 }, { day: "Sun", rev: 1900 },
  ];
  const maxRev = Math.max(...weekData.map(d => d.rev));

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 24px", color: "#fff" }}>Dashboard</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 28 }}>
        {stats.map((s, i) => (
          <div key={i} onClick={s.click} style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.08)", borderRadius: 14, padding: 22, cursor: s.click ? "pointer" : "default", transition: "border-color 0.15s" }}
            onMouseEnter={e => { if (s.click) e.currentTarget.style.borderColor = "rgba(201,162,39,0.2)"; }}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(201,162,39,0.08)"}>
            <div style={{ color: "#5a5549", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>{s.label}</div>
            <div style={{ color: s.color, fontSize: 28, fontWeight: 800 }}>{s.value}</div>
            <div style={{ color: "#3d3830", fontSize: 12, marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.08)", borderRadius: 14, padding: 24, marginBottom: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 20 }}>This Week's Revenue</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 140 }}>
          {weekData.map((d, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <span style={{ color: GOLD_DIM, fontSize: 11, fontWeight: 600 }}>${(d.rev / 1000).toFixed(1)}k</span>
              <div style={{
                width: "100%", borderRadius: 6,
                height: `${(d.rev / maxRev) * 100}px`,
                background: i === 3 ? `linear-gradient(180deg, ${GOLD_LIGHT}, ${GOLD})` : `rgba(201,162,39,0.15)`,
                transition: "height 0.3s",
              }} />
              <span style={{ color: "#5a5549", fontSize: 11, fontWeight: 500 }}>{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.08)", borderRadius: 14, padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Recent Orders</span>
          <button onClick={() => setActive("orders")} style={{ background: "none", border: "none", color: GOLD_DIM, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>View All →</button>
        </div>
        {MOCK_ORDERS.slice(0, 4).map(o => (
          <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(201,162,39,0.04)" }}>
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{o.id} · {o.customer}</div>
              <div style={{ color: "#4a4438", fontSize: 11 }}>{o.date} {o.time} · via {o.method.toUpperCase()}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: GOLD, fontSize: 14, fontWeight: 700 }}>${o.total}</div>
              <StatusBadge status={o.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const colors = { paid: { bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.2)", text: "#60a5fa" }, shipped: { bg: "rgba(201,162,39,0.1)", border: "rgba(201,162,39,0.2)", text: GOLD }, delivered: { bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.2)", text: "#22c55e" }, pending: { bg: "rgba(234,179,8,0.1)", border: "rgba(234,179,8,0.2)", text: "#eab308" } };
  const c = colors[status] || colors.pending;
  return <span style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", padding: "3px 8px", borderRadius: 5, background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>{status}</span>;
};

// ─── REQUESTS ───
const Requests = () => {
  const [reqs, setReqs] = useState(MOCK_REQUESTS);
  const [selectedTiers, setSelectedTiers] = useState({});

  const updateStatus = (id, status) => {
    setReqs(prev => prev.map(r => r.id === id ? { ...r, status, tier: selectedTiers[id] || "retail" } : r));
  };

  const pending = reqs.filter(r => r.status === "pending");
  const handled = reqs.filter(r => r.status !== "pending");

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px", color: "#fff" }}>Access Requests</h2>
      <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 24px" }}>Approve new buyers and assign their pricing tier</p>

      {pending.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Pending ({pending.length})</div>
          {pending.map(r => (
            <div key={r.id} style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 14, padding: 20, marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ color: "#fff", fontSize: 15, fontWeight: 600 }}>{r.name}</div>
                  <div style={{ color: "#5a5549", fontSize: 12, marginTop: 2 }}>{r.email} · {r.phone}</div>
                  <div style={{ color: "#3d3830", fontSize: 11, marginTop: 2 }}>Requested {r.date}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  {/* Tier selector */}
                  <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", border: "1px solid rgba(201,162,39,0.15)" }}>
                    {["wholesale", "retail"].map(t => (
                      <button key={t} onClick={() => setSelectedTiers(prev => ({ ...prev, [r.id]: t }))} style={{
                        padding: "6px 14px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", cursor: "pointer", border: "none",
                        background: (selectedTiers[r.id] || "retail") === t ? `rgba(201,162,39,0.15)` : "rgba(0,0,0,0.3)",
                        color: (selectedTiers[r.id] || "retail") === t ? GOLD : "#5a5549",
                      }}>{t}</button>
                    ))}
                  </div>
                  <button onClick={() => updateStatus(r.id, "approved")} style={{ background: `rgba(201,162,39,0.12)`, border: `1px solid rgba(201,162,39,0.25)`, borderRadius: 8, padding: "7px 16px", color: GOLD, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>✓ Approve</button>
                  <button onClick={() => updateStatus(r.id, "denied")} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 8, padding: "7px 16px", color: "#ef4444", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>✕ Deny</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {pending.length === 0 && (
        <div style={{ background: "rgba(201,162,39,0.03)", border: "1px solid rgba(201,162,39,0.08)", borderRadius: 14, padding: 40, textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>✅</div>
          <div style={{ color: "#6b6355", fontSize: 14 }}>All caught up — no pending requests</div>
        </div>
      )}

      {handled.length > 0 && (
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#3d3830", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Handled</div>
          {handled.map(r => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(201,162,39,0.04)" }}>
              <div>
                <span style={{ color: "#888", fontSize: 13, fontWeight: 500 }}>{r.name}</span>
                <span style={{ color: "#3d3830", fontSize: 12, marginLeft: 10 }}>{r.email}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {r.tier && <span style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", padding: "3px 8px", borderRadius: 5, background: "rgba(201,162,39,0.08)", border: "1px solid rgba(201,162,39,0.12)", color: GOLD_DIM }}>{r.tier}</span>}
                <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 5, background: r.status === "approved" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.08)", border: `1px solid ${r.status === "approved" ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.15)"}`, color: r.status === "approved" ? "#22c55e" : "#ef4444" }}>{r.status === "approved" ? "✓ Approved" : "✕ Denied"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── CUSTOMERS ───
const Customers = () => {
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? customers : customers.filter(c => c.tier === filter);
  const totalRev = customers.reduce((s, c) => s + c.spent, 0);

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px", color: "#fff" }}>Customers</h2>
      <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 24px" }}>{customers.length} total · ${totalRev.toLocaleString()} lifetime revenue</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "wholesale", "retail"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? "rgba(201,162,39,0.12)" : "rgba(255,255,255,0.02)",
            border: `1px solid ${filter === f ? "rgba(201,162,39,0.25)" : "rgba(255,255,255,0.05)"}`,
            borderRadius: 8, padding: "6px 16px", color: filter === f ? GOLD : "#5a5549",
            fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
          }}>{f === "all" ? `All (${customers.length})` : `${f} (${customers.filter(c => c.tier === f).length})`}</button>
        ))}
      </div>

      <div style={{ background: "rgba(201,162,39,0.02)", border: "1px solid rgba(201,162,39,0.06)", borderRadius: 14, overflow: "hidden" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", padding: "12px 20px", borderBottom: "1px solid rgba(201,162,39,0.06)", gap: 10 }}>
          {["Customer", "Tier", "Orders", "Revenue", "Last Order"].map(h => (
            <div key={h} style={{ fontSize: 10, fontWeight: 700, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "1px" }}>{h}</div>
          ))}
        </div>
        {filtered.map(c => (
          <div key={c.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", padding: "14px 20px", borderBottom: "1px solid rgba(201,162,39,0.03)", alignItems: "center", gap: 10 }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(201,162,39,0.03)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{c.name}</div>
              <div style={{ color: "#4a4438", fontSize: 11 }}>{c.email}</div>
            </div>
            <div>
              <button onClick={() => {
                setCustomers(prev => prev.map(cu => cu.id === c.id ? { ...cu, tier: cu.tier === "wholesale" ? "retail" : "wholesale" } : cu));
              }} style={{
                fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", padding: "4px 10px", borderRadius: 6, cursor: "pointer",
                background: c.tier === "wholesale" ? "rgba(201,162,39,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${c.tier === "wholesale" ? "rgba(201,162,39,0.2)" : "rgba(255,255,255,0.08)"}`,
                color: c.tier === "wholesale" ? GOLD : "#888",
              }}>{c.tier} ↔</button>
            </div>
            <div style={{ color: "#999", fontSize: 13 }}>{c.orders}</div>
            <div style={{ color: GOLD, fontSize: 13, fontWeight: 600 }}>${c.spent.toLocaleString()}</div>
            <div style={{ color: "#5a5549", fontSize: 12 }}>{c.lastOrder}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── ORDERS ───
const Orders = () => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px", color: "#fff" }}>Orders</h2>
      <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 24px" }}>{MOCK_ORDERS.length} total orders</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["all", "paid", "shipped", "delivered"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? "rgba(201,162,39,0.12)" : "rgba(255,255,255,0.02)",
            border: `1px solid ${filter === f ? "rgba(201,162,39,0.25)" : "rgba(255,255,255,0.05)"}`,
            borderRadius: 8, padding: "6px 16px", color: filter === f ? GOLD : "#5a5549",
            fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
          }}>{f} {f !== "all" && `(${MOCK_ORDERS.filter(o => o.status === f).length})`}</button>
        ))}
      </div>

      {filtered.map(o => (
        <div key={o.id} style={{ background: "rgba(201,162,39,0.02)", border: "1px solid rgba(201,162,39,0.06)", borderRadius: 14, padding: 20, marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: "#fff", fontSize: 15, fontWeight: 700 }}>{o.id}</span>
                <StatusBadge status={o.status} />
                <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 5, background: o.method === "sms" ? "rgba(168,85,247,0.1)" : "rgba(59,130,246,0.08)", border: `1px solid ${o.method === "sms" ? "rgba(168,85,247,0.2)" : "rgba(59,130,246,0.12)"}`, color: o.method === "sms" ? "#a855f7" : "#60a5fa", textTransform: "uppercase", letterSpacing: "0.5px" }}>via {o.method}</span>
              </div>
              <div style={{ color: "#6b6355", fontSize: 12, marginTop: 4 }}>{o.customer} · {o.tier} · {o.date} at {o.time}</div>
            </div>
            <div style={{ color: GOLD_LIGHT, fontSize: 20, fontWeight: 800 }}>${o.total.toLocaleString()}</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {o.items.map((item, i) => (
              <span key={i} style={{ fontSize: 12, color: "#8b8070", padding: "4px 10px", borderRadius: 6, background: "rgba(0,0,0,0.2)", border: "1px solid rgba(201,162,39,0.04)" }}>
                {item.qty}× {item.name} @ ${item.price}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// ─── SMS BLAST ───
const SMSBlast = () => {
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("all");
  const [scheduled, setScheduled] = useState(false);
  const [sent, setSent] = useState(false);

  const templates = [
    { label: "🔥 Flash Sale", text: "FLASH SALE 🔥 24hrs only — 30% off all GLP-1s! Shop now → evocenter.com" },
    { label: "📦 Restock Alert", text: "Back in stock! Retatrutide 10mg & 20mg now available. Order before they're gone → evocenter.com" },
    { label: "🆕 New Product", text: "NEW DROP 🆕 Check out our latest additions to the catalog → evocenter.com" },
    { label: "💰 VIP Pricing", text: "Exclusive wholesale pricing just dropped. Log in to see your new rates → evocenter.com" },
  ];

  const audienceCounts = { all: 900, wholesale: 340, retail: 560 };

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px", color: "#fff" }}>SMS Blast</h2>
      <p style={{ color: "#5a5549", fontSize: 13, margin: "0 0 24px" }}>Send promos to your {audienceCounts.all} contacts</p>

      {sent ? (
        <div style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.15)", borderRadius: 16, padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>✅</div>
          <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 8px" }}>Blast Sent!</h3>
          <p style={{ color: "#6b6355", fontSize: 14, margin: "0 0 4px" }}>Message delivered to {audienceCounts[audience]} contacts</p>
          <p style={{ color: "#4a4438", fontSize: 12 }}>Responses will appear in your Orders tab as they come in</p>
          <button onClick={() => { setSent(false); setMessage(""); }} style={{ marginTop: 20, background: "rgba(201,162,39,0.08)", border: `1px solid rgba(201,162,39,0.15)`, borderRadius: 10, padding: "10px 24px", color: GOLD_DIM, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Send Another</button>
        </div>
      ) : (
        <>
          {/* Templates */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Quick Templates</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {templates.map((t, i) => (
                <button key={i} onClick={() => setMessage(t.text)} style={{
                  background: message === t.text ? "rgba(201,162,39,0.08)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${message === t.text ? "rgba(201,162,39,0.2)" : "rgba(255,255,255,0.05)"}`,
                  borderRadius: 10, padding: "12px 16px", textAlign: "left",
                  color: message === t.text ? GOLD : "#6b6355",
                  fontSize: 13, fontWeight: 500, cursor: "pointer",
                }}>{t.label}</button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 10 }}>Message</div>
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message..." rows={4}
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(201,162,39,0.1)", borderRadius: 12, padding: 16, color: "#fff", fontSize: 14, outline: "none", resize: "vertical", lineHeight: 1.5, fontFamily: "inherit" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ color: "#3d3830", fontSize: 11 }}>{message.length}/160 characters</span>
              <span style={{ color: message.length > 160 ? "#ef4444" : "#3d3830", fontSize: 11 }}>{message.length > 160 ? `${Math.ceil(message.length / 160)} segments` : "1 segment"}</span>
            </div>
          </div>

          {/* Audience */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 10 }}>Audience</div>
            <div style={{ display: "flex", gap: 8 }}>
              {[
                { id: "all", label: "All Contacts", count: 900 },
                { id: "wholesale", label: "Wholesale", count: 340 },
                { id: "retail", label: "Retail", count: 560 },
              ].map(a => (
                <button key={a.id} onClick={() => setAudience(a.id)} style={{
                  flex: 1, background: audience === a.id ? "rgba(201,162,39,0.1)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${audience === a.id ? "rgba(201,162,39,0.2)" : "rgba(255,255,255,0.05)"}`,
                  borderRadius: 10, padding: "14px 12px", cursor: "pointer", textAlign: "center",
                }}>
                  <div style={{ color: audience === a.id ? GOLD_LIGHT : "#6b6355", fontSize: 18, fontWeight: 800 }}>{a.count}</div>
                  <div style={{ color: audience === a.id ? GOLD_DIM : "#4a4438", fontSize: 11, marginTop: 2 }}>{a.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          {message && (
            <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(201,162,39,0.08)", borderRadius: 14, padding: 20, marginBottom: 24 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: GOLD_DIM, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Preview</div>
              <div style={{ background: "rgba(201,162,39,0.06)", borderRadius: 12, padding: 16, maxWidth: 280 }}>
                <div style={{ color: "#999", fontSize: 10, marginBottom: 6 }}>EVO Center · SMS</div>
                <div style={{ color: "#ddd", fontSize: 13, lineHeight: 1.5 }}>{message}</div>
              </div>
              <div style={{ color: "#3d3830", fontSize: 11, marginTop: 10 }}>Sending to {audienceCounts[audience]} contacts · Est. cost: ${(audienceCounts[audience] * 0.0079).toFixed(2)}</div>
            </div>
          )}

          {/* Send */}
          <button onClick={() => { if (message) setSent(true); }} disabled={!message} style={{
            width: "100%",
            background: message ? `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DIM})` : "rgba(255,255,255,0.04)",
            border: "none", borderRadius: 12, padding: "15px",
            color: message ? "#000" : "#3d3830",
            fontSize: 15, fontWeight: 700, cursor: message ? "pointer" : "not-allowed",
          }}>
            📱 Send to {audienceCounts[audience]} Contacts
          </button>
        </>
      )}
    </div>
  );
};

// ─── MAIN ADMIN ───
const AdminDashboard = ({ onLogout }) => {
  const [active, setActive] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);

  const renderPage = () => {
    switch (active) {
      case "overview": return <Overview setActive={setActive} />;
      case "requests": return <Requests />;
      case "customers": return <Customers />;
      case "orders": return <Orders />;
      case "sms": return <SMSBlast />;
      default: return <Overview setActive={setActive} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", fontFamily: "'Outfit', 'DM Sans', -apple-system, sans-serif", color: "#fff", display: "flex" }}>
      <Sidebar active={active} setActive={setActive} collapsed={collapsed} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top bar */}
        <div style={{ padding: "12px 28px", borderBottom: "1px solid rgba(201,162,39,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => setCollapsed(!collapsed)} style={{ background: "none", border: "none", color: "#5a5549", fontSize: 18, cursor: "pointer" }}>☰</button>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ color: "#5a5549", fontSize: 12 }}>evocenter.com/admin</span>
            <button onClick={onLogout} style={{ background: "rgba(201,162,39,0.06)", border: `1px solid rgba(201,162,39,0.1)`, borderRadius: 8, padding: "6px 14px", color: GOLD_DIM, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Sign Out</button>
          </div>
        </div>
        {/* Content */}
        <div style={{ flex: 1, padding: 28, overflowY: "auto", maxWidth: 960 }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [authed, setAuthed] = useState(false);
  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;
  return <AdminDashboard onLogout={() => setAuthed(false)} />;
}

export default App;
