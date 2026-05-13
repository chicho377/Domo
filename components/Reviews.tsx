"use client";
"use client";

const reviews = [
  {
    name: "Valentina M.",
    country: "🇨🇷 Costa Rica",
    stars: 5,
    text: "Una experiencia mágica. El domo es exactamente como en las fotos, incluso mejor. Nos quedamos dos noches y no queríamos irnos.",
    date: "Diciembre 2024",
  },
  {
    name: "Rodrigo A.",
    country: "🇲🇽 México",
    stars: 5,
    text: "Vine solo a desconectarme y fue exactamente lo que necesitaba. La cama es increíblemente cómoda y las vistas al amanecer son impresionantes.",
    date: "Enero 2025",
  },
  {
    name: "Sarah & Tom",
    country: "🇺🇸 USA",
    stars: 5,
    text: "Perfect for our anniversary. The host was very responsive and the instructions were clear. The forest sounds at night were magical.",
    date: "Febrero 2025",
  },
];

export default function Reviews() {
  return (
    <section style={{ padding: "120px 48px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ marginBottom: "60px" }}>
        <p
          className="font-display"
          style={{ color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: "16px" }}
        >
          Testimonios
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)" }}
          >
            Lo que dicen
            <em style={{ color: "var(--accent)" }}> nuestros huéspedes.</em>
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "var(--accent)", fontSize: "1.2rem" }}>★★★★★</span>
            <span className="font-display" style={{ color: "var(--text)", fontSize: "1.5rem" }}>5.0</span>
            <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>/ 18 reseñas</span>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px" }}>
        {reviews.map((r, i) => (
          <div
            key={i}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              padding: "32px",
              borderRadius: "var(--radius-lg)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ color: "var(--text)", fontWeight: 400, fontSize: "0.9rem" }}>{r.name}</p>
                <p style={{ color: "var(--text-subtle)", fontSize: "0.75rem", marginTop: "2px" }}>{r.country}</p>
              </div>
              <span style={{ color: "var(--accent)", fontSize: "0.85rem" }}>{"★".repeat(r.stars)}</span>
            </div>
            <p
              className="font-display"
              style={{
                color: "var(--text-muted)",
                fontSize: "1rem",
                lineHeight: 1.7,
                fontStyle: "italic",
                fontWeight: 300,
                flex: 1,
              }}
            >
              &ldquo;{r.text}&rdquo;
            </p>
            <p style={{ color: "var(--text-subtle)", fontSize: "0.7rem", letterSpacing: "0.1em" }}>
              {r.date}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
