const months = ["January", "February", "March", "April", "May", "June", "July", "August",
  "September", "October", "November", "December"];

// Month-first and day-first readers can confirm a year-first date before they continue.
export function readDate(value: string, lunar = false) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return "";
  const [year, month, day] = match.slice(1).map(Number);
  if (year < 1900 || year > 2100 || month < 1 || month > 12) return "Enter the year first, like 19950715.";
  const last = lunar ? 30 : new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (day < 1 || day > last) return "Check the month and day.";
  return months[month - 1] + " " + day + ", " + year + (lunar ? " (lunar)" : "");
}

export function DateEcho({ value, lunar }: { value: string; lunar?: boolean }) {
  return <p className="khint" role="status">{readDate(value, lunar)}</p>;
}
