# Indonesia CCTV API & Stream Endpoint Reference

This document catalogs every upstream CCTV stream endpoint, data source, and connection pattern used by **MATANE ID** for Indonesia, designed as a standalone reference for building an Indonesia-focused CCTV monitoring application.

---

## 1. Architecture Overview

MATANE ID does **not** query a live upstream REST API to discover Indonesian highway cameras. Instead, it combines:

1. **Static Camera Catalog** (`src/lib/cctv/catalog-data.ts`): **521 cameras** across **36 corridors/groups** (Bina Marga ITS & bridges, Jasa Marga & BUJT toll roads curated from `infotol.id`, and Bali Tower Jakarta city cameras).
2. **Coordinate Interpolation**: Most toll-road cameras only declare a `KM` marker in their name (e.g., `JTC KM 00+400 A`). Coordinates (`lat`, `lng`) are computed at module load via linear interpolation along per-corridor waypoint arrays (clamped to road endpoints).
3. **Live Municipal & Provincial Feeds** (`src/lib/cctv/jogjakota.ts`, `src/lib/cctv/jogjaprov.ts`, `src/lib/cctv/bandung.ts`, `src/lib/cctv/semarang.ts`, `src/lib/cctv/malang.ts`, `src/lib/cctv/banjarmasin.ts`): Queries live public municipal/provincial CCTV APIs (cached 5 minutes in memory), including Yogyakarta (`cctv.jogjakota.go.id`, `cctv.jogjaprov.go.id`) and Bandung (`atcs-dishub.bandung.go.id`, `pelindung.bandung.go.id`).
4. **Same-Origin HLS Proxy** (`src/app/api/hls/route.ts`): Proxies `.m3u8` playlists and `.ts` media segments server-side to bypass missing/inconsistent CORS headers, persist upstream session cookies, and enforce a matching `Referer` header.
5. **Optional Open Webcams Feed** (`src/lib/cctv/open-webcams.ts`): Pulls public GeoJSON webcams (municipal HLS & YouTube Live embeds) filtered by `country_code === "ID"`.

```text
Browser (hls.js / <video> / <iframe>)
   │
   ├── HLS streams (510 cameras) ──▶ /api/cctv/hls?url=<encoded_url>
   │                                       │  - Validates host against allowlist
   │                                       │  - Sets Referer: <origin>/
   │                                       │  - Rewrites .m3u8 URLs back to proxy
   │                                       ▼
   │                                 Upstream HLS CDN (Jasa Marga, Bina Marga, etc.)
   │
   └── Iframe embeds (11 cameras) ─▶ https://cctv.balitower.co.id/<loc>/embed.html?proto=hls
```

---

## 2. Upstream Stream Endpoints (521 Cameras)

### 2.1 HLS Stream Hosts (Proxied via `/api/cctv/hls`)

All 11 hosts below serve HLS (`.m3u8`) playlists and `.ts` segments and **must be allowlisted** in your server-side HLS proxy (`src/app/api/cctv/hls-hosts.ts`).

| # | Host & Port | Cameras | Operator / Source | URL Pattern | Example Stream URL |
|---|---|---:|---|---|---|
| 1 | `jmlive.jasamarga.com` (443) | 310 | **Jasa Marga** | `/hls/<channel>/<uuid>/index.m3u8` | `https://jmlive.jasamarga.com/hls/2/cae3d8a2-d644-4e71-9800-5e9e7a3d92e2/index.m3u8` |
| 2 | `extstream.hk-opt2.com` (443) | 80 | **Hutama Karya / CCT Indonesia** | `/LiveApp/streams/<stream_id>.m3u8` | `https://extstream.hk-opt2.com/LiveApp/streams/675323017321643087627650.m3u8` |
| 3 | `apps.ptbtu.com:8078` | 37 | **Bina Marga (Bridge Monitoring)** | `/hls-proxy/<id>/index.m3u8` | `https://apps.ptbtu.com:8078/hls-proxy/6/index.m3u8` |
| 4 | `streaming-cct.co.id` (443) | 24 | **CCT Indonesia** (Cimanggis–Cibitung) | `/LiveApp/streams/<stream_id>.m3u8` | `https://streaming-cct.co.id/LiveApp/streams/395563568012170999809057.m3u8` |
| 5 | `pantau.margamandala.co.id:3443` | 16 | **Astra Infra / Marga Mandalasakti** | `/<gate_or_km>/<view>/<file>.m3u8` | `https://pantau.margamandala.co.id:3443/balbar/entrance/entrance.m3u8` |
| 6 | `cctv.wikaserangpanimbang.com` (443) | 13 | **WIKA Serang–Panimbang** | `/camera/bearer/tiod/<g>/<id>/index.m3u8` | `https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/23/index.m3u8` |
| 7 | `its.binamarga.pu.go.id:8989` | 10 | **Bina Marga ITS (Non-Toll)** | `/play/hls/CT-<01..10>/index.m3u8` | `https://its.binamarga.pu.go.id:8989/play/hls/CT-01/index.m3u8` |
| 8 | `cctvjorrw1.com` (443) | 7 | **JORR W1** | `/camera/share/tios/<g>/<id>/index.m3u8` | `https://cctvjorrw1.com/camera/share/tios/2/22/index.m3u8` |
| 9 | `toljomo.margaharjaya.co.id` (443) | 6 | **Tol Jombang–Mojokerto** | `/video/<CAM_NAME>/<cam_name>.m3u8` | `https://toljomo.margaharjaya.co.id/video/AKSESBANDARARAHPERAK/aksesbandararahperak.m3u8` |
| 10 | `camera.jtd.co.id` (443) | 6 | **JTD (Jakarta Tollroad Dev.)** | `/camera/share/tios/<g>/<id>/index.m3u8` | `https://camera.jtd.co.id/camera/share/tios/2/27/index.m3u8` |
| 11 | `cctv.waskitabumiwira.com` (443) | 1 | **Waskita Bumi Wira (KLBM)** | `/LiveApp/streams/<stream_id>.m3u8` | `https://cctv.waskitabumiwira.com/LiveApp/streams/704245419955557974280759.m3u8` |

### 2.2 Iframe Embed Host (Direct Browser Embed)

| # | Host | Cameras | Operator / Source | URL Pattern | Example Embed URL |
|---|---|---:|---|---|---|
| 12 | `cctv.balitower.co.id` (443) | 11 | **Bali Tower (Jakarta Public CCTV)** | `/<location>/embed.html?proto=hls` | `https://cctv.balitower.co.id/bundaranhi/embed.html?proto=hls` |

Locations included: `bundaranhi`, `senayan`, `gbk`, `kuningan`, `bendunganhilir`, `manggarai`, `pasarmanggis`, `cikoko`, `tomang`, `tanjungduren`, `jatipulo`.

### 2.3 Optional Public Webcam API (Open Webcams GeoJSON)

If you also want non-highway public webcams in Indonesia (e.g., YouTube Live streams):

- **Endpoint:** `https://raw.githubusercontent.com/willytop8/Live-Environment-Streams/main/streams.geojson`
- **Method:** `GET` (no API key required)
- **Filter:** `feature.properties.country_code === "ID"` and `feature.properties.status !== "inactive"`
- **Playback:** Convert `youtube.com/watch?v=<ID>` or `youtube.com/live/<ID>` into `https://www.youtube.com/embed/<ID>?autoplay=1&mute=1` and render in an `<iframe>`.

### 2.4 Live Yogyakarta CCTV APIs (City & Provincial)

MATANE ID integrates two live official Yogyakarta CCTV discovery endpoints (both cached in memory for 5 minutes and proxied via `/api/hls`):

| Operator | Module | Discovery Endpoint | Stream Host (443) | Active Cameras | Example Stream URL |
|---|---|---|---|---:|---|
| **CCTV Yogyakarta (Pemkot)** | `src/lib/cctv/jogjakota.ts` | `GET https://cctv.jogjakota.go.id/home/getdata` | `cctvjss.jogjakota.go.id` | ~153 | `https://cctvjss.jogjakota.go.id/atcs/ATCS_apmd.stream/playlist.m3u8` |
| **CCTV Jogja Istimewa (Pemda DIY)** | `src/lib/cctv/jogjaprov.ts` | `GET https://cctv.jogjaprov.go.id/api/v1/location-pins` | `cctv.jogjaprov.go.id` | ~673 | `https://cctv.jogjaprov.go.id/cctv-proxy/cctv-kominfosleman/streams/SimpangGedonganSleman.stream.m3u8` |

#### Yogyakarta City (`cctv.jogjakota.go.id`)
- **Required Request Headers:**
  ```http
  X-Requested-With: XMLHttpRequest
  Referer: https://cctv.jogjakota.go.id/
  ```
  Without `X-Requested-With: XMLHttpRequest`, the endpoint responds with `"No direct script access allowed"`.
- **Response Format:** JSON array of camera objects (`cctv_id`, `cctv_title`, `cctv_link`, `cctv_latitude`, `cctv_longitude`, `cctv_status`).
- **Filter:** Keep entries where `cctv_status === "0"` (public; `"1"` = private, `"2"` = maintenance) and `cctv_link` contains `.m3u8`.
- **Stream Delivery:** Wowza Streaming Engine HLS playlists on `cctvjss.jogjakota.go.id` (`/atcs/<stream>.stream/playlist.m3u8`).

#### DI Yogyakarta / Jogja Istimewa (`cctv.jogjaprov.go.id`)
- **Required Request Headers:**
  ```http
  Accept: application/vnd.api+json
  ```
- **Response Format:** JSON:API payload (`data[]` with `id` and `attributes`: `name`, `alias_name`, `pin_type`, `group_name`, `stream_url`, `lat`, `lng`, `active`, `disabled`, `visible`, `connected`).
- **Filter:** Keep entries where `pin_type === "cctv"`, `active === true`, `disabled === false`, `visible === true`, `connected === true`, and `stream_url` contains `.m3u8`.
- **Coverage:** Aggregates cameras across Sleman, Gunungkidul, Bantul, Kulon Progo, Kota Yogyakarta, UPT Malioboro, and Dishub DIY.
- **Stream Delivery:** Proxied HLS playlists on `cctv.jogjaprov.go.id` (`/cctv-proxy/<group>/streams/<camera>.stream.m3u8`), with `Referer: https://cctv.jogjaprov.go.id/`.

### 2.5 Live Bandung CCTV APIs (ATCS Dishub & Pelindung Diskominfo)

MATANE ID integrates both official Bandung municipal CCTV sources (`src/lib/cctv/bandung.ts`, cached 5 minutes in memory and proxied via `/api/hls`):

| Operator | Discovery Endpoint | Stream Host & Port | Active Cameras | Example Stream URL |
|---|---|---|---:|---|
| **ATCS Dishub Kota Bandung** | `POST https://atcs-dishub.bandung.go.id/ajax/lokasi` → `/ajax/cctv-list` → `/ajax/cctv-info` | `atcs-dishub.bandung.go.id:1990` | ~25 | `https://atcs-dishub.bandung.go.id:1990/SimpangLima/index.m3u8` |
| **Pelindung Diskominfo Kota Bandung** | `GET https://pelindung.bandung.go.id:8443/api/cek` | `pelindung.bandung.go.id:3443` | ~434 | `https://pelindung.bandung.go.id:3443/video/DAHUA/DepanTo.m3u8` |

#### ATCS Dishub Kota Bandung (`atcs-dishub.bandung.go.id`)
- **Discovery Flow (3-step AJAX):**
  1. `POST /ajax/lokasi` returns JSON intersections (`id_lokasi`, `nama_lokasi`, `lat_lokasi`, `lon_lokasi`).
  2. `POST /ajax/cctv-list` (`id=<id_lokasi>`) returns HTML containing `showStreamingModal(<cam_id>)` links.
  3. `POST /ajax/cctv-info` (`id=<cam_id>`) returns `{ name, desc, src }` where `src` is the `.m3u8` URL on port `1990`.
- **Required Headers:** `X-Requested-With: XMLHttpRequest`, `Referer: https://atcs-dishub.bandung.go.id/`.

#### Pelindung Diskominfo Kota Bandung (`pelindung.bandung.go.id`)
- **Discovery Endpoint:** `GET https://pelindung.bandung.go.id:8443/api/cek` returns a JSON array (`id`, `cctv_name`, `lat`, `lng`, `stream_cctv`, `dinas`).
- **Stream Delivery:** HLS playlists on `pelindung.bandung.go.id:3443` (`/video/<vendor>/<name>.m3u8`). Requires a browser-like `User-Agent` (`Mozilla/5.0 ...`) and `Referer: https://pelindung.bandung.go.id/` (non-Mozilla user agents time out on port `3443`).

### 2.6 Bina Marga Toll Road Directory (`binamarga.pu.go.id/contents/cctv_tol`)

The official Direktorat Jenderal Bina Marga portal aggregates BUJT toll-road CCTV feeds across **82 corridors** (`src/lib/cctv/binamarga-tol.ts` + `src/lib/cctv/binamarga-tol-data.ts`):

- **Directory Page:** `GET https://binamarga.pu.go.id/contents/cctv_tol` — lists all `id_ruas` slugs (e.g., `akses-tanjung-priok`, `jakarta-cikampek`, `pekanbaru-dumai`, `balikpapan-samarinda`, `cikampek-palimanan`).
- **Per-Corridor Page:** `GET https://binamarga.pu.go.id/contents/cctv_tol/?id_ruas=<slug>` — renders `<div class="card-cctv">` blocks containing `<video><source src="...m3u8">` and camera title `<h5>`.
- **Extracted HLS Dataset:** **1,158 unique HLS cameras** across **70 corridors** and **26 BUJT hosts** (including `jmlive.jasamarga.com`, `pub2.hk-opt.com`, `pub.hk-opt.com`, `info.serbaraja-tollroad.co.id:20443`, `pptrlive.co.id`, `paspro-streaming.co.id`, `stream.bsdtol.com`, `cctv.ctptollways.com:2254`, `makassar.cctv.nusantarainfrastructure.com`, `cctvastra.lintasmarga.com`, `cctv.mms-corp.id`, `www.tjt-info.co.id`, `cctv.kkdm.co.id`, `api-cctv.margaharjaya.co.id`, `cctv.citramarga.com`, `mgt.desari.co.id`, and `cctv.cms.co.id`).
- **Geolocation:** Because the HTML cards do not include coordinates, `binamarga-tol.ts` parses `KM` markers from camera titles and interpolates WGS84 coordinates along each corridor's endpoint geometry.

### 2.7 Live Surakarta (Solo) & Gresik CCTV APIs

| Operator | Module | Discovery Endpoint | Stream Host | Active Cameras | Example Stream URL |
|---|---|---|---|---:|---|
| **Pantaulin Dishub Surakarta (Solo)** | `src/lib/cctv/solo.ts` | `GET https://ccroom-dishub.surakarta.go.id/index.php/cctv` | `ccroom-dishub.surakarta.go.id` | ~200 | `https://ccroom-dishub.surakarta.go.id/stream/AGAS/playlist.m3u8` |
| **CCTV Kanjeng Gresik** | `src/lib/cctv/gresik.ts` | `GET https://cctvkanjeng.gresikkab.go.id/api/v1/public/markers?kind=cctv` → `/api/v1/public/locations/<id>` | `cctvkanjeng.gresikkab.go.id` | ~84 | `https://cctvkanjeng.gresikkab.go.id/hls/bandara-bawean-3/index.m3u8` |
| **CCTV Garut (Diskominfo Shinobi)** | `src/lib/cctv/garut.ts` | `GET https://shinobi[2].garutkab.go.id/<api_key>/monitor/garut` | `shinobi.garutkab.go.id`, `shinobi2.garutkab.go.id` | ~19 | `https://shinobi.garutkab.go.id/<api_key>/mp4/garut/tarogong/s.mp4` |
| **JakCCTV (DKI Jakarta)** | `src/lib/cctv/jakcctv.ts` | `GET https://jakcctv.jakarta.go.id/publik/data?q=&page=1..N` | `dki-jkt.balitower.co.id:7028`, `jakcctv.jakarta.go.id` (iframe) | ~52 | `https://dki-jkt.balitower.co.id:7028/502045_JKP_POLDA_JPO-JL.-GATOT-SUBROTO-7_CCTV-01/embed.html` |

- **Surakarta (Solo) On-Demand Activation:** Cold streams return `404` until activated via `POST https://ccroom-dishub.surakarta.go.id/api/cctv/start-stream` (`{ id }`) with the CSRF token and session cookie from `/index.php/cctv`. `/api/hls` handles this activation automatically on `404` when `?cctv_id=<id>` is present.
- **Gresik (CCTV Kanjeng):** Public REST API returning online location markers (`cctv_online > 0`), with per-location camera lists containing direct `/hls/<slug>/index.m3u8` playlists.

---

## 3. Corridor & Camera Group Breakdown

All 36 camera arrays defined in `src/app/api/cctv/indonesia.ts`:

| Array Constant | Corridor / Area | Cameras | Primary Cities | Upstream Host |
|---|---|---:|---|---|
| `ITS_CAMERAS` | Bina Marga ITS (Arterial) | 10 | Bekasi, Karawang | `its.binamarga.pu.go.id:8989` |
| `BRIDGE_CAMERAS` | Bina Marga Bridges (Java) | 37 | Bandung Barat, Sumedang, Semarang, Banyumas, Banyuwangi, etc. | `apps.ptbtu.com:8078` |
| `JTC_CAMERAS` | Jakarta Dalam Kota (JTC) | 21 | Jakarta | `jmlive.jasamarga.com` |
| `JGW_CAMERAS` | Jagorawi | 24 | Jakarta, Cimanggis, Cibinong, Bogor, Ciawi | `jmlive.jasamarga.com` |
| `CKP_CAMERAS` | Jakarta–Cikampek | 64 | Jakarta, Bekasi, Cikarang, Karawang, Cikampek | `jmlive.jasamarga.com` |
| `JGR_CAMERAS` | Jakarta–Tangerang | 11 | Jakarta, Tangerang | `jmlive.jasamarga.com` |
| `JORE_CAMERAS` | JORR E | 23 | Jakarta, Bekasi | `jmlive.jasamarga.com` |
| `MBZ_CAMERAS` | Jalan Layang MBZ | 53 | Bekasi, Cikarang, Karawang | `jmlive.jasamarga.com` |
| `JORS_CAMERAS` | JORR S | 19 | Jakarta | `extstream.hk-opt2.com` |
| `CMC_CAMERAS` | Cimanggis–Cibitung | 24 | Bekasi | `streaming-cct.co.id` |
| `BALI_TOWER_CAMERAS` | Jakarta Public Points | 11 | Jakarta | `cctv.balitower.co.id` |
| `BLM_CAMERAS` | BELMERA | 5 | Medan | `jmlive.jasamarga.com` |
| `TBP_CAMERAS` | Terbanggi Besar–Kayu Agung | 18 | Lampung | `extstream.hk-opt2.com` |
| `TMR_CAMERAS` | Tangerang–Merak | 16 | Tangerang | `pantau.margamandala.co.id:3443` |
| `SBG_CAMERAS` | Surabaya–Gempol | 5 | Surabaya | `jmlive.jasamarga.com` |
| `SNG_CAMERAS` | Solo–Ngawi | 17 | Solo | `jmlive.jasamarga.com` |
| `SPN_CAMERAS` | Serang–Panimbang Seksi 1 | 13 | Serang | `cctv.wikaserangpanimbang.com` |
| `SDY_CAMERAS` | Sedyatmo (Soekarno–Hatta) | 16 | Jakarta | `jmlive.jasamarga.com` |
| `PBD_CAMERAS` | Pekanbaru–Dumai | 15 | Pekanbaru | `extstream.hk-opt2.com` |
| `PDM_CAMERAS` | Pandaan–Malang | 4 | Malang | `jmlive.jasamarga.com` |
| `PLI_CAMERAS` | Palembang–Indralaya | 16 | Palembang | `extstream.hk-opt2.com` |
| `JNK_CAMERAS` | Ngawi–Kertosono–Kediri | 8 | Kediri | `jmlive.jasamarga.com` |
| `MJS_CAMERAS` | Mojokerto–Surabaya | 3 | Surabaya | `jmlive.jasamarga.com` |
| `KLB_CAMERAS` | Krian–Legundi–Bunder–Manyar | 1 | Gresik | `cctv.waskitabumiwira.com` |
| `KRM_CAMERAS` | Kertosono–Mojokerto | 6 | Mojokerto | `toljomo.margaharjaya.co.id` |
| `JJS_CAMERAS` | Jogja–Solo | 8 | Yogyakarta | `jmlive.jasamarga.com` |
| `GPS_CAMERAS` | Gempol–Pasuruan | 5 | Pasuruan | `jmlive.jasamarga.com` |
| `GPD_CAMERAS` | Gempol–Pandaan | 4 | Pandaan | `jmlive.jasamarga.com` |
| `ATP_CAMERAS` | Akses Tanjung Priok | 12 | Jakarta | `extstream.hk-opt2.com` |
| `KDG_CAMERAS` | Kelapa Gading–Pulo Gebang | 6 | Jakarta | `camera.jtd.co.id` |
| `PAD_CAMERAS` | Padalarang–Cileunyi | 10 | Bandung | `jmlive.jasamarga.com` |
| `BOR_CAMERAS` | BORR (Sentul–Simpang Yasmin) | 6 | Bogor | `jmlive.jasamarga.com` |
| `W2U_CAMERAS` | JORR W2U (Ulujami–Kembangan) | 11 | Jakarta | `jmlive.jasamarga.com` |
| `JSK_CAMERAS` | JORR 2 (Serpong–Kunciran) | 8 | Tangerang | `jmlive.jasamarga.com` |
| `JKC_CAMERAS` | JORR 2 (Kunciran–Cengkareng) | 4 | Tangerang | `jmlive.jasamarga.com` |
| `W1_CAMERAS` | JORR W1 (Pondok Pinang–Ulujami) | 7 | Jakarta | `cctvjorrw1.com` |

---

## 4. Data Model & Internal API Contract

### 4.1 Camera Schema

```ts
export type CctvStreamType = 'hls' | 'iframe' | 'jpg' | 'mjpeg' | 'mp4';

export interface CctvCamera {
  id: string;          // e.g. "jm-jtc-01", "bm-its-33", "bt-01"
  lat: number;         // WGS84 latitude
  lng: number;         // WGS84 longitude
  name: string;        // e.g. "JTC KM 00+400 | Cawang-Cililitan"
  city: string;        // e.g. "Jakarta"
  country: string;     // "Indonesia"
  stream_url?: string; // HLS .m3u8 URL or iframe embed URL
  stream_type?: CctvStreamType;
  source: string;      // "Jasa Marga" | "Bina Marga" | "CCT Indonesia" | "Bali Tower"
}
```

### 4.2 Recommended Internal API Routes for Your New Project

| Route | Method | Purpose |
|---|---|---|
| `/api/cameras` | `GET` | Returns the camera list (optionally filtered by `bbox`, `city`, `source`, or `corridor`). Cache in memory for 5 minutes. |
| `/api/hls?url=<encoded>` | `GET` | Same-origin HLS proxy for `.m3u8` playlists, `.ts` segments, and AES keys. |

---

## 5. How to Connect to the Streams

### 5.1 Why Direct Browser Playback Fails

Most Indonesian highway HLS hosts (especially `jmlive.jasamarga.com`, ~60% of cameras) have three constraints:

1. **Missing/inconsistent CORS headers** — Browsers block `hls.js` XHR/fetch requests when `Access-Control-Allow-Origin` is absent.
2. **Referer validation** — Several streams return HTTP `403` unless `Referer` matches the upstream origin (`https://<host>/`).
3. **Geo-restriction** — Many Jasa Marga and Bina Marga feeds only respond to Indonesian IP addresses. Your backend/proxy server must either run on an Indonesia-located IP or route outbound requests through an Indonesian egress IP.

### 5.2 Server-Side HLS Proxy Implementation

Key requirements for `/api/hls?url=...`:

1. **SSRF Protection (Host Allowlist)**: Only allow hostnames in `HLS_PROXY_HOSTS` (port stripped). Also enforce the allowlist on HTTP redirects.
2. **Upstream Headers**:
   ```http
   User-Agent: Mozilla/5.0 (compatible; IndonesiaCCTV/1.0)
   Referer: https://<upstream.host>/
   ```
3. **Timeout**: Abort upstream fetches after `12000ms` (return `504` on timeout, `502` on upstream failure).
4. **Playlist Rewriting (`.m3u8`)**:
   - Detect playlists by pathname/query matching `/\.m3u8(\?|$)/i` or `Content-Type` matching `/mpegurl/i`.
   - Resolve every bare URL line (sub-playlists, `.ts` segments) against the upstream URL and wrap it with `/api/hls?url=<encodeURIComponent(absUrl)>`.
   - Rewrite `URI="..."` attributes on tags like `#EXT-X-KEY` and `#EXT-X-MAP` the same way.
   - Return `Content-Type: application/vnd.apple.mpegurl` and `Cache-Control: no-cache, no-store, must-revalidate`.
5. **Binary Passthrough (`.ts` segments / keys)**:
   - Stream the raw `ArrayBuffer` through with `Content-Type: video/mp2t` (or upstream content-type) and `Cache-Control: public, max-age=5`.

#### Reference Implementation (Next.js App Router / Web Fetch API)

```ts
// lib/hls-hosts.ts
export const HLS_PROXY_HOSTS: readonly string[] = [
  'jmlive.jasamarga.com',
  'its.binamarga.pu.go.id',
  'apps.ptbtu.com',
  'streaming-cct.co.id',
  'extstream.hk-opt2.com',
  'pantau.margamandala.co.id',
  'cctv.wikaserangpanimbang.com',
  'cctv.waskitabumiwira.com',
  'toljomo.margaharjaya.co.id',
  'camera.jtd.co.id',
  'cctvjorrw1.com',
  'cctvjss.jogjakota.go.id',
  'cctv.jogjaprov.go.id',
  'atcs-dishub.bandung.go.id',
  'pelindung.bandung.go.id',
];

export function needsHlsProxy(streamUrl: string): boolean {
  try {
    return HLS_PROXY_HOSTS.includes(new URL(streamUrl).hostname);
  } catch {
    return false;
  }
}

export function toHlsProxyUrl(streamUrl: string): string {
  return `/api/hls?url=${encodeURIComponent(streamUrl)}`;
}
```

```ts
// app/api/hls/route.ts
import { NextResponse } from 'next/server';
import { HLS_PROXY_HOSTS, toHlsProxyUrl } from '@/lib/hls-hosts';

export const dynamic = 'force-dynamic';

function resolveAbsolute(ref: string, base: URL): string | null {
  try {
    return new URL(ref, base).toString();
  } catch {
    return null;
  }
}

function rewritePlaylist(text: string, base: URL): string {
  return text
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;

      if (trimmed.startsWith('#')) {
        if (/URI="/i.test(trimmed)) {
          return line.replace(/URI="([^"]+)"/gi, (match, uri: string) => {
            const abs = resolveAbsolute(uri, base);
            return abs ? `URI="${toHlsProxyUrl(abs)}"` : match;
          });
        }
        return line;
      }

      const abs = resolveAbsolute(trimmed, base);
      return abs ? toHlsProxyUrl(abs) : line;
    })
    .join('\n');
}

export async function GET(req: Request) {
  const urlStr = new URL(req.url).searchParams.get('url');
  if (!urlStr) {
    return NextResponse.json({ error: 'missing url' }, { status: 400 });
  }

  let upstream: URL;
  try {
    upstream = new URL(urlStr);
  } catch {
    return NextResponse.json({ error: 'invalid url' }, { status: 400 });
  }

  if (!['http:', 'https:'].includes(upstream.protocol) || !HLS_PROXY_HOSTS.includes(upstream.hostname)) {
    return NextResponse.json({ error: 'domain not allowed' }, { status: 403 });
  }

  try {
    const res = await fetch(urlStr, {
      redirect: 'manual', // Validate redirect targets against HLS_PROXY_HOSTS if following redirects
      signal: AbortSignal.timeout(12000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; IndonesiaCCTV/1.0)',
        Referer: `${upstream.protocol}//${upstream.host}/`,
      },
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'upstream_error', status: res.status }, { status: 502 });
    }

    const contentType = res.headers.get('content-type') || '';
    const isPlaylist =
      /\.m3u8(\?|$)/i.test(upstream.pathname + upstream.search) ||
      /mpegurl/i.test(contentType);

    if (isPlaylist) {
      const text = await res.text();
      return new NextResponse(rewritePlaylist(text, upstream), {
        headers: {
          'Content-Type': 'application/vnd.apple.mpegurl',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    const buf = await res.arrayBuffer();
    return new NextResponse(buf, {
      headers: {
        'Content-Type': contentType || 'video/mp2t',
        'Cache-Control': 'public, max-age=5',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'unknown';
    if (msg.includes('abort') || msg.includes('timeout')) {
      return NextResponse.json({ error: 'timeout' }, { status: 504 });
    }
    return NextResponse.json({ error: 'upstream_failed' }, { status: 502 });
  }
}
```

### 5.3 Client-Side Playback (`hls.js` + Safari + `iframe`)

Install `hls.js` (`npm install hls.js`) and connect as follows:

```ts
import Hls from 'hls.js';
import { needsHlsProxy, toHlsProxyUrl } from '@/lib/hls-hosts';

function attachHlsStream(videoEl: HTMLVideoElement, streamUrl: string): () => void {
  const src = needsHlsProxy(streamUrl) ? toHlsProxyUrl(streamUrl) : streamUrl;

  if (Hls.isSupported()) {
    const hls = new Hls({ enableWorker: false });
    hls.loadSource(src);
    hls.attachMedia(videoEl);
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      videoEl.play().catch(() => {});
    });
    return () => hls.destroy();
  }

  // Native HLS fallback (Safari / iOS)
  if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
    videoEl.src = src;
    const onMeta = () => videoEl.play().catch(() => {});
    videoEl.addEventListener('loadedmetadata', onMeta);
    return () => {
      videoEl.removeEventListener('loadedmetadata', onMeta);
      videoEl.src = '';
    };
  }

  return () => {};
}
```

For **Bali Tower** cameras (`stream_type === 'iframe'`), render directly inside an `<iframe>`:

```tsx
<iframe
  src={camera.stream_url}
  className="w-full h-full border-0"
  allow="autoplay; fullscreen"
  referrerPolicy="no-referrer"
/>
```

---

## 6. Testing & Verification Commands

Test an upstream feed from the terminal (from an Indonesian IP or VPN):

```bash
# Test Jasa Marga playlist
curl -i -H "Referer: https://jmlive.jasamarga.com/" \
  "https://jmlive.jasamarga.com/hls/2/cae3d8a2-d644-4e71-9800-5e9e7a3d92e2/index.m3u8"

# Test Bina Marga ITS playlist (port 8989)
curl -i -H "Referer: https://its.binamarga.pu.go.id:8989/" \
  "https://its.binamarga.pu.go.id:8989/play/hls/CT-01/index.m3u8"

# Test Yogyakarta City discovery API & HLS playlist
curl -s -H "X-Requested-With: XMLHttpRequest" -H "Referer: https://cctv.jogjakota.go.id/" \
  "https://cctv.jogjakota.go.id/home/getdata" | head -c 500
curl -i -H "Referer: https://cctv.jogjakota.go.id/" \
  "https://cctvjss.jogjakota.go.id/atcs/ATCS_apmd.stream/playlist.m3u8"

# Test DI Yogyakarta (Jogja Istimewa) discovery API & HLS playlist
curl -s -H "Accept: application/vnd.api+json" \
  "https://cctv.jogjaprov.go.id/api/v1/location-pins" | head -c 500
curl -i -H "Referer: https://cctv.jogjaprov.go.id/" \
  "https://cctv.jogjaprov.go.id/cctv-proxy/cctv-kominfosleman/streams/SimpangGedonganSleman.stream.m3u8"

# Test ATCS Dishub Bandung & Pelindung Bandung APIs and HLS playlists
curl -s -X POST -H "X-Requested-With: XMLHttpRequest" -H "Referer: https://atcs-dishub.bandung.go.id/" \
  "https://atcs-dishub.bandung.go.id/ajax/lokasi" | head -c 500
curl -i -H "Referer: https://atcs-dishub.bandung.go.id/" \
  "https://atcs-dishub.bandung.go.id:1990/SimpangLima/index.m3u8"
curl -s -A "Mozilla/5.0" "https://pelindung.bandung.go.id:8443/api/cek" | head -c 500
curl -i -A "Mozilla/5.0" -H "Referer: https://pelindung.bandung.go.id/" \
  "https://pelindung.bandung.go.id:3443/video/DAHUA/DepanTo.m3u8"

# Play directly with ffplay / VLC
ffplay -headers $'Referer: https://jmlive.jasamarga.com/\r\n' \
  "https://jmlive.jasamarga.com/hls/2/cae3d8a2-d644-4e71-9800-5e9e7a3d92e2/index.m3u8"
```

---

## 7. Operational Caveats & Best Practices

- **Geo-blocking**: Deploy your HLS proxy server in an Indonesian region (e.g., Jakarta `ap-southeast-3` / `asia-southeast2`) so upstream CDNs do not drop connections or return `403`.
- **Non-standard HTTPS ports**: Ensure outbound firewall rules allow TCP ports **`8989`** (`its.binamarga.pu.go.id`), **`8078`** (`apps.ptbtu.com`), and **`3443`** (`pantau.margamandala.co.id`).
- **Coordinate Clamping**: When interpolating `KM` positions along road waypoints, always clamp out-of-range KM values to the first/last waypoint rather than extrapolating, otherwise mislabeled camera names (e.g., cumulative KM numbers) will place markers off-road or in the ocean.
- **Full Camera List Reuse**: You can copy `src/app/api/cctv/indonesia.ts`, `src/app/api/cctv/hls-hosts.ts`, and `src/app/api/cctv/hls/route.ts` directly into your new project as the starting catalog and proxy layer.
