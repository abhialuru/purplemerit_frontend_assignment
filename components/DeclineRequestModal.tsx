"use client";
import { Check, Wallet, X } from "lucide-react";
import { useState } from "react";
import {
  BookingRequest,
  DeclinePayload,
  formatPrice,
} from "@/lib/booking-types";
import { useOverlay } from "@/lib/useOverlay";

const REASONS = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

const MAX_LENGTH = 300;

type Props = {
  request: BookingRequest;
  onClose: () => void;
  onConfirm: (payload: DeclinePayload) => void;
};

// Mount only while open (with key={request.id}) so the form resets each time
export default function DeclineRequestModal({
  request,
  onClose,
  onConfirm,
}: Props) {
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);
  const modalRef = useOverlay(true, onClose);

  const firstName = request.name.split(" ")[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* BACKDROP */}
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />

      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="decline-title"
        tabIndex={-1}
        className="relative w-full max-w-[460px] max-h-full overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl flex flex-col gap-4 outline-none"
      >
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h3
              id="decline-title"
              className="text-lg leading-6 font-semibold text-[#18171D]"
            >
              Decline {firstName}’s request?
            </h3>
            <p className="text-xs text-[#5F5F69]">
              {request.day} · {request.startLabel} · {request.type} ·{" "}
              {request.duration} min · {formatPrice(request.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1 -mr-1 rounded-md text-[#5F5F69] hover:bg-[#F5F6F9] cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* REASON */}
        <fieldset className="flex flex-col">
          <legend className="text-xs font-semibold text-[#18171D] mb-2">
            Reason
          </legend>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={reason === item}
                onClick={() => setReason(item)}
                className={`px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-colors ${
                  reason === item
                    ? "bg-[#18171D] border-[#18171D] text-white"
                    : "bg-white border-[#E2E0E6] text-[#18171D] hover:bg-[#F5F6F9]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        {/* MESSAGE */}
        <div className="flex flex-col">
          <label
            htmlFor="decline-message"
            className="text-xs font-semibold text-[#18171D]"
          >
            Message for {firstName}{" "}
            <span className="font-normal text-[#8A8A96]">(optional)</span>
          </label>
          <p className="text-[11px] text-[#8A8A96] mt-0.5 mb-2">
            {firstName} will see this. A short note on why helps.
          </p>
          <div className="rounded-xl border border-[#D8D5CF] px-3 pt-2.5 pb-1.5 focus-within:border-[#18171D] focus-within:ring-1 focus-within:ring-[#18171D]">
            <textarea
              id="decline-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={MAX_LENGTH}
              rows={2}
              placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
              className="block w-full resize-none bg-transparent text-xs leading-5 text-[#18171D] placeholder:text-[#A09FA8] outline-none"
            />
            <p className="text-right text-[10px] text-[#8A8A96]">
              {message.length} / {MAX_LENGTH}
            </p>
          </div>
        </div>

        {/* BOOKING LINK */}
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={sendBookingLink}
            onChange={(e) => setSendBookingLink(e.target.checked)}
            className="peer sr-only"
          />
          <span
            className={`mt-0.5 size-4 rounded border flex items-center justify-center shrink-0 peer-focus-visible:ring-2 peer-focus-visible:ring-[#613584] ${
              sendBookingLink
                ? "bg-[#18171D] border-[#18171D]"
                : "bg-white border-[#D8D5CF]"
            }`}
          >
            {sendBookingLink && (
              <Check className="size-3 stroke-[3] text-white" />
            )}
          </span>
          <span className="flex flex-col">
            <span className="text-xs font-semibold text-[#18171D]">
              Send my booking link so {firstName} can pick another time
            </span>
            <span className="text-[11px] text-[#8A8A96]">
              They’ll see your open times for the next 30 days.
            </span>
          </span>
        </label>

        {/* REFUND NOTE */}
        <p className="flex items-center gap-2 rounded-lg bg-[#F5F6F9] px-3 py-2.5 text-[11px] text-[#5F5F69]">
          <Wallet className="size-3.5 stroke-[1.5] shrink-0" />
          {firstName} gets the {formatPrice(request.price)} back automatically.
          The slot opens up for others.
        </p>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg border border-[#E2E0E6] text-[13px] font-semibold text-[#18171D] hover:bg-[#F5F6F9] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() =>
              onConfirm({
                requestId: request.id,
                reason,
                message: message.trim(),
                sendBookingLink,
              })
            }
            className="px-5 py-2 rounded-lg bg-[#D94848] text-[13px] font-semibold text-white hover:bg-[#C23B3B] cursor-pointer"
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
