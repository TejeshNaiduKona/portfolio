"use client";

import { useSyncExternalStore } from "react";

const TIMEZONE = "Asia/Kolkata";
const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;
let currentSecondsTime = "";
let currentShortTime = "";

function formatIstSnapshot(now: Date) {
  const seconds = now.toLocaleTimeString("en-GB", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  currentSecondsTime = `${seconds} IST`;

  currentShortTime = now
    .toLocaleTimeString("en-US", {
      timeZone: TIMEZONE,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase();
}

function subscribeToIstClock(callback: () => void) {
  if (clockListeners.size === 0) {
    formatIstSnapshot(new Date());
    clockTimer = setInterval(() => {
      formatIstSnapshot(new Date());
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

const getSecondsSnapshot = () => currentSecondsTime;
const getSecondsServerSnapshot = () => "--:--:-- IST";
const getShortSnapshot = () => currentShortTime;
const getShortServerSnapshot = () => "--:--";

interface IstClockProps {
  variant: "seconds" | "short";
}

/**
 * Shared Asia/Kolkata live clock leaf supporting seconds (`Hero`) and short (`Footer`).
 */
export function IstClock({ variant }: IstClockProps) {
  const time = useSyncExternalStore(
    subscribeToIstClock,
    variant === "seconds" ? getSecondsSnapshot : getShortSnapshot,
    variant === "seconds" ? getSecondsServerSnapshot : getShortServerSnapshot
  );

  if (variant === "seconds") {
    return (
      <span
        className="font-mono text-xs text-neutral-500 tabular-nums"
        aria-label="Current time in India Standard Time"
      >
        {time}
      </span>
    );
  }

  return <span className="tabular-nums">{time}</span>;
}
