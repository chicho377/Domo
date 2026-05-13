"use client";
import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface Props {
  checkIn: Date;
  checkOut: Date;
  guests: number;
  nights: number;
  totalPrice: number;
  onSuccess: () => void;
  onBack: () => void;
}

export default function BookingForm({ checkIn, checkOut, guests, nights, totalPrice, onSuccess, onBack }: Props) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      setError("Por favor completa todos los campos requeridos.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: form.name,
          guest_email: form.email,
          guest_phone: form.phone,
          check_in: format(checkIn, "yyyy-MM-dd"),
          check_out: format(checkOut, "yyyy-MM-dd"),
          guests,
          total_price: totalPrice,
          notes: form.notes || null,
          status: "pending",
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Error al procesar la reserva");
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const fieldStyle = {
    background: "var(--bg-elevated)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    borderRadius: "var(--radius)",
    padding: "12px 16px",
    width: "100%",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
  };

  return (
    <div style={{ maxWidth: "560px" }}>
      <button
        onClick={onBack}
        style={{
          background: "none", border: "none", color: "var(--text-muted)",
          cursor: "pointer", fontSize: "0.8rem", letterSpacing: "0.1em",
          textTransform: "uppercase", marginBottom: "32px",
          display: "flex", alignItems: "center", gap: "8px",
        }}
      >
        ← Cambiar fechas
      </button>

      <h3
        className="font-display"
        style={{ fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", marginBottom: "8px" }}
      >
        Tus datos
      </h3>
      <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: "32px" }}>
        {format(checkIn, "d MMM", { locale: es })} → {format(checkOut, "d MMM", { locale: es })} · {nights} {nights === 1 ? "noche" : "noches"} · {guests} {guests === 1 ? "huésped" : "huéspedes"}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <label>Nombre completo *</label>
          <input
            style={fieldStyle}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Tu nombre"
          />
        </div>

        <div>
          <label>Correo electrónico *</label>
          <input
            style={fieldStyle}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tu@correo.com"
          />
        </div>

        <div>
          <label>Teléfono / WhatsApp *</label>
          <input
            style={fieldStyle}
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+506 8888 8888"
          />
        </div>

        <div>
          <label>Notas adicionales</label>
          <textarea
            style={{ ...fieldStyle, minHeight: "100px", resize: "vertical" }}
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Alergias, celebraciones especiales, hora de llegada aproximada..."
          />
        </div>
      </div>

      {error && (
        <div
          style={{
            marginTop: "16px",
            padding: "12px 16px",
            background: "rgba(139,58,58,0.15)",
            border: "1px solid rgba(139,58,58,0.4)",
            borderRadius: "var(--radius)",
            color: "#d97070",
            fontSize: "0.875rem",
          }}
        >
          {error}
        </div>
      )}

      <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            background: loading ? "var(--border)" : "var(--accent)",
            color: loading ? "var(--text-muted)" : "var(--bg)",
            border: "none",
            padding: "16px 40px",
            borderRadius: "var(--radius)",
            fontSize: "0.8rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: 500,
            transition: "background 0.2s",
            width: "100%",
          }}
        >
          {loading ? "Enviando..." : `Solicitar reserva — $${totalPrice}`}
        </button>

        <p style={{ color: "var(--text-subtle)", fontSize: "0.75rem", textAlign: "center", lineHeight: 1.6 }}>
          Tu reserva quedará pendiente hasta confirmar el pago.
          Te contactaremos por WhatsApp o correo para coordinar.
        </p>
      </div>
    </div>
  );
}
