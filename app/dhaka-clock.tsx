"use client";

import { useEffect, useState } from "react";

const zones = [
  { label: "Dhaka", zone: "Asia/Dhaka" },
  { label: "UTC", zone: "UTC" },
].map(({ label, zone }) => ({
  label,
  date: new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, day: "2-digit", month: "short", year: "numeric",
  }),
  time: new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, hour: "2-digit", minute: "2-digit",
  }),
}));

export function DhakaClock() {
  const [minute, setMinute] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setMinute(Math.floor(Date.now() / 60000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const instant = minute === null ? null : new Date(minute * 60000);

  return (
    <div className="dhaka-clock">
      {zones.map(({ label, date, time }) => (
        <div key={label}>
          <strong>{label}</strong>{" "}
          <time dateTime={instant?.toISOString()}>
            {instant ? date.format(instant) : "—"} · {instant ? time.format(instant) : "—"}
          </time>
        </div>
      ))}
    </div>
  );
}
