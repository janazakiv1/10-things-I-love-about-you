import { useEffect, useState } from "react";

// ---- Change these if you need to ----
const MESSAGE = "You've to wait till 19!";
// 22 December 2026, 00:00 Cairo time (UTC+2 in winter)
const UNLOCK_AT = new Date("2026-12-22T00:00:00+02:00").getTime();

// Colors picked from your site. Swap the hex values for the exact ones in styles.css if they differ.
const COLORS = {
  cream: "#fff8f4",
  brown: "#6b4a3a",
  brownText: "#5a3e33",
  blush: "#f3dce0",
  tan: "#c4a07c",
  rose: "#f0a6c0",
};
// -------------------------------------

function getTimeLeft() {
  const diff = UNLOCK_AT - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown({ children }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    if (!timeLeft) return;
    const id = setInterval(() => {
      const next = getTimeLeft();
      setTimeLeft(next);
      if (!next) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // It's 22 December (or later): show the real website
  if (!timeLeft) return children;

  const units = [
    ["Days", timeLeft.days],
    ["Hours", pad(timeLeft.hours)],
    ["Minutes", pad(timeLeft.minutes)],
    ["Seconds", pad(timeLeft.seconds)],
  ];

  return (
    <main style={styles.page}>
      <h1 style={styles.message}>{MESSAGE}</h1>

      <div style={styles.row} role="timer" aria-label="Time left until the page opens">
        {units.map(([label, value]) => (
          <div key={label} style={styles.card}>
            <span style={styles.number}>{value}</span>
            <span style={styles.label}>{label}</span>
          </div>
        ))}
      </div>

      <div style={styles.band} aria-hidden="true" />
    </main>
  );
}

const serif = "'Playfair Display', Georgia, 'Times New Roman', serif";
const mono = "'Courier New', Courier, monospace";

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "3rem",
    padding: "2rem 1.25rem 7rem",
    background: COLORS.cream,
    color: COLORS.brownText,
    fontFamily: serif,
    textAlign: "center",
    boxSizing: "border-box",
    position: "relative",
  },
  message: {
    margin: 0,
    fontSize: "clamp(1.8rem, 6vw, 3.2rem)",
    fontWeight: 400,
    fontStyle: "italic",
    lineHeight: 1.25,
    color: COLORS.brown,
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "clamp(0.75rem, 3vw, 1.5rem)",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: "6.5rem",
    padding: "1.1rem 1rem 1rem",
    background: COLORS.blush,
    borderTop: `6px dotted ${COLORS.tan}`,
  },
  number: {
    fontSize: "clamp(2.4rem, 9vw, 4.5rem)",
    fontWeight: 700,
    lineHeight: 1,
    color: COLORS.brown,
    fontVariantNumeric: "tabular-nums",
  },
  label: {
    marginTop: "0.6rem",
    fontFamily: mono,
    fontSize: "0.85rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: COLORS.brownText,
  },
  // brown strip along the bottom, like the footer on your site
  band: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "4.5rem",
    background: COLORS.brown,
    borderTop: `4px solid ${COLORS.rose}`,
  },
};