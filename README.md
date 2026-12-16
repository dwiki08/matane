# MATANE ID — Indonesia CCTV Surveillance

<p align="center">
  <img src="./public/brand-icon.png" alt="MATANE ID" width="96" height="96" />
</p>

**MATANE ID** is a real-time interactive map console for public Indonesian highway, bridge, and municipal CCTV feeds. Built with Next.js, MapLibre GL JS, and `hls.js`, it aggregates publicly accessible traffic and city surveillance streams across the Indonesian archipelago into a single low-latency monitoring interface.

| Total Feeds | Operator Networks | Corridors & Regions |
| :---: | :---: | :---: |
| **4,039+** | **49** | **125** |

![MATANE ID — Indonesia CCTV Surveillance](./docs/screenshots/preview.webp)

---

## Features

- **Interactive Archipelago Map**: Dark tactical vector basemap (MapLibre GL + CARTO Dark Matter) with dynamic clustering, operator color-coding, cursor/zoom telemetry, and nearest-camera discovery.
- **Multi-Protocol Live Playback**:
  - **HLS (`.m3u8`)** via a same-origin, allowlist-protected server proxy (`/api/hls`) handling CORS, upstream `Referer` headers, per-origin session cookies, and on-demand stream activation.
  - **Live Fragmented MP4 (`s.mp4`)** native `<video>` playback (e.g., Shinobi streams).
  - **Iframe Embeds** for public portal embeds (e.g., JakCCTV / Bali Tower).
- **Fullscreen Box View & 2×2 Video Wall**: Expand any camera to a full-viewport view (`F`) or pin up to 4 live channels simultaneously in a 2×2 Video Wall (`W`).
- **Fast Search & Filtering**: Filter thousands of feeds by keyword, island (`Java`, `Sumatra`, `Bali`, `Kalimantan`), operator network, or toll-road/city corridor.
- **Public REST API**: Query normalized camera metadata and spatial bounding boxes via `GET /api/cameras`.

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `/` | Focus camera search input |
| `[` / `]` | Step to previous / next camera in current filter |
| `F` | Toggle fullscreen box view for selected camera |
| `P` | Pin / unpin selected camera to Video Wall |
| `W` | Toggle 2×2 Video Wall |
| `Esc` | Close fullscreen, Video Wall, or camera panel |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn)
- **Note on Geo-Restrictions**: Several Indonesian toll-road CDNs (e.g., Jasa Marga and Bina Marga feeds) restrict playback to Indonesian IP addresses. For best stream availability, run or deploy the server from an Indonesian network or region (e.g., Jakarta `ap-southeast-3` / `asia-southeast2`).

### Installation

```bash
git clone https://github.com/dwiki08/matane.git
cd matane
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## Internal API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/cameras` | `GET` | Returns normalized camera catalog, operator summaries, and corridor bounds. Supports query parameters: `q`, `operator`, `corridor`, `island`, and `bbox=west,south,east,north`. |
| `/api/hls?url=<encoded>` | `GET` | Same-origin HLS proxy for allowlisted operator hosts (`src/lib/cctv/operators.ts`). Rewrites nested `.m3u8` playlists and streams `.ts` segments with SSRF protection. |

For detailed upstream endpoint specifications, see [docs/INDONESIA-CCTV-API-REFERENCE.md](./docs/INDONESIA-CCTV-API-REFERENCE.md).

---

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router) & [React](https://react.dev/)
- **Mapping**: [MapLibre GL JS](https://maplibre.org/) + [CARTO Dark Matter](https://carto.com/basemaps)
- **Streaming**: [hls.js](https://github.com/video-dev/hls.js)
- **UI & Motion**: [Tailwind CSS](https://tailwindcss.com/), [Motion](https://motion.dev/), [Lucide Icons](https://lucide.dev/)

---

## Credits & Data Sources

All live camera feeds, map tiles, and third-party datasets belong to their respective owners and providers. See [NOTICE](./NOTICE) for full license attributions.

### Map & Open-Source References
- **Map Data**: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL)
- **Basemap**: © [CARTO](https://carto.com/basemaps) (Dark Matter)
- **Initial Catalog Reference**: Adapted from **OSIRIS** (`Copyright (c) 2026 simplifaisoul`, MIT License)
- **Open Municipal GeoJSON**: [`willytop8/Live-Environment-Streams`](https://github.com/willytop8/Live-Environment-Streams)

### Public Indonesian CCTV Providers
- **National Toll Roads & Bridges**: Direktorat Jenderal Bina Marga — Kementerian PU (`binamarga.pu.go.id`), PT Jasa Marga, PT Hutama Karya, Astra Infra, and respective Indonesian Toll Road Operators (BUJT)
- **DKI Jakarta**: JakCCTV (`jakcctv.jakarta.go.id`) & Bali Tower
- **DI Yogyakarta**: Jogja Istimewa (`cctv.jogjaprov.go.id`) & Pemkot Yogyakarta (`cctv.jogjakota.go.id`)
- **Bandung**: ATCS Dishub Kota Bandung (`atcs-dishub.bandung.go.id`) & Pelindung Diskominfo (`pelindung.bandung.go.id`)
- **Semarang**: Pantau Semar (`pantausemar.semarangkota.go.id`)
- **Surakarta (Solo)**: Pantaulin Dishub Surakarta (`ccroom-dishub.surakarta.go.id`)
- **Malang**: Diskominfo Kota Malang (`cctv.malangkota.go.id`)
- **Banjarmasin**: Pemko Banjarmasin (`cctv.banjarmasinkota.go.id`)
- **Gresik**: CCTV Kanjeng (`cctvkanjeng.gresikkab.go.id`)
- **Garut**: Diskominfo Kabupaten Garut (`diskominfo.garutkab.go.id`)
- **Other Municipal ATCS Networks**: Denpasar, Pekanbaru, Palembang, Padang, Cianjur, Magelang, Wonosobo, Salatiga, Kebumen, Cirebon, and Tasikmalaya

---

## Disclaimer

1. **Hobby & Educational Purpose Only**: MATANE ID is created strictly as a personal **hobby and educational project** (non-commercial) for learning web mapping, real-time media streaming, and modern full-stack development.
2. **Independent Project**: MATANE ID is an independent, unofficial open-source project and is not affiliated with, endorsed by, or operated by any Indonesian government agency or toll-road operator.
3. **No Hosting or Recording**: MATANE ID only aggregates publicly accessible live camera endpoints provided openly by their respective operators. It does **not** record, store, archive, or re-encode any video feeds.
4. **Stream Availability**: Feed uptime, latency, and geographic access restrictions are controlled entirely by each upstream operator.
5. **Removal / Takedown Requests**: If you represent an agency or operator and wish to have your public feed removed from this project, please open an issue at [github.com/dwiki08/matane/issues](https://github.com/dwiki08/matane/issues) and it will be removed promptly.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
