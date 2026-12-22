"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type {
  ContributionDay,
  ContributionNumericLevel,
  ContributionWeek,
} from "@/lib/github";

interface ContributionGridProps {
  weeks: readonly ContributionWeek[];
}

interface HoveredCellState {
  day: ContributionDay;
  left: number;
  top: number;
}

const LEVEL_CLASSES: Record<ContributionNumericLevel, string> = {
  0: "bg-neutral-200/80 dark:bg-neutral-800/70",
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

function formatTooltipDate(dateIso: string): string {
  const parsed = new Date(`${dateIso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateIso;
  const month = FULL_MONTH_NAMES[parsed.getUTCMonth()] ?? "";
  const day = parsed.getUTCDate();
  const year = parsed.getUTCFullYear();
  return `${month} ${day}, ${year}`;
}

/**
 * Interactive GitHub green contribution heatmap with month labels,
 * hover/focus tooltip, and rightmost auto-scroll on narrow viewports.
 */
export function ContributionGrid({ weeks }: ContributionGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<HoveredCellState | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  const monthLabels = useMemo(() => {
    const labels: Array<{ colIndex: number; label: string }> = [];
    let lastMonth = -1;
    let lastLabelCol = -4;

    weeks.forEach((week, colIndex) => {
      const firstDay = week.days[0];
      if (!firstDay) return;
      const monthIndex = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();

      if (monthIndex !== lastMonth) {
        if (colIndex - lastLabelCol >= 3) {
          labels.push({
            colIndex,
            label: MONTH_NAMES[monthIndex] ?? "",
          });
          lastLabelCol = colIndex;
        }
        lastMonth = monthIndex;
      }
    });

    return labels;
  }, [weeks]);

  const handleCellActivate = (
    day: ContributionDay,
    target: HTMLElement
  ) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const wrapperRect = wrapper.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();

    const rawLeft = cellRect.left - wrapperRect.left + cellRect.width / 2;
    const clampedLeft = Math.min(
      Math.max(rawLeft, 96),
      Math.max(96, wrapperRect.width - 96)
    );
    const top = cellRect.top - wrapperRect.top;

    setHovered({ day, left: clampedLeft, top });
  };

  return (
    <div ref={wrapperRef} className="relative select-none">
      {hovered && (
        <div
          role="status"
          style={{
            left: hovered.left,
            top: Math.max(0, hovered.top - 8),
          }}
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-mono text-[11px] text-neutral-900 shadow-md tabular-nums dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
        >
          <span className="font-medium">{hovered.day.count}</span>{" "}
          {hovered.day.count === 1 ? "contribution" : "contributions"} on{" "}
          {formatTooltipDate(hovered.day.date)}
        </div>
      )}

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-neutral-50/95 to-transparent dark:from-[#111111]/95"
        />

        <div
          ref={scrollRef}
          data-lenis-prevent
          onMouseLeave={() => setHovered(null)}
          className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="inline-block min-w-max">
            {/* Month labels row */}
            <div className="relative mb-1.5 h-4">
              {monthLabels.map((item) => (
                <span
                  key={`${item.colIndex}-${item.label}`}
                  style={{ left: item.colIndex * 11 }}
                  className="absolute top-0 font-mono text-[10px] leading-none text-neutral-500"
                >
                  {item.label}
                </span>
              ))}
            </div>

            {/* 7 rows x 52-53 columns */}
            <div className="flex gap-[3px]">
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
                          className="h-[8px] w-[8px] rounded-[2px] opacity-0"
                        />
                      );
                    }

                    return (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={`${day.count} ${
                          day.count === 1 ? "contribution" : "contributions"
                        } on ${formatTooltipDate(day.date)}`}
                        onMouseEnter={(e) =>
                          handleCellActivate(day, e.currentTarget)
                        }
                        onFocus={(e) =>
                          handleCellActivate(day, e.currentTarget)
                        }
                        onBlur={() => setHovered(null)}
                        className={`h-[8px] w-[8px] rounded-[2px] transition-shadow hover:ring-1 hover:ring-neutral-900/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-900 dark:hover:ring-white/60 dark:focus-visible:ring-white ${LEVEL_CLASSES[day.level]}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2.5 flex items-center justify-end gap-1.5 font-mono text-[10px] text-neutral-500">
        <span>Less</span>
        <span className="flex items-center gap-[3px]" aria-hidden="true">
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`h-[8px] w-[8px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
        </span>
        <span>More</span>
      </div>
    </div>
  );
}
