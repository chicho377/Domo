"use client";

// Placeholder gallery using SVG nature-themed illustrations
const images = [
  { label: "El Domo", size: "large" },
  { label: "Interior", size: "small" },
  { label: "Vistas", size: "small" },
  { label: "Baño", size: "medium" },
  { label: "Alrededores", size: "medium" },
];

function PlaceholderImage({ label, color = "var(--bg-elevated)" }: { label: string; color?: string }) {
  return (
    <div
      style={{
        background: color,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid var(--border)",
        minHeight: "200px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background pattern */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.3 }}
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`g-${label}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(201,169,110,0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#g-${label})`} />
        {/* Stars */}
        {[...Array(12)].map((_, i) => (
          <circle
            key={i}
            cx={30 + (i * 37) % 340}
            cy={20 + (i * 29) % 100}
            r={i % 3 === 0 ? 1.5 : 0.8}
            fill="rgba(201,169,110,0.4)"
          />
        ))}
        {/* Ground/trees */}
        <ellipse cx="200" cy="280" rx="200" ry="30" fill="rgba(74,124,89,0.2)" />
        <path d="M60 220 L80 160 L100 220Z" fill="rgba(74,124,89,0.25)" />
        <path d="M320 230 L345 165 L370 230Z" fill="rgba(74,124,89,0.2)" />
        <path d="M130 240 L155 190 L180 240Z" fill="rgba(74,124,89,0.15)" />
        {/* Domo */}
        <path
          d="M200 120 C230 120 260 150 260 200 L140 200 C140 150 170 120 200 120Z"
          fill="none"
          stroke="rgba(201,169,110,0.35)"
          strokeWidth="1.5"
        />
        <path d="M160 200 L200 120 L240 200" fill="none" stroke="rgba(201,169,110,0.2)" strokeWidth="0.8" />
        <path d="M140 170 Q200 155 260 170" fill="none" stroke="rgba(201,169,110,0.15)" strokeWidth="0.8" />
        {/* Moon */}
        <path d="M340 50 C348 42 360 42 360 50 C360 60 348 66 340 60 C334 54 334 56 340 50Z" fill="rgba(201,169,110,0.3)" />
      </svg>
      <span
        className="font-display"
        style={{
          position: "relative",
          color: "var(--text-muted)",
          fontSize: "0.75rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      <span
        style={{
          position: "relative",
          color: "var(--text-subtle)",
          fontSize: "0.65rem",
          marginTop: "4px",
          letterSpacing: "0.1em",
        }}
      >
        Foto próximamente
      </span>
    </div>
  );
}

export default function Gallery() {
  return (
    <section
      id="experiencias"
      style={{ padding: "0 0 120px", overflow: "hidden" }}
    >
      <div style={{ padding: "0 48px 60px" }}>
        <p
          className="font-display"
          style={{ color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.8rem", marginBottom: "16px" }}
        >
          Galería
        </p>
        <h2
          className="font-display"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)" }}
        >
          Un lugar para
          <em style={{ color: "var(--accent)" }}> recordar.</em>
        </h2>
      </div>

      {/* Grid layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gridTemplateRows: "280px 280px",
          gap: "4px",
          padding: "0 48px",
        }}
      >
        <div style={{ gridColumn: "1 / 7", gridRow: "1 / 2" }}>
          <PlaceholderImage label="El Domo — Vista exterior" />
        </div>
        <div style={{ gridColumn: "7 / 10", gridRow: "1 / 2" }}>
          <PlaceholderImage label="Interior" />
        </div>
        <div style={{ gridColumn: "10 / 13", gridRow: "1 / 2" }}>
          <PlaceholderImage label="Baño" />
        </div>
        <div style={{ gridColumn: "1 / 5", gridRow: "2 / 3" }}>
          <PlaceholderImage label="Terraza" />
        </div>
        <div style={{ gridColumn: "5 / 9", gridRow: "2 / 3" }}>
          <PlaceholderImage label="Bosque" />
        </div>
        <div style={{ gridColumn: "9 / 13", gridRow: "2 / 3" }}>
          <PlaceholderImage label="Amanecer" />
        </div>
      </div>

      <p
        style={{
          textAlign: "center",
          color: "var(--text-subtle)",
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
          marginTop: "24px",
          padding: "0 48px",
        }}
      >
        Reemplaza estas imágenes con tus fotos reales en <code style={{ color: "var(--text-muted)" }}>public/gallery/</code>
      </p>
    </section>
  );
}
