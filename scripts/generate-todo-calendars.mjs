import { mkdir, rm, writeFile } from "node:fs/promises";
import { todoItems } from "../app/trip-todos.ts";

const output = new URL("../public/todo-calendars/", import.meta.url);

function utcStamp(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function eventTime(local, timeZone) {
  const offset = timeZone === "Asia/Tokyo" ? "+09:00" : "+08:00";
  const iso = local.replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})$/, "$1-$2-$3T$4:$5:$6");
  return utcStamp(new Date(`${iso}${offset}`));
}

function calendarText(value) {
  return value
    .replaceAll("\\", "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/[,;]/g, "\\$&");
}

function foldLine(line) {
  let result = "";
  let bytes = 0;
  for (const character of line) {
    const length = Buffer.byteLength(character);
    if (bytes + length > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += character;
    bytes += length;
  }
  return result;
}

const stamp = utcStamp(new Date());
await mkdir(output, { recursive: true });
await rm(new URL("ichigyu.ics", output), { force: true });
await Promise.all(todoItems.map(({ id, calendar: event }) => {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Osaka Kyoto Trip 2027//Travel Checklist//ZH-TW",
    "BEGIN:VEVENT",
    `UID:osaka-kyoto-trip-2027-${id}@ericchoye.github.io`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${eventTime(event.start, event.timeZone)}`,
    `DTEND:${eventTime(event.end, event.timeZone)}`,
    `SUMMARY:${calendarText(event.title)}`,
    `DESCRIPTION:${calendarText(event.details)}`,
    ...(event.location ? [`LOCATION:${calendarText(event.location)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const ics = `${lines.map(foldLine).join("\r\n")}\r\n`;
  return writeFile(new URL(`${id}.ics`, output), ics);
}));
