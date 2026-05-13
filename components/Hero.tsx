"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const items = el.querySelectorAll(".reveal");
    items.forEach((item, i) => {
      (item as HTMLElement).style.animationDelay = `${i * 120}ms`;
      item.classList.add("animate-fade-up");
    });
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Background gradient mesh */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(201,169,110,0.08) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 20% 70%, rgba(74,124,89,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Noise texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
        }}
      />

      {/* Domo illustration */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "min(400px, 45vw)",
          opacity: 0.15,
        }}
      >
        <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="200" cy="260" rx="180" ry="20" fill="rgba(201,169,110,0.3)" />
          <path
            d="M200 40 C280 40 360 120 360 240 L40 240 C40 120 120 40 200 40Z"
            fill="none"
            stroke="rgba(201,169,110,0.6)"
            strokeWidth="1.5"
          />
          {[30, 60, 90, 120, 150, 180].map((angle) => (
            <line
              key={angle}
              x1="200"
              y1="40"
              x2={200 + 160 * Math.cos((angle * Math.PI) / 180)}
              y2={40 + 200 * Math.sin((angle * Math.PI) / 180)}
              stroke="rgba(201,169,110,0.2)"
              strokeWidth="0.8"
            />
          ))}
          {[80, 120, 160, 200, 240].map((y) => (
            <path
              key={y}
              d={`M${200 - Math.sqrt(Math.max(0, (200 * 200 * (y - 40)) / 200))} ${y} Q200 ${y - 10} ${200 + Math.sqrt(Math.max(0, (200 * 200 * (y - 40)) / 200))} ${y}`}
              fill="none"
              stroke="rgba(201,169,110,0.15)"
              strokeWidth="0.8"
            />
          ))}
          <rect x="180" y="200" width="40" height="40" fill="rgba(201,169,110,0.1)" stroke="rgba(201,169,110,0.3)" strokeWidth="1" />
          <path d="M180 200 L200 185 L220 200" fill="none" stroke="rgba(201,169,110,0.4)" strokeWidth="1" />
        </svg>
      </div>

      {/* Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "24px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "linear-gradient(to bottom, rgba(15,14,11,0.8) 0%, transparent 100%)",
          backdropFilter: "blur(0px)",
        }}
      >
        <span
          className="font-display"
          style={{ fontSize: "1.3rem", color: "var(--accent)", letterSpacing: "0.05em" }}
        >
          Domo del Bosque
        </span>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["El Domo", "Experiencias", "Reservar"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
            >
              {item}
            </a>
          ))}
          <a
            href="https://wa.me/50688888888"
            style={{
              background: "var(--accent)",
              color: "var(--bg)",
              padding: "8px 20px",
              borderRadius: "2px",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            WhatsApp
          </a>
        </div>
      </nav>

      {/* Hero text */}
      <div
        ref={textRef}
        style={{
          padding: "0 48px 80px",
          maxWidth: "900px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <p
          className="reveal opacity-0-init font-display"
          style={{
            fontSize: "0.85rem",
            color: "var(--accent)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}
        >
          Glamping · Costa Rica
        </p>
        <h1
          className="reveal opacity-0-init font-display"
          style={{
            fontSize: "clamp(3rem, 7vw, 5.5rem)",
            fontWeight: 300,
            lineHeight: 1.05,
            color: "var(--text)",
            marginBottom: "24px",
          }}
        >
          Duerme bajo
          <br />
          <em style={{ color: "var(--accent)", fontStyle: "italic" }}>las estrellas</em>
          <br />
          del bosque.
        </h1>
        <p
          className="reveal opacity-0-init"
          style={{
            color: "var(--text-muted)",
            fontSize: "1rem",
            maxWidth: "440px",
            marginBottom: "40px",
            lineHeight: 1.7,
          }}
        >
          Un domo geodésico de lujo en pleno corazón de la naturaleza costarricense.
          Desconéctate del mundo sin renunciar al confort.
        </p>
        <div className="reveal opacity-0-init" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <a
            href="#reservar"
            style={{
              background: "var(--accent)",
              color: "var(--bg)",
              padding: "16px 40px",
              borderRadius: "2px",
              fontSize: "0.8rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              textDecoration: "none",
              fontWeight: 500,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--accent-light)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--accent)")}
          >
            Ver disponibilidad
          </a>
          <span style={{ color: "var(--text-subtle)", fontSize: "0.8rem" }}>
            Desde <strong style={{ color: "var(--text)", fontWeight: 400 }}>$120</strong> / noche
          </span>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(to right, transparent, var(--border), transparent)",
        }}
      />
    </section>
  );
}
