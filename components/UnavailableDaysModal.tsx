"use client";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  TriangleAlert,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  countDays,
  eachDay,
  formatDayWithWeekday,
  formatRange,
  toKey,
} from "@/lib/data-utils";
import type { BookedCall, UnavailableRange } from "@/lib/types";

const WEEKDAY_LABELS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type UnavailableDaysModalProps = {
  existing: UnavailableRange[];
  bookedCalls: BookedCall[];
  onClose: () => void;
  onAdd: (range: { start: string; end: string; note: string }) => void;
};

export default function UnavailableDaysModal({
  existing,
  bookedCalls,
  onClose,
  onAdd,
}: UnavailableDaysModalProps) {
  const today = new Date();
  const todayKey = toKey(today);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [note, setNote] = useState("");

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Days that are already marked unavailable can't be picked again
  const blocked = new Set(existing.flatMap((r) => eachDay(r.start, r.end)));

  const effectiveEnd = start ? (end ?? start) : null;

  const isPrevDisabled =
    viewYear * 12 + viewMonth <= today.getFullYear() * 12 + today.getMonth();

  const goToPrevMonth = () => {
    if (isPrevDisabled) return;

    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handlePick = (key: string) => {
    // Start a new selection
    if (!start || end) {
      setStart(key);
      setEnd(null);
      return;
    }

    // Clicked before the start -> move the start
    if (key < start) {
      setStart(key);
      return;
    }

    // Don't allow a range that swallows an already-unavailable day
    const crossesBlocked = eachDay(start, key).some((d) => blocked.has(d));

    if (crossesBlocked) {
      setStart(key);
      setEnd(null);
      return;
    }

    setEnd(key);
  };

  // Build the month grid (week starts on Monday)
  const firstWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (string | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) =>
      toKey(new Date(viewYear, viewMonth, i + 1)),
    ),
  ];

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" },
  );

  // Existing ranges that touch the month being viewed
  const monthStartKey = toKey(new Date(viewYear, viewMonth, 1));
  const monthEndKey = toKey(new Date(viewYear, viewMonth + 1, 0));
  const existingInView = existing.filter(
    (r) => r.start <= monthEndKey && r.end >= monthStartKey,
  );

  // Booked calls that fall inside the selected range
  const conflicts =
    start && effectiveEnd
      ? bookedCalls
          .filter((c) => c.date >= start && c.date <= effectiveEnd)
          .sort((a, b) => a.date.localeCompare(b.date))
      : [];

  const totalDays = start && effectiveEnd ? countDays(start, effectiveEnd) : 0;

  const handleAdd = () => {
    if (!start || !effectiveEnd) return;

    onAdd({ start, end: effectiveEnd, note: note.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Add unavailable days"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[385px] max-h-[calc(100vh-32px)] overflow-y-auto bg-white rounded-2xl p-6 flex flex-col gap-4 shadow-[0_16px_48px_rgba(0,0,0,0.2)]"
      >
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-semibold text-[#18171D]">
              Add unavailable days
            </h3>
            <p className="text-xs text-[#5F5F69]">
              Pick the days you’re not available. No one can book you on these
              days.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 text-[#5F5F69] hover:text-[#18171D]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* CALENDAR */}
        <div className="border border-[#E2E0E6] rounded-xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={goToPrevMonth}
              disabled={isPrevDisabled}
              aria-label="Previous month"
              className="p-1 text-[#5F5F69] disabled:text-[#C4C3CA] disabled:cursor-not-allowed"
            >
              <ChevronLeft className="size-3.5" />
            </button>
            <p className="text-xs font-semibold text-[#18171D]">{monthLabel}</p>
            <button
              type="button"
              onClick={goToNextMonth}
              aria-label="Next month"
              className="p-1 text-[#5F5F69]"
            >
              <ChevronRight className="size-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-y-1">
            {WEEKDAY_LABELS.map((label) => (
              <div
                key={label}
                className="h-7 flex items-center justify-center text-[10px] font-medium text-[#8A8A96]"
              >
                {label}
              </div>
            ))}

            {cells.map((key, index) => {
              if (key === null) {
                return <div key={`empty-${index}`} className="h-10" />;
              }

              const disabled = key < todayKey || blocked.has(key);
              const isEndpoint = key === start || key === effectiveEnd;
              const inRange =
                !!start && !!effectiveEnd && key > start && key < effectiveEnd;

              let style = "";

              if (disabled) {
                style = "text-[#C4C3CA] cursor-not-allowed";
              } else if (isEndpoint) {
                style = "bg-[#18171D] text-white font-semibold rounded-lg";
              } else if (inRange) {
                style = "bg-[#E9E7EE] text-[#18171D]";
              } else {
                style = "text-[#18171D] hover:bg-[#F5F6F9] rounded-lg";
              }

              return (
                <button
                  type="button"
                  key={key}
                  disabled={disabled}
                  onClick={() => handlePick(key)}
                  className={`h-10 w-full flex items-center justify-center text-[13px] ${style}`}
                >
                  {Number(key.slice(8))}
                </button>
              );
            })}
          </div>

          {existingInView.map((range) => (
            <p key={range.id} className="text-[10px] text-[#8A8A96]">
              {formatRange(range.start, range.end)} is already unavailable
              {range.note ? ` (${range.note})` : ""}
            </p>
          ))}
        </div>

        {/* SELECTION SUMMARY */}
        <div className="bg-[#F3F2F0] rounded-lg px-3 py-2.5 flex items-center gap-2">
          <CalendarDays className="size-3.5 text-[#5F5F69] shrink-0" />
          {start && effectiveEnd ? (
            <p className="text-xs font-semibold text-[#18171D]">
              {start === effectiveEnd
                ? formatDayWithWeekday(start)
                : `${formatDayWithWeekday(start)} – ${formatDayWithWeekday(effectiveEnd)}`}{" "}
              · {totalDays} {totalDays === 1 ? "day" : "days"} unavailable
            </p>
          ) : (
            <p className="text-xs text-[#8A8A96]">
              Select a start date and an end date
            </p>
          )}
        </div>

        {/* NOTE */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="unavailable-note"
            className="text-xs font-semibold text-[#18171D]"
          >
            Note for yourself (optional)
          </label>
          <input
            id="unavailable-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Travelling, shoot, holiday"
            maxLength={60}
            className="h-10 px-3 border border-[#E2E0E6] rounded-lg text-sm text-[#18171D] placeholder:text-[#A09FA8] outline-none focus:border-[#18171D]"
          />
        </div>

        {/* CONFLICT WARNING */}
        {conflicts.length > 0 && (
          <div className="bg-[#FDF1E3] border border-[#F6DDB9] rounded-xl p-4 flex flex-col gap-2">
            <p className="flex items-center gap-2 text-xs font-semibold text-[#B45309]">
              <TriangleAlert className="size-3.5 shrink-0" />
              {conflicts.length} booked{" "}
              {conflicts.length === 1 ? "call falls" : "calls fall"} on{" "}
              {conflicts.length === 1 ? "this day" : "these days"}
            </p>

            <div className="flex flex-col gap-1">
              {conflicts.map((call) => (
                <p key={call.id} className="text-xs text-[#18171D]">
                  <span className="font-semibold">{call.name}</span>
                  <span className="text-[#5F5F69]">
                    {"  "}
                    {formatDayWithWeekday(call.date)} · {call.time} ·{" "}
                    {call.type}
                  </span>
                </p>
              ))}
            </div>

            <p className="text-xs text-[#B45309]">
              {conflicts.length === 1 ? "This call stays" : "These calls stay"}{" "}
              booked. If you can’t make {conflicts.length === 1 ? "it" : "one"},
              cancel it from Upcoming — they’ll get your booking link to pick
              another time.
            </p>
          </div>
        )}

        {/* FOOTER */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg border border-[#E2E0E6] text-sm font-semibold text-[#18171D] hover:bg-[#F5F6F9]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!start}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              start
                ? "bg-[#18171D] text-white cursor-pointer"
                : "bg-[#ECEAE7] text-[#A09FA8] cursor-not-allowed"
            }`}
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  );
}
