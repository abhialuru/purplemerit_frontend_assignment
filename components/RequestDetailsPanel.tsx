"use client";
import { CalendarDays, Clock, Video, Phone, Wallet, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { BookingRequest, formatPrice } from "@/lib/booking-types";
import { useOverlay } from "@/lib/useOverlay";

type Props = {
  request: BookingRequest | null; // null = closed
  onClose: () => void;
  onAccept: (request: BookingRequest) => void;
  onDecline: (request: BookingRequest) => void;
};

function DetailRow({
  icon,
  label,
  value,
  hint,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="size-8 rounded-lg bg-[#F3F2F0] flex items-center justify-center text-[#5F5F69] shrink-0">
        {icon}
      </div>
      <div className="flex flex-col min-w-0">
        <p className="text-[11px] leading-4 text-[#8A8A96]">{label}</p>
        <p className="text-[13px] leading-5 font-semibold text-[#18171D]">
          {value}
        </p>
        {hint && <p className="text-[11px] leading-4 text-[#8A8A96]">{hint}</p>}
      </div>
    </div>
  );
}

export default function RequestDetailsPanel({
  request,
  onClose,
  onAccept,
  onDecline,
}: Props) {
  const open = request !== null;
  const panelRef = useOverlay(open, onClose);

  // Keep the last request on screen while the panel slides out
  const [shown, setShown] = useState(request);
  if (request && request !== shown) setShown(request);

  // Unmount after the exit transition
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open) {
      // wait one paint so the slide-in transition runs
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          setVisible(true);
          panelRef.current?.focus({ preventScroll: true });
        });
      });
      return () => cancelAnimationFrame(frame);
    }

    const hide = requestAnimationFrame(() => setVisible(false));
    const timer = setTimeout(() => setMounted(false), 300);
    return () => {
      cancelAnimationFrame(hide);
      clearTimeout(timer);
    };
  }, [open, panelRef]);

  if (!mounted || !shown) return null;

  const firstName = shown.name.split(" ")[0];
  const TypeIcon = shown.type === "Video" ? Video : Phone;

  return (
    <div className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`}>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* PANEL */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-panel-title"
        tabIndex={-1}
        className={`absolute right-0 top-0 h-full w-full max-w-[420px] bg-white rounded-l-2xl shadow-[-12px_0_40px_rgba(0,0,0,0.12)] flex flex-col outline-none transition-transform duration-300 ease-out motion-reduce:transition-none ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto px-6 pt-6 pb-4 flex flex-col gap-5">
          {/* HEADER */}
          <div className="flex items-start gap-3 pb-5 border-b border-[#E2E0E6]">
            <div className="size-11 rounded-full bg-[#F3F2F0] flex items-center justify-center text-base font-semibold text-[#18171D] shrink-0">
              {shown.name.charAt(0)}
            </div>

            <div className="flex-1 min-w-0 flex flex-col">
              <h3
                id="request-panel-title"
                className="text-base leading-6 font-semibold text-[#18171D]"
              >
                {shown.name}
              </h3>
              <p className="text-xs text-[#5F5F69]">
                {shown.handle} · Fan since {shown.fanSince}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="rounded-full bg-[#F3F2F0] px-2.5 py-0.5 text-[11px] font-medium text-[#5F5F69]">
                  {shown.note}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1E3] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
                  <Clock className="size-3" />
                  Respond in {shown.respondIn}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="p-1 -mr-1 -mt-1 rounded-md text-[#5F5F69] hover:bg-[#F5F6F9] cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* DETAILS */}
          <div className="flex flex-col gap-4">
            <DetailRow
              icon={<TypeIcon className="size-4 stroke-[1.5]" />}
              label="Call"
              value={`${shown.type} call · ${shown.duration} min`}
            />
            <DetailRow
              icon={<CalendarDays className="size-4 stroke-[1.5]" />}
              label="When"
              value={`${shown.day} · ${shown.startTime} – ${shown.endTime} IST`}
              hint={
                shown.otherRequests > 0
                  ? `${shown.otherRequests} other request${shown.otherRequests > 1 ? "s" : ""} for this time — the first one you accept gets the slot`
                  : undefined
              }
            />
            <DetailRow
              icon={<Wallet className="size-4 stroke-[1.5]" />}
              label="Payment"
              value={`${formatPrice(shown.price)} paid`}
              hint={`Held safely until you accept. Refunded to ${firstName} automatically if you decline.`}
            />
          </div>

          {/* MESSAGE */}
          {shown.message && (
            <div className="rounded-xl bg-[#F5F6F9] p-4 flex flex-col gap-1.5">
              <p className="text-[11px] font-medium text-[#8A8A96]">
                Message from {firstName}
              </p>
              <p className="text-[13px] leading-5 text-[#18171D]">
                “{shown.message}”
              </p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="mx-6 py-4 border-t border-[#E2E0E6] flex justify-end gap-3">
          <button
            type="button"
            onClick={() => onDecline(shown)}
            className="px-5 py-2 rounded-lg border border-[#F0B4B4] text-[13px] font-semibold text-[#D94848] hover:bg-[#FDF2F2] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(shown)}
            className="px-5 py-2 rounded-lg bg-[#18171D] text-[13px] font-semibold text-white hover:bg-[#33323A] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
