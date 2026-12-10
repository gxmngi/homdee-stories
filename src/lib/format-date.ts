const THAI_MONTHS_FULL = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
] as const;

const THAI_MONTHS_SHORT = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
] as const;

function parseIsoDate(
  isoDate?: string
): { day: number; monthIndex: number; buddhistYear: number } | null {
  if (!isoDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return null;
  return { day, monthIndex, buddhistYear: year + 543 };
}

/**
 * Formats ISO date (e.g. "2026-12-03") into Thai editorial date ("3 ธันวาคม 2569").
 */
export function formatThaiEditorialDate(isoDate?: string): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return isoDate ?? "";
  return `${parsed.day} ${THAI_MONTHS_FULL[parsed.monthIndex]} ${parsed.buddhistYear}`;
}

/**
 * Formats ISO date (e.g. "2026-12-03") into concise card date ("3 ธ.ค. 2569").
 */
export function formatThaiShortDate(isoDate?: string): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return isoDate ?? "";
  return `${parsed.day} ${THAI_MONTHS_SHORT[parsed.monthIndex]} ${parsed.buddhistYear}`;
}
