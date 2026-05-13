"use client";
import { useState } from "react";
import { addDays, format, isBefore, startOfDay, differenceInCalendarDays } from "date-fns";
import { es } from "date-fns/locale";

// Simulated blocked dates (replace with real Supabase data)
const BLOCKED_DATES = [
  new Date(2025, 5, 20), new Date(2025, 5, 21), new Date(2025, 5, 22),
  new Date(2025, 6, 4), new Date(2025, 6, 5), new Date(2025, 6, 6),
];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function isBlocked(date: Date) {
  return BLOCKED_DATES.some((d) => isSameDay(d, date));
}

function isInRange(date: Date, start: Date, end: Date) {
  return date > start && date < end;
}

export default function BookingCalendar({
  onDatesSelected,
}: {
  onDatesSelected: (checkIn: Date, checkOut: Date) => void;
}) {
  const today = startOfDay(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selecting, setSelecting] = useState<"start" | "end">("start");
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [hover, setHover] = useState<Date | null>(null);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const handleDayClick = (date: Date) => {
    if (isBefore(date, today) || isBlocked(date)) return;

    if (selecting === "start") {
      setCheckIn(date);
      setSelecting("end");
    } else {
      if (!checkIn || date <= checkIn) {
        setCheckIn(date);
        setSelecting("end");
        return;
      }
      // Check no blocked dates in range
      const nights = differenceInCalendarDays(date, checkIn);
      let hasBlocked = false;
      for (let i = 0; i <= nights; i++) {
        if (isBlocked(addDays(checkIn, i))) { hasBlocked = true; break; }
      }
      if (hasBlocked) return;
      onDatesSelected(checkIn, date);
    }
  };

  const days: Array<{ date: Date | null; day: number }> = [];
  for (let i = 0; i < firstDay; i++) days.push({ date: null, day: 0 });
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({ date: new Date(year, month, d), day: d });
  }

  const weeks: typeof days[] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  return (
    <div style={{ maxWidth: "680px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
        }}
      >
        <button
          onClick={prevMonth}
          style={{
            background: "none", border: "1px solid var(--border)",
            color: "var(--text-muted)", width: "36px", height: "36px",
            borderRadius: "var(--radius)", cursor: "pointer", fontSize: "0.9rem",
          }}
        >
          ‹
        </button>
        <span
          className="font-display"
          style={{ color: "var(--text)", fontSize: "1.1rem", letterSpacing: "0.05em" }}
        >
          {format(currentMonth, "MMMM yyyy", { locale: es }).replace(/^\w/, (c) => c.toUpperCase())}
        </span>
        <button
          onClick={nextMonth}
          style={{
            background: "none", border: "1px solid var(--border)",
            color: "var(--text-muted)", width: "36px", height: "36px",
            borderRadius: "var(--radius)", cursor: "pointer", fontSize: "0.9rem",
          }}
        >
          ›
        </button>
      </div>

      {/* Day headers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: "8px" }}>
        {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              color: "var(--text-subtle)",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "8px 0",
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      {weeks.map((week, wi) => (
        <div key={wi} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
          {week.map((cell, di) => {
            if (!cell.date) {
              return <div key={di} />;
            }
            const date = cell.date;
            const isPast = isBefore(date, today);
            const blocked = isBlocked(date);
            const isCheckIn = checkIn && isSameDay(date, checkIn);
            const isHoverEnd = hover && checkIn && selecting === "end";
            const inRange = checkIn && hover && selecting === "end" && isInRange(date, checkIn, hover);
            const isToday = isSameDay(date, today);

            let bg = "transparent";
            let color = "var(--text)";
            let border = "none";

            if (isPast || blocked) {
              color = "var(--text-subtle)";
            } else if (isCheckIn) {
              bg = "var(--accent)";
              color = "var(--bg)";
            } else if (inRange) {
              bg = "rgba(201,169,110,0.15)";
            } else if (isToday) {
              border = "1px solid var(--accent)";
              color = "var(--accent)";
            }

            return (
              <div
                key={di}
                onClick={() => handleDayClick(date)}
                onMouseEnter={() => setHover(date)}
                onMouseLeave={() => setHover(null)}
                style={{
                  textAlign: "center",
                  padding: "10px 4px",
                  cursor: isPast || blocked ? "not-allowed" : "pointer",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    borderRadius: isCheckIn ? "50%" : "var(--radius)",
                    background: bg,
                    color,
                    fontSize: "0.875rem",
                    border,
                    transition: "all 0.15s",
                    textDecoration: blocked ? "line-through" : "none",
                    opacity: isPast ? 0.35 : 1,
                  }}
                >
                  {cell.day}
                </span>
              </div>
            );
          })}
        </div>
      ))}

      <div
        style={{
          display: "flex",
          gap: "24px",
          marginTop: "24px",
          padding: "16px",
          background: "var(--bg-elevated)",
          borderRadius: "var(--radius)",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: "20px", height: "20px", borderRadius: "50%",
              background: "var(--accent)", display: "inline-block",
            }}
          />
          Llegada seleccionada
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: "20px", height: "20px", borderRadius: "var(--radius)",
              background: "rgba(201,169,110,0.15)", border: "1px solid var(--border)",
              display: "inline-block",
              textDecoration: "line-through",
              textAlign: "center",
              lineHeight: "20px",
              fontSize: "0.7rem",
              color: "var(--text-subtle)",
            }}
          >
            ×
          </span>
          No disponible
        </div>
      </div>

      <p
        style={{
          color: "var(--accent)",
          fontSize: "0.85rem",
          marginTop: "20px",
          padding: "12px 16px",
          background: "rgba(201,169,110,0.06)",
          borderLeft: "2px solid var(--accent)",
        }}
      >
        {selecting === "start"
          ? "Selecciona tu fecha de llegada"
          : checkIn
          ? `Llegada: ${format(checkIn, "d MMM", { locale: es })} — Ahora selecciona tu fecha de salida`
          : "Selecciona fechas"}
      </p>
    </div>
  );
}
