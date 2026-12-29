// Simple helpers to build available booking days and 30-minute time slots
// from SITE.booking without any backend.

const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

// Get YYYY-MM-DD and current minutes in the owner's timezone
function getNowInTimezone(timezone) {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const map = {};
  for (const p of parts) map[p.type] = p.value;
  const todayStr = `${map.year}-${map.month}-${map.day}`;
  const minutesNow = Number(map.hour) * 60 + Number(map.minute);
  return { todayStr, minutesNow };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function toTime24(mins) {
  const h = String(Math.floor(mins / 60)).padStart(2, "0");
  const m = String(mins % 60).padStart(2, "0");
  return `${h}:${m}`;
}

function formatTime12(mins) {
  const h24 = Math.floor(mins / 60);
  const m = String(mins % 60).padStart(2, "0");
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m} ${period}`;
}

// Returns the next `daysAhead` days with availability flags
export function getDays(booking) {
  const { todayStr } = getNowInTimezone(booking.timezone);
  const [y, m, d] = todayStr.split("-").map(Number);
  const busySet = new Set(booking.busyDates || []);
  const days = [];

  for (let i = 0; i < booking.daysAhead; i++) {
    const date = new Date(Date.UTC(y, m - 1, d + i));
    const dateStr = date.toISOString().slice(0, 10);
    const weekday = WEEKDAYS[date.getUTCDay()];
    const ranges = booking.weeklyHours[weekday] || [];
    const chipLabel = new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(date);

    const fullLabel = new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(date);

    const slots = busySet.has(dateStr) ? [] : getSlotsForDay(booking, dateStr);
    days.push({
      dateStr,
      chipLabel,
      fullLabel,
      isAvailable: ranges.length > 0 && !busySet.has(dateStr) && slots.length > 0,
    });
  }

  return days;
}

// Returns available time slots for a given YYYY-MM-DD date
export function getSlotsForDay(booking, dateStr) {
  if ((booking.busyDates || []).includes(dateStr)) return [];

  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const weekday = WEEKDAYS[date.getUTCDay()];
  const ranges = booking.weeklyHours[weekday] || [];
  if (ranges.length === 0) return [];

  const { todayStr, minutesNow } = getNowInTimezone(booking.timezone);
  const isToday = dateStr === todayStr;
  const step = booking.slotLengthMinutes || 30;
  const taken = new Set(
    (booking.busySlots || [])
      .filter((s) => s.date === dateStr)
      .map((s) => s.time)
  );

  const slots = [];
  for (const [startStr, endStr] of ranges) {
    const start = toMinutes(startStr);
    const end = toMinutes(endStr);
    for (let t = start; t + step <= end; t += step) {
      const time24 = toTime24(t);
      if (taken.has(time24)) continue;
      if (isToday && t <= minutesNow) continue;
      slots.push({ time24, label: formatTime12(t) });
    }
  }
  return slots;
}
