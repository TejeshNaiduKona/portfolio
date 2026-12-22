"use client";

import { useSyncExternalStore } from "react";

const TIMEZONE = "Asia/Kolkata";
const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;
let currentTimeString = "";

function formatIstShort(date: Date): string {
  return date
    .toLocaleTimeString("en-US", {
      timeZone: TIMEZONE,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase();
}

function subscribeToFooterClock(callback: () => void) {
  if (clockListeners.size === 0) {
    currentTimeString = formatIstShort(new Date());
    clockTimer = setInterval(() => {
      currentTimeString = formatIstShort(new Date());
      clockListeners.forEach((listener) => listener());
    }, 15_000);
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

function getFooterClockSnapshot() {
  return currentTimeString;
}

function getFooterClockServerSnapshot() {
  return "--:--";
}

/**
 * Live Asia/Kolkata time formatted in compact 12-hour lowercase (e.g. `10:15 pm`).
 */
export function FooterClock() {
  const time = useSyncExternalStore(
    subscribeToFooterClock,
    getFooterClockSnapshot,
    getFooterClockServerSnapshot
  );

  return <span className="tabular-nums">{time}</span>;
}
