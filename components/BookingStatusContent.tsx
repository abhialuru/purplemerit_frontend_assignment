"use client";
import {
  CalendarDays,
  ChevronRight,
  Clock,
  MoreHorizontal,
  Phone,
  Sparkles,
  Video,
} from "lucide-react";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/* Types + mock data (static on purpose, replace with your API data)   */
/* ------------------------------------------------------------------ */

type CallType = "Video" | "Voice";

type BookingRequest = {
  id: string;
  name: string;
  handle: string;
  note: string;
  type: CallType;
  duration: number; // minutes
  price: number; // INR
  when: string;
  respondIn: string;
};

type UpcomingCall = {
  id: string;
  name: string;
  type: CallType;
  duration: number;
  price: number;
  time: string;
  dayLabel: string; // TODAY / WED / SAT
  dateNumber: number;
  startsIn?: string; // only for the call that is about to start
};

const initialRequests: BookingRequest[] = [
  {
    id: "req-1",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    note: "First-time booking",
    type: "Video",
    duration: 30,
    price: 1500,
    when: "Thu, Oct 8 · 4:00 – 4:30 PM",
    respondIn: "22h",
  },
  {
    id: "req-2",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    note: "Booked 2 calls before",
    type: "Voice",
    duration: 15,
    price: 800,
    when: "Fri, Oct 9 · 11:00 – 11:15 AM",
    respondIn: "40h",
  },
];

const upcomingCalls: UpcomingCall[] = [
  {
    id: "call-1",
    name: "Kabir Singh",
    type: "Video",
    duration: 30,
    price: 1500,
    time: "4:00 – 4:30 PM",
    dayLabel: "Today",
    dateNumber: 5,
    startsIn: "8 min",
  },
  {
    id: "call-2",
    name: "Ananya Rao",
    type: "Voice",
    duration: 15,
    price: 800,
    time: "6:00 – 6:15 PM",
    dayLabel: "Wed",
    dateNumber: 7,
  },
  {
    id: "call-3",
    name: "Meera Iyer",
    type: "Video",
    duration: 30,
    price: 1500,
    time: "12:00 – 12:30 PM",
    dayLabel: "Sat",
    dateNumber: 10,
  },
];

const formatPrice = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Avatar({ name }: { name: string }) {
  return (
    <div className="size-5 rounded-full bg-[#F3F2F0] flex items-center justify-center text-[10px] font-medium text-[#5F5F69] shrink-0">
      {name.charAt(0)}
    </div>
  );
}

function CallTypeIcon({ type }: { type: CallType }) {
  const Icon = type === "Video" ? Video : Phone;

  return <Icon className="size-3 stroke-[1.5] shrink-0" />;
}

function SectionHeader({
  title,
  count,
  aside,
}: {
  title: string;
  count: number;
  aside?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <p className="text-[11px] font-semibold tracking-wide text-[#5F5F69] uppercase">
          {title}
        </p>
        <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#F3F2F0] flex items-center justify-center text-[10px] font-semibold text-[#5F5F69]">
          {count}
        </span>
      </div>

      {aside && <p className="text-[11px] text-[#8A8A96]">{aside}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Needs your response                                                 */
/* ------------------------------------------------------------------ */

function RequestCard({
  request,
  onDecline,
  onAccept,
}: {
  request: BookingRequest;
  onDecline: () => void;
  onAccept: () => void;
}) {
  return (
    <div className="border border-[#E2E0E6] rounded-xl bg-white">
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <Avatar name={request.name} />
              <p className="text-[13px] font-semibold text-[#18171D]">
                {request.name}
              </p>
              <span className="flex items-center gap-1 text-[11px] text-[#5F5F69]">
                <CallTypeIcon type={request.type} />
                {request.type} · {request.duration} min
              </span>
            </div>

            <p className="ml-7 text-xs text-[#5F5F69]">
              {request.handle} · {request.note}
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <p className="text-[15px] font-semibold text-[#18171D]">
              {formatPrice(request.price)}
            </p>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1E3] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
              <Clock className="size-3" />
              Respond in {request.respondIn}
            </span>
          </div>
        </div>

        <p className="flex items-center gap-2 text-xs text-[#5F5F69]">
          <CalendarDays className="size-3.5 stroke-[1.5]" />
          {request.when}
        </p>
      </div>

      <div className="border-t border-[#E2E0E6] px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-1 text-xs font-medium text-[#18171D] cursor-pointer"
        >
          View details
          <ChevronRight className="size-3" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDecline}
            className="px-4 py-1.5 rounded-md border border-[#E2E0E6] text-xs font-semibold text-[#18171D] hover:bg-[#F5F6F9] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="px-4 py-1.5 rounded-md bg-[#18171D] text-xs font-semibold text-white hover:bg-[#33323A] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Upcoming                                                            */
/* ------------------------------------------------------------------ */

function UpcomingRow({ call }: { call: UpcomingCall }) {
  const isToday = call.dayLabel === "Today";

  return (
    <div className="flex items-center gap-4 px-4 py-3 border-b border-[#E2E0E6] last:border-b-0">
      {/* DATE BLOCK */}
      <div
        className={`w-[46px] h-[46px] rounded-lg flex flex-col items-center justify-center shrink-0 ${
          isToday ? "bg-[#18171D] text-white" : "bg-[#F3F2F0] text-[#18171D]"
        }`}
      >
        <span
          className={`text-[8px] font-semibold tracking-wide uppercase ${
            isToday ? "text-[#C8C7D0]" : "text-[#8A8A96]"
          }`}
        >
          {call.dayLabel}
        </span>
        <span className="text-lg font-semibold leading-tight">
          {call.dateNumber}
        </span>
      </div>

      {/* DETAILS */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Avatar name={call.name} />
          <p className="text-[13px] font-semibold text-[#18171D]">
            {call.name}
          </p>
        </div>

        <p className="ml-7 flex items-center gap-1.5 text-[11px] text-[#5F5F69]">
          <CallTypeIcon type={call.type} />
          {call.time} · {call.type} · {call.duration} min ·{" "}
          {formatPrice(call.price)}
        </p>
      </div>

      {/* ACTIONS */}
      <div className="flex items-center gap-3 shrink-0">
        {call.startsIn && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4EC] px-2 py-1 text-[11px] font-medium text-[#2E9260]">
            <Clock className="size-3" />
            Starts in {call.startsIn}
          </span>
        )}

        {isToday ? (
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#18171D] text-xs font-semibold text-white hover:bg-[#33323A] cursor-pointer"
          >
            <Video className="size-3.5" />
            Join
          </button>
        ) : (
          <button
            type="button"
            className="px-4 py-1.5 rounded-md border border-[#E2E0E6] text-xs font-semibold text-[#18171D] hover:bg-[#F5F6F9] cursor-pointer"
          >
            Details
          </button>
        )}

        <button
          type="button"
          aria-label="More options"
          className="text-[#8A8A96] hover:text-[#18171D] cursor-pointer"
        >
          <MoreHorizontal className="size-4" />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Right column                                                        */
/* ------------------------------------------------------------------ */

function NextCallCard({ call }: { call: UpcomingCall }) {
  return (
    <div className="bg-[#18171D] rounded-xl p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#33323A] px-2 py-1 text-[10px] font-medium text-[#C8C7D0]">
          Next call
        </span>
        {call.startsIn && (
          <span className="text-[11px] text-[#9695A0]">in {call.startsIn}</span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="size-9 rounded-full bg-[#E5E5E8] flex items-center justify-center text-sm font-semibold text-[#18171D] shrink-0">
          {call.name.charAt(0)}
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-semibold text-white">{call.name}</p>
          <p className="text-[11px] text-[#9695A0]">
            Today · {call.time.split(" – ")[0]} {call.time.slice(-2)} ·{" "}
            {call.type} · {call.duration} min
          </p>
        </div>
      </div>

      <button
        type="button"
        className="w-full rounded-lg bg-white py-2.5 text-[13px] font-semibold text-[#18171D] hover:bg-[#F5F6F9] cursor-pointer"
      >
        Join call
      </button>

      <p className="text-[10px] text-[#9695A0]">
        Check your camera and mic in the lobby before {call.name.split(" ")[0]}{" "}
        joins.
      </p>
    </div>
  );
}

function AiAgentCard() {
  return (
    <div className="border border-[#E2E0E6] rounded-xl p-4 flex items-center gap-3 bg-white">
      <Sparkles className="size-4 stroke-[1.5] text-[#5F5F69] shrink-0" />

      <p className="flex-1 text-xs text-[#5F5F69]">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </p>

      <button
        type="button"
        className="flex items-center gap-0.5 text-xs font-medium text-[#18171D] shrink-0 cursor-pointer"
      >
        View all
        <ChevronRight className="size-3" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

export default function BookingStatusContent() {
  const [requests, setRequests] = useState<BookingRequest[]>(initialRequests);

  // TODO: call your API here, then remove the request from the list
  const removeRequest = (id: string) => {
    setRequests((prev) => prev.filter((request) => request.id !== id));
  };

  const nextCall = upcomingCalls[0];

  return (
    <div className="w-full flex items-start gap-6">
      {/* LEFT COLUMN */}
      <div className="flex-1 min-w-0 flex flex-col gap-3">
        <div className="flex justify-end">
          <button
            type="button"
            className="flex items-center gap-1 text-xs font-medium text-[#5F5F69] hover:text-[#18171D] cursor-pointer"
          >
            Past calls
            <ChevronRight className="size-3" />
          </button>
        </div>

        {/* NEEDS YOUR RESPONSE */}
        <section className="flex flex-col gap-3">
          <SectionHeader
            title="Needs your response"
            count={requests.length}
            aside="Unanswered requests expire after 48h, or 2h before the call"
          />

          {requests.length === 0 ? (
            <div className="border border-dashed border-[#E2E0E6] rounded-xl p-6 text-center text-xs text-[#8A8A96]">
              No requests waiting for your response.
            </div>
          ) : (
            requests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                onDecline={() => removeRequest(request.id)}
                onAccept={() => removeRequest(request.id)}
              />
            ))
          )}
        </section>

        {/* UPCOMING */}
        <section className="flex flex-col gap-3 mt-3">
          <SectionHeader title="Upcoming" count={upcomingCalls.length} />

          <div className="border border-[#E2E0E6] rounded-xl bg-white overflow-hidden">
            {upcomingCalls.map((call) => (
              <UpcomingRow key={call.id} call={call} />
            ))}
          </div>
        </section>
      </div>

      {/* RIGHT COLUMN */}
      <aside className="w-[32%] shrink-0 flex flex-col gap-3">
        <NextCallCard call={nextCall} />
        <AiAgentCard />
      </aside>
    </div>
  );
}
