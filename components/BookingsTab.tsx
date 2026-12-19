"use client";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Globe,
  Handshake,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import TimeDropdown from "./TimeDropDown";
import UnavailableDaysModal from "./UnavailableDaysModal";
import { fromKey } from "@/lib/data-utils";
import { formatTime, timeOptions, toMinutes } from "@/lib/time-utils";
import type { BookedCall, UnavailableRange } from "@/lib/types";
import CopyHoursPopover from "./CopyHoursPopover";

// TODO: replace with data from your API
const getInitialBookedCalls = (): BookedCall[] => [
  {
    id: "call-1",
    name: "Ananya Rao",
    date: "2026-12-25",
    time: "6:00 PM",
    type: "Voice",
  },
  {
    id: "call-2",
    name: "Mamaearth",
    date: "2026-12-26",
    time: "2:00 PM",
    type: "Video",
  },
];

const getInitialUnavailableDays = (): UnavailableRange[] => [
  {
    id: "seed-1",
    start: "2027-01-01",
    end: "2027-01-03",
    note: "Travelling",
  },
];

function BookingsTab() {
  const [showAvailability, setShowAvailability] = useState(false);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [showToast, setShowToast] = useState(false);

  const [showUnavailableModal, setShowUnavailableModal] = useState(false);

  const [unavailableDays, setUnavailableDays] = useState<UnavailableRange[]>(
    getInitialUnavailableDays,
  );

  const [bookedCalls] = useState<BookedCall[]>(getInitialBookedCalls);

  const [weeklyHours, setWeeklyHours] = useState([
    {
      day: "Monday",
      slots: [
        { start: "10:00 AM", end: "1:00 PM" },
        { start: "3:00 PM", end: "6:00 PM" },
      ],
    },
    {
      day: "Tuesday",
      slots: [
        { start: "10:00 AM", end: "1:00 PM" },
        { start: "1:00 PM", end: "6:00 PM" },
      ],
    },
    {
      day: "Wednesday",
      slots: [{ start: "10:00 AM", end: "6:00 PM" }],
    },
    {
      day: "Thursday",
      slots: [
        { start: "11:00 AM", end: "1:00 PM" },
        { start: "2:00 PM", end: "6:00 PM" },
      ],
    },
    {
      day: "Friday",
      slots: [{ start: "10:00 AM", end: "4:00 PM" }],
    },
    {
      day: "Saturday",
      slots: [{ start: "11:00 AM", end: "2:00 PM" }],
    },
    {
      day: "Sunday",
      slots: [],
    },
  ]);

  const [editor, setEditor] = useState<{
    dayIndex: number;
    slotIndex: number | null;
    start: string;
    end: string;
  } | null>(null);

  // Open a new time slot
  const openNewSlot = (dayIndex: number) => {
    setEditor({
      dayIndex,
      slotIndex: null,
      start: "19:00",
      end: "21:00",
    });
  };

  // Open an existing time slot for editing
  const openExistingSlot = (dayIndex: number, slotIndex: number) => {
    const slot = weeklyHours[dayIndex].slots[slotIndex];

    setEditor({
      dayIndex,
      slotIndex,
      start: slot.start,
      end: slot.end,
    });
  };

  // Get already occupied times for a particular day
  const getUnavailableTimes = (dayIndex: number) => {
    const slots = weeklyHours[dayIndex].slots.filter(
      (_, index) =>
        editor?.dayIndex !== dayIndex || editor?.slotIndex !== index,
    );

    return timeOptions.filter((time) =>
      slots.some(
        (slot) =>
          toMinutes(time) >= toMinutes(slot.start) &&
          toMinutes(time) <= toMinutes(slot.end),
      ),
    );
  };

  // Save the new or edited slot
  const saveSlot = () => {
    if (!editor) return;

    const newStart = toMinutes(editor.start);
    const newEnd = toMinutes(editor.end);

    // Validate time range
    if (newEnd <= newStart) return;

    const otherSlots = weeklyHours[editor.dayIndex].slots.filter(
      (_, index) => index !== editor.slotIndex,
    );

    // Prevent overlapping slots
    const hasOverlap = otherSlots.some((slot) => {
      const existingStart = toMinutes(slot.start);
      const existingEnd = toMinutes(slot.end);

      return newStart < existingEnd && newEnd > existingStart;
    });

    if (hasOverlap) return;

    setWeeklyHours((prev) =>
      prev.map((day, index) => {
        if (index !== editor.dayIndex) return day;

        let updatedSlots = [...day.slots];

        if (editor.slotIndex === null) {
          updatedSlots.push({
            start: editor.start,
            end: editor.end,
          });
        } else {
          updatedSlots[editor.slotIndex] = {
            start: editor.start,
            end: editor.end,
          };
        }

        updatedSlots.sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

        return {
          ...day,
          slots: updatedSlots,
        };
      }),
    );

    setEditor(null);
    setHasUnsavedChanges(true);
  };

  // Copy one day's hours onto other days
  const copyHours = (fromIndex: number, targetIndexes: number[]) => {
    const source = weeklyHours[fromIndex].slots;

    setWeeklyHours((prev) =>
      prev.map((day, index) =>
        targetIndexes.includes(index)
          ? { ...day, slots: source.map((slot) => ({ ...slot })) }
          : day,
      ),
    );

    // If a copied-to day was mid-edit, close the editor
    if (editor && targetIndexes.includes(editor.dayIndex)) {
      setEditor(null);
    }

    setHasUnsavedChanges(true);
  };

  // Add a new unavailable range from the modal
  const addUnavailableRange = (range: {
    start: string;
    end: string;
    note: string;
  }) => {
    setUnavailableDays((prev) =>
      [...prev, { id: `${Date.now()}`, ...range }].sort((a, b) =>
        a.start.localeCompare(b.start),
      ),
    );

    setShowUnavailableModal(false);
    setHasUnsavedChanges(true);
  };

  // Remove an unavailable range
  const removeUnavailableRange = (id: string) => {
    setUnavailableDays((prev) => prev.filter((range) => range.id !== id));
    setHasUnsavedChanges(true);
  };

  const handleSaveAvailability = async () => {
    setHasUnsavedChanges(false);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <>
      {showAvailability ? (
        <section className="w-[80%] h-screen p-10 flex flex-col gap-5 overflow-scroll relative">
          {showToast && (
            <div className="bg-[#2E9260] p-3 px-4 rounded-xl absolute top-6 right-6 flex gap-3 justify-center items-center toast-animation">
              <Check className="size-4 stroke-1 text-white" />
              <p className="text-[13px] text-white">
                Availability saved · Your booked calls stay as they are
              </p>
            </div>
          )}
          <button
            onClick={() => setShowAvailability(false)}
            className="flex gap-2 items-center cursor-pointer"
          >
            <ArrowLeft className="size-3.5" />
            <p className="text-sm text-[#5F5F69]">Bookings </p>
          </button>
          <div className="w-full flex justify-between items-center">
            <div className="flex flex-col">
              <h2 className="text-[28px] font-semibold">Availability</h2>
              <p className="text-sm text-[#5F5F69]">
                Set when people can book you, and what your calls cost.
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <button className="text-[13px] font-medium flex gap-2 justify-center items-center border border-[#E2E0E6] p-2 px-4 rounded-lg">
                <Globe className="size-3.5 stroke-1" />
                <span>Asia/Kolkata (IST)</span>
                <ChevronDown className="size-3.5 stroke-1" />
              </button>
              <button
                type="button"
                disabled={!hasUnsavedChanges}
                onClick={handleSaveAvailability}
                className={`text-sm font-semibold p-2 px-4 rounded-lg transition-colors ${
                  hasUnsavedChanges
                    ? "bg-[#18171D] text-white cursor-pointer"
                    : "text-[#A09FA8] bg-[#ECEAE7] cursor-not-allowed"
                }`}
              >
                Save availability
              </button>
            </div>
          </div>
          <div className="w-full flex gap-6">
            <div className="w-[70%] border border-[#E2E0E6] p-6 rounded-xl flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className=" font-semibold">Weekly hours</h2>
                <p className="text-[13px] text-[#5F5F69]">
                  Set when you’re free. Fans and brands book from these hours —
                  you approve every request. Brand calls follow your AI agent’s
                  hours while it’s on.
                </p>
              </div>

              <div className="rounded-xl overflow-visible">
                {weeklyHours.map((day, dayIndex) => {
                  const isEditingThisDay = editor?.dayIndex === dayIndex;
                  const unavailable = getUnavailableTimes(dayIndex);
                  const isOff = day.slots.length === 0;

                  return (
                    <div
                      key={day.day}
                      className="flex items-center gap-4 px-5 py-3.5 border-b border-[#E2E0E6] last:border-b-0"
                    >
                      {/* DAY NAME */}
                      <div className=" flex items-center gap-4 shrink-0">
                        <div
                          className={`p-1 rounded-md flex items-center justify-center ${
                            isOff
                              ? "bg-white border border-[#D8D5CF] p-2"
                              : "bg-[#18171D]"
                          }`}
                        >
                          {!isOff && <Check className="size-3 text-white" />}
                        </div>

                        <p
                          className={`font-semibold ${
                            isOff
                              ? "text-[#8A8A96] text-[13px]"
                              : "text-[#18171D] text-sm"
                          }`}
                        >
                          {day.day}
                        </p>
                      </div>

                      {/* TIME SLOTS */}
                      <div className="flex-1 flex flex-col items-start gap-2 min-w-0">
                        {/* EXISTING TIME BOXES */}
                        <div className="flex flex-wrap items-center gap-2">
                          {day.slots.map((slot, slotIndex) => {
                            const isEditing =
                              isEditingThisDay &&
                              editor?.slotIndex === slotIndex;

                            if (isEditing) return null;

                            return (
                              <button
                                key={`${day.day}-${slotIndex}`}
                                onClick={() =>
                                  openExistingSlot(dayIndex, slotIndex)
                                }
                                className="px-3 py-2 border border-[#D8D5CF] rounded-lg text-xs font-medium text-[#18171D] whitespace-nowrap hover:bg-[#F5F6F9]"
                              >
                                {formatTime(slot.start)} –{" "}
                                {formatTime(slot.end)}
                              </button>
                            );
                          })}

                          {day.slots.length === 0 && (
                            <p className="text-xs text-[#8A8A96]">
                              Unavailable
                            </p>
                          )}
                        </div>

                        {/* ADD / EDIT TIME SLOT */}
                        {isEditingThisDay && editor && (
                          <div className="flex items-center gap-2">
                            {/* START TIME */}
                            <TimeDropdown
                              value={editor.start}
                              unavailable={unavailable}
                              isDisabled={(time) =>
                                toMinutes(time) >= toMinutes(editor.end)
                              }
                              onChange={(value) =>
                                setEditor((prev) =>
                                  prev ? { ...prev, start: value } : null,
                                )
                              }
                            />

                            <span className="text-sm text-[#8A8A96]">–</span>

                            {/* END TIME */}
                            <TimeDropdown
                              value={editor.end}
                              unavailable={unavailable}
                              isDisabled={(time) =>
                                toMinutes(time) <= toMinutes(editor.start)
                              }
                              onChange={(value) =>
                                setEditor((prev) =>
                                  prev ? { ...prev, end: value } : null,
                                )
                              }
                            />

                            {/* SAVE */}
                            <button
                              onClick={saveSlot}
                              className="size-[32px] rounded-lg bg-[#18171D] text-white flex items-center justify-center hover:bg-[#33323A]"
                              title="Confirm hours"
                            >
                              <Check size={16} />
                            </button>

                            {/* CANCEL */}
                            <button
                              onClick={() => setEditor(null)}
                              className="size-[32px] rounded-lg border border-[#D8D5CF] text-[#8A8A96] flex items-center justify-center hover:bg-[#F5F6F9]"
                              title="Cancel"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* ACTION BUTTONS */}
                      {!isEditingThisDay && (
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            onClick={() => openNewSlot(dayIndex)}
                            className="size-[34px] border border-[#D8D5CF] rounded-lg text-lg text-[#18171D] hover:bg-[#F5F6F9]"
                          >
                            +
                          </button>

                          {isOff ? (
                            // keeps the "+" aligned with the other rows
                            <span className="px-3 text-xs font-medium invisible">
                              Copy
                            </span>
                          ) : (
                            <CopyHoursPopover
                              sourceIndex={dayIndex}
                              slots={day.slots}
                              days={weeklyHours.map((d) => ({
                                name: d.day,
                                hasSlots: d.slots.length > 0,
                              }))}
                              onCopy={(targets) => copyHours(dayIndex, targets)}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="flex gap-2.5">
                <Shield className="size-3.5 stroke-1 shrink-0" />
                <span className="text-xs ">
                  Changes to your hours only apply to new bookings — calls
                  already booked won’t change. Every request needs your
                  approval, and unanswered requests expire after 48h or 2h
                  before the call.
                </span>
              </p>
            </div>
            <div className="w-[30%] flex flex-col gap-5">
              <div className="w-full border border-[#E2E0E6] p-6 rounded-xl flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h2 className=" font-semibold text-[15px]">
                    Unavailable days
                  </h2>
                  <p className="text-xs text-[#5F5F69]">
                    No one can book you on these days. If your AI agent is on,
                    it still takes brand calls.
                  </p>
                </div>

                {unavailableDays.length === 0 && (
                  <p className="text-xs text-[#8A8A96]">
                    No unavailable days yet.
                  </p>
                )}

                {unavailableDays.map((range) => {
                  const startDate = fromKey(range.start);
                  const endDate = fromKey(range.end);

                  return (
                    <div
                      key={range.id}
                      className="p-1 px-3 rounded-lg bg-[#F3F2F0] flex items-center justify-between gap-3"
                    >
                      <div className="flex flex-col justify-center items-center w-fit shrink-0">
                        <p className="text-[10px] text-[#8A8A96] uppercase">
                          {startDate.toLocaleDateString("en-US", {
                            month: "short",
                          })}
                        </p>
                        <p className="text-[#18171d] text-sm">
                          {range.start === range.end
                            ? startDate.getDate()
                            : `${startDate.getDate()}–${endDate.getDate()}`}
                        </p>
                      </div>
                      <div className="flex flex-col flex-1 min-w-0">
                        <p className="text-[12px] text-[#18171d] font-semibold truncate">
                          {range.note || "Unavailable"}
                        </p>
                        <p className="text-[#8A8A96] text-[12px]">
                          Unavailable all day
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeUnavailableRange(range.id)}
                        aria-label="Remove unavailable days"
                        className="shrink-0"
                      >
                        <X className="size-4 text-[#8A8A96] hover:text-[#18171D]" />
                      </button>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setShowUnavailableModal(true)}
                  className="border border-[#E6E3DE] text-[13px] text-[#18171d] w-full flex justify-center items-center py-2 rounded-lg font-semibold cursor-pointer hover:bg-[#F5F6F9]"
                >
                  Add unavailable days
                </button>
              </div>
              <div className="w-full border border-[#E2E0E6] p-6 rounded-xl flex flex-col gap-5">
                <h2 className=" font-semibold text-[15px]">Booking rules</h2>
                <p className="text-xs text-[#5F5F69]">
                  Recommended Settings - most creators keep these.
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-[12px]">Break between calls</p>
                  <button className="p-2 rounded-md text-[12px] shrink-0 bg-[#F3F2F0] flex items-center gap-2">
                    15 min
                    <ChevronDown className="size-3" />
                  </button>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <p className="text-[12px]">Notice before a booking</p>
                  <button className="p-2 rounded-md text-[12px] shrink-0 bg-[#F3F2F0] flex items-center gap-2">
                    24 hours
                    <ChevronDown className="size-3" />
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[12px]">Book up to</p>
                  <button className="p-2 rounded-md text-[12px] shrink-0 bg-[#F3F2F0] flex items-center gap-2">
                    30 days ahead
                    <ChevronDown className="size-3" />
                  </button>
                </div>
                <p className="text-[13px]">Reset to recommended</p>
              </div>
            </div>
          </div>

          {showUnavailableModal && (
            <UnavailableDaysModal
              existing={unavailableDays}
              bookedCalls={bookedCalls}
              onClose={() => setShowUnavailableModal(false)}
              onAdd={addUnavailableRange}
            />
          )}
        </section>
      ) : (
        <section className="w-[80%] h-screen p-10 flex flex-col gap-5 overflow-scroll">
          <div className="flex flex-col">
            <h2 className="text-[28px] font-semibold">Bookings</h2>
            <p className="text-sm text-[#5F5F69]">
              Get booked for 1:1 calls by fans and brands.
            </p>
          </div>
          <div className="bg-[#18171D] p-10 rounded-3xl flex gap-5">
            <div className="w-[60%] flex flex-col gap-4.5">
              <p className="text-[#AAA8B4] text-xs font-semibold">
                BOOKINGS · 1:1 CALLS
              </p>
              <h1 className="flex flex-col leading-[120%] text-[38px] font-semibold text-white">
                <span>Get paid for your time,</span>
                <span>and let brands come to you</span>
              </h1>
              <p className="text-[#C8C7D0] text-sm">
                Fans book paid video or voice calls with you. Brands book calls
                to talk collabs. You set the hours and prices — and approve
                every request.
              </p>
              <button
                onClick={() => setShowAvailability(true)}
                className="p-3 px-5 w-fit rounded-lg font-semibold bg-white flex justify-center items-center gap-2 cursor-pointer"
              >
                Set up bookings <ArrowUpRight className="size-5" />{" "}
              </button>
              <p className="text-[#9695A0] text-sm">
                Takes about 3 minutes. Nothing goes live until you share your
                link.
              </p>
            </div>
            <div className="w-[40%] h-full border relative">
              <div className="bg-white p-4 w-[80%] mx-auto rounded-2xl flex flex-col gap-4 absolute top-10 left-10 rotate-5">
                <div className="flex gap-2 justify-between items-center">
                  <div className="p-2 rounded-full text-[9px] bg-[#F5F6F9]">
                    P
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold text-sm">Priya Sharma</p>
                    <p className="text-[11px] text-[#5F5F69]">
                      Video · 30 min · Thu 4:00 PM
                    </p>
                  </div>
                  <p className="font-semibold text-sm">₹1,500</p>
                </div>
                <div className="w-full flex gap-2">
                  <button className="bg-white py-2 rounded-lg w-full border border-[#e2e0e6]">
                    Decline
                  </button>
                  <button className="bg-[#18171D] py-2 rounded-lg w-full text-white">
                    Accept
                  </button>
                </div>
              </div>
              <div className="w-fit p-2 px-4 bg-white rounded-full flex gap-3 items-center absolute top-52 left-28">
                <Handshake className="size-4 stroke-1" />
                <p className="text-[11px] font-semibold">
                  Nike wants a collab call
                </p>
              </div>
            </div>
          </div>
          <div className="w-full border border-[#E2E0E6] rounded-3xl">
            <div className="w-full p-4.5 px-7 flex justify-between border-b border-[#E2E0E6]">
              <p className="text-sm font-semibold text-[#5F5F69]">
                GET STARTED · 2 STEPS + 2 s OPTIONAL
              </p>
              <p className="text-xs text-[#5f5f69]">0 of 2 done</p>
            </div>
            <div className="w-full flex ">
              <div className="px-7 p-4.5 flex flex-col gap-3 border-r border-[#E2E0E6]">
                <div className="w-fit bg-[#F5F6F9] rounded-md p-2 px-3 text-[9px]">
                  1
                </div>

                <p className="font-semibold">Set your hours & prices</p>
                <p className="text-[#5F5F69] text-xs">
                  Pick when people can book you and what each call costs — all
                  on one page.
                </p>
                <button
                  onClick={() => setShowAvailability(true)}
                  className="w-fit bg-[#18171D] text-sm font-semibold text-white rounded-xl px-3 py-2 flex items-center gap-2 cursor-pointer"
                >
                  <CalendarDays className="size-4" />
                  Set hours & prices
                </button>
              </div>
              <div className="px-7 p-4.5 flex flex-col gap-3">
                <div className="w-fit bg-[#F5F6F9] rounded-md p-2 px-3 text-[9px]">
                  2
                </div>

                <p className="font-semibold flex gap-2 items-center">
                  <span>Let AI take brand calls</span>
                  <span className="bg-[#F5F6F9] font-medium text-[11px] rounded-full px-2 py-1">
                    Optional
                  </span>
                </p>
                <p className="text-[#5F5F69] text-xs">
                  Your AI agent talks in your voice, finds out budget and
                  timeline, and sends you a summary.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default BookingsTab;
