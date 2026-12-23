"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import type {
  ContributionDay,
  ContributionNumericLevel,
  ContributionWeek,
} from "@/lib/github";

interface ContributionGridProps {
  totalContributions: number;
  weeks: readonly ContributionWeek[];
}

const LEVEL_CLASSES: Record<ContributionNumericLevel, string> = {
  0: "bg-neutral-200/75 dark:bg-neutral-800/60",
  1: "bg-[#9BE9A8] dark:bg-[#0E4429]",
  2: "bg-[#40C463] dark:bg-[#006D32]",
  3: "bg-[#30A14E] dark:bg-[#26A641]",
  4: "bg-[#216E39] dark:bg-[#39D353]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const FULL_MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function formatHoverDate(dateIso: string): string {
  const parsed = new Date(`${dateIso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateIso;
  const month = FULL_MONTH_NAMES[parsed.getUTCMonth()] ?? "";
  const day = parsed.getUTCDate();
  const year = parsed.getUTCFullYear();
  return `${month} ${day}, ${year}`;
}

interface HeatmapCellsProps {
  weeks: readonly ContributionWeek[];
  onSelectDay: (day: ContributionDay | null) => void;
}

const HeatmapCells = memo(function HeatmapCells({
  weeks,
  onSelectDay,
}: HeatmapCellsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  const monthLabels = useMemo(() => {
    const labels: Array<{ weekIndex: number; label: string }> = [];

    weeks.forEach((week, weekIndex) => {
      const monthStartDay = week.days.find((d) => d.date.endsWith("-01"));
      if (!monthStartDay) return;
      const monthIndex = new Date(
        `${monthStartDay.date}T00:00:00Z`
      ).getUTCMonth();
      labels.push({
        weekIndex,
        label: MONTH_NAMES[monthIndex] ?? "",
      });
    });

    const firstDay = weeks[0]?.days[0];
    if (
      firstDay &&
      (labels.length === 0 || labels[0].weekIndex >= 3)
    ) {
      const startMonthIndex = new Date(
        `${firstDay.date}T00:00:00Z`
      ).getUTCMonth();
      labels.unshift({
        weekIndex: 0,
        label: MONTH_NAMES[startMonthIndex] ?? "",
      });
    }

    return labels;
  }, [weeks]);

  const gridStyle = useMemo(
    () => ({
      gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
    }),
    [weeks.length]
  );

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      onMouseLeave={() => onSelectDay(null)}
      className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className="w-full min-w-[640px]">
        {/* Aligned month labels */}
        <div className="mb-1.5 grid h-4 gap-[3px]" style={gridStyle}>
          {monthLabels.map((marker) => (
            <span
              key={`${marker.weekIndex}-${marker.label}`}
              style={{ gridColumnStart: marker.weekIndex + 1 }}
              className="row-start-1 w-0 overflow-visible whitespace-nowrap font-mono text-[10px] leading-none text-neutral-500"
            >
              {marker.label}
            </span>
          ))}
        </div>

        {/* 52-53 week x 7 day full-width CSS grid */}
        <div className="grid gap-[3px]" style={gridStyle}>
          {weeks.map((week, weekIdx) => (
            <div
              key={week.days[0]?.date ?? weekIdx}
              className="flex flex-col gap-[3px]"
            >
              {Array.from({ length: 7 }, (_, rowIdx) => {
                const day = week.days.find((d) => d.weekday === rowIdx);
                if (!day) {
                  return (
                    <span
                      key={rowIdx}
                      aria-hidden="true"
                      className="aspect-square w-full rounded-[2px] opacity-0"
                    />
                  );
                }

                return (
                  <button
                    key={day.date}
                    type="button"
                    aria-label={`${day.count} ${
                      day.count === 1 ? "contribution" : "contributions"
                    } on ${formatHoverDate(day.date)}`}
                    onMouseEnter={() => onSelectDay(day)}
                    onFocus={() => onSelectDay(day)}
                    onBlur={() => onSelectDay(null)}
                    className={`aspect-square w-full rounded-[2px] transition-shadow hover:ring-1 hover:ring-neutral-900/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-900 dark:hover:ring-white/60 dark:focus-visible:ring-white ${LEVEL_CLASSES[day.level]}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

/**
 * Full-width interactive GitHub green contribution heatmap with aligned
 * month labels, rightmost auto-scroll on mobile, and inline hover status.
 */
export function ContributionGrid({
  totalContributions,
  weeks,
}: ContributionGridProps) {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  return (
    <div className="select-none">
      <HeatmapCells weeks={weeks} onSelectDay={setHoveredDay} />

      {/* Bottom status + legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
          {hoveredDay ? (
            <>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">
                {hoveredDay.count}
              </span>{" "}
              {hoveredDay.count === 1 ? "contribution" : "contributions"} on{" "}
              {formatHoverDate(hoveredDay.date)}
            </>
          ) : (
            <>
              {totalContributions.toLocaleString("en-US")} contributions in the
              last year
            </>
          )}
        </p>

        <div className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
          <span>Less</span>
          <span className="flex items-center gap-[3px]" aria-hidden="true">
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
              />
            ))}
          </span>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
