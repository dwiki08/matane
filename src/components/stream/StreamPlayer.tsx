'use client';

import Hls from 'hls.js';
import { RotateCw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { playableHlsUrl } from '@/lib/cctv/hls';
import type { CctvCamera } from '@/lib/cctv/types';

export type StreamStatus = 'connecting' | 'live' | 'error';

interface StreamPlayerProps {
  camera: CctvCamera;
  fit?: 'cover' | 'contain';
  onStatus?: (status: StreamStatus, detail?: string) => void;
  /** Rendered over the video (HUD, labels). */
  overlay?: (status: StreamStatus) => React.ReactNode;
}

/** Attach an HLS stream to a <video>, returning a cleanup function. */
function attachHls(video: HTMLVideoElement, url: string, report: (s: StreamStatus, d?: string) => void): () => void {
  const src = playableHlsUrl(url);
  const onPlaying = () => report('live');
  video.addEventListener('playing', onPlaying);

  if (Hls.isSupported()) {
    const hls = new Hls({ enableWorker: true, lowLatencyMode: true, manifestLoadingMaxRetry: 2, levelLoadingMaxRetry: 2 });
    let mediaRecoveries = 0;
    hls.on(Hls.Events.MANIFEST_PARSED, () => void video.play().catch(() => {}));
    hls.on(Hls.Events.ERROR, (_evt, data) => {
      if (!data.fatal) return;
      if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRecoveries++ < 2) {
        hls.recoverMediaError();
        return;
      }
      report('error', data.details);
      hls.destroy();
    });
    hls.loadSource(src);
    hls.attachMedia(video);
    return () => {
      video.removeEventListener('playing', onPlaying);
      hls.destroy();
    };
  }

  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    const onMeta = () => void video.play().catch(() => {});
    const onError = () => report('error', 'native playback failed');
    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('error', onError);
    video.src = src;
    return () => {
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('error', onError);
      video.removeAttribute('src');
      video.load();
    };
  }

  report('error', 'HLS not supported');
  return () => video.removeEventListener('playing', onPlaying);
}

/** Live feed player for HLS and iframe cameras. Remount (via `key`) to switch cameras. */
export function StreamPlayer({ camera, fit = 'cover', onStatus, overlay }: StreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<StreamStatus>('connecting');
  const [attempt, setAttempt] = useState(0);
  const onStatusRef = useRef(onStatus);
  useEffect(() => {
    onStatusRef.current = onStatus;
  });

  useEffect(() => {
    const report = (s: StreamStatus, detail?: string) => {
      setStatus(s);
      onStatusRef.current?.(s, detail);
    };
    const video = videoRef.current;
    if (!video) return;
    if (camera.stream_type === 'hls') {
      return attachHls(video, camera.stream_url, report);
    }
    if (camera.stream_type === 'mp4') {
      const onPlaying = () => report('live');
      const onError = () => report('error', 'stream playback failed');
      video.addEventListener('playing', onPlaying);
      video.addEventListener('error', onError);
      video.src = camera.stream_url;
      void video.play().catch(() => {});
      return () => {
        video.removeEventListener('playing', onPlaying);
        video.removeEventListener('error', onError);
        video.removeAttribute('src');
        video.load();
      };
    }
  }, [camera, attempt]);

  const retry = () => {
    setStatus('connecting');
    setAttempt((n) => n + 1);
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {camera.stream_type === 'hls' || camera.stream_type === 'mp4' ? (
        <video
          ref={videoRef}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
          muted
          playsInline
          autoPlay
        />
      ) : (
        <iframe
          key={attempt}
          src={camera.stream_url}
          title={camera.name}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen"
          referrerPolicy="no-referrer"
          onLoad={() => {
            setStatus('live');
            onStatusRef.current?.('live');
          }}
        />
      )}

      {status === 'connecting' && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70">
          <div className="animate-scan absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-accent/15 to-transparent" />
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent/20 border-t-accent" />
          <div className="label animate-blink text-accent">Acquiring signal</div>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 text-center">
          <div className="label text-alert">Signal lost</div>
          <p className="max-w-[82%] font-mono text-[10px] text-dim">
            Upstream stream is offline, geo-restricted, or returned an empty playlist. Try CCTV Yogyakarta, ATCS Denpasar, ATCS Bandung, or Hutama Karya feeds.
          </p>
          <button
            onClick={retry}
            className="flex items-center gap-1.5 rounded border border-line-strong px-2.5 py-1 font-mono text-[10px] tracking-widest text-accent uppercase transition hover:bg-accent-soft"
          >
            <RotateCw size={12} /> Retry
          </button>
        </div>
      )}

      {overlay?.(status)}
    </div>
  );
}
