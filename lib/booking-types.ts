export type CallType = "Video" | "Voice";

export type BookingRequest = {
  id: string;
  name: string;
  handle: string;
  fanSince: string;
  note: string;
  message: string; // full message, shown in the side panel
  preview: string; // short message, shown on the card
  type: CallType;
  duration: number; // minutes
  price: number; // INR
  day: string; // "Thu, Oct 8"
  startTime: string; // "4:00"
  endTime: string; // "4:30 PM"
  startLabel: string; // "4:00 PM"
  respondIn: string;
  otherRequests: number; // other requests for the same slot
};

export type DeclinePayload = {
  requestId: string;
  reason: string;
  message: string;
  sendBookingLink: boolean;
};

export const formatPrice = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;
