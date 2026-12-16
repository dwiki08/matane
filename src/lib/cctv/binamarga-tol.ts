import { BINAMARGA_TOL_RAW } from './binamarga-tol-data';
import { islandOf } from './open-webcams';
import { operatorForUrl } from './operators';
import type { CctvCamera } from './types';

interface CorridorGeo {
  city: string;
  /** Corridor endpoints [lat, lng] at [startKm, endKm]. */
  start: [number, number];
  end: [number, number];
  kmRange: [number, number];
}

/** Approximate WGS84 endpoint geometry for each Bina Marga `id_ruas` corridor. */
const CORRIDOR_GEO: Record<string, CorridorGeo> = {
  '6-tol-dalam-kota-kelapa-gading-pulo-gebang': { city: 'Jakarta', start: [-6.155, 106.905], end: [-6.215, 106.952], kmRange: [20, 31] },
  'akses-tanjung-priok': { city: 'Jakarta', start: [-6.122, 106.885], end: [-6.155, 106.95], kmRange: [60, 72] },
  'bakaheuni-terbanggi-besar': { city: 'Lampung', start: [-5.864, 105.752], end: [-4.875, 105.235], kmRange: [0, 140] },
  'balikpapan-samarinda': { city: 'Balikpapan', start: [-1.22, 116.88], end: [-0.55, 117.15], kmRange: [0, 99] },
  'bayung-lencir-tempino-jambi': { city: 'Jambi', start: [-2.05, 103.68], end: [-1.72, 103.58], kmRange: [0, 34] },
  'bekasi-cawang-kampung-melayu': { city: 'Jakarta', start: [-6.245, 106.875], end: [-6.248, 106.99], kmRange: [0, 16] },
  'belawan-medan-tanjung-morawa': { city: 'Medan', start: [3.775, 98.685], end: [3.525, 98.79], kmRange: [0, 34] },
  'bengkulu-taba-penanjung': { city: 'Bengkulu', start: [-3.825, 102.315], end: [-3.715, 102.455], kmRange: [0, 17] },
  'binjai-langsa': { city: 'Binjai', start: [3.605, 98.485], end: [3.95, 98.42], kmRange: [0, 58] },
  'borr-sentul-barat-simpang-yasmin': { city: 'Bogor', start: [-6.555, 106.845], end: [-6.565, 106.765], kmRange: [0, 11] },
  'cawang-tj-priok-ancol-timur-jembatan-tigapluit': { city: 'Jakarta', start: [-6.242, 106.872], end: [-6.125, 106.79], kmRange: [0, 26] },
  'ciawi-sukabumi-ciawi-cibadak': { city: 'Sukabumi', start: [-6.655, 106.85], end: [-6.89, 106.78], kmRange: [45, 75] },
  'cibitung-cilincing': { city: 'Bekasi', start: [-6.288, 107.115], end: [-6.12, 106.955], kmRange: [0, 35] },
  'cikampek-palimanan': { city: 'Subang', start: [-6.413, 107.46], end: [-6.715, 108.43], kmRange: [72, 189] },
  'cimanggis-cibitung': { city: 'Bekasi', start: [-6.385, 106.895], end: [-6.29, 107.095], kmRange: [45, 65] },
  'cinere-jagorawi': { city: 'Depok', start: [-6.355, 106.775], end: [-6.375, 106.895], kmRange: [34, 50] },
  'cipularang': { city: 'Purwakarta', start: [-6.42, 107.44], end: [-6.845, 107.495], kmRange: [67, 121] },
  'dalam-kota': { city: 'Jakarta', start: [-6.242, 106.872], end: [-6.174, 106.803], kmRange: [0, 19] },
  'depok-antasari': { city: 'Depok', start: [-6.292, 106.812], end: [-6.395, 106.775], kmRange: [0, 12] },
  'gempol-pandaan': { city: 'Pandaan', start: [-7.555, 112.7], end: [-7.655, 112.7], kmRange: [44, 58] },
  'gempol-pasuruan': { city: 'Pasuruan', start: [-7.555, 112.7], end: [-7.68, 112.97], kmRange: [785, 818] },
  'indralaya-prabumulih': { city: 'Prabumulih', start: [-3.235, 104.65], end: [-3.43, 104.24], kmRange: [0, 64] },
  'indrapura-kisaran': { city: 'Kisaran', start: [3.29, 99.38], end: [2.98, 99.62], kmRange: [108, 156] },
  'jakarta-bogor-ciawi': { city: 'Bogor', start: [-6.242, 106.872], end: [-6.64, 106.85], kmRange: [0, 45] },
  'jakarta-cikampek': { city: 'Bekasi', start: [-6.242, 106.872], end: [-6.413, 107.46], kmRange: [0, 72] },
  'jakarta-cikampek-ii-selatan': { city: 'Karawang', start: [-6.37, 107.18], end: [-6.46, 107.38], kmRange: [30, 62] },
  'jakarta-tangerang': { city: 'Tangerang', start: [-6.174, 106.803], end: [-6.22, 106.59], kmRange: [0, 27] },
  'jalan-layang-mbz': { city: 'Bekasi', start: [-6.256, 106.972], end: [-6.33, 107.36], kmRange: [10, 48] },
  'jogja-solo': { city: 'Yogyakarta', start: [-7.535, 110.74], end: [-7.72, 110.52], kmRange: [0, 22] },
  'jorr-2-kunciran-cengkareng': { city: 'Tangerang', start: [-6.215, 106.685], end: [-6.115, 106.675], kmRange: [0, 14] },
  'jorr-2-serpong-cinere': { city: 'Tangerang Selatan', start: [-6.31, 106.69], end: [-6.355, 106.775], kmRange: [25, 36] },
  'jorr-2-serpong-kunciran': { city: 'Tangerang', start: [-6.31, 106.69], end: [-6.215, 106.685], kmRange: [12, 26] },
  'jorr-e-bambu-apus-rorotan': { city: 'Jakarta', start: [-6.31, 106.9], end: [-6.145, 106.955], kmRange: [35, 55] },
  'jorr-s': { city: 'Jakarta', start: [-6.292, 106.775], end: [-6.31, 106.89], kmRange: [18, 36] },
  'jorr-w1': { city: 'Jakarta', start: [-6.185, 106.73], end: [-6.115, 106.735], kmRange: [0, 10] },
  'jorr-w2s-pondok-ranji-ulujami-pondok-pinang': { city: 'Jakarta', start: [-6.275, 106.74], end: [-6.285, 106.78], kmRange: [0, 6] },
  'jorr-w2u-ulujami-kembangan': { city: 'Jakarta', start: [-6.245, 106.755], end: [-6.185, 106.735], kmRange: [0, 10] },
  'kertosono-mojokerto': { city: 'Jombang', start: [-7.585, 112.12], end: [-7.475, 112.44], kmRange: [672, 712] },
  'krian-legundi-bunder-manyar-krian-legundi-bunder': { city: 'Gresik', start: [-7.41, 112.58], end: [-7.17, 112.6], kmRange: [0, 29] },
  'kualanamu-tebing-tinggi': { city: 'Medan', start: [3.55, 98.82], end: [3.33, 99.16], kmRange: [40, 85] },
  'manado-bitung': { city: 'Manado', start: [1.475, 124.89], end: [1.445, 125.18], kmRange: [0, 39] },
  'medan-binjai': { city: 'Medan', start: [3.61, 98.65], end: [3.61, 98.49], kmRange: [0, 17] },
  'mojokerto-surabaya': { city: 'Surabaya', start: [-7.475, 112.44], end: [-7.35, 112.71], kmRange: [712, 748] },
  'ngawi-kertosono-kediri': { city: 'Madiun', start: [-7.435, 111.46], end: [-7.585, 112.12], kmRange: [578, 665] },
  'padalarang-cileunyi': { city: 'Bandung', start: [-6.845, 107.495], end: [-6.94, 107.75], kmRange: [121, 156] },
  'padang-sicincin': { city: 'Padang', start: [-0.82, 100.35], end: [-0.57, 100.28], kmRange: [0, 36] },
  'palembang-indralaya': { city: 'Palembang', start: [-3.06, 104.74], end: [-3.235, 104.65], kmRange: [0, 22] },
  'palimanan-kanci': { city: 'Cirebon', start: [-6.715, 108.43], end: [-6.805, 108.62], kmRange: [189, 215] },
  'pandaan-malang': { city: 'Malang', start: [-7.655, 112.7], end: [-7.97, 112.66], kmRange: [56, 94] },
  'pasuruan-probolinggo': { city: 'Probolinggo', start: [-7.68, 112.97], end: [-7.78, 113.34], kmRange: [818, 860] },
  'pejagan-pemalang': { city: 'Tegal', start: [-6.92, 108.85], end: [-6.91, 109.38], kmRange: [248, 305] },
  'pekanbaru-bangkinang': { city: 'Pekanbaru', start: [0.46, 101.35], end: [0.34, 101.02], kmRange: [0, 65] },
  'pekanbaru-dumai': { city: 'Pekanbaru', start: [0.6, 101.44], end: [1.66, 101.44], kmRange: [0, 131] },
  'pemalang-batang': { city: 'Pekalongan', start: [-6.91, 109.38], end: [-6.92, 109.75], kmRange: [305, 344] },
  'pondok-aren-serpong': { city: 'Tangerang Selatan', start: [-6.275, 106.74], end: [-6.31, 106.68], kmRange: [0, 13] },
  'probolinggo-banyuwangi': { city: 'Probolinggo', start: [-7.78, 113.34], end: [-7.74, 113.55], kmRange: [860, 890] },
  'sedyatmo': { city: 'Jakarta', start: [-6.12, 106.79], end: [-6.115, 106.665], kmRange: [21, 34] },
  'semarang-abc': { city: 'Semarang', start: [-6.995, 110.35], end: [-7.04, 110.45], kmRange: [418, 438] },
  'semarang-batang': { city: 'Semarang', start: [-6.92, 109.75], end: [-6.995, 110.35], kmRange: [344, 419] },
  'semarang-solo': { city: 'Semarang', start: [-7.04, 110.45], end: [-7.535, 110.74], kmRange: [425, 498] },
  'serang-panimbang-seksi-1-serang-rangkasbitung': { city: 'Serang', start: [-6.125, 106.21], end: [-6.35, 106.245], kmRange: [64, 90] },
  'serpong-balaraja-seksi-1': { city: 'Tangerang', start: [-6.31, 106.64], end: [-6.265, 106.56], kmRange: [0, 22] },
  'serpong-cinere': { city: 'Tangerang Selatan', start: [-6.31, 106.69], end: [-6.355, 106.775], kmRange: [25, 36] },
  'sigli-banda-aceh': { city: 'Banda Aceh', start: [5.52, 95.42], end: [5.38, 95.88], kmRange: [14, 74] },
  'simpang-susun-waru-bandara-juanda': { city: 'Sidoarjo', start: [-7.35, 112.72], end: [-7.375, 112.785], kmRange: [0, 12] },
  'solo-ngawi': { city: 'Solo', start: [-7.535, 110.74], end: [-7.435, 111.46], kmRange: [498, 588] },
  'surabaya-gempol': { city: 'Surabaya', start: [-7.25, 112.71], end: [-7.555, 112.7], kmRange: [0, 44] },
  'tangerang-merak': { city: 'Tangerang', start: [-6.22, 106.59], end: [-5.93, 105.995], kmRange: [27, 99] },
  'terbanggi-besar-pematang-panggang-kayu-agung': { city: 'Lampung', start: [-4.875, 105.235], end: [-3.38, 104.83], kmRange: [140, 330] },
  'ujung-pandang-seksi-1-3': { city: 'Makassar', start: [-5.115, 119.415], end: [-5.09, 119.51], kmRange: [0, 12] },
};

function parseKm(name: string): number | null {
  const m = name.match(/(?:KM\s*)?(\d{1,3})\s*\+\s*(\d{1,3})/i) ?? name.match(/\bKM\s*(\d{1,3})\b/i);
  if (!m) return null;
  return parseInt(m[1], 10) + (m[2] ? parseInt(m[2], 10) / 1000 : 0);
}

function interpolate(geo: CorridorGeo, t: number): { lat: number; lng: number } {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    lat: +(geo.start[0] + (geo.end[0] - geo.start[0]) * clamped).toFixed(5),
    lng: +(geo.start[1] + (geo.end[1] - geo.start[1]) * clamped).toFixed(5),
  };
}

function buildBinaMargaTolCameras(): CctvCamera[] {
  const cameras: CctvCamera[] = [];

  for (const corridor of BINAMARGA_TOL_RAW) {
    const geo = CORRIDOR_GEO[corridor.slug];
    if (!geo) continue;

    const [minKm, maxKm] = geo.kmRange;
    const span = maxKm - minKm || 1;
    const total = corridor.cams.length;

    for (let i = 0; i < total; i++) {
      const [name, url] = corridor.cams[i];
      const op = operatorForUrl(url);
      if (!op) continue;

      const km = parseKm(name);
      const t = km !== null ? (km - minKm) / span : total > 1 ? i / (total - 1) : 0.5;
      const { lat, lng } = interpolate(geo, t);

      cameras.push({
        id: `bmt-${corridor.slug}-${i + 1}`,
        lat,
        lng,
        name,
        city: geo.city,
        country: 'Indonesia',
        island: islandOf(lat, lng),
        stream_url: url,
        stream_type: op.transport,
        source: op.name,
        operator: op.id,
        corridor: `bmt-${corridor.slug}`,
        corridor_label: `Tol ${corridor.label}`,
      });
    }
  }

  return cameras;
}

/** Normalized toll-road HLS cameras sourced from `binamarga.pu.go.id/contents/cctv_tol`. */
export const BINAMARGA_TOL_CAMERAS: readonly CctvCamera[] = buildBinaMargaTolCameras();
