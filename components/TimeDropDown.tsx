"use client";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatTime, timeOptions } from "@/lib/time-utils";

type TimeDropdownProps = {
  value: string;
  unavailable: string[];
  isDisabled?: (time: string) => boolean;
  onChange: (time: string) => void;
};

export default function TimeDropdown({
  value,
  unavailable,
  isDisabled,
  onChange,
}: TimeDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click / Escape (no overlay, so the page can still scroll)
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
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="h-[38px] min-w-[103px] px-3 border border-[#D8D5CF] rounded-lg flex items-center justify-between gap-2 text-xs font-medium text-[#18171D] bg-white"
      >
        {formatTime(value)}
        <ChevronDown size={13} className="text-[#8A8A96]" />
      </button>

      {open && (
        <div className="absolute top-[43px] left-0 z-50 w-[218px] bg-white border border-[#E2E0E6] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.14)] p-2 max-h-[270px] overflow-y-auto">
          {timeOptions.map((time) => {
            const inUse = unavailable.includes(time);
            const disabled = inUse || !!isDisabled?.(time);
            const selected = value === time;

            return (
              <button
                type="button"
                key={time}
                disabled={disabled}
                onClick={() => {
                  onChange(time);
                  setOpen(false);
                }}
                className={`w-full h-[38px] px-2.5 rounded-lg flex items-center justify-between text-sm text-left ${
                  disabled
                    ? "text-[#C4C3CA] cursor-not-allowed"
                    : selected
                      ? "bg-[#F3F2F0] text-[#18171D] font-semibold"
                      : "text-[#18171D] hover:bg-[#F5F6F9]"
                }`}
              >
                {formatTime(time)}

                {inUse ? (
                  <span className="text-[10px] text-[#C4C3CA]">In use</span>
                ) : selected ? (
                  <Check size={14} />
                ) : null}
              </button>
            );
          })}

          <div className="border-t border-[#E2E0E6] mt-1 pt-2 px-1">
            <p className="text-[11px] leading-[15px] text-[#8A8A96]">
              Times already in your hours are greyed out.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
