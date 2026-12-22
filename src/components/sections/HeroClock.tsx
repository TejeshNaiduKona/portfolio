"use client";

import { useSyncExternalStore } from "react";

const TIMEZONE = "Asia/Kolkata";
const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;
let currentTimeString = "";

function formatIstWithSeconds(date: Date): string {
  const formatted = date.toLocaleTimeString("en-GB", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return `${formatted} IST`;
}

function subscribeToClock(callback: () => void) {
  if (clockListeners.size === 0) {
    currentTimeString = formatIstWithSeconds(new Date());
    clockTimer = setInterval(() => {
      currentTimeString = formatIstWithSeconds(new Date());
      clockListeners.forEach((listener) => listener());
    }, 1000);
  }
  clockListeners.add(callback);

  return () => {
    clockListeners.delete(callback);
    if (clockListeners.size === 0 && clockTimer !== null) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

function getClockSnapshot() {
  return currentTimeString;
}

function getClockServerSnapshot() {
  return "--:--:-- IST";
}

/**
 * Live ticking Asia/Kolkata IST clock in tabular monospace figures.
 */
export function HeroClock() {
  const time = useSyncExternalStore(
    subscribeToClock,
    getClockSnapshot,
    getClockServerSnapshot
  );

  return (
    <span
      className="font-mono text-xs text-neutral-500 tabular-nums"
      aria-label="Current time in India Standard Time"
    >
      {time}
    </span>
  );
}
