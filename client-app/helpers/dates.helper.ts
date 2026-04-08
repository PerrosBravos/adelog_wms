export function convertDateToUserTimezone(dbTimestamp: Date): string {
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dbDate = new Date(dbTimestamp);
  const userDateFormat = new Intl.DateTimeFormat(undefined, {
    timeZone: userTimezone,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  });
  const formattedDate = userDateFormat.format(dbDate);
  return formattedDate;
}