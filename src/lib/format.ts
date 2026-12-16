const WIB = 'Asia/Jakarta';

const timeFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: WIB,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const dateFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: WIB,
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

/** HH:MM:SS in Western Indonesia Time. */
export function formatTimeWib(d: Date): string {
  return timeFmt.format(d);
}

/** e.g. "14 Dec 2026" in Western Indonesia Time. */
export function formatDateWib(d: Date): string {
  return dateFmt.format(d).toUpperCase();
}

/** Signed decimal degrees with hemisphere suffix, e.g. 6.2423°S. */
export function formatLat(lat: number, digits = 4): string {
  return `${Math.abs(lat).toFixed(digits)}°${lat < 0 ? 'S' : 'N'}`;
}

export function formatLng(lng: number, digits = 4): string {
  return `${Math.abs(lng).toFixed(digits)}°${lng < 0 ? 'W' : 'E'}`;
}
