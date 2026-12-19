"use client";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatTime } from "@/lib/time-utils";

type Slot = { start: string; end: string };
type DayOption = { name: string; hasSlots: boolean };

type CopyHoursPopoverProps = {
  sourceIndex: number;
  days: DayOption[]; // all 7 days, in order
  slots: Slot[]; // the source day's slots
  onCopy: (targetIndexes: number[]) => void;
};

export default function CopyHoursPopover({
  sourceIndex,
  days,
  slots,
  onCopy,
}: CopyHoursPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`px-3 rounded-lg text-xs font-medium hover:text-[#18171D] ${
          open ? "text-[#18171D]" : "text-[#8A8A96]"
        }`}
      >
        Copy
      </button>

      {/* Body only mounts while open, so the checkboxes reset every time */}
      {open && (
        <PopoverBody
          sourceIndex={sourceIndex}
          days={days}
          slots={slots}
          onClose={() => setOpen(false)}
          onCopy={onCopy}
        />
      )}
    </div>
  );
}

type PopoverBodyProps = CopyHoursPopoverProps & {
  onClose: () => void;
};

function PopoverBody({
  sourceIndex,
  days,
  slots,
  onClose,
  onCopy,
}: PopoverBodyProps) {
  const bodyRef = useRef<HTMLDivElement>(null);

  // Default: Monday–Friday (except the source day) are pre-selected
  const [selected, setSelected] = useState<Set<number>>(
    () =>
      new Set(
        days
          .map((_, index) => index)
          .filter((index) => index !== sourceIndex && index < 5),
      ),
  );

  // Make sure the popover is visible, even if it opens near the bottom
  // of the scrollable page
  useEffect(() => {
    bodyRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);

  const toggle = (index: number) => {
    setSelected((prev) => {
      const next = new Set(prev);

      if (next.has(index)) next.delete(index);
      else next.add(index);

      return next;
    });
  };

  const count = selected.size;

  const summary = slots
    .map((slot) => `${formatTime(slot.start)} – ${formatTime(slot.end)}`)
    .join(", ");

  const handleCopy = () => {
    if (count === 0) return;

    onCopy([...selected]);
    onClose();
  };

  return (
    <div
      ref={bodyRef}
      className="absolute right-0 top-full mt-2 z-50 w-[250px] bg-white border border-[#E2E0E6] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.14)] p-4 flex flex-col gap-3"
    >
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-[#18171D]">
          Copy {days[sourceIndex].name}’s hours to
        </p>
        <p className="text-xs text-[#5F5F69]">{summary}</p>
      </div>

      <div className="flex flex-col">
        {days.map((day, index) => {
          if (index === sourceIndex) return null;

          const checked = selected.has(index);

          return (
            <button
              type="button"
              key={day.name}
              role="checkbox"
              aria-checked={checked}
              onClick={() => toggle(index)}
              className="flex items-center gap-3 py-2 text-left"
            >
              <span
                className={`size-[18px] rounded-[5px] flex items-center justify-center shrink-0 border ${
                  checked
                    ? "bg-[#18171D] border-[#18171D]"
                    : "bg-white border-[#D8D5CF]"
                }`}
              >
                {checked && <Check className="size-3 text-white" />}
              </span>

              <span className="text-sm text-[#18171D] flex-1">{day.name}</span>

              {!day.hasSlots && (
                <span className="text-[11px] text-[#8A8A96]">Turns it on</span>
              )}
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-[#8A8A96]">
        Replaces the hours on the days you pick.
      </p>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-[#E2E0E6] text-[13px] font-semibold text-[#18171D] hover:bg-[#F5F6F9]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleCopy}
          disabled={count === 0}
          className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
            count > 0
              ? "bg-[#18171D] text-white cursor-pointer"
              : "bg-[#ECEAE7] text-[#A09FA8] cursor-not-allowed"
          }`}
        >
          {count > 0
            ? `Copy to ${count} ${count === 1 ? "day" : "days"}`
            : "Copy"}
        </button>
      </div>
    </div>
  );
}
