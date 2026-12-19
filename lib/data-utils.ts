// Dates are stored as local "YYYY-MM-DD" keys

export const toKey = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");

  return `${y}-${m}-${d}`;
};

export const fromKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);

  return new Date(y, m - 1, d);
};

export const addDays = (date: Date, days: number) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);

  return copy;
};

// Every date key from start to end (inclusive)
export const eachDay = (start: string, end: string) => {
  const keys: string[] = [];
  let cursor = fromKey(start);
  const last = fromKey(end);

  while (cursor <= last) {
    keys.push(toKey(cursor));
    cursor = addDays(cursor, 1);
  }

  return keys;
};

export const countDays = (start: string, end: string) =>
  Math.round((fromKey(end).getTime() - fromKey(start).getTime()) / 86400000) +
  1;

// "Tue, Oct 20"
export const formatDayWithWeekday = (key: string) =>
  fromKey(key).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

// "Oct 15–18" or "Oct 30 – Nov 2"
export const formatRange = (start: string, end: string) => {
  const s = fromKey(start);
  const e = fromKey(end);
  const sMonth = s.toLocaleDateString("en-US", { month: "short" });
  const eMonth = e.toLocaleDateString("en-US", { month: "short" });

  if (start === end) return `${sMonth} ${s.getDate()}`;
  if (sMonth === eMonth && s.getFullYear() === e.getFullYear()) {
    return `${sMonth} ${s.getDate()}–${e.getDate()}`;
  }

  return `${sMonth} ${s.getDate()} – ${eMonth} ${e.getDate()}`;
};
