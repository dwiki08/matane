import type { CctvStreamType } from './types';

/**
 * Upstream stream host registry — the single source of truth for which hosts
 * serve Indonesian CCTV feeds, who operates them, how they are delivered and
 * how they are colored in the UI.
 *
 * The HLS proxy allowlist is derived from this table, so adding a host here is
 * the only step needed to make its streams playable.
 *
 * This module must remain client-safe (no server-only imports).
 */
export interface StreamOperator {
  id: string;
  name: string;
  /** Hostnames without port. */
  hosts: readonly string[];
  transport: CctvStreamType;
  color: string;
  /** Optional Referer header required by the upstream HLS host. */
  referer?: string;
  /** Optional public page URL to fetch first to obtain a session cookie. */
  sessionBootstrapUrl?: string;
}

export const STREAM_OPERATORS: readonly StreamOperator[] = [
  // Highway, bridge & Jakarta static catalog
  { id: 'jasamarga', name: 'Jasa Marga', hosts: ['jmlive.jasamarga.com'], transport: 'hls', color: '#22d3ee' },
  {
    id: 'hutamakarya',
    name: 'Hutama Karya',
    hosts: ['extstream.hk-opt2.com', 'pub2.hk-opt.com', 'pub.hk-opt.com'],
    transport: 'hls',
    color: '#f59e0b',
  },
  { id: 'bm-bridge', name: 'Bina Marga Bridges', hosts: ['apps.ptbtu.com'], transport: 'hls', color: '#a3e635' },
  { id: 'cct', name: 'CCT Indonesia', hosts: ['streaming-cct.co.id'], transport: 'hls', color: '#f472b6' },
  {
    id: 'astra',
    name: 'Astra Infra',
    hosts: ['pantau.margamandala.co.id', 'cctv.mms-corp.id', 'cctvastra.lintasmarga.com'],
    transport: 'hls',
    color: '#818cf8',
  },
  { id: 'wika', name: 'WIKA Serang–Panimbang', hosts: ['cctv.wikaserangpanimbang.com'], transport: 'hls', color: '#fb923c' },
  { id: 'bm-its', name: 'Bina Marga ITS', hosts: ['its.binamarga.pu.go.id'], transport: 'hls', color: '#4ade80' },
  { id: 'jorrw1', name: 'JORR W1', hosts: ['cctvjorrw1.com'], transport: 'hls', color: '#2dd4bf' },
  {
    id: 'margaharjaya',
    name: 'Marga Harjaya',
    hosts: ['toljomo.margaharjaya.co.id', 'api-cctv.margaharjaya.co.id'],
    transport: 'hls',
    color: '#e879f9',
  },
  { id: 'jtd', name: 'Jakarta Tollroad Dev.', hosts: ['camera.jtd.co.id'], transport: 'hls', color: '#60a5fa' },
  { id: 'waskita', name: 'Waskita Bumi Wira', hosts: ['cctv.waskitabumiwira.com'], transport: 'hls', color: '#facc15' },
  { id: 'serbaraja', name: 'Serpong–Balaraja', hosts: ['info.serbaraja-tollroad.co.id'], transport: 'hls', color: '#38bdf8' },
  { id: 'pptr', name: 'Pejagan–Pemalang', hosts: ['pptrlive.co.id'], transport: 'hls', color: '#f97316' },
  { id: 'paspro', name: 'Pasuruan–Probolinggo', hosts: ['paspro-streaming.co.id'], transport: 'hls', color: '#fb7185' },
  { id: 'bsdtol', name: 'BSD Toll Road', hosts: ['stream.bsdtol.com'], transport: 'hls', color: '#2dd4bf' },
  { id: 'ctp', name: 'Cibitung–Cilincing', hosts: ['cctv.ctptollways.com'], transport: 'hls', color: '#a78bfa' },
  {
    id: 'nusantara-infra',
    name: 'Nusantara Infrastructure',
    hosts: ['makassar.cctv.nusantarainfrastructure.com'],
    transport: 'hls',
    color: '#34d399',
  },
  { id: 'bakter', name: 'Bakauheni–Terbanggi Besar', hosts: ['cctvbakter.my.id'], transport: 'hls', color: '#fbbf24' },
  { id: 'tjt', name: 'Trans Jabar Tol (Bocimi)', hosts: ['www.tjt-info.co.id'], transport: 'hls', color: '#c084fc' },
  { id: 'kkdm', name: 'Becakayu (KKDM)', hosts: ['cctv.kkdm.co.id'], transport: 'hls', color: '#f43f5e' },
  { id: 'ithka', name: 'Medan–Binjai (HK)', hosts: ['ithka.my.id'], transport: 'hls', color: '#eab308' },
  { id: 'pbtr', name: 'Pemalang–Batang', hosts: ['live.pbtr.co.id'], transport: 'hls', color: '#84cc16' },
  { id: 'cijago', name: 'Cinere–Jagorawi', hosts: ['cijagolive.app-intracs.co.id'], transport: 'hls', color: '#14b8a6' },
  { id: 'citramarga', name: 'Citra Marga (CMNP)', hosts: ['cctv.citramarga.com'], transport: 'hls', color: '#ec4899' },
  { id: 'desari', name: 'Depok–Antasari', hosts: ['mgt.desari.co.id'], transport: 'hls', color: '#6366f1' },
  { id: 'cms', name: 'Waru–Juanda (CMS)', hosts: ['cctv.cms.co.id'], transport: 'hls', color: '#10b981' },
  { id: 'balitower', name: 'Bali Tower', hosts: ['cctv.balitower.co.id'], transport: 'iframe', color: '#f87171' },

  // Municipal & ATCS feeds (Live-Environment-Streams GeoJSON)
  { id: 'atcs-denpasar', name: 'ATCS Denpasar', hosts: ['atcs.denpasarkota.go.id'], transport: 'hls', color: '#38bdf8' },
  {
    id: 'cctv-jogjakota',
    name: 'CCTV Yogyakarta',
    hosts: ['cctvjss.jogjakota.go.id'],
    transport: 'hls',
    color: '#34d399',
    referer: 'https://cctv.jogjakota.go.id/',
  },
  {
    id: 'cctv-jogjaprov',
    name: 'CCTV Jogja Istimewa (DIY)',
    hosts: ['cctv.jogjaprov.go.id'],
    transport: 'hls',
    color: '#10b981',
    referer: 'https://cctv.jogjaprov.go.id/',
  },
  { id: 'atcs-pekanbaru', name: 'ATCS Pekanbaru', hosts: ['cctv.pekanbaru.go.id'], transport: 'hls', color: '#fbbf24' },
  { id: 'atcs-cianjur', name: 'ATCS Cianjur', hosts: ['atcs.cianjurkab.go.id'], transport: 'hls', color: '#c084fc' },
  {
    id: 'cctv-magelang',
    name: 'CCTV Magelang',
    hosts: ['dev.cctv.magelangkota.go.id', 'restreamer.magelangkota.go.id'],
    transport: 'hls',
    color: '#fb7185',
  },
  { id: 'cctv-wonosobo', name: 'CCTV Wonosobo', hosts: ['mata.wonosobokab.go.id'], transport: 'hls', color: '#a78bfa' },
  {
    id: 'atcs-bandung',
    name: 'ATCS Bandung',
    hosts: ['atcs-dishub.bandung.go.id'],
    transport: 'hls',
    color: '#06b6d4',
    referer: 'https://atcs-dishub.bandung.go.id/',
  },
  {
    id: 'pelindung-bandung',
    name: 'Pelindung Bandung',
    hosts: ['pelindung.bandung.go.id'],
    transport: 'hls',
    color: '#0ea5e9',
    referer: 'https://pelindung.bandung.go.id/',
  },
  { id: 'cctv-salatiga', name: 'CCTV Salatiga', hosts: ['restreamer.salatiga.go.id'], transport: 'hls', color: '#84cc16' },
  { id: 'atcs-palembang', name: 'ATCS Palembang', hosts: ['stream.palembang.go.id'], transport: 'hls', color: '#f97316' },
  { id: 'cctv-kebumen', name: 'CCTV Kebumen', hosts: ['cctv.kebumenkab.go.id'], transport: 'hls', color: '#14b8a6' },
  { id: 'cctv-cirebon', name: 'CCTV Cirebon', hosts: ['cctv.cirebonkota.go.id'], transport: 'hls', color: '#ec4899' },
  { id: 'atcs-tasikmalaya', name: 'ATCS Tasikmalaya', hosts: ['atcs.tasikmalayakota.go.id'], transport: 'hls', color: '#6366f1' },
  { id: 'cctv-padang', name: 'CCTV Padang', hosts: ['streamcctv.padang.go.id'], transport: 'hls', color: '#eab308' },
  { id: 'pantau-semar', name: 'Pantau Semar (Semarang)', hosts: ['livepantau.semarangkota.go.id'], transport: 'hls', color: '#2dd4bf' },
  {
    id: 'cctv-malang',
    name: 'CCTV Kota Malang',
    hosts: ['cctv.malangkota.go.id'],
    transport: 'hls',
    color: '#38bdf8',
    referer: 'https://cctv.malangkota.go.id/sebaran-cctv',
    sessionBootstrapUrl: 'https://cctv.malangkota.go.id/sebaran-cctv',
  },
  {
    id: 'cctv-banjarmasin',
    name: 'CCTV Banjarmasin',
    hosts: ['rtsp-pemko-bjm.aldilinux.my.id'],
    transport: 'hls',
    color: '#fb923c',
    referer: 'https://cctv.banjarmasinkota.go.id/',
  },
  {
    id: 'cctv-gresik',
    name: 'CCTV Gresik (Kanjeng)',
    hosts: ['cctvkanjeng.gresikkab.go.id'],
    transport: 'hls',
    color: '#a3e635',
    referer: 'https://cctvkanjeng.gresikkab.go.id/',
  },
  {
    id: 'cctv-solo',
    name: 'Pantaulin Surakarta (Solo)',
    hosts: ['ccroom-dishub.surakarta.go.id'],
    transport: 'hls',
    color: '#f472b6',
    referer: 'https://ccroom-dishub.surakarta.go.id/index.php/cctv',
  },
  {
    id: 'cctv-garut',
    name: 'CCTV Garut (Diskominfo)',
    hosts: ['shinobi.garutkab.go.id', 'shinobi2.garutkab.go.id'],
    transport: 'mp4',
    color: '#fb7185',
  },
  {
    id: 'jakcctv',
    name: 'JakCCTV (DKI Jakarta)',
    hosts: ['dki-jkt.balitower.co.id', 'jakcctv.jakarta.go.id'],
    transport: 'iframe',
    color: '#f43f5e',
  },
];

const BY_HOST = new Map<string, StreamOperator>();
for (const op of STREAM_OPERATORS) {
  for (const host of op.hosts) BY_HOST.set(host, op);
}
const BY_ID = new Map(STREAM_OPERATORS.map((op) => [op.id, op]));

function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

/** Resolve the operator that serves a given stream URL. */
export function operatorForUrl(url: string): StreamOperator | undefined {
  const host = hostOf(url);
  return host ? BY_HOST.get(host) : undefined;
}

export function operatorById(id: string): StreamOperator | undefined {
  return BY_ID.get(id);
}

/** Hostnames allowed through the same-origin HLS proxy. */
export const HLS_PROXY_HOSTS: ReadonlySet<string> = new Set(
  STREAM_OPERATORS.filter((op) => op.transport === 'hls').flatMap((op) => op.hosts),
);

export function isHlsProxyHost(hostname: string): boolean {
  return HLS_PROXY_HOSTS.has(hostname);
}
