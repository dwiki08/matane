import { isHlsProxyHost } from './operators';

/** Same-origin proxy endpoint (see `src/app/api/hls/route.ts`). */
export const HLS_PROXY_PATH = '/api/hls';

/** True if the stream URL's host must be routed through the HLS proxy. */
export function needsHlsProxy(streamUrl: string): boolean {
  try {
    return isHlsProxyHost(new URL(streamUrl).hostname);
  } catch {
    return false;
  }
}

/** Wrap an upstream URL in the same-origin HLS proxy. */
export function toHlsProxyUrl(streamUrl: string): string {
  return `${HLS_PROXY_PATH}?url=${encodeURIComponent(streamUrl)}`;
}

/** Resolve the URL a player should load for a given upstream stream. */
export function playableHlsUrl(streamUrl: string): string {
  return needsHlsProxy(streamUrl) ? toHlsProxyUrl(streamUrl) : streamUrl;
}
