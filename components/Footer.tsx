"use client";
export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "60px 48px",
        background: "var(--bg-card)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "48px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <span
            className="font-display"
            style={{ fontSize: "1.4rem", color: "var(--accent)", display: "block", marginBottom: "16px" }}
          >
            Domo del Bosque
          </span>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: 1.7, maxWidth: "260px" }}>
            Una experiencia de glamping única en Costa Rica. Naturaleza, silencio y confort en un solo lugar.
          </p>
          <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
            {["Instagram", "TikTok", "WhatsApp"].map((s) => (
              <a
                key={s}
                href="#"
                style={{
                  color: "var(--text-subtle)",
                  fontSize: "0.75rem",
                  textDecoration: "none",
                  letterSpacing: "0.08em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-subtle)")}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p style={{ color: "var(--text)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "20px" }}>
            El Lugar
          </p>
          {["El Domo", "Experiencias", "Galería", "Reseñas"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                display: "block",
                color: "var(--text-muted)",
                fontSize: "0.85rem",
                textDecoration: "none",
                marginBottom: "10px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
            >
              {item}
            </a>
          ))}
        </div>

        <div>
          <p style={{ color: "var(--text)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "20px" }}>
            Reservas
          </p>
          {["Ver disponibilidad", "Políticas", "Preguntas frecuentes", "Contacto"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                display: "block",
                color: "var(--text-muted)",
                fontSize: "0.85rem",
                textDecoration: "none",
                marginBottom: "10px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
            >
              {item}
            </a>
          ))}
        </div>

        <div>
          <p style={{ color: "var(--text)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "20px" }}>
            Contacto
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "10px" }}>
            +506 8888 8888
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "10px" }}>
            hola@domobosque.cr
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            Costa Rica
          </p>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "48px auto 0",
          paddingTop: "32px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <p style={{ color: "var(--text-subtle)", fontSize: "0.75rem" }}>
          © 2025 Domo del Bosque. Todos los derechos reservados.
        </p>
        <p style={{ color: "var(--text-subtle)", fontSize: "0.75rem" }}>
          Hecho con cuidado en Costa Rica 🌿
        </p>
      </div>
    </footer>
  );
}
