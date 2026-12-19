export const timeOptions = Array.from({ length: 48 }, (_, i) => {
  const hour = Math.floor(i / 2);
  const minute = i % 2 === 0 ? "00" : "30";

  return `${String(hour).padStart(2, "0")}:${minute}`;
});

export const parseTime = (time: string) => {
  const [timePart, period] = time.trim().split(/\s+/);
  const [hours, minutes] = timePart.split(":").map(Number);

  let hour = hours;

  if (period) {
    const normalizedPeriod = period.toUpperCase();

    if (normalizedPeriod === "PM" && hour !== 12) {
      hour += 12;
    }

    if (normalizedPeriod === "AM" && hour === 12) {
      hour = 0;
    }
  }

  return {
    hour,
    minute: minutes,
  };
};

export const formatTime = (time: string) => {
  const { hour, minute } = parseTime(time);

  const period = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:${String(minute).padStart(2, "0")} ${period}`;
};

export const toMinutes = (time: string) => {
  const { hour, minute } = parseTime(time);

  return hour * 60 + minute;
};
