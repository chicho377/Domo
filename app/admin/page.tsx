"use client";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

type Reservation = {
  id: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  check_in: string;
  check_out: string;
  guests: number;
  total_price: number;
  status: "pending" | "confirmed" | "cancelled";
  notes: string | null;
  created_at: string;
};

const STATUS_COLORS = {
  pending: { bg: "rgba(201,169,110,0.12)", color: "#c9a96e", label: "Pendiente" },
  confirmed: { bg: "rgba(74,124,89,0.12)", color: "#6ab87e", label: "Confirmada" },
  cancelled: { bg: "rgba(139,58,58,0.12)", color: "#d97070", label: "Cancelada" },
};

export default function AdminPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | Reservation["status"]>("all");
  const [error, setError] = useState<string | null>(null);
  const [blockDate, setBlockDate] = useState("");
  const [blockReason, setBlockReason] = useState("");
  const [blockLoading, setBlockLoading] = useState(false);
  const [view, setView] = useState<"reservations" | "calendar">("reservations");

  useEffect(() => {
    fetchReservations();
  }, []);

  async function fetchReservations() {
    try {
      const res = await fetch("/api/reservations");
      if (!res.ok) throw new Error("Error cargando reservas");
      const data = await res.json();
      setReservations(data);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, status: Reservation["status"]) {
    try {
      await fetch(`/api/reservations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch {
      alert("Error actualizando estado");
    }
  }

  async function deleteReservation(id: string) {
    if (!confirm("¿Eliminar esta reserva?")) return;
    try {
      await fetch(`/api/reservations/${id}`, { method: "DELETE" });
      setReservations((prev) => prev.filter((r) => r.id !== id));
    } catch {
      alert("Error eliminando reserva");
    }
  }

  async function handleBlockDate(e: React.FormEvent) {
    e.preventDefault();
    if (!blockDate) return;
    setBlockLoading(true);
    try {
      await fetch("/api/blocked-dates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: blockDate, reason: blockReason }),
      });
      setBlockDate("");
      setBlockReason("");
      alert("Fecha bloqueada exitosamente");
    } catch {
      alert("Error bloqueando fecha");
    } finally {
      setBlockLoading(false);
    }
  }

  const filtered = filter === "all" ? reservations : reservations.filter((r) => r.status === filter);

  const stats = {
    total: reservations.length,
    pending: reservations.filter((r) => r.status === "pending").length,
    confirmed: reservations.filter((r) => r.status === "confirmed").length,
    revenue: reservations
      .filter((r) => r.status === "confirmed")
      .reduce((sum, r) => sum + r.total_price, 0),
  };

  const s = {
    card: {
      background: "var(--bg-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "24px",
    } as React.CSSProperties,
    th: {
      color: "var(--text-subtle)",
      fontSize: "0.7rem",
      letterSpacing: "0.12em",
      textTransform: "uppercase" as const,
      padding: "12px 16px",
      fontWeight: 400,
      textAlign: "left" as const,
    },
    td: {
      padding: "16px",
      color: "var(--text-muted)",
      fontSize: "0.85rem",
      borderBottom: "1px solid var(--border)",
    },
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        color: "var(--text)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          width: "220px",
          background: "var(--bg-card)",
          borderRight: "1px solid var(--border)",
          padding: "32px 0",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ padding: "0 24px 32px", borderBottom: "1px solid var(--border)" }}>
          <span
            className="font-display"
            style={{ fontSize: "1rem", color: "var(--accent)" }}
          >
            Domo del Bosque
          </span>
          <p style={{ color: "var(--text-subtle)", fontSize: "0.7rem", marginTop: "4px" }}>
            Panel de administración
          </p>
        </div>
        <nav style={{ padding: "24px 12px", flex: 1 }}>
          {[
            { key: "reservations", label: "Reservaciones", icon: "◻" },
            { key: "calendar", label: "Bloquear fechas", icon: "◈" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setView(item.key as typeof view)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "100%",
                padding: "10px 12px",
                background: view === item.key ? "rgba(201,169,110,0.08)" : "none",
                border: "none",
                borderRadius: "var(--radius)",
                color: view === item.key ? "var(--accent)" : "var(--text-muted)",
                fontSize: "0.85rem",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: "0.9rem" }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)" }}>
          <a
            href="/"
            style={{ color: "var(--text-subtle)", fontSize: "0.75rem", textDecoration: "none" }}
          >
            ← Ver sitio público
          </a>
        </div>
      </div>

      {/* Main content */}
      <div style={{ marginLeft: "220px", padding: "40px" }}>
        {view === "reservations" && (
          <>
            <h1
              className="font-display"
              style={{ fontSize: "2rem", fontWeight: 300, color: "var(--text)", marginBottom: "8px" }}
            >
              Reservaciones
            </h1>
            <p style={{ color: "var(--text-muted)", marginBottom: "40px", fontSize: "0.875rem" }}>
              Gestiona todas las reservas del domo
            </p>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "16px",
                marginBottom: "40px",
              }}
            >
              {[
                { label: "Total reservas", value: stats.total, color: "var(--text)" },
                { label: "Pendientes", value: stats.pending, color: "#c9a96e" },
                { label: "Confirmadas", value: stats.confirmed, color: "#6ab87e" },
                { label: "Ingresos confirmados", value: `$${stats.revenue}`, color: "var(--accent)" },
              ].map((stat) => (
                <div key={stat.label} style={s.card}>
                  <p style={{ color: "var(--text-subtle)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
                    {stat.label}
                  </p>
                  <p
                    className="font-display"
                    style={{ fontSize: "2rem", fontWeight: 400, color: stat.color }}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
              {(["all", "pending", "confirmed", "cancelled"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: "6px 16px",
                    background: filter === f ? "var(--accent)" : "var(--bg-card)",
                    border: "1px solid " + (filter === f ? "var(--accent)" : "var(--border)"),
                    color: filter === f ? "var(--bg)" : "var(--text-muted)",
                    borderRadius: "var(--radius)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    cursor: "pointer",
                    textTransform: "capitalize",
                  }}
                >
                  {f === "all" ? "Todas" : STATUS_COLORS[f].label}
                </button>
              ))}
            </div>

            {/* Table */}
            {loading ? (
              <div style={{ color: "var(--text-muted)", padding: "40px 0", textAlign: "center" }}>
                Cargando reservas...
              </div>
            ) : error ? (
              <div
                style={{
                  padding: "20px",
                  background: "rgba(139,58,58,0.1)",
                  border: "1px solid rgba(139,58,58,0.3)",
                  borderRadius: "var(--radius)",
                  color: "#d97070",
                  fontSize: "0.875rem",
                }}
              >
                {error} — ¿Configuraste las variables de entorno de Supabase?
              </div>
            ) : filtered.length === 0 ? (
              <div
                style={{
                  ...s.card,
                  textAlign: "center",
                  padding: "60px",
                  color: "var(--text-muted)",
                }}
              >
                <p className="font-display" style={{ fontSize: "1.2rem", marginBottom: "8px" }}>
                  Sin reservas
                </p>
                <p style={{ fontSize: "0.85rem" }}>Las reservas aparecerán aquí cuando lleguen.</p>
              </div>
            ) : (
              <div style={{ overflowX: "auto", ...s.card, padding: 0 }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead style={{ borderBottom: "1px solid var(--border)" }}>
                    <tr>
                      {["Huésped", "Fechas", "Noches", "Total", "Estado", "Acciones"].map((h) => (
                        <th key={h} style={s.th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((r) => {
                      const nights = Math.round(
                        (new Date(r.check_out).getTime() - new Date(r.check_in).getTime()) /
                          (1000 * 60 * 60 * 24)
                      );
                      const st = STATUS_COLORS[r.status];
                      return (
                        <tr
                          key={r.id}
                          style={{ transition: "background 0.1s" }}
                          onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.background = "var(--bg-elevated)")
                          }
                          onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.background = "transparent")
                          }
                        >
                          <td style={s.td}>
                            <p style={{ color: "var(--text)", fontWeight: 400 }}>{r.guest_name}</p>
                            <p style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>{r.guest_email}</p>
                            <p style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>{r.guest_phone}</p>
                          </td>
                          <td style={s.td}>
                            <p>
                              {format(new Date(r.check_in + "T12:00:00"), "d MMM", { locale: es })}
                            </p>
                            <p style={{ color: "var(--text-subtle)", fontSize: "0.8rem" }}>
                              → {format(new Date(r.check_out + "T12:00:00"), "d MMM yyyy", { locale: es })}
                            </p>
                          </td>
                          <td style={s.td}>{nights}</td>
                          <td style={{ ...s.td, color: "var(--accent)", fontWeight: 400 }}>
                            ${r.total_price}
                          </td>
                          <td style={s.td}>
                            <span
                              style={{
                                background: st.bg,
                                color: st.color,
                                padding: "4px 10px",
                                borderRadius: "2px",
                                fontSize: "0.7rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                              }}
                            >
                              {st.label}
                            </span>
                          </td>
                          <td style={s.td}>
                            <div style={{ display: "flex", gap: "8px" }}>
                              {r.status === "pending" && (
                                <button
                                  onClick={() => updateStatus(r.id, "confirmed")}
                                  style={{
                                    background: "rgba(74,124,89,0.15)",
                                    border: "1px solid rgba(74,124,89,0.3)",
                                    color: "#6ab87e",
                                    padding: "5px 12px",
                                    borderRadius: "var(--radius)",
                                    fontSize: "0.7rem",
                                    cursor: "pointer",
                                    letterSpacing: "0.08em",
                                  }}
                                >
                                  Confirmar
                                </button>
                              )}
                              {r.status !== "cancelled" && (
                                <button
                                  onClick={() => updateStatus(r.id, "cancelled")}
                                  style={{
                                    background: "rgba(139,58,58,0.1)",
                                    border: "1px solid rgba(139,58,58,0.25)",
                                    color: "#d97070",
                                    padding: "5px 12px",
                                    borderRadius: "var(--radius)",
                                    fontSize: "0.7rem",
                                    cursor: "pointer",
                                    letterSpacing: "0.08em",
                                  }}
                                >
                                  Cancelar
                                </button>
                              )}
                              <button
                                onClick={() => deleteReservation(r.id)}
                                style={{
                                  background: "none",
                                  border: "1px solid var(--border)",
                                  color: "var(--text-subtle)",
                                  padding: "5px 10px",
                                  borderRadius: "var(--radius)",
                                  fontSize: "0.7rem",
                                  cursor: "pointer",
                                }}
                              >
                                ×
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {view === "calendar" && (
          <>
            <h1
              className="font-display"
              style={{ fontSize: "2rem", fontWeight: 300, color: "var(--text)", marginBottom: "8px" }}
            >
              Bloquear fechas
            </h1>
            <p style={{ color: "var(--text-muted)", marginBottom: "40px", fontSize: "0.875rem" }}>
              Bloquea fechas para mantenimiento, uso personal o cualquier otro motivo.
            </p>

            <form
              onSubmit={handleBlockDate}
              style={{ ...s.card, maxWidth: "480px", display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <div>
                <label>Fecha a bloquear</label>
                <input
                  type="date"
                  value={blockDate}
                  onChange={(e) => setBlockDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
              <div>
                <label>Motivo (opcional)</label>
                <input
                  type="text"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  placeholder="Ej: Mantenimiento, uso personal..."
                />
              </div>
              <button
                type="submit"
                disabled={blockLoading}
                style={{
                  background: blockLoading ? "var(--border)" : "var(--accent)",
                  color: blockLoading ? "var(--text-muted)" : "var(--bg)",
                  border: "none",
                  padding: "14px 24px",
                  borderRadius: "var(--radius)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: blockLoading ? "not-allowed" : "pointer",
                  fontWeight: 500,
                }}
              >
                {blockLoading ? "Bloqueando..." : "Bloquear fecha"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
