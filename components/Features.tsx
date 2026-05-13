"use client";

const features = [
  { icon: "◯", title: "Domo Geodésico", desc: "6m de diámetro, cama king size, ventanas panorámicas con vistas al bosque." },
  { icon: "✦", title: "Baño Privado", desc: "Ducha de lluvia con agua caliente, amenidades premium, tocador iluminado." },
  { icon: "⌂", title: "Cocina Equipada", desc: "Refrigeradora, cafetera, microondas, todo lo necesario para tu estancia." },
  { icon: "★", title: "Piscina Natural", desc: "Acceso exclusivo a poza natural de agua cristalina a 5 minutos a pie." },
  { icon: "◈", title: "WiFi de Alta Velocidad", desc: "Conexión estable para quienes trabajan remotamente desde el paraíso." },
  { icon: "↑", title: "Check-in Flexible", desc: "Llegada autónoma con código, sin filas ni esperas. Tu tiempo, tu ritmo." },
];

export default function Features() {
  return (
    <section
      id="el-domo"
      style={{
        padding: "120px 48px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "80px" }}>
        <p
          className="font-display"
          style={{ color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: "16px" }}
        >
          El Espacio
        </p>
        <h2
          className="font-display"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)", lineHeight: 1.2 }}
        >
          Todo lo que necesitas,
          <br />
          <em style={{ color: "var(--accent)" }}>nada que sobre.</em>
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}
      >
        {features.map((f, i) => (
          <div
            key={i}
            style={{
              background: "var(--bg)",
              padding: "40px",
              transition: "background 0.3s",
              cursor: "default",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--bg-card)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--bg)")}
          >
            <span
              style={{
                display: "block",
                color: "var(--accent)",
                fontSize: "1.2rem",
                marginBottom: "20px",
                fontFamily: "serif",
              }}
            >
              {f.icon}
            </span>
            <h3
              className="font-display"
              style={{ fontSize: "1.1rem", fontWeight: 400, color: "var(--text)", marginBottom: "10px" }}
            >
              {f.title}
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.7 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
