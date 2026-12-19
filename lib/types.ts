export type UnavailableRange = {
  id: string;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD (inclusive)
  note: string;
};

export type BookedCall = {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: "Voice" | "Video";
};
