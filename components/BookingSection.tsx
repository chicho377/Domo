"use client";
import { useState } from "react";
import BookingCalendar from "./BookingCalendar";
import BookingForm from "./BookingForm";

type Step = "calendar" | "form" | "success";

export default function BookingSection() {
  const [step, setStep] = useState<Step>("calendar");
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(2);

  const nights =
    checkIn && checkOut
      ? Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
      : 0;

  const PRICE_PER_NIGHT = 120;
  const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
  const totalPrice = checkIn && checkOut && nights > 0
    ? Array.from({ length: nights }, (_, i) => {
        const d = new Date(checkIn);
        d.setDate(d.getDate() + i);
        return isWeekend(d) ? 150 : PRICE_PER_NIGHT;
      }).reduce((a, b) => a + b, 0)
    : 0;

  const handleDatesSelected = (ci: Date, co: Date) => {
    setCheckIn(ci);
    setCheckOut(co);
    setStep("form");
  };

  const handleSuccess = () => setStep("success");

  return (
    <section
      id="reservar"
      style={{
        padding: "120px 48px",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-card)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "60px" }}>
          <p
            className="font-display"
            style={{ color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: "16px" }}
          >
            Reservaciones
          </p>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)" }}
          >
            Tu escapada,
            <em style={{ color: "var(--accent)" }}> a un clic.</em>
          </h2>
        </div>

        {step === "success" ? (
          <SuccessMessage />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: step === "form" ? "1fr 400px" : "1fr",
              gap: "60px",
              alignItems: "start",
            }}
          >
            <div>
              {step === "calendar" && (
                <BookingCalendar onDatesSelected={handleDatesSelected} />
              )}
              {step === "form" && checkIn && checkOut && (
                <BookingForm
                  checkIn={checkIn}
                  checkOut={checkOut}
                  guests={guests}
                  nights={nights}
                  totalPrice={totalPrice}
                  onSuccess={handleSuccess}
                  onBack={() => setStep("calendar")}
                />
              )}
            </div>

            {step === "form" && (
              <PriceSummary
                checkIn={checkIn!}
                checkOut={checkOut!}
                nights={nights}
                guests={guests}
                setGuests={setGuests}
                totalPrice={totalPrice}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function PriceSummary({
  checkIn, checkOut, nights, guests, setGuests, totalPrice,
}: {
  checkIn: Date; checkOut: Date; nights: number; guests: number;
  setGuests: (n: number) => void; totalPrice: number;
}) {
  const fmt = (d: Date) => d.toLocaleDateString("es-CR", { day: "numeric", month: "short" });
  return (
    <div
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        padding: "32px",
        borderRadius: "var(--radius-lg)",
        position: "sticky",
        top: "24px",
      }}
    >
      <h3
        className="font-display"
        style={{ fontSize: "1.2rem", fontWeight: 400, marginBottom: "24px", color: "var(--text)" }}
      >
        Resumen de tu estadía
      </h3>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Llegada</span>
        <span style={{ color: "var(--text)", fontSize: "0.875rem" }}>{fmt(checkIn)}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Salida</span>
        <span style={{ color: "var(--text)", fontSize: "0.875rem" }}>{fmt(checkOut)}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
        <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Noches</span>
        <span style={{ color: "var(--text)", fontSize: "0.875rem" }}>{nights}</span>
      </div>

      {/* Guests */}
      <div style={{ marginBottom: "24px" }}>
        <label>Huéspedes</label>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "8px" }}>
          <button
            onClick={() => setGuests(Math.max(1, guests - 1))}
            style={{
              width: "32px", height: "32px", background: "var(--bg)",
              border: "1px solid var(--border)", color: "var(--text)",
              borderRadius: "var(--radius)", cursor: "pointer", fontSize: "1rem",
            }}
          >
            −
          </button>
          <span style={{ color: "var(--text)", minWidth: "20px", textAlign: "center" }}>{guests}</span>
          <button
            onClick={() => setGuests(Math.min(4, guests + 1))}
            style={{
              width: "32px", height: "32px", background: "var(--bg)",
              border: "1px solid var(--border)", color: "var(--text)",
              borderRadius: "var(--radius)", cursor: "pointer", fontSize: "1rem",
            }}
          >
            +
          </button>
          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>máx. 4</span>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          paddingTop: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="font-display" style={{ color: "var(--text)", fontSize: "1rem" }}>Total</span>
        <span
          className="font-display"
          style={{ color: "var(--accent)", fontSize: "1.5rem", fontWeight: 500 }}
        >
          ${totalPrice}
        </span>
      </div>
      <p style={{ color: "var(--text-subtle)", fontSize: "0.7rem", marginTop: "8px" }}>
        * Viernes y sábados tienen tarifa especial de $150/noche
      </p>
    </div>
  );
}

function SuccessMessage() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px 40px",
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        maxWidth: "500px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          width: "60px", height: "60px",
          background: "rgba(74,124,89,0.15)",
          border: "1px solid rgba(74,124,89,0.4)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 24px",
          fontSize: "1.5rem",
        }}
      >
        ✓
      </div>
      <h3 className="font-display" style={{ fontSize: "1.8rem", fontWeight: 300, color: "var(--text)", marginBottom: "16px" }}>
        Solicitud enviada
      </h3>
      <p style={{ color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "32px" }}>
        Recibimos tu solicitud de reserva. Te contactaremos en las próximas horas para confirmar
        y coordinar el pago.
      </p>
      <a
        href="https://wa.me/50688888888"
        style={{
          display: "inline-block",
          background: "var(--accent)",
          color: "var(--bg)",
          padding: "14px 32px",
          borderRadius: "var(--radius)",
          fontSize: "0.8rem",
          letterSpacing: "0.1em",
          textDecoration: "none",
          textTransform: "uppercase",
        }}
      >
        Confirmar por WhatsApp
      </a>
    </div>
  );
}
