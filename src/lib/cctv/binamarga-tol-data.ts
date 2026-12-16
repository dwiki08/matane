/**
 * Toll-road HLS CCTV dataset extracted from Bina Marga
 * (https://binamarga.pu.go.id/contents/cctv_tol).
 *
 * Each entry holds [cameraName, hlsStreamUrl] grouped by id_ruas slug.
 * Waypoint geometry and coordinate interpolation live in binamarga-tol.ts.
 */
export interface BinaMargaCorridorRaw {
  readonly slug: string;
  readonly label: string;
  readonly cams: readonly (readonly [name: string, url: string])[];
}

export const BINAMARGA_TOL_RAW: readonly BinaMargaCorridorRaw[] = [
  {
    "slug": "jakarta-cikampek",
    "label": "Jakarta-Cikampek",
    "cams": [
      [
        "CIKAMPEK KM 01+000",
        "https://jmlive.jasamarga.com/hls/5/6a23beac-b783-44c6-a27d-037f38413f34/index.m3u8"
      ],
      [
        "CIKAMPEK KM 03+000",
        "https://jmlive.jasamarga.com/hls/5/fe05fa7d-9597-4fde-ad08-a7d31dc33b5e/index.m3u8"
      ],
      [
        "CIKAMPEK KM 04+000",
        "https://jmlive.jasamarga.com/hls/5/635333b8-f749-4b43-822c-7ced8c4e4a5a/index.m3u8"
      ],
      [
        "CIKAMPEK KM 05+000",
        "https://jmlive.jasamarga.com/hls/5/9cc8c84c-a61c-450d-8891-07286ef6a52b/index.m3u8"
      ],
      [
        "CIKAMPEK KM 07+000",
        "https://jmlive.jasamarga.com/hls/5/92cecb32-037e-4660-a7ed-f7c0e00c4963/index.m3u8"
      ],
      [
        "CIKAMPEK Cikatama 1 ROW",
        "https://jmlive.jasamarga.com/hls/5/7d078cdd-e1b8-4337-8761-2cb218f89652/index.m3u8"
      ],
      [
        "CIKAMPEKKM 72+000",
        "https://jmlive.jasamarga.com/hls/5/4ef9823a-b412-44df-bd14-eb1bfbd83c4a/index.m3u8"
      ],
      [
        "CIPULARANG REST AREA KM 88A COUNT IN",
        "https://jmlive.jasamarga.com/hls/5/51e15ac9-c495-41a5-bbad-c593caf20635/index.m3u8"
      ],
      [
        "CIPULARANG REST AREA KM 88A COUNT OUT",
        "https://jmlive.jasamarga.com/hls/5/75db7576-78f0-4d77-8a8b-0a45a5c0be3d/index.m3u8"
      ],
      [
        "CIKAMPEK KM 09+000",
        "https://jmlive.jasamarga.com/hls/5/866d167d-a32a-46ff-bff1-dff68cde38a9/index.m3u8"
      ],
      [
        "CIKAMPEK KM 11+000",
        "https://jmlive.jasamarga.com/hls/5/3c16eeee-2a1c-4de9-adb7-395c20da1477/index.m3u8"
      ],
      [
        "CIKAMPEK KM 12+600",
        "https://jmlive.jasamarga.com/hls/5/2769ab95-513f-4b02-85b4-63a6449d8ee1/index.m3u8"
      ],
      [
        "CIKAMPEK KM 14+000",
        "https://jmlive.jasamarga.com/hls/5/9fd94e23-3ccc-418b-a86f-8c0e89df15a9/index.m3u8"
      ],
      [
        "CIKAMPEK KM 18+000",
        "https://jmlive.jasamarga.com/hls/5/80d64980-cace-4bf8-bf46-a8e82af021d8/index.m3u8"
      ],
      [
        "CIKAMPEK KM 20+000",
        "https://jmlive.jasamarga.com/hls/5/b48a9885-90ea-43e1-9c45-b861dd6beacf/index.m3u8"
      ],
      [
        "CIKAMPEK KM 22+000",
        "https://jmlive.jasamarga.com/hls/5/9eb3e25b-78b3-446c-9b3b-93e67361bd85/index.m3u8"
      ],
      [
        "CIKAMPEK KM 24+000",
        "https://jmlive.jasamarga.com/hls/5/acc5b760-6da6-4c29-bfc9-31a2aa9a878a/index.m3u8"
      ],
      [
        "CIKAMPEK KM 26+000",
        "https://jmlive.jasamarga.com/hls/5/ecc99737-385f-46c0-9fe3-7f6f29bffecf/index.m3u8"
      ],
      [
        "CIKAMPEK KM 28+000",
        "https://jmlive.jasamarga.com/hls/5/506c0f14-0ba8-4461-b458-09e7eeed6f3f/index.m3u8"
      ],
      [
        "CIKAMPEK KM 31+000 | CIKARANG BARAT",
        "https://jmlive.jasamarga.com/hls/5/abb72688-b5de-4212-ba53-164fc66f2f88/index.m3u8"
      ],
      [
        "CIKAMPEK KM 33+000",
        "https://jmlive.jasamarga.com/hls/5/6b26449a-3e48-487f-a180-98c73f5270e9/index.m3u8"
      ],
      [
        "CIKAMPEK KM 35+000",
        "https://jmlive.jasamarga.com/hls/5/7cf308df-c101-4777-a48b-28a8d7e42912/index.m3u8"
      ],
      [
        "CIKAMPEK KM 37+000",
        "https://jmlive.jasamarga.com/hls/5/06cffda2-6a12-4fdd-b485-b34650483cab/index.m3u8"
      ],
      [
        "CIKAMPEK KM 38+000",
        "https://jmlive.jasamarga.com/hls/5/c17f13bf-fa0a-4d6d-93cc-a539b2c6fb8c/index.m3u8"
      ],
      [
        "CIKAMPEK KM 40+500",
        "https://jmlive.jasamarga.com/hls/5/e0b96a06-a964-414c-bf4f-ef62715acc24/index.m3u8"
      ],
      [
        "CIKAMPEK KM 42+000",
        "https://jmlive.jasamarga.com/hls/5/767fc0e8-6150-4d51-be69-c8fe9072902b/index.m3u8"
      ],
      [
        "CIKAMPEK KM 44+000",
        "https://jmlive.jasamarga.com/hls/5/04ed73cc-5f6e-44de-8450-a88b183bdaf1/index.m3u8"
      ],
      [
        "CIKAMPEK KM 47+200",
        "https://jmlive.jasamarga.com/hls/5/5937be97-8a36-4422-8041-a0355974c0d1/index.m3u8"
      ],
      [
        "CIKAMPEK KM 49+000",
        "https://jmlive.jasamarga.com/hls/5/95bbb95c-66df-4df3-a186-3f2f570d66bc/index.m3u8"
      ],
      [
        "CIKAMPEK KM 49+000 Median (Surv)",
        "https://jmlive.jasamarga.com/hls/5/68c1faeb-b330-4ea8-aac7-9edf896f700e/index.m3u8"
      ],
      [
        "CIKAMPEK KM 51+000",
        "https://jmlive.jasamarga.com/hls/5/d20f9cf3-df1e-4595-b48b-1f59de551b51/index.m3u8"
      ],
      [
        "CIKAMPEK KM 53+000",
        "https://jmlive.jasamarga.com/hls/5/ab9b7ff0-ebfe-40e1-b838-7d0a91d4ee14/index.m3u8"
      ],
      [
        "CIKAMPEK KM 54+300",
        "https://jmlive.jasamarga.com/hls/5/b593854e-881a-4c69-90d3-446f22dfd5ff/index.m3u8"
      ],
      [
        "CIKAMPEK KM 56+000",
        "https://jmlive.jasamarga.com/hls/5/c673bb41-b139-4961-8a44-c0e5d684582b/index.m3u8"
      ],
      [
        "CIKAMPEK KM 58+000",
        "https://jmlive.jasamarga.com/hls/5/cca68baa-8aec-4079-b1e4-7cce54ee60c9/index.m3u8"
      ],
      [
        "CIKAMPEK KM 60+000",
        "https://jmlive.jasamarga.com/hls/5/9013555c-5142-4f4b-b73d-5e57bb5a0c5a/index.m3u8"
      ],
      [
        "CIKAMPEK KM 62+000",
        "https://jmlive.jasamarga.com/hls/5/79f20280-73a8-4f4c-b320-7206588ab799/index.m3u8"
      ],
      [
        "CIKAMPEK KM 64+000",
        "https://jmlive.jasamarga.com/hls/5/7bd3adbe-e0df-4d63-9cd9-aad65e882831/index.m3u8"
      ],
      [
        "CIKAMPEK KM 66+000",
        "https://jmlive.jasamarga.com/hls/5/7bf4d64d-8011-4f35-b72f-a60565ad6078/index.m3u8"
      ],
      [
        "CIKAMPEK KM 68+000",
        "https://jmlive.jasamarga.com/hls/5/362966e8-3f55-4fb7-aa7e-48c88fcdf148/index.m3u8"
      ],
      [
        "CIKAMPEK KM 69+000",
        "https://jmlive.jasamarga.com/hls/5/781d0e7e-8278-48d1-80b7-69e50b7d9ec0/index.m3u8"
      ],
      [
        "CIKAMPEK GT UTAMA 1",
        "https://jmlive.jasamarga.com/hls/5/3e7c208b-0c20-415b-b19d-55b3f1aa87be/index.m3u8"
      ],
      [
        "CIKAMPEK GT CIKAMPEK UTAMA 2",
        "https://jmlive.jasamarga.com/hls/5/71bca195-36c4-4d69-b3bd-7e3b1156d6b5/index.m3u8"
      ],
      [
        "CIKAMPEK KM 71+000",
        "https://jmlive.jasamarga.com/hls/5/8e2ce68c-3993-4920-963d-f8a561da6e3d/index.m3u8"
      ],
      [
        "CIKAMPEK GT. PGB 2",
        "https://jmlive.jasamarga.com/hls/5/8e4a67c0-0b30-4bdc-870d-ea811fa9f9ec/index.m3u8"
      ],
      [
        "CIKAMPEK GT. PGB 1",
        "https://jmlive.jasamarga.com/hls/5/0e9153c1-6279-40e5-81b8-807dfc43563b/index.m3u8"
      ],
      [
        "CIKAMPEK SURVEILLANCE",
        "https://jmlive.jasamarga.com/hls/5/b7cef7c4-bc97-4539-a4f6-0310f369da7f/index.m3u8"
      ],
      [
        "CIKAMPEK GT CIBITUNG 8",
        "https://jmlive.jasamarga.com/hls/5/b505430e-6271-41c1-afee-acfe0f700206/index.m3u8"
      ],
      [
        "CIKAMPEK GT. CIBITUNG 3",
        "https://jmlive.jasamarga.com/hls/5/4a31f5cd-0beb-475a-be6a-11c977d83c38/index.m3u8"
      ],
      [
        "CIKAMPEK GT. CKR BRT 3 ENTR",
        "https://jmlive.jasamarga.com/hls/5/cb4bf43b-2df3-479d-a0a7-9dca7b69594f/index.m3u8"
      ],
      [
        "CIKAMPEK GT. CKR BRT 4 ENTR",
        "https://jmlive.jasamarga.com/hls/5/3d3ed53d-e539-4c93-8ea7-3deaa7e32b79/index.m3u8"
      ],
      [
        "CIKAMPEK GT. CKR BRT 5 ENTR",
        "https://jmlive.jasamarga.com/hls/5/a6f750fa-b473-4e3e-a3b1-07892ac3b19b/index.m3u8"
      ],
      [
        "CIKAMPEK (EWS) KM 35+000 B",
        "https://jmlive.jasamarga.com/hls/5/e8073f9f-39bf-43a4-a7b8-45904c9708e2/index.m3u8"
      ],
      [
        "CIKAMPEK KM 62+200",
        "https://jmlive.jasamarga.com/hls/5/91704ddf-6134-4a58-a8e0-23236671567d/index.m3u8"
      ],
      [
        "CIKAMPEK KM 67+200 | DAWUAN",
        "https://jmlive.jasamarga.com/hls/5/1f832ec5-1698-4878-98f0-52cb5efd7154/index.m3u8"
      ],
      [
        "CIKAMPEK KM 67+000",
        "https://jmlive.jasamarga.com/hls/5/50eaab64-b42d-4a27-9677-95096bc3ba64/index.m3u8"
      ],
      [
        "CIKAMPEK GT. KALIHURIP 1",
        "https://jmlive.jasamarga.com/hls/5/22b6e41f-0d5e-4bd3-8310-04192bfc9386/index.m3u8"
      ],
      [
        "CIKAMPEK GT. KALIHURIP 2",
        "https://jmlive.jasamarga.com/hls/5/166e3e9a-352c-4df7-8952-6d1293c0cde0/index.m3u8"
      ],
      [
        "CIKAMPEK CIKATAMA TOWER",
        "https://jmlive.jasamarga.com/hls/5/f34b41cd-9a5f-4476-85bf-a5e709ddb965/index.m3u8"
      ],
      [
        "CIKAMPEK CIKATAMA 5 SATELITE",
        "https://jmlive.jasamarga.com/hls/5/6dab3bc1-e744-4ce8-a7a5-788d472e8a09/index.m3u8"
      ],
      [
        "CIKAMPEK CIKATAMA 3 SATELITE",
        "https://jmlive.jasamarga.com/hls/5/f459dead-ef03-442b-b34c-9d33c05fc470/index.m3u8"
      ],
      [
        "CIKAMPEK CIKATAMA 6 SATELITE",
        "https://jmlive.jasamarga.com/hls/5/7a76e2e6-83ab-4b52-add4-c62cafd1c5d2/index.m3u8"
      ],
      [
        "CIKAMPEK GT CIKAMPEK TOWER",
        "https://jmlive.jasamarga.com/hls/5/5e79a0e6-6059-409b-aae0-32ceb8258688/index.m3u8"
      ],
      [
        "CIKAMPEK CIKATAMA 4 SATELITE",
        "https://jmlive.jasamarga.com/hls/5/d26b985e-df2e-46c7-b0eb-18ae2e7199e8/index.m3u8"
      ]
    ]
  },
  {
    "slug": "pekanbaru-dumai",
    "label": "Pekanbaru - Dumai",
    "cams": [
      [
        "PERMAI KM 46+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/aNjzYDUkLs8o1670835771085.m3u8"
      ],
      [
        "PERMAI KM 62+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/96GbvhyAheAI1670837103986.m3u8"
      ],
      [
        "PERMAI KM 61+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/1cI1SqG8fCQi1670837083186.m3u8"
      ],
      [
        "PERMAI KM 57+250 B",
        "https://pub.hk-opt.com/LiveApp/streams/Dq2x7j8CNDNn1670836857353.m3u8"
      ],
      [
        "PERMAI KM 57+250 A",
        "https://pub.hk-opt.com/LiveApp/streams/LVz4MerHs9cj1670836837366.m3u8"
      ],
      [
        "PERMAI KM 56+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/o1CLS5AnNYVW1670836816425.m3u8"
      ],
      [
        "PERMAI KM 56+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/2pLFOCFxYa3q1670836795342.m3u8"
      ],
      [
        "PERMAI KM 52+250 A",
        "https://pub.hk-opt.com/LiveApp/streams/QRI64LUFreqs1670836280697.m3u8"
      ],
      [
        "PERMAI KM 51+250 B",
        "https://pub.hk-opt.com/LiveApp/streams/UEHUg7lmKmDY1670836235192.m3u8"
      ],
      [
        "PERMAI KM 46+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/NZLbZnBM9XiG1670835812195.m3u8"
      ],
      [
        "PERMAI KM 66+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/lEtAFAOC1Pok1670837279794.m3u8"
      ],
      [
        "PERMAI KM 44+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/9KMc6zuozDu41670835654780.m3u8"
      ],
      [
        "PERMAI KM 44+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/hVYRd0QS4ppN1670835624615.m3u8"
      ],
      [
        "PERMAI KM 40+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/zzEKMWCmYHHA1670835307608.m3u8"
      ],
      [
        "PERMAI KM 39+250 B",
        "https://pub.hk-opt.com/LiveApp/streams/t5dszqUYGvdG1670835279770.m3u8"
      ],
      [
        "PERMAI KM 35+250 B",
        "https://pub.hk-opt.com/LiveApp/streams/rVvBSUpN1bvk1670834995793.m3u8"
      ],
      [
        "PERMAI KM 35+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/MbYUuwRLhYOK1670834953549.m3u8"
      ],
      [
        "PERMAI KM 34+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/ozCufn6ImLBS1670834930490.m3u8"
      ],
      [
        "PERMAI KM 34+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/xddxJxBtPtOf1670834906284.m3u8"
      ],
      [
        "PERMAI KM 80+550 A",
        "https://pub2.hk-opt.com/LiveApp/streams/W1A1p1ZGbijJ1670897554898.m3u8"
      ],
      [
        "PERMAI SS MINAS",
        "https://pub2.hk-opt.com/LiveApp/streams/jXCel7yLte2r1670833245076.m3u8"
      ],
      [
        "PERMAI KM 98+550 B",
        "https://pub2.hk-opt.com/LiveApp/streams/m9OUTT9YZWhi1670898486284.m3u8"
      ],
      [
        "PERMAI KM 98+550 B",
        "https://pub2.hk-opt.com/LiveApp/streams/28RRuvUg0V8g1670898520223.m3u8"
      ],
      [
        "PERMAI KM 94+550 A",
        "https://pub2.hk-opt.com/LiveApp/streams/ZhuftvK592Go1670898251234.m3u8"
      ],
      [
        "PERMAI KM 93+550 A",
        "https://pub.hk-opt.com/LiveApp/streams/D2Roqn9GzdRL1670898182118.m3u8"
      ],
      [
        "PERMAI KM 91+550 B",
        "https://pub.hk-opt.com/LiveApp/streams/ZWJDyXW6MHh41670898086584.m3u8"
      ],
      [
        "PERMAI KM 91+550 A",
        "https://pub.hk-opt.com/LiveApp/streams/15Z9ZfaY59S21670898104290.m3u8"
      ],
      [
        "PERMAI KM 84+550 B",
        "https://pub2.hk-opt.com/LiveApp/streams/YyHIzR6plVJh1670897744641.m3u8"
      ],
      [
        "PERMAI KM 84+550 A",
        "https://pub2.hk-opt.com/LiveApp/streams/eFiQa6pMB60C1670897724776.m3u8"
      ],
      [
        "PERMAI KM 29+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/tv5Pb1Xg2ean1670834642624.m3u8"
      ],
      [
        "PERMAI KM 79+550 B",
        "https://pub.hk-opt.com/LiveApp/streams/qpoeweO40UBH1670897533910.m3u8"
      ],
      [
        "PERMAI KM 79+550 A",
        "https://pub.hk-opt.com/LiveApp/streams/jGoOjXR5xE0e1670897513860.m3u8"
      ],
      [
        "PERMAI KM 78+550 B",
        "https://pub2.hk-opt.com/LiveApp/streams/ZsjTqOYij7wt1670897493293.m3u8"
      ],
      [
        "PERMAI KM 73+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/6tDA2x7I55lj1670837651771.m3u8"
      ],
      [
        "PERMAI KM 73+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/rgZBRb62wpC21670837627082.m3u8"
      ],
      [
        "PERMAI KM 69+250 A",
        "https://pub.hk-opt.com/LiveApp/streams/2wk2qT63ubh81670837424420.m3u8"
      ],
      [
        "PERMAI KM 68+250 B",
        "https://pub.hk-opt.com/LiveApp/streams/QEFMa8iYr65H1670837393378.m3u8"
      ],
      [
        "PERMAI KM 67+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Wf9l5hg9SLSG1670837324012.m3u8"
      ],
      [
        "DUMAI KM 18+050 A A",
        "https://pub.hk-opt.com/LiveApp/streams/qnYa2ej1tN3v1670838684110.m3u8"
      ],
      [
        "PERMAI GT PEKANBARU",
        "https://pub2.hk-opt.com/LiveApp/streams/tvd1bPHqEyH11670832506577.m3u8"
      ],
      [
        "PERMAI GT MANDAU",
        "https://pub2.hk-opt.com/LiveApp/streams/b4EXXCATF5ZO1670897283855.m3u8"
      ],
      [
        "PERMAI GT KANDIS UTARA",
        "https://pub2.hk-opt.com/LiveApp/streams/4ssD3PWdWcui1670836173329.m3u8"
      ],
      [
        "PERMAI GT KANDIS SELATAN",
        "https://pub2.hk-opt.com/LiveApp/streams/ON3Czj0YOeyC1670834863310.m3u8"
      ],
      [
        "PERMAI GT DUMAI",
        "https://pub2.hk-opt.com/LiveApp/streams/ttIw86J373eV1670837883140.m3u8"
      ],
      [
        "DUMAI KM 23+050 B B",
        "https://pub.hk-opt.com/LiveApp/streams/c16ZFKT1Owo11670838986041.m3u8"
      ],
      [
        "DUMAI KM 23+050 A A",
        "https://pub.hk-opt.com/LiveApp/streams/v0vBzfzR24ut1670839004866.m3u8"
      ],
      [
        "DUMAI KM 22+050 B B",
        "https://pub.hk-opt.com/LiveApp/streams/xIJGGgLDTjg21670838944792.m3u8"
      ],
      [
        "DUMAI KM 22+050 A A",
        "https://pub.hk-opt.com/LiveApp/streams/lmmPRLvM75XM1670838964818.m3u8"
      ],
      [
        "PERMAI GT PINGGIR",
        "https://pub2.hk-opt.com/LiveApp/streams/NBlxgyycb0rV1670897410554.m3u8"
      ],
      [
        "DUMAI KM 17+050 B B",
        "https://pub.hk-opt.com/LiveApp/streams/FFTVIwpyp82d1670838620217.m3u8"
      ],
      [
        "DUMAI KM 13+050 B B",
        "https://pub2.hk-opt.com/LiveApp/streams/d7V2bIdap1l01670838447285.m3u8"
      ],
      [
        "DUMAI KM 13+050 A A",
        "https://pub2.hk-opt.com/LiveApp/streams/OcsSnsmLT8nH1670838467148.m3u8"
      ],
      [
        "DUMAI KM 11+050 B B",
        "https://pub.hk-opt.com/LiveApp/streams/7QIUlVEM7xvv1670838353190.m3u8"
      ],
      [
        "DUMAI KM 11+050 A A",
        "https://pub.hk-opt.com/LiveApp/streams/ytZvQuFQwI5c1670838377222.m3u8"
      ],
      [
        "DUMAI KM 07+050 A A",
        "https://pub.hk-opt.com/LiveApp/streams/vr6UhT13NHXI1670838179153.m3u8"
      ],
      [
        "DUMAI KM 06+050 B B",
        "https://pub.hk-opt.com/LiveApp/streams/KggXLWlhsxmh1670838112505.m3u8"
      ],
      [
        "DUMAI KM 02+050 B B",
        "https://pub2.hk-opt.com/LiveApp/streams/CDhKzdPAtKQJ1670837922521.m3u8"
      ],
      [
        "PERMAI KM 12+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/sNS9p9N9IiMT1670833435768.m3u8"
      ],
      [
        "PERMAI KM 28+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Y3giufTuiL7d1670834617664.m3u8"
      ],
      [
        "PERMAI KM 24+250 B",
        "https://pub2.hk-opt.com/LiveApp/streams/sIwUYq39JIp61670834427572.m3u8"
      ],
      [
        "PERMAI KM 24+250 A",
        "https://pub2.hk-opt.com/LiveApp/streams/HcX8FdPz7pOj1670834359676.m3u8"
      ],
      [
        "PERMAI KM 22+250 B",
        "https://pub.hk-opt.com/LiveApp/streams/dkJZ84uKB8qH1670834144768.m3u8"
      ],
      [
        "PERMAI KM 22+250 A",
        "https://pub.hk-opt.com/LiveApp/streams/zaKqD9TrlY1O1670834095609.m3u8"
      ],
      [
        "PERMAI KM 18+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/wl83Ytg9ThKg1670833849481.m3u8"
      ],
      [
        "PERMAI KM 17+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/YcSXkPpcjzGQ1670833824301.m3u8"
      ],
      [
        "PERMAI KM 13+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/P7N1699iiwNs1670833490795.m3u8"
      ],
      [
        "PERMAI KM 13+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/dr7j5geewHrX1670833463482.m3u8"
      ],
      [
        "DUMAI KM 02+050 A A",
        "https://pub2.hk-opt.com/LiveApp/streams/IVe4IYQKTUza1670837944535.m3u8"
      ],
      [
        "PERMAI KM 12+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/t0Lf5NgHhYdG1670833409475.m3u8"
      ],
      [
        "PERMAI KM 101+550 A",
        "https://pub.hk-opt.com/LiveApp/streams/aY6jqLaubEpl1670898670505.m3u8"
      ],
      [
        "PERMAI KM 100+550 B",
        "https://pub.hk-opt.com/LiveApp/streams/BdOt8ZlzHQuE1670898639369.m3u8"
      ],
      [
        "PERMAI KM 05+700 B",
        "https://pub2.hk-opt.com/LiveApp/streams/jMBfWL7lpW2Y1670832877655.m3u8"
      ],
      [
        "PERMAI KM 05+700 A",
        "https://pub2.hk-opt.com/LiveApp/streams/sJ5f4j2wtqbj1670832840524.m3u8"
      ],
      [
        "PERMAI KM 03+700 B",
        "https://pub2.hk-opt.com/LiveApp/streams/wtw6QowrpjBX1670832746764.m3u8"
      ],
      [
        "PERMAI KM 03+700 A",
        "https://pub2.hk-opt.com/LiveApp/streams/WYTBXIGoLM291670832698992.m3u8"
      ],
      [
        "PERMAI IC KANDIS SELATAN",
        "https://pub2.hk-opt.com/LiveApp/streams/5XqSMylVLRJD1670834841328.m3u8"
      ]
    ]
  },
  {
    "slug": "pasuruan-probolinggo",
    "label": "PASURUAN-PROBOLINGGO",
    "cams": [
      [
        "ONRAM GENDING A",
        "https://paspro-streaming.co.id/LiveApp/streams/672818584293968095947208.m3u8"
      ],
      [
        "GT GENDING A",
        "https://paspro-streaming.co.id/LiveApp/streams/649541773858342348334288.m3u8"
      ],
      [
        "PARKIR GENDING A",
        "https://paspro-streaming.co.id/LiveApp/streams/621935014992637255490621.m3u8"
      ],
      [
        "PARKIR PROTIM 2",
        "https://paspro-streaming.co.id/LiveApp/streams/165508286173376779404196.m3u8"
      ],
      [
        "PARKIR PROTIM 1",
        "https://paspro-streaming.co.id/LiveApp/streams/291651989420198822839880.m3u8"
      ],
      [
        "GT EXIT GENDING A",
        "https://paspro-streaming.co.id/LiveApp/streams/977167874427763451746762.m3u8"
      ],
      [
        "GT ENTRANCE GENDING B",
        "https://paspro-streaming.co.id/LiveApp/streams/136246164069906379647553.m3u8"
      ],
      [
        "KM 843+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/027664306647094286999949.m3u8"
      ],
      [
        "KM 842+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/445611965027008738399060.m3u8"
      ],
      [
        "KM 841+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/954022855801602338173268.m3u8"
      ],
      [
        "KM 840+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/819641448225219155028014.m3u8"
      ],
      [
        "KM 837+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/138982752655280577416057.m3u8"
      ],
      [
        "GENDING KM 1+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/864495125690853914623791.m3u8"
      ],
      [
        "GENDING 0+800 A",
        "https://paspro-streaming.co.id/LiveApp/streams/127541450610142836446649.m3u8"
      ],
      [
        "KM 844+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/289329487202780435350069.m3u8"
      ],
      [
        "GENDING 3+300 A",
        "https://paspro-streaming.co.id/LiveApp/streams/746000279500806510186399.m3u8"
      ],
      [
        "SS GENDING",
        "https://paspro-streaming.co.id/LiveApp/streams/375660359233015132536155.m3u8"
      ],
      [
        "Rest Area KM 844 A out",
        "https://paspro-streaming.co.id/LiveApp/streams/363069434057870095778938.m3u8"
      ],
      [
        "Rest Area KM 844 B out",
        "https://paspro-streaming.co.id/LiveApp/streams/826553711040720756704970.m3u8"
      ],
      [
        "Rest Area KM 844 A in",
        "https://paspro-streaming.co.id/LiveApp/streams/136963918754694016900693.m3u8"
      ],
      [
        "Rest Area KM 844 B in",
        "https://paspro-streaming.co.id/LiveApp/streams/595747684664619021051867.m3u8"
      ],
      [
        "KM 849+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/647965804800924367765078.m3u8"
      ],
      [
        "KM 847+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/889668200271021187586189.m3u8"
      ],
      [
        "KM 846+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/662943616394767421464155.m3u8"
      ],
      [
        "KM 845+600 A",
        "https://paspro-streaming.co.id/LiveApp/streams/369911633632709343267317.m3u8"
      ]
    ]
  },
  {
    "slug": "kualanamu-tebing-tinggi",
    "label": "Kualanamu-Tebing Tinggi",
    "cams": [
      [
        "(JMKT) KM 69+000",
        "https://jmlive.jasamarga.com/hls/25/404b5944-43f0-4698-aa0e-957f6c015f6b/index.m3u8"
      ],
      [
        "(JMKT) KM 54+000",
        "https://jmlive.jasamarga.com/hls/25/2c955cb0-be07-4677-9102-7e3193b988a5/index.m3u8"
      ],
      [
        "(JMKT) KM 55+000",
        "https://jmlive.jasamarga.com/hls/25/ef2eb2a1-c077-4749-b371-0aa39ee4b0ff/index.m3u8"
      ],
      [
        "(JMKT) KM 56+000",
        "https://jmlive.jasamarga.com/hls/25/5e2a4e56-b8a8-4a4a-ae7a-15b2e27d7cdc/index.m3u8"
      ],
      [
        "(JMKT) KM 57+000",
        "https://jmlive.jasamarga.com/hls/25/59f0247c-4224-42e6-9b0a-3e07ca329a55/index.m3u8"
      ],
      [
        "(JMKT) KM 58+000",
        "https://jmlive.jasamarga.com/hls/25/4fa4726d-c75f-4b55-ad20-4ba2e7ae506c/index.m3u8"
      ],
      [
        "(JMKT) KM 59+000",
        "https://jmlive.jasamarga.com/hls/25/0f23c84e-fdc6-4995-8778-83c29d116010/index.m3u8"
      ],
      [
        "(JMKT) KM 60+000",
        "https://jmlive.jasamarga.com/hls/25/2d9ac7f6-d3a2-4828-96da-c22b6a8787ef/index.m3u8"
      ],
      [
        "(JMKT) KM 61+000",
        "https://jmlive.jasamarga.com/hls/25/5be4c265-24e6-4a78-aa0a-f4fc9618f955/index.m3u8"
      ],
      [
        "(JMKT) KM 62+000",
        "https://jmlive.jasamarga.com/hls/25/93e4eab8-b8a9-4f41-a753-c18817fb21a5/index.m3u8"
      ],
      [
        "(JMKT) KM 63+000",
        "https://jmlive.jasamarga.com/hls/25/9258f21b-d5fc-49d3-baeb-3802e4f8db95/index.m3u8"
      ],
      [
        "(JMKT) KM 64+000",
        "https://jmlive.jasamarga.com/hls/25/1c321a97-5d66-4fe6-a628-8adcb7dd0d0b/index.m3u8"
      ],
      [
        "(JMKT) KM 65+000",
        "https://jmlive.jasamarga.com/hls/25/d647d9be-1903-476b-91ff-b79eb4db81c7/index.m3u8"
      ],
      [
        "(JMKT) KM 67+000",
        "https://jmlive.jasamarga.com/hls/25/d7b08891-8e87-464d-96d0-c94f2b5c49b5/index.m3u8"
      ],
      [
        "(JMKT) KM 68+000",
        "https://jmlive.jasamarga.com/hls/25/bb5f1bb7-4aff-4748-893a-e241d0bd95b7/index.m3u8"
      ],
      [
        "(JMKT) KM 53+000",
        "https://jmlive.jasamarga.com/hls/25/4fa44de3-7493-4c36-bef8-7faa8369a501/index.m3u8"
      ],
      [
        "(JMKT) KM 71+000",
        "https://jmlive.jasamarga.com/hls/25/6a0a8662-f920-4316-93ef-9e960c7bb666/index.m3u8"
      ],
      [
        "(JMKT) KM 72+000",
        "https://jmlive.jasamarga.com/hls/25/a5c58b2a-c0bf-4abd-890b-cc5528fd9f6f/index.m3u8"
      ],
      [
        "(JMKT) KM 73+000",
        "https://jmlive.jasamarga.com/hls/25/fb351a4c-90ac-435d-8043-8ae4b2e6fc6a/index.m3u8"
      ],
      [
        "(JMKT) KM 74+000",
        "https://jmlive.jasamarga.com/hls/25/90d1e530-9315-49b0-98c1-22e20a0149fa/index.m3u8"
      ],
      [
        "(JMKT) KM 75+000",
        "https://jmlive.jasamarga.com/hls/25/aa20f7b7-9b15-4ae0-8f4b-264205639a6c/index.m3u8"
      ],
      [
        "(JMKT) KM 76+000",
        "https://jmlive.jasamarga.com/hls/25/c9a300d0-9e4b-4a86-83aa-a52d1c434af2/index.m3u8"
      ],
      [
        "(JMKT) KM 77+000",
        "https://jmlive.jasamarga.com/hls/25/542ed24e-e470-4f22-a46d-eef18d986e39/index.m3u8"
      ],
      [
        "(JMKT) KM 78+000",
        "https://jmlive.jasamarga.com/hls/25/c8a03f23-61c9-4913-ad53-1749dc346760/index.m3u8"
      ],
      [
        "(JMKT) KM 79+000",
        "https://jmlive.jasamarga.com/hls/25/6954c60b-6687-4a05-8307-a944abf5d8d3/index.m3u8"
      ],
      [
        "(JMKT) KM 80+000",
        "https://jmlive.jasamarga.com/hls/25/94a01b6f-6e6f-472d-8cf9-48392cf5f850/index.m3u8"
      ],
      [
        "(JMKT) KM 81+000",
        "https://jmlive.jasamarga.com/hls/25/5eb61ef3-16a4-4491-95a6-37558f50c8d9/index.m3u8"
      ],
      [
        "(JMKT) KM 82+000",
        "https://jmlive.jasamarga.com/hls/25/66077943-7c2b-41a2-8deb-5cfe982a1608/index.m3u8"
      ],
      [
        "(JMKT) KM 83+000",
        "https://jmlive.jasamarga.com/hls/25/fe414723-1be4-4ed4-b58a-9f7f5f2acc98/index.m3u8"
      ],
      [
        "(JMKT) KM 85+000",
        "https://jmlive.jasamarga.com/hls/25/78c247dc-0759-494e-9dde-a86ac42feafa/index.m3u8"
      ],
      [
        "(JMKT) KM 36+000",
        "https://jmlive.jasamarga.com/hls/25/436bf855-c346-4285-8b47-2e970d359f34/index.m3u8"
      ],
      [
        "(JMKT) KM 01+000 KNO",
        "https://jmlive.jasamarga.com/hls/25/8ce137cd-7403-4c5f-bfad-438972c7dfc5/index.m3u8"
      ],
      [
        "(JMKT) KM 01+000 EXIT PERBAUNGAN",
        "https://jmlive.jasamarga.com/hls/25/cdc7851c-162c-48c3-8110-9c53402f2345/index.m3u8"
      ],
      [
        "(JMKT) KM 01+000 MENGKUDU",
        "https://jmlive.jasamarga.com/hls/25/7fd9836d-3b57-4fbc-8312-9f3060149bab/index.m3u8"
      ],
      [
        "(JMKT) KM 02+000 KNO",
        "https://jmlive.jasamarga.com/hls/25/0d037a52-80fc-4f8a-8025-669205a89151/index.m3u8"
      ],
      [
        "(JMKT) KM 02+000 MENGKUDU",
        "https://jmlive.jasamarga.com/hls/25/69a07c83-4aec-464e-b15e-7438f68e4ce7/index.m3u8"
      ],
      [
        "(JMKT) KM 04+000 KNO",
        "https://jmlive.jasamarga.com/hls/25/76a7e732-11d8-48c1-a074-b433a05ff067/index.m3u8"
      ],
      [
        "(JMKT) KM 05+000 KNO",
        "https://jmlive.jasamarga.com/hls/25/a5f02df9-8aec-4e80-a5bd-823e2b869a73/index.m3u8"
      ],
      [
        "(JMKT) KM 06+000 KNO",
        "https://jmlive.jasamarga.com/hls/25/1eed5ae6-86ae-4bb3-9c2b-deda68f6373a/index.m3u8"
      ],
      [
        "(JMKT) KM 33+000",
        "https://jmlive.jasamarga.com/hls/25/dc586618-2d5f-46ac-8b89-9e63f37c4fc7/index.m3u8"
      ],
      [
        "(JMKT) KM 34+000",
        "https://jmlive.jasamarga.com/hls/25/06b22822-a399-4b13-ad95-eca41d4f5e29/index.m3u8"
      ],
      [
        "(JMKT) KM 35+000",
        "https://jmlive.jasamarga.com/hls/25/b199b8cf-baee-46d0-bc52-ac5de31cf345/index.m3u8"
      ],
      [
        "(JMKT) KM 32+000",
        "https://jmlive.jasamarga.com/hls/25/086c9b1e-41a5-4501-8e8c-9d63a6c31889/index.m3u8"
      ],
      [
        "(JMKT) KM 37+000",
        "https://jmlive.jasamarga.com/hls/25/7d4b163d-0056-48d0-955f-738ec4030887/index.m3u8"
      ],
      [
        "(JMKT) KM 38+000",
        "https://jmlive.jasamarga.com/hls/25/65654d43-28ab-48e5-bef2-aea728128a61/index.m3u8"
      ],
      [
        "(JMKT) KM 39+000",
        "https://jmlive.jasamarga.com/hls/25/260a3675-ee94-43e8-833a-a763587e4788/index.m3u8"
      ],
      [
        "(JMKT) KM 40+000",
        "https://jmlive.jasamarga.com/hls/25/7bbb7e15-ecfa-45b4-bdf8-136636d932a5/index.m3u8"
      ],
      [
        "(JMKT) KM 41+000",
        "https://jmlive.jasamarga.com/hls/25/d18d8017-11ac-4e12-afe0-7846b49dbe09/index.m3u8"
      ],
      [
        "(JMKT) KM 43+000",
        "https://jmlive.jasamarga.com/hls/25/bd9d8473-99a7-4cca-ae6f-f8c84f7c58ad/index.m3u8"
      ],
      [
        "(JMKT) KM 44+000",
        "https://jmlive.jasamarga.com/hls/25/04ff8a5b-0c84-455e-92ba-9afe0c8b3bff/index.m3u8"
      ],
      [
        "(JMKT) KM 45+000",
        "https://jmlive.jasamarga.com/hls/25/a1a1aa93-bd72-4f32-a0ca-bfcca3291f96/index.m3u8"
      ],
      [
        "(JMKT) KM 46+000",
        "https://jmlive.jasamarga.com/hls/25/e7244caa-3182-4453-949f-e6d0d7e88a74/index.m3u8"
      ],
      [
        "(JMKT) KM 47+000",
        "https://jmlive.jasamarga.com/hls/25/152ed543-96fe-4782-a7c8-30cf89041fbe/index.m3u8"
      ],
      [
        "(JMKT) KM 48+000",
        "https://jmlive.jasamarga.com/hls/25/05f1a7d5-0b55-472c-a450-ce657039a6f8/index.m3u8"
      ],
      [
        "(JMKT) KM 49+000",
        "https://jmlive.jasamarga.com/hls/25/1691508c-0ed7-4b29-b61e-ac558059dad4/index.m3u8"
      ],
      [
        "(JMKT) KM 50+000",
        "https://jmlive.jasamarga.com/hls/25/1bd6c569-95c6-491c-8d24-2b6ed0f33b11/index.m3u8"
      ]
    ]
  },
  {
    "slug": "jalan-layang-mbz",
    "label": "Jalan Layang MBZ",
    "cams": [
      [
        "(MBZ) KM 42+000|A L",
        "https://jmlive.jasamarga.com/hls/29/3c21319a-7d4d-4c21-9a60-4e57d21bf11c/index.m3u8"
      ],
      [
        "(MBZ) KM 33+000 L",
        "https://jmlive.jasamarga.com/hls/29/ede7e09e-1cec-49a2-9ccb-bc72d008afb9/index.m3u8"
      ],
      [
        "(MBZ) KM 34+000 L",
        "https://jmlive.jasamarga.com/hls/29/0067a983-7e0a-4091-9bf2-3e310f34d41f/index.m3u8"
      ],
      [
        "(MBZ) KM 35+000 L",
        "https://jmlive.jasamarga.com/hls/29/86402a1e-73d6-457c-b5db-86550960de54/index.m3u8"
      ],
      [
        "(MBZ) KM 36+000 L",
        "https://jmlive.jasamarga.com/hls/29/283f2a8b-4e2b-4d6a-b0ad-f2aca2cbd042/index.m3u8"
      ],
      [
        "(MBZ) KM 37+000 L",
        "https://jmlive.jasamarga.com/hls/29/4219b4ea-738d-4331-8c14-b9054ed3ebc9/index.m3u8"
      ],
      [
        "(MBZ) KM 38+000 L",
        "https://jmlive.jasamarga.com/hls/29/eff8e6f5-1644-4435-914a-b3da47b5eb0c/index.m3u8"
      ],
      [
        "(MBZ) KM 39+000|A L",
        "https://jmlive.jasamarga.com/hls/29/ebf22fa0-4cb3-4a0d-a699-8a13bd962e8f/index.m3u8"
      ],
      [
        "(MBZ) KM 39+000|B L",
        "https://jmlive.jasamarga.com/hls/29/2ec40afb-7973-4aa0-8af3-6849f2e2417f/index.m3u8"
      ],
      [
        "(MBZ) KM 40+000|A L",
        "https://jmlive.jasamarga.com/hls/29/7cf84eab-d9d5-4058-b295-53878d54fb3e/index.m3u8"
      ],
      [
        "(MBZ) KM 40+000 L",
        "https://jmlive.jasamarga.com/hls/29/a3f4a539-54db-4d5a-a04a-63d258c7a3e2/index.m3u8"
      ],
      [
        "(MBZ) PARKING BAY KM 40+000 L JALUR B",
        "https://jmlive.jasamarga.com/hls/29/13f02ed7-628a-4188-aa66-ba5311e2fb22/index.m3u8"
      ],
      [
        "(MBZ) KM 41+000|A L",
        "https://jmlive.jasamarga.com/hls/29/f4cec58d-770a-4d6c-866b-fc969a166d00/index.m3u8"
      ],
      [
        "(MBZ) KM 41+000|B L",
        "https://jmlive.jasamarga.com/hls/29/b0c97237-f110-4b43-83d8-a47701cf2602/index.m3u8"
      ],
      [
        "(MBZ) KM 32+000 L",
        "https://jmlive.jasamarga.com/hls/29/09683a98-fe7d-4ca8-84f3-0033e41b3658/index.m3u8"
      ],
      [
        "(MBZ) KM 42+000|B L",
        "https://jmlive.jasamarga.com/hls/29/b11d4bcc-3375-4753-946e-91c80ae7458e/index.m3u8"
      ],
      [
        "(MBZ) KM 43+000|A L",
        "https://jmlive.jasamarga.com/hls/29/d720fc27-9f57-4bc0-a438-21c1ef724f1b/index.m3u8"
      ],
      [
        "(MBZ) KM 43+000|B L",
        "https://jmlive.jasamarga.com/hls/29/e59ccc9c-9ad5-4ada-a133-81e80ac5d016/index.m3u8"
      ],
      [
        "(MBZ) KM 44+000|A L",
        "https://jmlive.jasamarga.com/hls/29/986bbe44-3aff-4630-a5b1-f4d8492d0acb/index.m3u8"
      ],
      [
        "(MBZ) KM 44+000|B L",
        "https://jmlive.jasamarga.com/hls/29/2e719496-8d33-4311-ae82-65306fe27f70/index.m3u8"
      ],
      [
        "(MBZ) KM 45+000|A L",
        "https://jmlive.jasamarga.com/hls/29/283a7d35-525c-41cd-aa91-8070caae80f9/index.m3u8"
      ],
      [
        "(MBZ) KM 46+000|A L",
        "https://jmlive.jasamarga.com/hls/29/7dd5b38b-3517-4e82-ab5e-c4189e2e2d9d/index.m3u8"
      ],
      [
        "(MBZ) KM 46+000|B L",
        "https://jmlive.jasamarga.com/hls/29/58ce140a-ddff-4727-aa7a-02ae1217b8d5/index.m3u8"
      ],
      [
        "(MBZ) KM 47+000|A L",
        "https://jmlive.jasamarga.com/hls/29/7057c7e5-a340-465c-957b-2e3b11d57a12/index.m3u8"
      ],
      [
        "(MBZ) KM 47+000|B L",
        "https://jmlive.jasamarga.com/hls/29/e2a9e430-9f65-426e-b74a-7f676e0b564c/index.m3u8"
      ],
      [
        "(MBZ) KM 48+000|B L",
        "https://jmlive.jasamarga.com/hls/29/340fdcbf-2362-4e59-a4c6-9c1c78955749/index.m3u8"
      ],
      [
        "(MBZ) KM 19+000 L",
        "https://jmlive.jasamarga.com/hls/29/63923c93-add4-4b3b-b900-48b6e577926b/index.m3u8"
      ],
      [
        "(MBZ) ON RAMP PERTEMUAN JALUR A",
        "https://jmlive.jasamarga.com/hls/29/2532909e-1bde-449c-b088-ed84fe9d45a7/index.m3u8"
      ],
      [
        "(MBZ) ON RAMP JATI ASIH 4 JALUR A",
        "https://jmlive.jasamarga.com/hls/29/4a2a33cb-e8bb-4be3-8345-bdecd79bbe5b/index.m3u8"
      ],
      [
        "(MBZ) OFF RAMP ARAH CIKUNIR 6 JALUR B",
        "https://jmlive.jasamarga.com/hls/29/264c7fe4-9c42-433a-99da-2b4ef3e27136/index.m3u8"
      ],
      [
        "(MBZ) KM 10+500|A L",
        "https://jmlive.jasamarga.com/hls/29/06144f90-49b6-48f0-b8c0-33447ffa9016/index.m3u8"
      ],
      [
        "(MBZ) ON RAMP JATI ASIH 2 JALUR A",
        "https://jmlive.jasamarga.com/hls/29/9b3d9d31-9c9d-44bf-b342-26c10ee375ff/index.m3u8"
      ],
      [
        "(MBZ) KM 11+000 L",
        "https://jmlive.jasamarga.com/hls/29/85acfc48-7b2f-44bb-8d59-c8d7531b6438/index.m3u8"
      ],
      [
        "(MBZ) KM 12+000 L",
        "https://jmlive.jasamarga.com/hls/29/ab526432-4d9c-4017-8c23-cb44ceeaafcf/index.m3u8"
      ],
      [
        "(MBZ) KM 13+000 L",
        "https://jmlive.jasamarga.com/hls/29/735ba06a-7b76-4737-afc9-90b0430459be/index.m3u8"
      ],
      [
        "(MBZ) KM 14+000 L",
        "https://jmlive.jasamarga.com/hls/29/d007d136-08db-40c7-a818-ecb5238c841b/index.m3u8"
      ],
      [
        "(MBZ) KM 15+000 L",
        "https://jmlive.jasamarga.com/hls/29/44895d4b-9f7d-4c2b-b5a9-a5ff0430c1f9/index.m3u8"
      ],
      [
        "(MBZ) KM 16+000 L",
        "https://jmlive.jasamarga.com/hls/29/d12cf8b4-412f-4159-bb3a-5f5b230010f1/index.m3u8"
      ],
      [
        "(MBZ) KM 17+000 L",
        "https://jmlive.jasamarga.com/hls/29/337baa66-8853-40c3-89c4-5ff348e95f8f/index.m3u8"
      ],
      [
        "(MBZ) KM 18+000 L",
        "https://jmlive.jasamarga.com/hls/29/1163e1d9-70f3-4c88-815d-beebce2191c8/index.m3u8"
      ],
      [
        "(MBZ) KM 10+000|B L",
        "https://jmlive.jasamarga.com/hls/29/2fbe0683-c42c-4204-ab2c-a5a6199ad0a8/index.m3u8"
      ],
      [
        "(MBZ) KM 20+000 L",
        "https://jmlive.jasamarga.com/hls/29/77d0dff7-c722-4a40-ac08-5f1e5943908e/index.m3u8"
      ],
      [
        "(MBZ) KM 21+000 L",
        "https://jmlive.jasamarga.com/hls/29/776e64be-3f9f-4055-92b0-0cb32ea8c7f5/index.m3u8"
      ],
      [
        "(MBZ) KM 22+000 L",
        "https://jmlive.jasamarga.com/hls/29/91b2d3cc-b25c-47fd-ae0e-6b7400bb27fe/index.m3u8"
      ],
      [
        "(MBZ) KM 23+000 L",
        "https://jmlive.jasamarga.com/hls/29/4f516bcd-99b6-42cc-a4bf-4da678eab5d1/index.m3u8"
      ],
      [
        "(MBZ) KM 24+000 L",
        "https://jmlive.jasamarga.com/hls/29/4fcc93d5-2728-4594-9450-fe0d30a41185/index.m3u8"
      ],
      [
        "(MBZ) KM 25+000 L",
        "https://jmlive.jasamarga.com/hls/29/68a864bc-a353-4374-ad89-358f837cb790/index.m3u8"
      ],
      [
        "(MBZ) KM 26+000 L",
        "https://jmlive.jasamarga.com/hls/29/4f1858cc-282c-44a6-a861-4472d868f267/index.m3u8"
      ],
      [
        "(MBZ) KM 27+000 L",
        "https://jmlive.jasamarga.com/hls/29/d8bf6fce-75ce-4704-bd87-33299cf90519/index.m3u8"
      ],
      [
        "(MBZ) KM 28+000 L",
        "https://jmlive.jasamarga.com/hls/29/47626d58-c61a-4642-9ee5-075e12d348d4/index.m3u8"
      ],
      [
        "(MBZ) KM 29+000 L",
        "https://jmlive.jasamarga.com/hls/29/20f891df-5636-48c5-aaba-0e4e4517030b/index.m3u8"
      ],
      [
        "(MBZ) KM 30+000 L",
        "https://jmlive.jasamarga.com/hls/29/a1f58ba0-2d29-42c2-ba72-35d65af726c9/index.m3u8"
      ],
      [
        "(MBZ) KM 31+000 L",
        "https://jmlive.jasamarga.com/hls/29/b1fba71c-daeb-4815-939d-e86a16dd7efd/index.m3u8"
      ]
    ]
  },
  {
    "slug": "serpong-balaraja-seksi-1",
    "label": "Serpong - Balaraja Seksi 1",
    "cams": [
      [
        "19+600 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10561.m3u8"
      ],
      [
        "GT BSD Timur 2",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10026.m3u8"
      ],
      [
        "14+700 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10010.m3u8"
      ],
      [
        "15+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10011.m3u8"
      ],
      [
        "15+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10012.m3u8"
      ],
      [
        "15+650 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10013.m3u8"
      ],
      [
        "15+650 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10014.m3u8"
      ],
      [
        "16+100 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10015.m3u8"
      ],
      [
        "16+100 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10016.m3u8"
      ],
      [
        "16+650 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10017.m3u8"
      ],
      [
        "16+650 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10018.m3u8"
      ],
      [
        "17+150 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10551.m3u8"
      ],
      [
        "18+150 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10555.m3u8"
      ],
      [
        "18+150 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10556.m3u8"
      ],
      [
        "19+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10560.m3u8"
      ],
      [
        "19+600 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10562.m3u8"
      ],
      [
        "GT BSD Barat 1",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10027.m3u8"
      ],
      [
        "GT BSD Timur 1",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10025.m3u8"
      ],
      [
        "Jalan Akses On Ramp BSD Timur 1 On Ramp",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10021.m3u8"
      ],
      [
        "17+150 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10552.m3u8"
      ],
      [
        "17+700 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10553.m3u8"
      ],
      [
        "17+700 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10554.m3u8"
      ],
      [
        "18+700 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10557.m3u8"
      ],
      [
        "18+700 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10558.m3u8"
      ],
      [
        "21+650 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10570.m3u8"
      ],
      [
        "Akses Legok 0+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10573.m3u8"
      ],
      [
        "Akses Legok 0+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10574.m3u8"
      ],
      [
        "GT Legok 2",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10580.m3u8"
      ],
      [
        "GT BSD Utama 2",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10592.m3u8"
      ],
      [
        "20+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10564.m3u8"
      ],
      [
        "20+700 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10565.m3u8"
      ],
      [
        "20+700 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10566.m3u8"
      ],
      [
        "22+150 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10571.m3u8"
      ],
      [
        "12+750 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10019.m3u8"
      ],
      [
        "21+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10567.m3u8"
      ],
      [
        "21+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10568.m3u8"
      ],
      [
        "21+650 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10569.m3u8"
      ],
      [
        "Jalan Akses On Ramp BSD Barat 1 On Ramp",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10020.m3u8"
      ],
      [
        "Ramp Legok 0+500 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10575.m3u8"
      ],
      [
        "22+150 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10572.m3u8"
      ],
      [
        "Akses Legok 0+000",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10578.m3u8"
      ],
      [
        "GT BSD Utama 1",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10591.m3u8"
      ],
      [
        "20+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10563.m3u8"
      ],
      [
        "GT Legok 1",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10579.m3u8"
      ],
      [
        "Ramp Legok 0+500 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10576.m3u8"
      ],
      [
        "Ramp Legok 0+700",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10577.m3u8"
      ],
      [
        "12+900 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10002.m3u8"
      ],
      [
        "12+900 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10001.m3u8"
      ],
      [
        "13+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10003.m3u8"
      ],
      [
        "13+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10004.m3u8"
      ],
      [
        "13+700 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10005.m3u8"
      ],
      [
        "13+700 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10006.m3u8"
      ],
      [
        "14+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10007.m3u8"
      ],
      [
        "14+200 B",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10008.m3u8"
      ],
      [
        "14+700 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10009.m3u8"
      ],
      [
        "19+200 A",
        "https://info.serbaraja-tollroad.co.id:20443/LiveApp/streams/10559.m3u8"
      ]
    ]
  },
  {
    "slug": "krian-legundi-bunder-manyar-krian-legundi-bunder",
    "label": "Krian – Legundi – Bunder – Manyar (Krian – Legundi – Bunder)",
    "cams": [
      [
        "ENTRANCE BUNDER",
        "https://cctv.waskitabumiwira.com/LiveApp/streams/847256887139548671784810.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-s",
    "label": "JORR S",
    "cams": [
      [
        "JORRS KM 33+400",
        "https://pub2.hk-opt.com/LiveApp/streams/805476032194386565347579.m3u8"
      ],
      [
        "JORRS KM 27+250",
        "https://pub2.hk-opt.com/LiveApp/streams/965292045493317236595034.m3u8"
      ],
      [
        "JORRS KM 27+800",
        "https://pub2.hk-opt.com/LiveApp/streams/768053906099639875515809.m3u8"
      ],
      [
        "JORRS KM 28+000",
        "https://pub2.hk-opt.com/LiveApp/streams/039381128256008706551669.m3u8"
      ],
      [
        "JORRS KM 28+350",
        "https://pub2.hk-opt.com/LiveApp/streams/090097396103176470086786.m3u8"
      ],
      [
        "JORRS KM 29+000",
        "https://pub2.hk-opt.com/LiveApp/streams/199446466305883459721900.m3u8"
      ],
      [
        "JORRS KM 29+650",
        "https://pub2.hk-opt.com/LiveApp/streams/548853102262453987779962.m3u8"
      ],
      [
        "JORRS KM 30+300",
        "https://pub2.hk-opt.com/LiveApp/streams/309430648597231213602103.m3u8"
      ],
      [
        "JORRS KM 30+900",
        "https://pub2.hk-opt.com/LiveApp/streams/746991492646583252398044.m3u8"
      ],
      [
        "JORRS KM 31+300",
        "https://pub2.hk-opt.com/LiveApp/streams/146024230666959414726933.m3u8"
      ],
      [
        "JORRS KM 31+650",
        "https://pub2.hk-opt.com/LiveApp/streams/452218312235468702302329.m3u8"
      ],
      [
        "JORRS KM 32+750",
        "https://pub2.hk-opt.com/LiveApp/streams/854107383579084611495985.m3u8"
      ],
      [
        "JORRS KM 26+450",
        "https://pub2.hk-opt.com/LiveApp/streams/178201133461271928605115.m3u8"
      ],
      [
        "JORRS Tunnel Ampera A",
        "https://pub2.hk-opt.com/LiveApp/streams/329355223439296950556355.m3u8"
      ],
      [
        "JORRS Tunnel Ampera B",
        "https://pub2.hk-opt.com/LiveApp/streams/882624657831398134353315.m3u8"
      ],
      [
        "JORRS Tunnel Pasar Rebo A",
        "https://pub2.hk-opt.com/LiveApp/streams/338106711025024740618299.m3u8"
      ],
      [
        "JORRS Tunnel Pasar Rebo B",
        "https://pub2.hk-opt.com/LiveApp/streams/235783955983767649922256.m3u8"
      ],
      [
        "JORRS Tunnel Ragunan A",
        "https://pub2.hk-opt.com/LiveApp/streams/742441725283948460839902.m3u8"
      ],
      [
        "JORRS Tunnel Ragunan B",
        "https://pub2.hk-opt.com/LiveApp/streams/531345685980475209810923.m3u8"
      ],
      [
        "JORRS Tunnel Ranco A",
        "https://pub2.hk-opt.com/LiveApp/streams/977652092975610429297766.m3u8"
      ],
      [
        "JORRS Tunnel Ranco B",
        "https://pub2.hk-opt.com/LiveApp/streams/303549026471898651386718.m3u8"
      ],
      [
        "JORRS Tunnel Tanah Merdeka A",
        "https://pub2.hk-opt.com/LiveApp/streams/298760837680959605712264.m3u8"
      ],
      [
        "JORRS Tunnel Tanah Merdeka B",
        "https://pub2.hk-opt.com/LiveApp/streams/542240865799532088567034.m3u8"
      ],
      [
        "JORRS KM 21+300",
        "https://pub2.hk-opt.com/LiveApp/streams/743206696886685995011480.m3u8"
      ],
      [
        "JORRS GT AMPERA 2",
        "https://pub2.hk-opt.com/LiveApp/streams/645733666909706688403926.m3u8"
      ],
      [
        "JORRS GT DUKUH 1",
        "https://pub2.hk-opt.com/LiveApp/streams/464822683082385104405863.m3u8"
      ],
      [
        "JORRS GT FATMAWATI 2",
        "https://pub2.hk-opt.com/LiveApp/streams/837865507132921558450011.m3u8"
      ],
      [
        "JORRS GT GEDONG 2",
        "https://pub2.hk-opt.com/LiveApp/streams/420058855294412322884038.m3u8"
      ],
      [
        "JORRS GT KP RAMBUTAN",
        "https://pub2.hk-opt.com/LiveApp/streams/501026346597024351642009.m3u8"
      ],
      [
        "JORRS GT LENTENG 1",
        "https://pub2.hk-opt.com/LiveApp/streams/439272921460954347649828.m3u8"
      ],
      [
        "JORRS GT LENTENG AGUNG 2",
        "https://pub2.hk-opt.com/LiveApp/streams/720556408093325199948146.m3u8"
      ],
      [
        "JORRS GT PASAR REBO",
        "https://pub2.hk-opt.com/LiveApp/streams/786252567929925275184104.m3u8"
      ],
      [
        "JORRS KM 19+850",
        "https://pub2.hk-opt.com/LiveApp/streams/288999494098565239566328.m3u8"
      ],
      [
        "JORRS KM 20+300",
        "https://pub2.hk-opt.com/LiveApp/streams/977760504019242121012038.m3u8"
      ],
      [
        "JORRS KM 20+800",
        "https://pub2.hk-opt.com/LiveApp/streams/052053429007064876625130.m3u8"
      ],
      [
        "JORRS GT AMPERA 1",
        "https://pub2.hk-opt.com/LiveApp/streams/314944433014333275671534.m3u8"
      ],
      [
        "JORRS KM 21+800",
        "https://pub2.hk-opt.com/LiveApp/streams/977787495230088227640516.m3u8"
      ],
      [
        "JORRS KM 22+400",
        "https://pub2.hk-opt.com/LiveApp/streams/269363542266933731794240.m3u8"
      ],
      [
        "JORRS KM 23+000",
        "https://pub2.hk-opt.com/LiveApp/streams/121810470572829194057319.m3u8"
      ],
      [
        "JORRS KM 23+200",
        "https://pub2.hk-opt.com/LiveApp/streams/271820726275436138198288.m3u8"
      ],
      [
        "JORRS KM 23+600",
        "https://pub2.hk-opt.com/LiveApp/streams/101502919369166746058073.m3u8"
      ],
      [
        "JORRS KM 24+000",
        "https://pub2.hk-opt.com/LiveApp/streams/222888349210580537521273.m3u8"
      ],
      [
        "JORRS KM 24+450",
        "https://pub2.hk-opt.com/LiveApp/streams/529068807902101265499497.m3u8"
      ],
      [
        "JORRS KM 24+900",
        "https://pub2.hk-opt.com/LiveApp/streams/179954112963766001683574.m3u8"
      ],
      [
        "JORRS KM 25+200",
        "https://pub2.hk-opt.com/LiveApp/streams/393537034871811406318656.m3u8"
      ],
      [
        "JORRS KM 25+950",
        "https://pub2.hk-opt.com/LiveApp/streams/108824399705771324185498.m3u8"
      ]
    ]
  },
  {
    "slug": "jakarta-bogor-ciawi",
    "label": "Jakarta-Bogor-Ciawi",
    "cams": [
      [
        "JAGORAWI KM 12+150",
        "https://jmlive.jasamarga.com/hls/1/ee401aaa-b2e1-4d55-9cd9-7cd816423f21/index.m3u8"
      ],
      [
        "JAGORAWI KM 24+000B | SS GUNUNG PUTRI",
        "https://jmlive.jasamarga.com/hls/1/0eab616a-1caa-4411-9ba7-5ea48b030974/index.m3u8"
      ],
      [
        "JAGORAWI KM 30+400 | B",
        "https://jmlive.jasamarga.com/hls/1/bb8a981a-f705-46c6-b7e3-50085881f0be/index.m3u8"
      ],
      [
        "JAGORAWI KM 38+400 | B",
        "https://jmlive.jasamarga.com/hls/1/2c73d78a-b91c-43bd-9c32-79584756a0eb/index.m3u8"
      ],
      [
        "JAGORAWI BOGOR EXIT",
        "https://jmlive.jasamarga.com/hls/1/aabdc7ea-cb19-48df-aafc-f331d543d6ae/index.m3u8"
      ],
      [
        "JAGORAWI KM 45+000B",
        "https://jmlive.jasamarga.com/hls/1/102f8eab-38bb-4626-887d-46b664d913a5/index.m3u8"
      ],
      [
        "JAGORAWI KM 05+000 | B",
        "https://jmlive.jasamarga.com/hls/1/d5528871-3a09-4855-bcc9-aff4c11ee281/index.m3u8"
      ],
      [
        "JAGORAWI KM 06+000",
        "https://jmlive.jasamarga.com/hls/1/1c3ba9f4-8b9b-4ff8-a04d-2536b3586b3b/index.m3u8"
      ],
      [
        "JAGORAWI KM 08+000 | B",
        "https://jmlive.jasamarga.com/hls/1/fdc3b40a-20e3-42ad-8314-96a7ed3a99e3/index.m3u8"
      ],
      [
        "JAGORAWI KM 09+200 | B",
        "https://jmlive.jasamarga.com/hls/1/6a061874-82f7-4d87-ba33-f5043c4362b8/index.m3u8"
      ],
      [
        "JAGORAWI KM 10+350 | B",
        "https://jmlive.jasamarga.com/hls/1/47897f48-8029-4096-86ce-9083a1e63867/index.m3u8"
      ],
      [
        "JAGORAWI KM 19+600 | B",
        "https://jmlive.jasamarga.com/hls/1/c65f0e66-0db4-4984-8733-4309c4dcc88c/index.m3u8"
      ],
      [
        "JAGORAWI KM 13+150 | B",
        "https://jmlive.jasamarga.com/hls/1/575ac122-5e3f-4c4c-8681-da3590eb33ae/index.m3u8"
      ],
      [
        "JAGORAWI KM 14+000 | TUNNEL CBBR EXIT",
        "https://jmlive.jasamarga.com/hls/1/143bc797-a6df-40fa-8674-b22d6f4c0b0b/index.m3u8"
      ],
      [
        "JAGORAWI KM 15+500 | B",
        "https://jmlive.jasamarga.com/hls/1/a4204ef5-0cf4-45ec-a384-20b6a6acf048/index.m3u8"
      ],
      [
        "JAGORAWI KM 15+000 | A",
        "https://jmlive.jasamarga.com/hls/1/3d0ba416-5f44-4496-81ac-ee4294f6f08b/index.m3u8"
      ],
      [
        "JAGORAWI KM 17+500",
        "https://jmlive.jasamarga.com/hls/1/50f0cbde-4adf-453a-bdfd-d9f8cc4dfe91/index.m3u8"
      ],
      [
        "JAGORAWI KM 18+400",
        "https://jmlive.jasamarga.com/hls/1/d7880846-b403-486b-be6a-ac53239b76ee/index.m3u8"
      ],
      [
        "JAGORAWI KM 05+500 | B",
        "https://jmlive.jasamarga.com/hls/1/0d396ffb-2c89-41d7-b18a-57dbbaf8d628/index.m3u8"
      ],
      [
        "JAGORAWI KM 07+000 | B",
        "https://jmlive.jasamarga.com/hls/1/2d208351-8b22-495d-9031-46d198de4dd2/index.m3u8"
      ],
      [
        "JAGORAWI KM 04+500 | B",
        "https://jmlive.jasamarga.com/hls/1/fdfeb8e9-8711-42a0-95be-724223621f16/index.m3u8"
      ],
      [
        "JAGORAWI KM 14+500B",
        "https://jmlive.jasamarga.com/hls/1/e7695258-490b-48f7-982b-1cea596633fb/index.m3u8"
      ],
      [
        "JAGORAWI KM 16+400",
        "https://jmlive.jasamarga.com/hls/1/a8d9341a-f109-4936-9986-47317d81b8d8/index.m3u8"
      ],
      [
        "JAGORAWI KM 16+400 | JPO RAFLES HILLS",
        "https://jmlive.jasamarga.com/hls/1/97ac790b-c123-4453-9061-ff71b523ebd0/index.m3u8"
      ]
    ]
  },
  {
    "slug": "dalam-kota",
    "label": "Dalam Kota",
    "cams": [
      [
        "JTC KM 07+000",
        "https://jmlive.jasamarga.com/hls/2/84ef99e1-6f86-4f81-b70b-cf0707c54a38/index.m3u8"
      ],
      [
        "JTC KM 16+100",
        "https://jmlive.jasamarga.com/hls/2/b1a5b3e6-c70c-4e2f-b1c0-90bde51ed6ce/index.m3u8"
      ],
      [
        "JTC KM 17+000",
        "https://jmlive.jasamarga.com/hls/2/f345819c-3634-45a7-bbdd-46e9e9faa5d7/index.m3u8"
      ],
      [
        "JTC KM 18+200",
        "https://jmlive.jasamarga.com/hls/2/fe0a3437-0d3e-46e6-bf3b-c46d4b350666/index.m3u8"
      ],
      [
        "JTC KM 19+000",
        "https://jmlive.jasamarga.com/hls/2/730b82fb-87bc-426c-a86e-0027a600349b/index.m3u8"
      ],
      [
        "JTC KM 00+400 | HALIM",
        "https://jmlive.jasamarga.com/hls/2/d2a29414-ea5e-4189-9676-80000bd69dd6/index.m3u8"
      ],
      [
        "JTC KM 00+700",
        "https://jmlive.jasamarga.com/hls/2/d65ef6bd-09a6-4009-bc2f-009985e951e4/index.m3u8"
      ],
      [
        "JTC KM 02+100",
        "https://jmlive.jasamarga.com/hls/2/bda727af-8a95-430e-a0fa-db431beda9b2/index.m3u8"
      ],
      [
        "JTC KM 03+800",
        "https://jmlive.jasamarga.com/hls/2/a2cd52d3-2523-403b-a2d9-42fc9a6fb441/index.m3u8"
      ],
      [
        "JTC KM 05+400 A",
        "https://jmlive.jasamarga.com/hls/2/e5d19084-0158-4081-bc7e-6b3659040c90/index.m3u8"
      ],
      [
        "JTC KM 06+000",
        "https://jmlive.jasamarga.com/hls/2/9715b1b4-b275-41ac-a8b0-bc72dac3b5fd/index.m3u8"
      ],
      [
        "JTC KM 14+000",
        "https://jmlive.jasamarga.com/hls/2/e39eac72-32ff-43aa-8ee3-20a3a51822c4/index.m3u8"
      ],
      [
        "JTC KM 10+600",
        "https://jmlive.jasamarga.com/hls/2/1ea44e2a-c14e-429b-bfb5-47dd64775be2/index.m3u8"
      ],
      [
        "JTC KM 11+000",
        "https://jmlive.jasamarga.com/hls/2/bcce2604-4b92-479b-91e9-23b94d2a7f27/index.m3u8"
      ],
      [
        "JTC KM 12+000",
        "https://jmlive.jasamarga.com/hls/2/dbe76f33-78a2-45c3-8b22-20187d38ecae/index.m3u8"
      ],
      [
        "JTC KM 13+200",
        "https://jmlive.jasamarga.com/hls/2/93468d67-e07e-44e8-8cc1-3278088f6863/index.m3u8"
      ],
      [
        "JTC KM 10+100",
        "https://jmlive.jasamarga.com/hls/2/dc7d7dd5-581b-4fa3-9ab5-c0f0772b1ed0/index.m3u8"
      ],
      [
        "JTC KM 00+400 B",
        "https://jmlive.jasamarga.com/hls/2/a078dc12-c601-4ea1-90bd-c4eee6cffcef/index.m3u8"
      ],
      [
        "JTC KM 00+400 A",
        "https://jmlive.jasamarga.com/hls/2/fb649761-bc4d-4d90-8ca3-49f1484c8c96/index.m3u8"
      ],
      [
        "JTC KM 05+400 B",
        "https://jmlive.jasamarga.com/hls/2/5af9d603-f85d-4f09-a5a1-4b1f2d44f316/index.m3u8"
      ],
      [
        "JTC KM 00+400 | CAWANG-CILILITAN",
        "https://jmlive.jasamarga.com/hls/2/fe7ce085-3e5e-4684-8f11-27c7d1a16a5c/index.m3u8"
      ]
    ]
  },
  {
    "slug": "pejagan-pemalang",
    "label": "Pejagan-Pemalang",
    "cams": [
      [
        "KM 288 + 800 JALUR B",
        "https://pptrlive.co.id/memfs/b1c16b5e-59f7-43f1-bc6a-fe756d46736f.m3u8"
      ],
      [
        "KM 268 JALUR B",
        "https://pptrlive.co.id/memfs/d779afed-62ef-4d56-93cd-7c1584ed3ca4.m3u8"
      ],
      [
        "KM 257 JALUR A",
        "https://pptrlive.co.id/memfs/b7ae9046-2811-48be-92f6-773e5a5f5944.m3u8"
      ],
      [
        "KM 274 JALUR B",
        "https://pptrlive.co.id/memfs/f0a96354-8aed-41b0-a3cd-441029a47090.m3u8"
      ],
      [
        "KM 288 + 800 JALUR A",
        "https://pptrlive.co.id/memfs/77910c57-b849-4057-81d7-f0603bd56e37.m3u8"
      ],
      [
        "KM 283 + 900 JALUR B",
        "https://pptrlive.co.id/memfs/a13e7b2f-b430-4faa-b133-bb6188358aab.m3u8"
      ],
      [
        "KM 274 JALUR A",
        "https://pptrlive.co.id/memfs/d1b42cca-422e-4df6-a59a-3083d4ea7434.m3u8"
      ],
      [
        "KM 287 + 600 JALUR B",
        "https://pptrlive.co.id/memfs/5fcfef2c-d320-4892-9a4f-d2c29a21362c.m3u8"
      ],
      [
        "KM 287 + 600 JALUR A",
        "https://pptrlive.co.id/memfs/73dfe3c1-4366-49b0-8894-395c1586c889.m3u8"
      ],
      [
        "KM 283 + 900 JALUR A",
        "https://pptrlive.co.id/memfs/65840a9f-a272-4cd7-bf77-eedb457c27e6.m3u8"
      ],
      [
        "KM 265 JALUR B",
        "https://pptrlive.co.id/memfs/f7cce244-a03c-446d-89a4-07a5b0ae1719.m3u8"
      ],
      [
        "KM 295 + 700 JALUR A",
        "https://pptrlive.co.id/memfs/f7c19e43-e23a-40b0-8961-adbd24070db4.m3u8"
      ],
      [
        "KM 295 + 700 JALUR B",
        "https://pptrlive.co.id/memfs/2b49bdea-4115-4645-a9cb-ec27c14f2495.m3u8"
      ],
      [
        "KM 299 + 700 JALUR B",
        "https://pptrlive.co.id/memfs/fa122671-2b5a-4156-87bb-9bc2742bb281.m3u8"
      ],
      [
        "KM 301 + 600 JALUR B",
        "https://pptrlive.co.id/memfs/d60147d5-5b77-400c-9776-03e7febd6ab5.m3u8"
      ],
      [
        "KM 306 + 700 JALUR B",
        "https://pptrlive.co.id/memfs/f291992a-5818-478f-a9ff-ee35bace1a36.m3u8"
      ],
      [
        "KM 299 + 700 JALUR A",
        "https://pptrlive.co.id/memfs/b0ebbe6a-1173-4a44-9625-97844400e8a2.m3u8"
      ],
      [
        "KM 301 + 600 JALUR A",
        "https://pptrlive.co.id/memfs/38232800-c4f2-4cef-99fa-edde1ce04c4c.m3u8"
      ],
      [
        "KM 306 + 700 JALUR A",
        "https://pptrlive.co.id/memfs/2489b488-da4c-45cb-922f-215c8b01ace0.m3u8"
      ],
      [
        "GT. BREBES BARAT ENTRANCE",
        "https://pptrlive.co.id/memfs/528f07fd-9613-40fe-ad17-7e7e52e74c9b.m3u8"
      ],
      [
        "KM 250 JALUR B",
        "https://pptrlive.co.id/memfs/d23482ad-2d81-47fd-99dd-5e4e90322b5e.m3u8"
      ],
      [
        "TI 294 JALUR B",
        "https://pptrlive.co.id/memfs/be9eccdf-8b43-4efa-b713-4833e9b2ba63.m3u8"
      ],
      [
        "GT. BREBES TIMUR EXIT",
        "https://pptrlive.co.id/memfs/3e7878d0-d138-4739-994f-9c1f9a280f2f.m3u8"
      ],
      [
        "TI 252 JALUR A",
        "https://pptrlive.co.id/memfs/4ead0cd9-1f7b-4020-a8b5-02e9357cf7cf.m3u8"
      ],
      [
        "GT. TEGAL EXIT",
        "https://pptrlive.co.id/memfs/5e34210d-1260-47ef-a56a-65465c5065ae.m3u8"
      ],
      [
        "GT. TEGAL ENTRANCE",
        "https://pptrlive.co.id/memfs/04fccbae-9259-4428-85e3-62deea874e95.m3u8"
      ],
      [
        "TI 282 JALUR B",
        "https://pptrlive.co.id/memfs/c89cbb5a-4172-4f4c-bdbd-a103d68e1ab3.m3u8"
      ],
      [
        "TI 275 JALUR A",
        "https://pptrlive.co.id/memfs/0ddf763e-ec6d-42f9-b0d8-eee6c0706d23.m3u8"
      ],
      [
        "GT. BREBES TIMUR ENTRANCE",
        "https://pptrlive.co.id/memfs/c383635b-9bce-4afc-8fbd-51bf7b8485fe.m3u8"
      ],
      [
        "KM 265 JALUR A",
        "https://pptrlive.co.id/memfs/ca42777e-6629-4dcf-a419-ca3dc4d299ef.m3u8"
      ],
      [
        "GT. BREBES BARAT EXIT",
        "https://pptrlive.co.id/memfs/f14e0a51-ddaf-4189-b101-a6f385230621.m3u8"
      ],
      [
        "KM 254 JALUR A",
        "https://pptrlive.co.id/memfs/deab9067-a35a-4c40-9245-fc60c24a47b8.m3u8"
      ],
      [
        "KM 254 JALUR B",
        "https://pptrlive.co.id/memfs/c06197b1-c3ca-4677-a5c3-67bc90cb9591.m3u8"
      ],
      [
        "KM 261 JALUR A",
        "https://pptrlive.co.id/memfs/a730a136-4d68-4e54-bed5-0de76014d272.m3u8"
      ],
      [
        "KM 257 JALUR B",
        "https://pptrlive.co.id/memfs/6db8b404-624c-4041-9888-3dadf85b4f51.m3u8"
      ],
      [
        "KM 250 JALUR A",
        "https://pptrlive.co.id/memfs/be49f2cd-535e-49a1-89e7-99b80a97f683.m3u8"
      ],
      [
        "KM 260 JALUR B",
        "https://pptrlive.co.id/memfs/fe188de6-b336-4807-ace1-79f9d4ece915.m3u8"
      ],
      [
        "KM 260 JALUR A",
        "https://pptrlive.co.id/memfs/db727a06-dbbc-4124-aa8f-b0cc6bc5ca9f.m3u8"
      ],
      [
        "KM 261 JALUR B",
        "https://pptrlive.co.id/memfs/d7277184-e582-4b9d-bf0c-262bd7e7f023.m3u8"
      ],
      [
        "KM 268 JALUR A",
        "https://pptrlive.co.id/memfs/e20e7a2a-c748-4e1e-80ce-445cdbe8d408.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-e-bambu-apus-rorotan",
    "label": "JORR E (Bambu Apus-Rorotan)",
    "cams": [
      [
        "JORR E KM 52+000",
        "https://jmlive.jasamarga.com/hls/8/c36b74a9-7138-4668-8038-4154b68ce888/index.m3u8"
      ],
      [
        "JORR E KM 45+700",
        "https://jmlive.jasamarga.com/hls/8/c9ddf88a-daef-4155-bea3-3206b260722e/index.m3u8"
      ],
      [
        "JORR E KM 46+500",
        "https://jmlive.jasamarga.com/hls/8/448df706-ff57-498d-94b9-f8081c39d23d/index.m3u8"
      ],
      [
        "JORR E KM 47+200",
        "https://jmlive.jasamarga.com/hls/8/4f9e273d-ffeb-47ee-9d33-0672356e7dc8/index.m3u8"
      ],
      [
        "JORR E KM 48+000",
        "https://jmlive.jasamarga.com/hls/8/b4398de1-08c9-4462-a160-7c057925df82/index.m3u8"
      ],
      [
        "JORR E KM 49+000",
        "https://jmlive.jasamarga.com/hls/8/24bebe3d-7338-4daf-b67e-7f6ef437c029/index.m3u8"
      ],
      [
        "JORR E KM 51+000",
        "https://jmlive.jasamarga.com/hls/8/d922ff5f-bbb1-4db3-bb07-a9a063519b90/index.m3u8"
      ],
      [
        "JORR E KM 53+000",
        "https://jmlive.jasamarga.com/hls/8/63fd3aa8-7a6e-460c-801e-e363d9a76001/index.m3u8"
      ],
      [
        "JORR E KM 54+000",
        "https://jmlive.jasamarga.com/hls/8/38b001cb-a988-48c1-81e5-00732ab16f2a/index.m3u8"
      ],
      [
        "JORR E KM 55+500",
        "https://jmlive.jasamarga.com/hls/8/edb0ad0b-3e19-4e61-aa5b-8242a304d011/index.m3u8"
      ],
      [
        "JORR E KM 56+500",
        "https://jmlive.jasamarga.com/hls/8/ed6d9c12-2c01-4519-a8bf-7088e73972a5/index.m3u8"
      ],
      [
        "JORR E KM 57+000",
        "https://jmlive.jasamarga.com/hls/8/7d71167a-b2f9-4643-8375-017fa06988bd/index.m3u8"
      ],
      [
        "JORR E KM 40+000",
        "https://jmlive.jasamarga.com/hls/8/449a4b71-d6ae-4bec-87d5-1fee83580ac0/index.m3u8"
      ],
      [
        "JORR E KM 35+600",
        "https://jmlive.jasamarga.com/hls/8/6648ea1b-5c0d-491e-8346-1c08b671cf4a/index.m3u8"
      ],
      [
        "JORR E KM 36+000",
        "https://jmlive.jasamarga.com/hls/8/c8f7b155-d7f2-42d2-ab09-cac1bffc85e7/index.m3u8"
      ],
      [
        "JORR E KM 37+000",
        "https://jmlive.jasamarga.com/hls/8/869789c4-064f-413c-9533-fd373b7c179d/index.m3u8"
      ],
      [
        "JORR E KM 38+000",
        "https://jmlive.jasamarga.com/hls/8/f03b50dc-20e6-445e-81e4-272ba59d5e93/index.m3u8"
      ],
      [
        "JORR E KM 39+400",
        "https://jmlive.jasamarga.com/hls/8/65fc8fc8-7b2b-4044-b948-4a015351582a/index.m3u8"
      ],
      [
        "JORR E KM 34+800",
        "https://jmlive.jasamarga.com/hls/8/b40a63ac-19bd-4c42-9c28-2f8844d75d29/index.m3u8"
      ],
      [
        "JORR E KM 41+000",
        "https://jmlive.jasamarga.com/hls/8/74274c0a-097c-48e6-8f02-70315ae6cca3/index.m3u8"
      ],
      [
        "JORR E KM 42+000",
        "https://jmlive.jasamarga.com/hls/8/ce2948b1-5272-47ab-b21a-3d9957c1099a/index.m3u8"
      ],
      [
        "JORR E KM 43+000",
        "https://jmlive.jasamarga.com/hls/8/28fc43d2-c059-4c43-98a5-0df8e85428dc/index.m3u8"
      ],
      [
        "JORR E KM 44+050",
        "https://jmlive.jasamarga.com/hls/8/8c2bf895-1286-4a2e-be5c-1499091015dd/index.m3u8"
      ]
    ]
  },
  {
    "slug": "akses-tanjung-priok",
    "label": "Akses Tanjung Priok",
    "cams": [
      [
        "ATP KM 63+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/131194518355658410125310.m3u8"
      ],
      [
        "ATP GT KB BAWANG",
        "https://pub2.hk-opt.com/LiveApp/streams/710404214066673275657182.m3u8"
      ],
      [
        "ATP GT KOJA DIRECT",
        "https://pub2.hk-opt.com/LiveApp/streams/849705788476171969074221.m3u8"
      ],
      [
        "ATP GT KOJA BARAT",
        "https://pub2.hk-opt.com/LiveApp/streams/800925316301503102079844.m3u8"
      ],
      [
        "ATP GT SEMPER II",
        "https://pub2.hk-opt.com/LiveApp/streams/539029826611825636156852.m3u8"
      ],
      [
        "ATP KM 60+000A",
        "https://pub2.hk-opt.com/LiveApp/streams/062223762734246730973930.m3u8"
      ],
      [
        "ATP KM 67+200 B",
        "https://pub2.hk-opt.com/LiveApp/streams/356285838211375724458124.m3u8"
      ],
      [
        "ATP KM 67+200 A",
        "https://pub2.hk-opt.com/LiveApp/streams/806970033882204083458834.m3u8"
      ],
      [
        "ATP KM 66+500 A",
        "https://pub2.hk-opt.com/LiveApp/streams/613685260667025565685154.m3u8"
      ],
      [
        "ATP KM 66+400",
        "https://pub2.hk-opt.com/LiveApp/streams/056605534596645381685649.m3u8"
      ],
      [
        "ATP KM 65+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/282683392556897946274334.m3u8"
      ],
      [
        "ATP KM 63+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/167891762725762261014120.m3u8"
      ],
      [
        "ATP KM 65+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/732329756425808171838308.m3u8"
      ],
      [
        "ATP KM 65+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/359581681833174683835659.m3u8"
      ],
      [
        "ATP KM 64+100 B",
        "https://pub2.hk-opt.com/LiveApp/streams/395196439889823078971618.m3u8"
      ],
      [
        "ATP KM 64+100 A",
        "https://pub2.hk-opt.com/LiveApp/streams/884788511122999510332002.m3u8"
      ],
      [
        "ATP GT KOJA TIMUR",
        "https://pub2.hk-opt.com/LiveApp/streams/610831844814460955304790.m3u8"
      ],
      [
        "ATP KM 62+450 B",
        "https://pub2.hk-opt.com/LiveApp/streams/929965054608082862392361.m3u8"
      ],
      [
        "ATP KM 62+450 A",
        "https://pub2.hk-opt.com/LiveApp/streams/341140856007945232503242.m3u8"
      ],
      [
        "ATP KM 61+400 B",
        "https://pub2.hk-opt.com/LiveApp/streams/241370079371388169899174.m3u8"
      ],
      [
        "ATP KM 61+400 A",
        "https://pub2.hk-opt.com/LiveApp/streams/756751654695732090756915.m3u8"
      ],
      [
        "ATP KM 60+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/936875605865456745186345.m3u8"
      ],
      [
        "ATP KM 60+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/215099945954037183566898.m3u8"
      ],
      [
        "ATP KM 60+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/381024135984437558197100.m3u8"
      ],
      [
        "ATP KM 59+400 B",
        "https://pub2.hk-opt.com/LiveApp/streams/742155705555120746594962.m3u8"
      ],
      [
        "ATP KM 59+400 A",
        "https://pub2.hk-opt.com/LiveApp/streams/675323017321643087627650.m3u8"
      ],
      [
        "ATP KM 59+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/956464037412277558025165.m3u8"
      ],
      [
        "ATP KM 59+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/095660838019901274554950.m3u8"
      ],
      [
        "ATP KM 58+400 B",
        "https://pub2.hk-opt.com/LiveApp/streams/501264524429471982550467.m3u8"
      ],
      [
        "ATP KM 58+400 A",
        "https://pub2.hk-opt.com/LiveApp/streams/687489889091511277827377.m3u8"
      ],
      [
        "ATP GT SEMPER I",
        "https://pub2.hk-opt.com/LiveApp/streams/316164049687665625966374.m3u8"
      ]
    ]
  },
  {
    "slug": "balikpapan-samarinda",
    "label": "Balikpapan-Samarinda",
    "cams": [
      [
        "(BALSAM) KM 02+000",
        "https://jmlive.jasamarga.com/hls/31/c01e9756-b37d-419d-8fba-07ad73b67860/index.m3u8"
      ],
      [
        "(BALSAM) KM 90+000",
        "https://jmlive.jasamarga.com/hls/31/c7c0faf7-33a0-49b8-9cae-5a0414fbc3f5/index.m3u8"
      ],
      [
        "(BALSAM) KM 85+400",
        "https://jmlive.jasamarga.com/hls/31/e12e966f-927b-4777-bbda-20b8da83848e/index.m3u8"
      ],
      [
        "(BALSAM) KM 79+000",
        "https://jmlive.jasamarga.com/hls/31/d42842d3-09e2-4b4e-bec9-19e71f3d48ed/index.m3u8"
      ],
      [
        "(BALSAM) KM 68+000",
        "https://jmlive.jasamarga.com/hls/31/245b1e16-789b-4f79-9d21-170e41b5473e/index.m3u8"
      ],
      [
        "(BALSAM) KM 42+000",
        "https://jmlive.jasamarga.com/hls/31/cd9eb15e-a935-4dde-bd88-5385887d5308/index.m3u8"
      ],
      [
        "(BALSAM) KM 40+000",
        "https://jmlive.jasamarga.com/hls/31/5cfba031-8c2f-470d-9d3e-ec31ab0f8fb3/index.m3u8"
      ],
      [
        "(BALSAM) KM 38+000",
        "https://jmlive.jasamarga.com/hls/31/17cb3568-31f1-4e86-8be0-fb06e380739c/index.m3u8"
      ],
      [
        "(BALSAM) KM 24+200",
        "https://jmlive.jasamarga.com/hls/31/0def87ef-0790-4461-815f-2eea3d07ef8c/index.m3u8"
      ],
      [
        "(BALSAM) KM 22+000",
        "https://jmlive.jasamarga.com/hls/31/8564eab3-c9d9-4055-bd8a-8e96fb69d57f/index.m3u8"
      ],
      [
        "(BALSAM) KM 20+000",
        "https://jmlive.jasamarga.com/hls/31/8aefd8c5-1e02-4797-87ca-4a1abdb84682/index.m3u8"
      ],
      [
        "(BALSAM) KM 13+400",
        "https://jmlive.jasamarga.com/hls/31/6e95846d-0ea9-44cc-911c-cc0bb2a929e4/index.m3u8"
      ],
      [
        "(BALSAM) KM 05+500",
        "https://jmlive.jasamarga.com/hls/31/ca59b553-d234-4b93-8f16-11acbe6c2393/index.m3u8"
      ]
    ]
  },
  {
    "slug": "semarang-abc",
    "label": "Semarang A/B/C",
    "cams": [
      [
        "KM 431 C + 800 - C/B (Tandang 2 / VMS-C)",
        "https://jmlive.jasamarga.com/hls/13/89649af1-f57a-4d61-8fff-538f54b4c7a4/index.m3u8"
      ],
      [
        "KM 421 + 800 - A/B (GT. Manyaran)",
        "https://jmlive.jasamarga.com/hls/13/e8f4fcac-b0ac-4cde-843c-4bc05d0f9639/index.m3u8"
      ],
      [
        "KM 424 + 600 - A/B (Stikubank)",
        "https://jmlive.jasamarga.com/hls/13/7223ac3d-a73a-49ff-8685-9b4c127715ee/index.m3u8"
      ],
      [
        "KM 421 A + 400 - A/Med (Ujung Krapyak)",
        "https://jmlive.jasamarga.com/hls/13/6d933738-c0a1-4015-be3b-f8ab3eede975/index.m3u8"
      ],
      [
        "KM 438 C + 800 - C/Med (Interchange Kaligawe)",
        "https://jmlive.jasamarga.com/hls/13/9d558902-de14-41b4-9c1c-9b280887d6f9/index.m3u8"
      ],
      [
        "KM 437 C + 600 - C/A (Muktiharjo 2)",
        "https://jmlive.jasamarga.com/hls/13/207b8594-25c5-4f8c-a5b1-f2d82b2856a9/index.m3u8"
      ],
      [
        "KM 436 C + 350 - C/A (Jembatan Soetta)",
        "https://jmlive.jasamarga.com/hls/13/62d1bcef-2f62-4dab-932d-02656b88f842/index.m3u8"
      ],
      [
        "KM 435 C + 200 - C/A (Medoho 1)",
        "https://jmlive.jasamarga.com/hls/13/2ad042d9-a0bd-4b3a-a15d-76f557d85a42/index.m3u8"
      ],
      [
        "GT GAYAMSARI ENTRANCE",
        "https://jmlive.jasamarga.com/hls/13/565103ef-b400-416e-8945-ed51b65a90d9/index.m3u8"
      ],
      [
        "KM 434 B + 400 - B/B (Ujung Srondol)",
        "https://jmlive.jasamarga.com/hls/13/4e08c49e-79d0-41e5-ab0d-13f730176f3c/index.m3u8"
      ],
      [
        "KM 432 C + 700 - C/Med (JPO Mrican 2)",
        "https://jmlive.jasamarga.com/hls/13/72f0accf-b6bc-4fef-9282-2c4c83b4dadc/index.m3u8"
      ],
      [
        "KM 432 C + 300 - C/Med (JPO Mrican 1)",
        "https://jmlive.jasamarga.com/hls/13/455aaeb2-1cde-4ae1-8b12-538ddae69205/index.m3u8"
      ],
      [
        "KM 432 C + 300 - C/Med (Gorong-gorong Mrican)",
        "https://jmlive.jasamarga.com/hls/13/abd0bcb7-9b4d-45dc-9be5-b3146cce98fa/index.m3u8"
      ],
      [
        "KM 421 A + 200 - A/Med (Jmbtn. Klampisan)",
        "https://jmlive.jasamarga.com/hls/13/7752759c-1f1e-495d-a155-e1590ad1f69a/index.m3u8"
      ],
      [
        "KM 431 + 900 - B/A (GT. Tembalang 2)",
        "https://jmlive.jasamarga.com/hls/13/a080a931-0215-43ee-ad9d-40c69787e7d1/index.m3u8"
      ],
      [
        "KM 431 + 900 - B/Med (GT. Tembalang 1)",
        "https://jmlive.jasamarga.com/hls/13/12840b38-0757-40e2-9ba8-098bb75a5674/index.m3u8"
      ],
      [
        "KM 431 + 300 - B/Med (Gantri Atas)",
        "https://jmlive.jasamarga.com/hls/13/44c2b5bb-d8df-4bd4-97d8-c762807a7e27/index.m3u8"
      ],
      [
        "KM 430 C + 200 - C/Med (Jembatan Jangli 2)",
        "https://jmlive.jasamarga.com/hls/13/b505e12b-631e-42f9-8251-93511c483a78/index.m3u8"
      ],
      [
        "KM 430 C + 200 - C/Med (Jembatan Jangli 1)",
        "https://jmlive.jasamarga.com/hls/13/fe1aa39e-73a1-4464-98d1-010b094c8764/index.m3u8"
      ],
      [
        "KM 430 + 400 - B/Med (Gantri Bawah)",
        "https://jmlive.jasamarga.com/hls/13/ca9f3b8c-20f8-4d1a-a1e2-941a623b43be/index.m3u8"
      ],
      [
        "KM 428 + 000 - A/Med (JPO Jatingaleh)",
        "https://jmlive.jasamarga.com/hls/13/9eec5c25-dc8a-403b-9290-6962c8e32d02/index.m3u8"
      ],
      [
        "KM 426 + 900 - A/B (Of Ramp Jatingaleh)",
        "https://jmlive.jasamarga.com/hls/13/d73f0b99-0a7e-412a-abf9-d9a421a6631e/index.m3u8"
      ],
      [
        "KM 425 + 700 - A/B (UNIKA)",
        "https://jmlive.jasamarga.com/hls/13/2601cc18-4e02-48b8-9fdb-6a75934490bb/index.m3u8"
      ],
      [
        "KM 423 + 700 - A/B (OP. Sampangan)",
        "https://jmlive.jasamarga.com/hls/13/5e3ec746-6c48-45a6-81af-e9c62ea7aac8/index.m3u8"
      ],
      [
        "KM 421 + 000 - A/A (Klampisan)",
        "https://jmlive.jasamarga.com/hls/13/02235e32-db90-4e0d-8d33-63d6cdadbc72/index.m3u8"
      ],
      [
        "KM 429 + 000 - Lingkar Jangli - Jatingaleh 1",
        "https://jmlive.jasamarga.com/hls/13/6236e962-8fdf-485c-9b9d-84bb3a78f73d/index.m3u8"
      ]
    ]
  },
  {
    "slug": "cimanggis-cibitung",
    "label": "Cimanggis-Cibitung",
    "cams": [
      [
        "On Ramp Jatikarya",
        "https://streaming-cct.co.id/LiveApp/streams/364231033851578471527863.m3u8"
      ],
      [
        "KM 56+000",
        "https://streaming-cct.co.id/LiveApp/streams/808428562383454739684500.m3u8"
      ],
      [
        "KM 55+650",
        "https://streaming-cct.co.id/LiveApp/streams/753814245775591052124656.m3u8"
      ],
      [
        "KM 55+400",
        "https://streaming-cct.co.id/LiveApp/streams/419578865556916403624234.m3u8"
      ],
      [
        "KM 55+000",
        "https://streaming-cct.co.id/LiveApp/streams/240320474473743062493512.m3u8"
      ],
      [
        "KM 54+400",
        "https://streaming-cct.co.id/LiveApp/streams/042926552556500254096382.m3u8"
      ],
      [
        "KM 54+000",
        "https://streaming-cct.co.id/LiveApp/streams/513568218162926065451774.m3u8"
      ],
      [
        "KM 53+500",
        "https://streaming-cct.co.id/LiveApp/streams/728033679170510237677933.m3u8"
      ],
      [
        "GT Jatikarya 2",
        "https://streaming-cct.co.id/LiveApp/streams/086623470392836343757862.m3u8"
      ],
      [
        "VMS On RAMP JATIKARYA",
        "https://streaming-cct.co.id/LiveApp/streams/692570761636324091874119.m3u8"
      ],
      [
        "GT Jatikarya 1",
        "https://streaming-cct.co.id/LiveApp/streams/395563568012170999809057.m3u8"
      ],
      [
        "KM. 73+400",
        "https://streaming-cct.co.id/LiveApp/streams/222170400250068902122953.m3u8"
      ],
      [
        "KM. 72+600",
        "https://streaming-cct.co.id/LiveApp/streams/506841805129051037322084.m3u8"
      ],
      [
        "KM. 70+400",
        "https://streaming-cct.co.id/LiveApp/streams/871311996681478545431857.m3u8"
      ],
      [
        "KM. 65+800",
        "https://streaming-cct.co.id/LiveApp/streams/380686335677885377945037.m3u8"
      ],
      [
        "KM. 64+400",
        "https://streaming-cct.co.id/LiveApp/streams/167013141883764986350307.m3u8"
      ],
      [
        "KM. 61+600",
        "https://streaming-cct.co.id/LiveApp/streams/859389239238521120834932.m3u8"
      ],
      [
        "KM. 59+400",
        "https://streaming-cct.co.id/LiveApp/streams/309234587115641908709722.m3u8"
      ],
      [
        "KM 51+000",
        "https://streaming-cct.co.id/LiveApp/streams/418964061815952674729554.m3u8"
      ],
      [
        "KM 24+100 (KM 50+100)",
        "https://streaming-cct.co.id/LiveApp/streams/862319596737576314743177.m3u8"
      ],
      [
        "KM. 68+000",
        "https://streaming-cct.co.id/LiveApp/streams/507909711721836488619938.m3u8"
      ]
    ]
  },
  {
    "slug": "gempol-pasuruan",
    "label": "Gempol-Pasuruan",
    "cams": [
      [
        "(Gempol-Pasuruan) GT Pasuruan",
        "https://jmlive.jasamarga.com/hls/21/ea6e2e58-456d-44a9-b195-461c6a1beb15/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 810+000",
        "https://jmlive.jasamarga.com/hls/21/9c15e39d-49e6-42fd-95cb-79af3a910027/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 801+000",
        "https://jmlive.jasamarga.com/hls/21/ffa67b55-ab00-432d-b9a2-bb553f236279/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 790+725",
        "https://jmlive.jasamarga.com/hls/21/8b156566-9da4-4718-8709-8de7d439434e/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 781+790",
        "https://jmlive.jasamarga.com/hls/21/2fbb6fb0-e35d-4147-adec-6622050efda1/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 775+800",
        "https://jmlive.jasamarga.com/hls/21/2d36fd37-ce16-45e4-9256-34ba0917afb6/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) GT Grati",
        "https://jmlive.jasamarga.com/hls/21/402f9dca-adc8-4150-b340-454109f741b4/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 808+000",
        "https://jmlive.jasamarga.com/hls/21/e3b3402c-766d-4f05-88d4-1a2ac8ab4f2b/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 800+000",
        "https://jmlive.jasamarga.com/hls/21/6ef2d222-e9b9-4006-bf73-e9b747c50652/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 797+550",
        "https://jmlive.jasamarga.com/hls/21/bvm3jnq/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 794+050",
        "https://jmlive.jasamarga.com/hls/21/91d0e5d4-d27d-4bf3-a144-dc75818d1d72/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) GT Rembang",
        "https://jmlive.jasamarga.com/hls/21/f8296511-3c0a-44e7-884b-6098055fe5b1/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 785+650",
        "https://jmlive.jasamarga.com/hls/21/fea47205-5b65-4e4a-971d-49701726dd65/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 782+640",
        "https://jmlive.jasamarga.com/hls/21/1de7ece3-01b3-4f62-a140-3115228ca61c/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) GT Bangil",
        "https://jmlive.jasamarga.com/hls/21/ba566b5e-8180-4764-a716-2250a06a0bb2/index.m3u8"
      ],
      [
        "(Gempol-Pasuruan) KM 777+640",
        "https://jmlive.jasamarga.com/hls/21/b5670c59-2ba6-48e4-9b1a-557d363f8de2/index.m3u8"
      ]
    ]
  },
  {
    "slug": "pondok-aren-serpong",
    "label": "Pondok Aren-Serpong",
    "cams": [
      [
        "KM 09+200",
        "https://stream.bsdtol.com/memfs/31a155a0-dbfe-4c69-a1ee-1c4e66eee56b.m3u8"
      ],
      [
        "km 05+500",
        "https://stream.bsdtol.com/memfs/3f2b1849-6791-4643-9298-6bb50b5e9bf2.m3u8"
      ],
      [
        "KM 12+000",
        "https://stream.bsdtol.com/memfs/620a0c54-25cc-43b4-ac80-fa0bba110729.m3u8"
      ],
      [
        "KM 12+600",
        "https://stream.bsdtol.com/memfs/885d3159-dc20-41c2-8dcf-564592079f02.m3u8"
      ],
      [
        "km 11+500",
        "https://stream.bsdtol.com/memfs/ded3b9ea-4145-4ead-93bd-4b824cad01ee.m3u8"
      ],
      [
        "KM 11+000",
        "https://stream.bsdtol.com/memfs/7f0767d4-8500-4e51-880a-99b48a20bfb8.m3u8"
      ],
      [
        "km 10+500",
        "https://stream.bsdtol.com/memfs/681382de-4260-4b92-80e2-2788e62daa9c.m3u8"
      ],
      [
        "KM 10+600 A Weaving",
        "https://stream.bsdtol.com/memfs/8895c2fe-a4b2-4039-9f9a-da92a5e18d0c.m3u8"
      ],
      [
        "km 09+700",
        "https://stream.bsdtol.com/memfs/45622a12-c356-455a-85ef-34b3e6080564.m3u8"
      ],
      [
        "KM 10+000",
        "https://stream.bsdtol.com/memfs/84bff122-de3c-499f-8b0b-5e549b856b89.m3u8"
      ],
      [
        "KM 09+400",
        "https://stream.bsdtol.com/memfs/efa450aa-23c5-448e-9424-4877500c5c1e.m3u8"
      ],
      [
        "Exit Pondok Aren Barat 1",
        "https://stream.bsdtol.com/memfs/f6541ad9-15d2-45a5-88c6-ec625dfb56c6.m3u8"
      ],
      [
        "km 08+700",
        "https://stream.bsdtol.com/memfs/73cc6e50-e75e-46d3-b51d-654eb992fa08.m3u8"
      ],
      [
        "KM 08+350",
        "https://stream.bsdtol.com/memfs/76034d96-b3f2-4c38-af19-2f15b06bef21.m3u8"
      ],
      [
        "KM 08+075",
        "https://stream.bsdtol.com/memfs/1586641e-03b8-4807-acbc-f314f4480a41.m3u8"
      ],
      [
        "KM 07+800",
        "https://stream.bsdtol.com/memfs/ff560f32-433f-4f7a-9401-3ed71eca7aea.m3u8"
      ],
      [
        "KM 07+600",
        "https://stream.bsdtol.com/memfs/4f166be4-4e6c-46de-9fd0-0431503493e3.m3u8"
      ],
      [
        "KM 07+400",
        "https://stream.bsdtol.com/memfs/bed4f2d5-0ee4-4540-93e0-58bfca3ee95f.m3u8"
      ],
      [
        "KM 07+200",
        "https://stream.bsdtol.com/memfs/74220d9a-a9da-4c18-b628-4b7c41727f1e.m3u8"
      ],
      [
        "KM 07+000",
        "https://stream.bsdtol.com/memfs/a136d3c4-599a-4a53-8d9e-ee190f1e9ced.m3u8"
      ],
      [
        "km 06+600",
        "https://stream.bsdtol.com/memfs/f88035ff-8d15-48f6-b338-742c44f55245.m3u8"
      ],
      [
        "KM 06+400",
        "https://stream.bsdtol.com/memfs/556489e6-00c5-484b-bf4e-337d3025a5f6.m3u8"
      ],
      [
        "KM 06+200",
        "https://stream.bsdtol.com/memfs/7a2d5b4a-a408-4de6-888b-6f83848fa9bf.m3u8"
      ]
    ]
  },
  {
    "slug": "cibitung-cilincing",
    "label": "Cibitung-Cilincing",
    "cams": [
      [
        "MR STA 8",
        "https://cctv.ctptollways.com:2254/streams/cam_19/index.m3u8"
      ],
      [
        "MR STA 30",
        "https://cctv.ctptollways.com:2254/streams/cam_73/index.m3u8"
      ],
      [
        "MR STA 3",
        "https://cctv.ctptollways.com:2254/streams/cam_14/index.m3u8"
      ],
      [
        "MR STA 23",
        "https://cctv.ctptollways.com:2254/streams/cam_34/index.m3u8"
      ],
      [
        "MR STA 13",
        "https://cctv.ctptollways.com:2254/streams/cam_24/index.m3u8"
      ],
      [
        "MR STA 12",
        "https://cctv.ctptollways.com:2254/streams/cam_23/index.m3u8"
      ],
      [
        "MR STA 11",
        "https://cctv.ctptollways.com:2254/streams/cam_22/index.m3u8"
      ],
      [
        "MR STA 22",
        "https://cctv.ctptollways.com:2254/streams/cam_33/index.m3u8"
      ],
      [
        "MR STA 20",
        "https://cctv.ctptollways.com:2254/streams/cam_31/index.m3u8"
      ],
      [
        "MR STA 2",
        "https://cctv.ctptollways.com:2254/streams/cam_13/index.m3u8"
      ],
      [
        "MR STA 18",
        "https://cctv.ctptollways.com:2254/streams/cam_29/index.m3u8"
      ],
      [
        "MR STA 10",
        "https://cctv.ctptollways.com:2254/streams/cam_21/index.m3u8"
      ],
      [
        "MR STA 21",
        "https://cctv.ctptollways.com:2254/streams/cam_32/index.m3u8"
      ],
      [
        "MR STA 5",
        "https://cctv.ctptollways.com:2254/streams/cam_16/index.m3u8"
      ],
      [
        "MR STA 33",
        "https://cctv.ctptollways.com:2254/streams/cam_44/index.m3u8"
      ],
      [
        "MR STA 26",
        "https://cctv.ctptollways.com:2254/streams/cam_37/index.m3u8"
      ],
      [
        "MR STA 25",
        "https://cctv.ctptollways.com:2254/streams/cam_36/index.m3u8"
      ],
      [
        "MR STA 1",
        "https://cctv.ctptollways.com:2254/streams/cam_6/index.m3u8"
      ],
      [
        "MR STA 7",
        "https://cctv.ctptollways.com:2254/streams/cam_18/index.m3u8"
      ],
      [
        "MR STA 29",
        "https://cctv.ctptollways.com:2254/streams/cam_40/index.m3u8"
      ],
      [
        "MR STA 6",
        "https://cctv.ctptollways.com:2254/streams/cam_17/index.m3u8"
      ],
      [
        "MR STA 28",
        "https://cctv.ctptollways.com:2254/streams/cam_39/index.m3u8"
      ],
      [
        "MR STA 27",
        "https://cctv.ctptollways.com:2254/streams/cam_38/index.m3u8"
      ]
    ]
  },
  {
    "slug": "cipularang",
    "label": "Cipularang",
    "cams": [
      [
        "CIPULARANG KM 093+000",
        "https://jmlive.jasamarga.com/hls/7/61196133-810e-4ef9-8739-e3fdc60a9613/index.m3u8"
      ],
      [
        "CIPULARANG KM 111+800 B",
        "https://jmlive.jasamarga.com/hls/7/30187f1a-fe82-49b5-ad9c-cce45d1ab180/index.m3u8"
      ],
      [
        "CIPULARANG KM 117+000",
        "https://jmlive.jasamarga.com/hls/7/d693bf1d-71fe-4058-b6cd-8190b54e65b9/index.m3u8"
      ],
      [
        "CIPULARANG KM 116+800 B",
        "https://jmlive.jasamarga.com/hls/7/f6d77544-e67c-478d-b024-d859985f2a21/index.m3u8"
      ],
      [
        "CIPULARANG KM 116+800 | Lajur Darurat",
        "https://jmlive.jasamarga.com/hls/7/3842d428-00fe-48c7-b5c2-5ee4efb9de5c/index.m3u8"
      ],
      [
        "CIPULARANG KM 115 + 200",
        "https://jmlive.jasamarga.com/hls/7/225a6320-df18-4d4a-8991-5194047780ce/index.m3u8"
      ],
      [
        "CIPULARANG KM 113+000",
        "https://jmlive.jasamarga.com/hls/7/60b8faba-dba0-451b-b492-8327504fe7d1/index.m3u8"
      ],
      [
        "CIPULARANG KM 111+000",
        "https://jmlive.jasamarga.com/hls/7/25713639-7af7-46b6-96e2-c73712a801ff/index.m3u8"
      ],
      [
        "CIPULARANG KM 105+000",
        "https://jmlive.jasamarga.com/hls/7/bb8afdcc-b3ed-411e-a4bd-8cc13ab3ed30/index.m3u8"
      ],
      [
        "CIPULARANG KM 101+900",
        "https://jmlive.jasamarga.com/hls/7/ea1f70d1-74f0-4163-bae0-72b04e0b3409/index.m3u8"
      ],
      [
        "CIPULARANG KM 099+700",
        "https://jmlive.jasamarga.com/hls/7/995ecb3b-c414-4636-8efc-3410c1fadbf5/index.m3u8"
      ],
      [
        "CIPULARANG KM 096+600 A",
        "https://jmlive.jasamarga.com/hls/7/dc320374-f223-4b79-b4f2-a8e0406afa9d/index.m3u8"
      ],
      [
        "CIPULARANG KM 067+000",
        "https://jmlive.jasamarga.com/hls/7/32e69644-f8ed-4bac-ad43-9d6bd83bb221/index.m3u8"
      ],
      [
        "CIPULARANG KM 091+000",
        "https://jmlive.jasamarga.com/hls/7/d55cf58a-d471-42b5-bedc-6300e2908736/index.m3u8"
      ],
      [
        "CIPULARANG KM 087+200",
        "https://jmlive.jasamarga.com/hls/7/4afd0c8c-3b6b-41e9-9678-9e398b2a2685/index.m3u8"
      ],
      [
        "CIPULARANG KM 084+000 | SS JATILUHUR",
        "https://jmlive.jasamarga.com/hls/7/7bce65ba-3fc1-4da9-9ea8-80111d005c91/index.m3u8"
      ],
      [
        "CIPULARANG KM 079+000",
        "https://jmlive.jasamarga.com/hls/7/f06007ed-af75-41cf-890b-f68c68d827c6/index.m3u8"
      ],
      [
        "CIPULARANG KM 076+100 | SS SADANG",
        "https://jmlive.jasamarga.com/hls/7/1fbc3482-0e68-41e4-b99c-b423993f4bd3/index.m3u8"
      ],
      [
        "CIPULARANG KM 072+800",
        "https://jmlive.jasamarga.com/hls/7/ba85e04d-6bfc-4fee-942e-edc67d8cd38c/index.m3u8"
      ],
      [
        "CIPULARANG KM 072+000",
        "https://jmlive.jasamarga.com/hls/7/2bb53af3-faeb-41fb-9aaf-93542f15aaf7/index.m3u8"
      ],
      [
        "CIPULARANG KM 070+000",
        "https://jmlive.jasamarga.com/hls/7/0a29a182-47ca-425d-a638-250f7cb62eb8/index.m3u8"
      ]
    ]
  },
  {
    "slug": "pekanbaru-bangkinang",
    "label": "Pekanbaru - Bangkinang",
    "cams": [
      [
        "BANGPANG 58+900 A",
        "https://pub2.hk-opt.com/LiveApp/streams/gqvPAx7xHmHS1725415534418.m3u8"
      ],
      [
        "BANGPANG GT XIII KOTO KAMPAR ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/Z0vxQn3LP5eD1725596411925.m3u8"
      ],
      [
        "BANGPANG 64+400 A",
        "https://pub2.hk-opt.com/LiveApp/streams/pmGnjLro60uh1725416088820.m3u8"
      ],
      [
        "BANGPANG 63+400 B",
        "https://pub2.hk-opt.com/LiveApp/streams/BMU0vTFICkyR1725416053783.m3u8"
      ],
      [
        "BANGPANG 63+400 A",
        "https://pub2.hk-opt.com/LiveApp/streams/76kO1vwjxV6Q1725416036516.m3u8"
      ],
      [
        "BANGPANG 62+170 B",
        "https://pub2.hk-opt.com/LiveApp/streams/VBtwAWSKnJ6y1725415994687.m3u8"
      ],
      [
        "BANGPANG 62+170 A",
        "https://pub2.hk-opt.com/LiveApp/streams/SQlz4mP3K6GC1725415970526.m3u8"
      ],
      [
        "BANGPANG 60+950 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Cd110CcqljYo1725415948229.m3u8"
      ],
      [
        "BANGPANG 60+950 A",
        "https://pub2.hk-opt.com/LiveApp/streams/HwQ1jqFRjaQv1725415929351.m3u8"
      ],
      [
        "BANGPANG 59+990 B",
        "https://pub2.hk-opt.com/LiveApp/streams/7zDXsAfTHE1S1725415605099.m3u8"
      ],
      [
        "BANGPANG 59+990 A",
        "https://pub2.hk-opt.com/LiveApp/streams/CQznvNVSP0Hx1725415582876.m3u8"
      ],
      [
        "BANGPANG 58+900 B",
        "https://pub2.hk-opt.com/LiveApp/streams/YYdOrOTjfZ4O1725415557555.m3u8"
      ],
      [
        "PEKBANG KM 10+300 A",
        "https://pub2.hk-opt.com/LiveApp/streams/Bcet69FT0SCM1693210186954.m3u8"
      ],
      [
        "PEKBANG GT BANGKINANG",
        "https://pub2.hk-opt.com/LiveApp/streams/qlyHMNgcOh7i1692093638376.m3u8"
      ],
      [
        "PEKBANG KM 14+045 B",
        "https://pub2.hk-opt.com/LiveApp/streams/5uWd1tRJTp1X1693095312280.m3u8"
      ],
      [
        "PEKBANG KM 14+045 A",
        "https://pub2.hk-opt.com/LiveApp/streams/UalcJIr87tTV1693095300722.m3u8"
      ],
      [
        "PEKBANG KM 13+045 B",
        "https://pub2.hk-opt.com/LiveApp/streams/49oZDuThS13A1693095274425.m3u8"
      ],
      [
        "PEKBANG KM 13+045 A",
        "https://pub2.hk-opt.com/LiveApp/streams/rMU0HsfKBQEz1693095287861.m3u8"
      ],
      [
        "PEKBANG KM 12+045 B",
        "https://pub2.hk-opt.com/LiveApp/streams/5IzGtJDm3m9a1693095246182.m3u8"
      ],
      [
        "PEKBANG KM 12+045 A",
        "https://pub2.hk-opt.com/LiveApp/streams/jtpLAEnzzebH1693095261030.m3u8"
      ],
      [
        "PEKBANG KM 11+045 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Rx1FY5QgZkXH1693095036803.m3u8"
      ],
      [
        "PEKBANG KM 11+045 A",
        "https://pub2.hk-opt.com/LiveApp/streams/HIe3YxSVk2Yl1693095227088.m3u8"
      ],
      [
        "PEKBANG KM 10+300 B",
        "https://pub2.hk-opt.com/LiveApp/streams/oPKcYvefo2rU1693210325252.m3u8"
      ]
    ]
  },
  {
    "slug": "ujung-pandang-seksi-1-3",
    "label": "Ujung Pandang Seksi 1-3",
    "cams": [
      [
        "OFF RAMP TALLO TIMUR",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/3f5490205e8d32984b972dd44f586b55.m3u8"
      ],
      [
        "AIPI B",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/d45176dd724517c015a9fa0eaeeee711.m3u8"
      ],
      [
        "Tamanlarea",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/c299716a5120163beed572118e4fa83f.m3u8"
      ],
      [
        "Tallo Timur",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/461874038e1c03295d35008144c89161.m3u8"
      ],
      [
        "Tallo Barat",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/9369c68e14dd5f2f8b7d77732a9794b0.m3u8"
      ],
      [
        "PETTARANI P8",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/c6b8a28acfa120535a69f0579536e824.m3u8"
      ],
      [
        "Parangloe",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/78d4cb35724d1608ca479981033c02b6.m3u8"
      ],
      [
        "PANAKUKANG",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/946670e75370b4068a691119f2085937.m3u8"
      ],
      [
        "ON RAMP PETTARANI",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/3e227d05d7c535cc24b5a7ccc48ccb44.m3u8"
      ],
      [
        "ON RAMP AIAUDDIN 1",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/48115226fcdbe6f9ca26533612d4a118.m3u8"
      ],
      [
        "OFFRAMP RAPPOKALLING",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/c12e9f0a4f441c81c56ab82ece6a0f65.m3u8"
      ],
      [
        "Bira Barat",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/1555b0959737aebfff092645e17362d6.m3u8"
      ],
      [
        "OFF RAMP PETTARANI",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/4dea15ecc910c4e08b10678452a5a7b3.m3u8"
      ],
      [
        "OFF RAMP ABLAM 2",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/e1c0f73cd3d82ef31d7aae20cdf905c2.m3u8"
      ],
      [
        "OFFRAMP ABLAM 1",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/e933074b205f79febd7d23858931a6a6.m3u8"
      ],
      [
        "MANDAI OUT",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/6ebc7a1c2b880874f0aad18c0563116a.m3u8"
      ],
      [
        "MANDAI IN",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/485fb362cd824696605588763faeee1d.m3u8"
      ],
      [
        "Kaluku Bodoa",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/03e49b0cb8e8036173cbaad21ad76bc0.m3u8"
      ],
      [
        "Cambaya",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/e77899afa239e38ba31942684c37a075.m3u8"
      ],
      [
        "BIRINGKANAYA",
        "http://makassar.cctv.nusantarainfrastructure.com/hls/6daadddd1728cf66b2a6737c9ffc65d9.m3u8"
      ]
    ]
  },
  {
    "slug": "cikampek-palimanan",
    "label": "Cikampek-Palimanan",
    "cams": [
      [
        "KM 142 A",
        "https://cctvastra.lintasmarga.com/barat/KM_142_A.m3u8"
      ],
      [
        "KM 188 C2",
        "https://cctvastra.lintasmarga.com/barat/KM_188_C2.m3u8"
      ],
      [
        "KM 164",
        "https://cctvastra.lintasmarga.com/barat/KM_164.m3u8"
      ],
      [
        "KM 189",
        "https://cctvastra.lintasmarga.com/barat/KM_189.m3u8"
      ],
      [
        "KM 179 B",
        "https://cctvastra.lintasmarga.com/barat/KM_179_B.m3u8"
      ],
      [
        "KM 140+270 B",
        "https://cctvastra.lintasmarga.com/barat/KM_140+270_B.m3u8"
      ],
      [
        "KM 118+700 A",
        "https://cctvastra.lintasmarga.com/barat/KM_118+700_A.m3u8"
      ],
      [
        "KM 96+840",
        "https://cctvastra.lintasmarga.com/barat/KM_96+840.m3u8"
      ],
      [
        "KM 79+000",
        "https://cctvastra.lintasmarga.com/barat/KM_79+000.m3u8"
      ],
      [
        "KM 73+180",
        "https://cctvastra.lintasmarga.com/barat/KM_73+180.m3u8"
      ],
      [
        "KM 86+500",
        "https://cctvastra.lintasmarga.com/barat/KM_86+500.m3u8"
      ],
      [
        "KM 175",
        "https://cctvastra.lintasmarga.com/barat/KM_175.m3u8"
      ],
      [
        "KM 130+500 A",
        "https://cctvastra.lintasmarga.com/barat/KM_130+500_A.m3u8"
      ],
      [
        "KM 188 C1",
        "https://cctvastra.lintasmarga.com/barat/KM_188_C1.m3u8"
      ],
      [
        "KM 166",
        "https://cctvastra.lintasmarga.com/barat/KM_166.m3u8"
      ],
      [
        "KM 157 A",
        "https://cctvastra.lintasmarga.com/barat/KM_157_A.m3u8"
      ],
      [
        "KM 149+000 A",
        "https://cctvastra.lintasmarga.com/barat/KM_149+000_A.m3u8"
      ],
      [
        "KM 114+500",
        "https://cctvastra.lintasmarga.com/barat/KM_114+500_A.m3u8"
      ],
      [
        "KM 98+700",
        "https://cctvastra.lintasmarga.com/barat/KM_98+700.m3u8"
      ],
      [
        "KM 76+500",
        "https://cctvastra.lintasmarga.com/barat/KM_76+500.m3u8"
      ]
    ]
  },
  {
    "slug": "indrapura-kisaran",
    "label": "Indrapura - Kisaran",
    "cams": [
      [
        "INKIS KM 129+200 A",
        "https://pub2.hk-opt.com/LiveApp/streams/pwaVJYCIRMvW1712174332936.m3u8"
      ],
      [
        "INKIS KM 132+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/P0CXkopvs9IL1712174232528.m3u8"
      ],
      [
        "INKIS KM 132+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/iOyRtXzf3s6X1712174243251.m3u8"
      ],
      [
        "INKIS KM 131+650 B",
        "https://pub2.hk-opt.com/LiveApp/streams/fzvIoeU3PcMc1712174254070.m3u8"
      ],
      [
        "INKIS KM 131+650 A",
        "https://pub2.hk-opt.com/LiveApp/streams/yXxbKhFOCdFM1712174268857.m3u8"
      ],
      [
        "INKIS KM 130+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/eHuPkRLokQgm1712174280042.m3u8"
      ],
      [
        "INKIS KM 130+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/sAJVvYkr2Jn01712174290461.m3u8"
      ],
      [
        "INKIS KM 130+100 B",
        "https://pub2.hk-opt.com/LiveApp/streams/ww1TOBoCoxvX1712174301137.m3u8"
      ],
      [
        "INKIS KM 130+100 A",
        "https://pub2.hk-opt.com/LiveApp/streams/TeAJB1mLXfv71712174310819.m3u8"
      ],
      [
        "INKIS KM 129+200 B",
        "https://pub2.hk-opt.com/LiveApp/streams/I7hck6yGUTna1712174321830.m3u8"
      ],
      [
        "INKIS GT KISARAN ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/qXDmIb4xfhuR1712173589376.m3u8"
      ],
      [
        "INKIS KM 128+200 B",
        "https://pub2.hk-opt.com/LiveApp/streams/pljwVv29WDTI1712174343297.m3u8"
      ],
      [
        "INKIS KM 128+200 A",
        "https://pub2.hk-opt.com/LiveApp/streams/ApNbGwcrz79K1712174354110.m3u8"
      ],
      [
        "INKIS KM 127+200 B",
        "https://pub2.hk-opt.com/LiveApp/streams/mX0WLQSzOLkj1712174364778.m3u8"
      ],
      [
        "INKIS KM 127+200 A",
        "https://pub2.hk-opt.com/LiveApp/streams/Ps2bSG2AnRfy1712174374504.m3u8"
      ],
      [
        "INKIS KM 126+325 B",
        "https://pub2.hk-opt.com/LiveApp/streams/1FD3NodWp8Jf1712174386635.m3u8"
      ],
      [
        "INKIS KM 126+325 A",
        "https://pub2.hk-opt.com/LiveApp/streams/WYgoU0FAywTA1712174398549.m3u8"
      ],
      [
        "INKIS KM 125+165 B",
        "https://pub2.hk-opt.com/LiveApp/streams/PfViSGtO6KLc1712174428436.m3u8"
      ],
      [
        "INKIS KM 125+165 A",
        "https://pub2.hk-opt.com/LiveApp/streams/eM8Xy6H90N0h1712174480901.m3u8"
      ],
      [
        "INKIS GT LIMA PULUH ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/FeULaQkxWliy1700581055836.m3u8"
      ]
    ]
  },
  {
    "slug": "semarang-batang",
    "label": "Semarang - Batang",
    "cams": [
      [
        "JSB KM 402+850",
        "https://jmlive.jasamarga.com/hls/14/9fdf8d67-f949-4475-81d4-d824fd0d1cdd/index.m3u8"
      ],
      [
        "JSB KM 418+300",
        "https://jmlive.jasamarga.com/hls/14/e8f7ec4e-b6a9-4fd4-bacc-8c405815e6c0/index.m3u8"
      ],
      [
        "JSB GT. KALIKANGKUNG ENTRANCE",
        "https://jmlive.jasamarga.com/hls/14/b8767fa7-2de5-4280-96fd-e68b26bb68a4/index.m3u8"
      ],
      [
        "JSB GT. KALIKANGKUNG EXIT",
        "https://jmlive.jasamarga.com/hls/14/b77effb4-3774-43ac-9b8e-5f6989c75e94/index.m3u8"
      ],
      [
        "JSB KM 411+900A",
        "https://jmlive.jasamarga.com/hls/14/ac5875c6-ed84-4e34-9904-61e864deea8d/index.m3u8"
      ],
      [
        "JSB KM 411+900",
        "https://jmlive.jasamarga.com/hls/14/9d7e91cf-0f77-4cae-808d-e0ac7bbd043d/index.m3u8"
      ],
      [
        "JSB KM 410+050",
        "https://jmlive.jasamarga.com/hls/14/856a4348-5b4d-46fd-9cce-2f26cb2d386b/index.m3u8"
      ],
      [
        "JSB KM 408+000",
        "https://jmlive.jasamarga.com/hls/14/9fdd8d47-adc2-46dd-a9c9-8cb2d6b3e91c/index.m3u8"
      ],
      [
        "JSB KM 347+700",
        "https://jmlive.jasamarga.com/hls/14/15926cd9-05d1-41c0-abdb-a97cd06a48b8/index.m3u8"
      ],
      [
        "JSB KM 400+850",
        "https://jmlive.jasamarga.com/hls/14/77009ceb-814a-4e1f-9dbe-7689b00d1238/index.m3u8"
      ],
      [
        "JSB KM 383+700",
        "https://jmlive.jasamarga.com/hls/14/8bbd749f-9b11-4c8a-9458-0334e59b4965/index.m3u8"
      ],
      [
        "JSB KM 381+700 A",
        "https://jmlive.jasamarga.com/hls/14/cebb6dcc-9cc0-4acf-8796-de1454bf88fb/index.m3u8"
      ],
      [
        "JSB KM 381+700 B",
        "https://jmlive.jasamarga.com/hls/14/80c74f44-939f-46f9-afd1-d141476c4bfa/index.m3u8"
      ],
      [
        "JSB KM 379+700",
        "https://jmlive.jasamarga.com/hls/14/d8235d59-6228-4916-a45f-0b227635d47c/index.m3u8"
      ],
      [
        "JSB KM 377+700",
        "https://jmlive.jasamarga.com/hls/14/93423a6a-aee3-42da-8bdc-58a6c6637558/index.m3u8"
      ],
      [
        "JSB KM 371+700",
        "https://jmlive.jasamarga.com/hls/14/3d1f58ce-1510-47b7-8390-90aebc2aedda/index.m3u8"
      ],
      [
        "JSB KM 369+700",
        "https://jmlive.jasamarga.com/hls/14/dd186122-802a-44a5-9675-2e9e2ab0d10a/index.m3u8"
      ]
    ]
  },
  {
    "slug": "bengkulu-taba-penanjung",
    "label": "Bengkulu - Taba Penanjung",
    "cams": [
      [
        "BENGTAB KM 06+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/3VXY1L3nQDIG1681709181912.m3u8"
      ],
      [
        "BENGTAB KM 09+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Tu5HgUH0qIO51681709509018.m3u8"
      ],
      [
        "BENGTAB KM 09+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/VVa9dUqP45VQ1681709496351.m3u8"
      ],
      [
        "BENGTAB KM 08+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/8Ut7SUb2DY851681709483059.m3u8"
      ],
      [
        "BENGTAB KM 08+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/oPBTT2Dkvk0a1681709468709.m3u8"
      ],
      [
        "BENGTAB KM 07+850 B",
        "https://pub2.hk-opt.com/LiveApp/streams/iCgBfwbTyy2g1681709453732.m3u8"
      ],
      [
        "BENGTAB KM 07+850 A",
        "https://pub2.hk-opt.com/LiveApp/streams/4yfHvXyVUb1O1681709440912.m3u8"
      ],
      [
        "BENGTAB KM 06+900 B",
        "https://pub2.hk-opt.com/LiveApp/streams/LOcBu0a9Sq2f1681709237021.m3u8"
      ],
      [
        "BENGTAB KM 06+900 A",
        "https://pub2.hk-opt.com/LiveApp/streams/tfONqb3Bmsxw1681709224026.m3u8"
      ],
      [
        "BENGTAB KM 06+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/G5nC1udCaNWH1681709209316.m3u8"
      ],
      [
        "BENGTAB GT BENGKULU",
        "https://pub2.hk-opt.com/LiveApp/streams/M5Kctt1ecTwm1681709606423.m3u8"
      ],
      [
        "BENGTAB KM 05+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Zpwc3ixZPbCh1681709167554.m3u8"
      ],
      [
        "BENGTAB KM 05+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/W2aPtTBAvi7c1681709153743.m3u8"
      ],
      [
        "BENGTAB KM 04+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/VOi0qZWOxAjl1681709140830.m3u8"
      ],
      [
        "BENGTAB KM 04+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/2tStAEirOfnH1681709125992.m3u8"
      ],
      [
        "BENGTAB KM 03+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/gZV4zCAjsDoa1681709108216.m3u8"
      ],
      [
        "BENGTAB KM 03+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/KRdSUWYCqp5E1681709091130.m3u8"
      ],
      [
        "BENGTAB KM 02+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/JNCgEUkxSnI41681708912504.m3u8"
      ],
      [
        "BENGTAB KM 02+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/McrbwhHZ34qK1681708646415.m3u8"
      ]
    ]
  },
  {
    "slug": "sedyatmo",
    "label": "Sedyatmo",
    "cams": [
      [
        "SEDYATMO KM 28+200 A",
        "https://jmlive.jasamarga.com/hls/3/82714d30-15f4-431f-aadf-3daa9a899501/index.m3u8"
      ],
      [
        "SEDYATMO KM 32+000",
        "https://jmlive.jasamarga.com/hls/3/63c2d4c1-6d9c-4a18-8494-3fcf84c86345/index.m3u8"
      ],
      [
        "SEDYATMO GT CENGKARENG LAJUR",
        "https://jmlive.jasamarga.com/hls/3/6ba039ad-4e31-47bc-933a-3fd152631a74/index.m3u8"
      ],
      [
        "SEDYATMO KM 30+650",
        "https://jmlive.jasamarga.com/hls/3/343b17d0-7563-45e6-a0ba-a53361b93bac/index.m3u8"
      ],
      [
        "SEDYATMO KM 30+200",
        "https://jmlive.jasamarga.com/hls/3/de02af50-e62d-40d3-aac3-4035e021c8bc/index.m3u8"
      ],
      [
        "SEDYATMO KM 29+050",
        "https://jmlive.jasamarga.com/hls/3/5b153639-b3f5-4568-9a47-39743fb17f31/index.m3u8"
      ],
      [
        "SEDYATMO KM 20+500",
        "https://jmlive.jasamarga.com/hls/3/95291b63-fcaf-472c-8021-6f7e163e4d2b/index.m3u8"
      ],
      [
        "SEDYATMO KM 28+200 | B",
        "https://jmlive.jasamarga.com/hls/3/bcba334a-8a26-40eb-9d9c-e40c41ec1a32/index.m3u8"
      ],
      [
        "SEDYATMO KM 27+200 | A",
        "https://jmlive.jasamarga.com/hls/3/9fdef8af-4139-4c40-a7af-1260e1cae9f0/index.m3u8"
      ],
      [
        "SEDYATMO KM 26+800",
        "https://jmlive.jasamarga.com/hls/3/7d0f1ee6-4530-458f-a43a-121d3ec06265/index.m3u8"
      ],
      [
        "SEDYATMO KM 26+000 | A",
        "https://jmlive.jasamarga.com/hls/3/c5d9d598-73cb-44fe-bfae-e46b8fb5c916/index.m3u8"
      ],
      [
        "SEDYATMO KM 24+000 | B",
        "https://jmlive.jasamarga.com/hls/3/15f1b3d9-942f-4dff-866d-75e33a92cb3d/index.m3u8"
      ],
      [
        "SEDYATMO KM 24+000 | A",
        "https://jmlive.jasamarga.com/hls/3/a5f547a5-06e7-4a4b-aa18-6cc919ccd30e/index.m3u8"
      ],
      [
        "SEDYATMO KM 23+200",
        "https://jmlive.jasamarga.com/hls/3/f6267ea7-089f-49a6-ba67-1932abad22d5/index.m3u8"
      ],
      [
        "SEDYATMO KM 20+950",
        "https://jmlive.jasamarga.com/hls/3/e492f64e-a4c9-4e10-bf6f-a2f0be46b8bc/index.m3u8"
      ]
    ]
  },
  {
    "slug": "serpong-cinere",
    "label": "Serpong - Cinere",
    "cams": [
      [
        "CSJ KM 33+000",
        "https://jmlive.jasamarga.com/hls/32/b8cadefc-4463-4708-b1c3-0d05feaf6e03/index.m3u8"
      ],
      [
        "CSJ KM 27+200",
        "https://jmlive.jasamarga.com/hls/32/5d315fb7-2c6e-4906-b058-8a36dfb2f33d/index.m3u8"
      ]
    ]
  },
  {
    "slug": "bayung-lencir-tempino-jambi",
    "label": "Bayung Lencir - Tempino - Jambi",
    "cams": [
      [
        "BALENO 12+700 A",
        "https://pub2.hk-opt.com/LiveApp/streams/N85SYqLArbQc1732880052075.m3u8"
      ],
      [
        "BALENO 16+950 B",
        "https://pub2.hk-opt.com/LiveApp/streams/YiQHKPxepPsC1732880152564.m3u8"
      ],
      [
        "BALENO 16+950 A",
        "https://pub2.hk-opt.com/LiveApp/streams/DEQCaxT5BRk81732880134527.m3u8"
      ],
      [
        "BALENO 16+095 B",
        "https://pub2.hk-opt.com/LiveApp/streams/o8OxMF3njwaU1732880123659.m3u8"
      ],
      [
        "BALENO 16+095 A",
        "https://pub2.hk-opt.com/LiveApp/streams/kJH2pdzOcDUt1732880112821.m3u8"
      ],
      [
        "BALENO 15+010 A",
        "https://pub2.hk-opt.com/LiveApp/streams/tGN9dJsAiTOl1732880092010.m3u8"
      ],
      [
        "BALENO 13+900 B",
        "https://pub2.hk-opt.com/LiveApp/streams/UMupbzscAaEt1732880082453.m3u8"
      ],
      [
        "BALENO 13+900 A",
        "https://pub2.hk-opt.com/LiveApp/streams/IkqFbquUxrLB1732880072839.m3u8"
      ],
      [
        "BALENO 12+700 B",
        "https://pub2.hk-opt.com/LiveApp/streams/eor1RWP6ZI4V1732880065650.m3u8"
      ],
      [
        "BALENO GT BAYUNG LENCIR ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/flMmG0EOhSmI1732880230962.m3u8"
      ],
      [
        "BALENO 11+950 B",
        "https://pub2.hk-opt.com/LiveApp/streams/9BANOfe5ZXtS1732880042720.m3u8"
      ],
      [
        "BALENO 11+950 A",
        "https://pub2.hk-opt.com/LiveApp/streams/0gm47wdhhhWZ1732880032431.m3u8"
      ],
      [
        "BALENO 10+650 B",
        "https://pub2.hk-opt.com/LiveApp/streams/RdWXu6Wpq6dw1732880017529.m3u8"
      ],
      [
        "BALENO 10+650 A",
        "https://pub2.hk-opt.com/LiveApp/streams/0l59n4vpdKaA1732880005693.m3u8"
      ],
      [
        "BALENO 09+650 B",
        "https://pub2.hk-opt.com/LiveApp/streams/T9KsG37xQRHX1732879994486.m3u8"
      ],
      [
        "BALENO 09+650 A",
        "https://pub2.hk-opt.com/LiveApp/streams/WC7vTv1owjTr1732879982313.m3u8"
      ],
      [
        "BALENO GT MUARO SEBAPO ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/cO78kAVjXR5W1734753213622.m3u8"
      ]
    ]
  },
  {
    "slug": "padalarang-cileunyi",
    "label": "Padalarang-Cileunyi",
    "cams": [
      [
        "Padalarang-Cileunyi KM 135+600 | SS KOPO",
        "https://jmlive.jasamarga.com/hls/6/3cab8da0-2d5f-45a9-a4f5-b28f8c059a12/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 154+800",
        "https://jmlive.jasamarga.com/hls/6/775a3654-5668-410e-8e7d-1e11aeda39d7/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 152+200",
        "https://jmlive.jasamarga.com/hls/6/dcb8fa1e-0c9e-4145-9c6b-d9e2a15b18ad/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 149+400",
        "https://jmlive.jasamarga.com/hls/6/35677a9c-599b-4eb4-a53b-4cd8fe920650/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 147+600 | A",
        "https://jmlive.jasamarga.com/hls/6/17e8c573-ecac-4200-98a6-ad7498691952/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 142+000 | SS BUAH BATU",
        "https://jmlive.jasamarga.com/hls/6/0ee6f0fd-ab9c-410f-9275-056de4bc844e/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 138+500 | SS M TOHA",
        "https://jmlive.jasamarga.com/hls/6/32d5ba1f-e7e2-4bc9-bcc8-b83462322211/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 122+450 | B",
        "https://jmlive.jasamarga.com/hls/6/383cdb45-fc4e-4f3c-9845-2cca90a9a06e/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi KM 132+400 / SS PASIR KOJA",
        "https://jmlive.jasamarga.com/hls/6/90faae5c-078c-4fe6-9469-9da1d2dea423/index.m3u8"
      ],
      [
        "Padalarang-Cileunyi GT. PASTEUR EXIT",
        "https://jmlive.jasamarga.com/hls/6/c3182eca-6454-4a70-a2f6-731fe8d968f3/index.m3u8"
      ]
    ]
  },
  {
    "slug": "solo-ngawi",
    "label": "Solo-Ngawi",
    "cams": [
      [
        "(JSN) KM 535+600",
        "https://jmlive.jasamarga.com/hls/16/5606a6bc-f003-423e-a48f-8067b6813301/index.m3u8"
      ],
      [
        "(JSN) KM 582+650",
        "https://jmlive.jasamarga.com/hls/16/16456f3b-f227-4eb3-ae57-f2d8977f2f27/index.m3u8"
      ],
      [
        "(JSN) KM 578+650",
        "https://jmlive.jasamarga.com/hls/16/68f7e7b4-2cd5-4a38-a4f8-fdf6b9216bce/index.m3u8"
      ],
      [
        "(JSN) KM 573+650",
        "https://jmlive.jasamarga.com/hls/16/d008481d-2b76-4b9d-9a55-b58543df8007/index.m3u8"
      ],
      [
        "(JSN) KM 567+650",
        "https://jmlive.jasamarga.com/hls/16/40e4fbbb-9002-45e9-acd6-b5ff5ce0280c/index.m3u8"
      ],
      [
        "(JSN) KM 561+650",
        "https://jmlive.jasamarga.com/hls/16/c44efccc-b481-47f4-b1f4-6abb56d7465b/index.m3u8"
      ],
      [
        "(JSN) KM 549+650",
        "https://jmlive.jasamarga.com/hls/16/22ddf48b-545c-4428-bea4-a4524653e78b/index.m3u8"
      ],
      [
        "(JSN) KM 546+650",
        "https://jmlive.jasamarga.com/hls/16/09c813a4-b508-4711-ae10-926746821d68/index.m3u8"
      ],
      [
        "(JSN) KM 541+050",
        "https://jmlive.jasamarga.com/hls/16/d1cc2968-6386-4fb1-80dc-a1b382578491/index.m3u8"
      ],
      [
        "(JSN) KM 493+600",
        "https://jmlive.jasamarga.com/hls/16/c4cdc7d7-80aa-4dcb-8108-ebb39c1c329b/index.m3u8"
      ],
      [
        "(JSN) KM 529+600",
        "https://jmlive.jasamarga.com/hls/16/05c8abe6-3440-4c3b-bad5-1ef2534d767d/index.m3u8"
      ],
      [
        "(JSN) KM 526+850",
        "https://jmlive.jasamarga.com/hls/16/cd6c23b5-3bfb-4839-9e3b-0ea361c35d3d/index.m3u8"
      ],
      [
        "(JSN) KM 520+850",
        "https://jmlive.jasamarga.com/hls/16/a288b24e-62ec-4e09-9387-4497de5490e4/index.m3u8"
      ],
      [
        "(JSN) KM 514+150",
        "https://jmlive.jasamarga.com/hls/16/8f0c66cb-0997-4e4e-bdfc-f57d24486678/index.m3u8"
      ],
      [
        "(JSN) KM 509+600",
        "https://jmlive.jasamarga.com/hls/16/5fd37d2f-65c3-4422-95e3-f9e792c28948/index.m3u8"
      ],
      [
        "(JSN) KM 505+600",
        "https://jmlive.jasamarga.com/hls/16/f6e48500-fbb9-448a-921a-af09ac8b982d/index.m3u8"
      ],
      [
        "(JSN) KM 500+600",
        "https://jmlive.jasamarga.com/hls/16/0e1c5a92-a607-4fa9-ac9e-a8821838d5b0/index.m3u8"
      ]
    ]
  },
  {
    "slug": "terbanggi-besar-pematang-panggang-kayu-agung",
    "label": "Terbanggi Besar - Pematang Panggang - Kayu Agung",
    "cams": [
      [
        "TERPEKA KM 208+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/LyDfjhWYGKWK1671642004656.m3u8"
      ],
      [
        "TERPEKA KM 326+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/XAe1knZi8mq81671708245874.m3u8"
      ],
      [
        "TERPEKA KM 321+000 PTZ",
        "https://pub2.hk-opt.com/LiveApp/streams/1djgUtX3uYdt1678172813215.m3u8"
      ],
      [
        "TERPEKA KM 235+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/8NTlenir7evp1671470440611.m3u8"
      ],
      [
        "TERPEKA KM 235+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/Fuz1xSJSZ6VS1671608975102.m3u8"
      ],
      [
        "TERPEKA KM 214+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/y3173vty9vYS1672387738008.m3u8"
      ],
      [
        "TERPEKA KM 209+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/1LVctZlG1CpM1672387244952.m3u8"
      ],
      [
        "TERPEKA KM 209+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/Ejm7G1kVMWaB1672387226340.m3u8"
      ],
      [
        "TERPEKA KM 208+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/aLe6BHETXJrf1672387174727.m3u8"
      ],
      [
        "TERPEKA GT KAYU AGUNG UTAMA ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/hBzz4BEE29pZ1735052016840.m3u8"
      ],
      [
        "TERPEKA KM 207+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/FAsCLCPtcWIU1671988181803.m3u8"
      ],
      [
        "TERPEKA KM 207+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/bBOqwjkIE2ZJ1672387107936.m3u8"
      ],
      [
        "TERPEKA KM 173+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/Ylilp78L1kJw1675839859824.m3u8"
      ],
      [
        "TERPEKA KM 173+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/bPzYpO8EqsGg1675839839551.m3u8"
      ],
      [
        "TERPEKA KM 172+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/RtnUTRHFxW2s1677120541641.m3u8"
      ],
      [
        "TERPEKA KM 162+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/rdxGSmqvd5kN1675831415195.m3u8"
      ],
      [
        "TERPEKA KM 162+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/bAoUDud5E4YR1675822282333.m3u8"
      ]
    ]
  },
  {
    "slug": "manado-bitung",
    "label": "Manado-Bitung",
    "cams": [
      [
        "(Manado-Bitung) KM 01+050",
        "https://jmlive.jasamarga.com/hls/30/f52497fa-b93f-4047-8396-be02453500f7/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 03+400",
        "https://jmlive.jasamarga.com/hls/30/b7d842b7-86a0-44a2-a860-a3cfa1800dc3/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 04+400",
        "https://jmlive.jasamarga.com/hls/30/7a731605-7ca0-4914-a4ed-ec15c65c1386/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 07+500",
        "https://jmlive.jasamarga.com/hls/30/adcbfaf2-b099-4106-b222-f0ccb6daa759/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 09+450",
        "https://jmlive.jasamarga.com/hls/30/948ea625-9884-4b08-980d-89c49ed8e2b7/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 12+450",
        "https://jmlive.jasamarga.com/hls/30/d9dbb44b-3230-4f76-8d68-5769ee218adb/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 15+400",
        "https://jmlive.jasamarga.com/hls/30/1df89101-bfd3-4cf2-a074-05b54c08be68/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 17+700",
        "https://jmlive.jasamarga.com/hls/30/5db7e03f-2b4d-4d9e-b880-01c1834d4a97/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 18+600",
        "https://jmlive.jasamarga.com/hls/30/340dcdd7-998a-4d2e-b671-f2b33e6535dc/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 20+500 (SS KAUDITAN)",
        "https://jmlive.jasamarga.com/hls/30/7ddbeee5-7c5b-4917-8962-6eaacd057b8b/index.m3u8"
      ],
      [
        "(Manado-Bitung) ACCESS ROAD KAUDITAN",
        "https://jmlive.jasamarga.com/hls/30/41968c9e-cf63-476c-a377-a8ab67f381ea/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 23+600",
        "https://jmlive.jasamarga.com/hls/30/d56266ca-15f2-4ab7-b745-f3f170825d6e/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 25+600",
        "https://jmlive.jasamarga.com/hls/30/7f6b4953-722a-4d6e-a964-2763312cd58b/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 28+750",
        "https://jmlive.jasamarga.com/hls/30/3fbf0062-acf8-4947-b0ce-6bdfc4943053/index.m3u8"
      ],
      [
        "(Manado-Bitung) GT. MANADO ENTR",
        "https://jmlive.jasamarga.com/hls/30/5ea996a0-1d33-42ad-86e1-2e7fbd5ff427/index.m3u8"
      ],
      [
        "(Manado-Bitung) KM 36+250",
        "https://jmlive.jasamarga.com/hls/30/d3c0c3de-abba-4112-9b40-baef9156f673/index.m3u8"
      ]
    ]
  },
  {
    "slug": "palembang-indralaya",
    "label": "Palembang - Indralaya",
    "cams": [
      [
        "PALINDRA Gate Palembang",
        "https://pub2.hk-opt.com/LiveApp/streams/180147138812973317702348.m3u8"
      ],
      [
        "PALINDRA Gate Pemulutan",
        "https://pub2.hk-opt.com/LiveApp/streams/648176351556242758398370.m3u8"
      ],
      [
        "PALINDRA GT Indralaya",
        "https://pub2.hk-opt.com/LiveApp/streams/425149463316515625544601.m3u8"
      ],
      [
        "PALINDRA GT KTM RAMBUTAN",
        "https://pub2.hk-opt.com/LiveApp/streams/953617100779184492903430.m3u8"
      ],
      [
        "PALINDRA IC KTM",
        "https://pub2.hk-opt.com/LiveApp/streams/481851734189142298210171.m3u8"
      ],
      [
        "PALINDRA IC Pemulutan",
        "https://pub2.hk-opt.com/LiveApp/streams/100831563641835272155645.m3u8"
      ],
      [
        "PALINDRA KM 01+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/267565493547947969759647.m3u8"
      ],
      [
        "PALINDRA KM 01+600 B",
        "https://pub2.hk-opt.com/LiveApp/streams/000873119738804749935559.m3u8"
      ],
      [
        "PALINDRA KM 05+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/156545412556986213279533.m3u8"
      ],
      [
        "PALINDRA KM 05+600 B",
        "https://pub2.hk-opt.com/LiveApp/streams/620290052888606951595901.m3u8"
      ],
      [
        "PALINDRA KM 10+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/421187275697827865888243.m3u8"
      ],
      [
        "PALINDRA KM 10+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/456870316790688303611820.m3u8"
      ],
      [
        "PALINDRA KM 14+700 A",
        "https://pub2.hk-opt.com/LiveApp/streams/830420490000028390395192.m3u8"
      ],
      [
        "PALINDRA KM 14+700 B",
        "https://pub2.hk-opt.com/LiveApp/streams/470984176555780160791642.m3u8"
      ],
      [
        "PALINDRA KM 18+300 A",
        "https://pub2.hk-opt.com/LiveApp/streams/426719818405515807543344.m3u8"
      ],
      [
        "PALINDRA KM 18+300 B",
        "https://pub2.hk-opt.com/LiveApp/streams/429890133451227723270508.m3u8"
      ]
    ]
  },
  {
    "slug": "tangerang-merak",
    "label": "Tangerang-Merak",
    "cams": [
      [
        "Cikupa Entrance",
        "https://cctv.mms-corp.id/cikupa-entrance/index.m3u8"
      ],
      [
        "KM 96+500 B",
        "https://cctv.mms-corp.id/km96-ambon/index.m3u8"
      ],
      [
        "Balaraja Barat Entrance",
        "https://cctv.mms-corp.id/balbar-entrance/index.m3u8"
      ],
      [
        "KM 94+800 B",
        "https://cctv.mms-corp.id/km94-bandung/index.m3u8"
      ],
      [
        "KM 94+800 A",
        "https://cctv.mms-corp.id/km94-ambon/index.m3u8"
      ],
      [
        "Balaraja Timur Entrance",
        "https://cctv.mms-corp.id/baltim-entrance/index.m3u8"
      ],
      [
        "Balaraja Barat Exit",
        "https://cctv.mms-corp.id/balbar-exit/index.m3u8"
      ],
      [
        "Cikupa Exit",
        "https://cctv.mms-corp.id/cikupa-exit/index.m3u8"
      ],
      [
        "Sertim Entrance",
        "https://cctv.mms-corp.id/sertim-entrance/index.m3u8"
      ],
      [
        "Sertim Exit",
        "https://cctv.mms-corp.id/sertim-exit/index.m3u8"
      ],
      [
        "Ciltim Entrance",
        "https://cctv.mms-corp.id/ciltim-entrance/index.m3u8"
      ],
      [
        "Ciltim Exit",
        "https://cctv.mms-corp.id/ciltim-exit/index.m3u8"
      ],
      [
        "Merak Exit",
        "https://cctv.mms-corp.id/merak-exit/index.m3u8"
      ],
      [
        "Merak Entrance",
        "https://cctv.mms-corp.id/merak-entrance/index.m3u8"
      ],
      [
        "Balaraja Timur Exit",
        "https://cctv.mms-corp.id/baltim-exit/index.m3u8"
      ],
      [
        "KM 29+700 B",
        "https://cctv.mms-corp.id/km29-bandung/index.m3u8"
      ]
    ]
  },
  {
    "slug": "bakaheuni-terbanggi-besar",
    "label": "Bakaheuni-Terbanggi Besar",
    "cams": [
      [
        "GT. BAKAUHENI UTARA",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtbakau.m3u8"
      ],
      [
        "GT. KOTABARU",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtkotabaru.m3u8"
      ],
      [
        "IC GUNUNG SUGIH",
        "https://cctvbakter.my.id:2017/LiveApp/streams/icgunsu.m3u8"
      ],
      [
        "IC SIDOMULYO",
        "https://cctvbakter.my.id:2017/LiveApp/streams/icsidomulyo.m3u8"
      ],
      [
        "IC KALIANDA",
        "https://cctvbakter.my.id:2017/LiveApp/streams/ickalianda.m3u8"
      ],
      [
        "GT. GUNUNG SUGIH",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtgunungsugih.m3u8"
      ],
      [
        "AKSES BAKSEL (km000+600a)",
        "https://cctvbakter.my.id:2017/LiveApp/streams/km000600b.m3u8"
      ],
      [
        "AKSES LEMATANG A",
        "https://cctvbakter.my.id:2017/LiveApp/streams/akseslematanga.m3u8"
      ],
      [
        "AKSES LEMATANG B",
        "https://cctvbakter.my.id:2017/LiveApp/streams/akseslematangb.m3u8"
      ],
      [
        "GT. BAKAUHENI SELATAN",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtbaksel.m3u8"
      ],
      [
        "GT NATAR",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtnatar.m3u8"
      ],
      [
        "AKSES KOTABARU B",
        "https://cctvbakter.my.id:2017/LiveApp/streams/ujungkotbarb.m3u8"
      ],
      [
        "AKSES KOTABARU A",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtkotbara.m3u8"
      ],
      [
        "GT. KALIANDA",
        "https://cctvbakter.my.id:2017/LiveApp/streams/gtkalianda.m3u8"
      ]
    ]
  },
  {
    "slug": "jakarta-tangerang",
    "label": "Jakarta-Tangerang",
    "cams": [
      [
        "JANGER KM 00+600",
        "https://jmlive.jasamarga.com/hls/4/23b5b183-6d88-4f89-aaee-8ac45746a272/index.m3u8"
      ],
      [
        "JANGER KM 04+600",
        "https://jmlive.jasamarga.com/hls/4/44506070-227f-4d28-8363-74220d0ae48c/index.m3u8"
      ],
      [
        "JANGER GT. MERUYA 2",
        "https://jmlive.jasamarga.com/hls/4/bafd3e3f-f0e3-49cd-94ba-9bd1383924d2/index.m3u8"
      ],
      [
        "JANGER KM 07+200",
        "https://jmlive.jasamarga.com/hls/4/89f6094a-e2ea-4e5d-bc6b-cbdeab28e635/index.m3u8"
      ],
      [
        "JANGER KM 10+600",
        "https://jmlive.jasamarga.com/hls/4/e482e976-9e34-4020-b2c0-0b6a143d97a6/index.m3u8"
      ],
      [
        "JANGER KM 11+600",
        "https://jmlive.jasamarga.com/hls/4/a2686793-5522-4f02-acd0-22ac7d2a9c5d/index.m3u8"
      ],
      [
        "JANGER KM 13+600",
        "https://jmlive.jasamarga.com/hls/4/ef39b1db-935d-483e-8596-621170fc1819/index.m3u8"
      ],
      [
        "JANGER KM 15+500",
        "https://jmlive.jasamarga.com/hls/4/e4e4fac2-84c8-4684-84fb-4a10f7005a9b/index.m3u8"
      ],
      [
        "JANGER KM 17+600",
        "https://jmlive.jasamarga.com/hls/4/28fbdffb-1d04-468d-94cb-35da9134ac8d/index.m3u8"
      ],
      [
        "JANGER KM 19+300",
        "https://jmlive.jasamarga.com/hls/4/3956c0ce-fea1-4bdc-947c-23b5ef7d8bc8/index.m3u8"
      ],
      [
        "JANGER KM 25+500",
        "https://jmlive.jasamarga.com/hls/4/32609e45-536a-490f-adc6-aaa8dd36165f/index.m3u8"
      ]
    ]
  },
  {
    "slug": "borr-sentul-barat-simpang-yasmin",
    "label": "BORR (Sentul Barat-Simpang Yasmin)",
    "cams": [
      [
        "BORR KM 00+100",
        "https://jmlive.jasamarga.com/hls/11/44744584-eef6-4f3c-989d-2c49ac0146f9/index.m3u8"
      ],
      [
        "BORR KM 00+900",
        "https://jmlive.jasamarga.com/hls/11/19d43cc7-78fa-4635-86ea-18dc1469bf92/index.m3u8"
      ],
      [
        "BORR KM 02+700",
        "https://jmlive.jasamarga.com/hls/11/5f90c628-a6ee-4a97-9ccd-592244345233/index.m3u8"
      ],
      [
        "BORR KM 03+400",
        "https://jmlive.jasamarga.com/hls/11/40379389-6a85-45e8-b477-cd3f288d7a5f/index.m3u8"
      ],
      [
        "BORR KM 07+200",
        "https://jmlive.jasamarga.com/hls/11/c2986724-e1f5-455d-a797-6dfa536f96c3/index.m3u8"
      ],
      [
        "BORR KM 10+600",
        "https://jmlive.jasamarga.com/hls/11/4bcbc4ec-347a-4b0e-ba80-79f3953d5a46/index.m3u8"
      ]
    ]
  },
  {
    "slug": "indralaya-prabumulih",
    "label": "Indralaya - Prabumulih",
    "cams": [
      [
        "INDRAPRABU GT PRABUMULIH ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/kqMTjIUsbFVD1692036670168.m3u8"
      ],
      [
        "INDRAPRABU KM 19+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/liH0dB1zGPH01699857211553.m3u8"
      ],
      [
        "INDRAPRABU KM 19+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/fbCArzrLYefk1699857222579.m3u8"
      ],
      [
        "INDRAPRABU KM 20+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/YtA0zJOU4W971699857236242.m3u8"
      ],
      [
        "INDRAPRABU KM 20+600 B",
        "https://pub2.hk-opt.com/LiveApp/streams/C9s0KSBBIFgv1699857247773.m3u8"
      ],
      [
        "INDRAPRABU KM 21+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/syRFOnI1jdNy1699857260272.m3u8"
      ],
      [
        "INDRAPRABU KM 21+600 B",
        "https://pub2.hk-opt.com/LiveApp/streams/RAfDEslcMG041699857271131.m3u8"
      ],
      [
        "INDRAPRABU KM 22+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/vcKtpzygc5yw1700981332174.m3u8"
      ],
      [
        "INDRAPRABU KM 22+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/p320SDlQLgZY1700981344169.m3u8"
      ],
      [
        "INDRAPRABU KM 23+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/VMlV79oZVyaA1700981360450.m3u8"
      ],
      [
        "INDRAPRABU KM 24+700 A",
        "https://pub2.hk-opt.com/LiveApp/streams/FnFXfQPs1IUT1700981380912.m3u8"
      ],
      [
        "INDRAPRABU KM 24+700 B",
        "https://pub2.hk-opt.com/LiveApp/streams/3hI00vQHUVLN1700981390703.m3u8"
      ],
      [
        "INDRAPRABU KM 25+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/eoSBH5YINCoc1700981399972.m3u8"
      ],
      [
        "INDRAPRABU KM 25+600 B",
        "https://pub2.hk-opt.com/LiveApp/streams/OS5t8uF8AhRG1700981411712.m3u8"
      ]
    ]
  },
  {
    "slug": "sigli-banda-aceh",
    "label": "Sigli - Banda Aceh",
    "cams": [
      [
        "SIBANCEH GT BLANG BINTANG",
        "https://pub2.hk-opt.com/LiveApp/streams/093583744363738465168223.m3u8"
      ],
      [
        "SIBANCEH IC BLANG BINTANG",
        "https://pub2.hk-opt.com/LiveApp/streams/756244361092985972933974.m3u8"
      ],
      [
        "SIBANCEH KM 55+525 A",
        "https://pub2.hk-opt.com/LiveApp/streams/408415252625837044701687.m3u8"
      ],
      [
        "SIBANCEH KM 55+525 B",
        "https://pub2.hk-opt.com/LiveApp/streams/175965919635025906126998.m3u8"
      ],
      [
        "SIBANCEH KM 56+525 A",
        "https://pub2.hk-opt.com/LiveApp/streams/571036011180051846025481.m3u8"
      ],
      [
        "SIBANCEH KM 56+525 B",
        "https://pub2.hk-opt.com/LiveApp/streams/584649280976228431437556.m3u8"
      ],
      [
        "SIBANCEH KM 57+525 A",
        "https://pub2.hk-opt.com/LiveApp/streams/030232263299368634484960.m3u8"
      ],
      [
        "SIBANCEH KM 57+525 B",
        "https://pub2.hk-opt.com/LiveApp/streams/737530940405259204455474.m3u8"
      ],
      [
        "SIBANCEH KM 58+525 A",
        "https://pub2.hk-opt.com/LiveApp/streams/670575804236002818142120.m3u8"
      ],
      [
        "SIBANCEH KM 58+525 B",
        "https://pub2.hk-opt.com/LiveApp/streams/027788747247692224309335.m3u8"
      ],
      [
        "SIBANCEH KM 59+525 A",
        "https://pub2.hk-opt.com/LiveApp/streams/141710434214833889968446.m3u8"
      ],
      [
        "SIBANCEH KM 59+525 B",
        "https://pub2.hk-opt.com/LiveApp/streams/575457507310275789239078.m3u8"
      ],
      [
        "SIBANCEH KM 60+525 A",
        "https://pub2.hk-opt.com/LiveApp/streams/691539802144288575519591.m3u8"
      ],
      [
        "SIBANCEH KM 60+525 B",
        "https://pub2.hk-opt.com/LiveApp/streams/043346792986518295950999.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-w2s-pondok-ranji-ulujami-pondok-pinang",
    "label": "JORR W2S (Pondok Ranji-Ulujami-Pondok Pinang)",
    "cams": [
      [
        "JORR W2S KM 00+100",
        "https://jmlive.jasamarga.com/hls/9/7f258a21-f7a7-4122-a289-0ede03f15e65/index.m3u8"
      ],
      [
        "JORR W2S KM 02+800",
        "https://jmlive.jasamarga.com/hls/9/71910cda-4ff7-4e43-a2cf-79f6c9653bc7/index.m3u8"
      ],
      [
        "JORR W2S GT Pondok Ranji Arah Serpong",
        "https://jmlive.jasamarga.com/hls/9/eaf09375-5247-4ff3-acfd-211b4f93394e/index.m3u8"
      ],
      [
        "JORR W2S GT Pondok Ranji Arah Jakarta",
        "https://jmlive.jasamarga.com/hls/9/689bd307-a1e6-4fbf-8bb9-b3d0f4b81af6/index.m3u8"
      ],
      [
        "JORR W2S GT Pondok Ranji A",
        "https://jmlive.jasamarga.com/hls/9/51f2472c-c556-4fad-adeb-4c8b05545a09/index.m3u8"
      ],
      [
        "JORR W2S KM 17+000",
        "https://jmlive.jasamarga.com/hls/9/f738aee8-b32e-4683-866a-f3a227563a27/index.m3u8"
      ],
      [
        "JORR W2S KM 18+800",
        "https://jmlive.jasamarga.com/hls/9/1d82719e-07d6-4035-8e08-32d01e91fc93/index.m3u8"
      ]
    ]
  },
  {
    "slug": "padang-sicincin",
    "label": "Padang - Sicincin",
    "cams": [
      [
        "PACIN GT KAPALO HILALANG ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/ZcdASbMzvoSh1739452492750.m3u8"
      ],
      [
        "PACIN GT PADANG ENTRANCE",
        "https://pub2.hk-opt.com/LiveApp/streams/wM3euWkyZ0OZ1734447064520.m3u8"
      ],
      [
        "PACIN KM 02+800 A",
        "https://pub2.hk-opt.com/LiveApp/streams/DYveNsrC7V9g1736864796919.m3u8"
      ],
      [
        "PACIN KM 02+800 B",
        "https://pub2.hk-opt.com/LiveApp/streams/nWzJfTjbmTkg1736864819385.m3u8"
      ],
      [
        "PACIN KM 03+700 A",
        "https://pub2.hk-opt.com/LiveApp/streams/nnPVGFAmVkmT1736864839670.m3u8"
      ],
      [
        "PACIN KM 03+700 B",
        "https://pub2.hk-opt.com/LiveApp/streams/dJmvGBCzuiCP1736864867166.m3u8"
      ],
      [
        "PACIN KM 04+600 A",
        "https://pub2.hk-opt.com/LiveApp/streams/APijwCV1EDpH1736864896631.m3u8"
      ],
      [
        "PACIN KM 04+600 B",
        "https://pub2.hk-opt.com/LiveApp/streams/htRPsf6upMDV1736864944243.m3u8"
      ],
      [
        "PACIN KM 05+500 A",
        "https://pub2.hk-opt.com/LiveApp/streams/Gy4ZZeEmlwzX1736864980169.m3u8"
      ],
      [
        "PACIN KM 05+500 B",
        "https://pub2.hk-opt.com/LiveApp/streams/N3KHCdHyP39J1736864999145.m3u8"
      ],
      [
        "PACIN KM 06+400 A",
        "https://pub2.hk-opt.com/LiveApp/streams/ywcNLjdxHtx81736865029116.m3u8"
      ],
      [
        "PACIN KM 06+400 B",
        "https://pub2.hk-opt.com/LiveApp/streams/UXjJ2bcYSMii1736865060951.m3u8"
      ],
      [
        "PACIN KM 07+300 A",
        "https://pub2.hk-opt.com/LiveApp/streams/imUM8DO29siS1736865111816.m3u8"
      ]
    ]
  },
  {
    "slug": "serang-panimbang-seksi-1-serang-rangkasbitung",
    "label": "Serang - Panimbang Seksi 1 (Serang - Rangkasbitung)",
    "cams": [
      [
        "ON RAMP WALANTAKA",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/1/index.m3u8"
      ],
      [
        "MR 84+150",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/15/index.m3u8"
      ],
      [
        "IC TUNJUNGTEJA",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/17/index.m3u8"
      ],
      [
        "IC RANGKASBITUNG",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/23/index.m3u8"
      ],
      [
        "MR 65+900",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/3/index.m3u8"
      ],
      [
        "MR 71+600",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/5/index.m3u8"
      ],
      [
        "MR 72+600",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/6/index.m3u8"
      ],
      [
        "MR 74+400",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/7/index.m3u8"
      ],
      [
        "MR 80+100",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/13/index.m3u8"
      ],
      [
        "MR 81+200",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/14/index.m3u8"
      ],
      [
        "OFF RAMP WALANTAKA",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/2/index.m3u8"
      ],
      [
        "MR 66+900",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/4/index.m3u8"
      ],
      [
        "MR 75+500",
        "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/8/index.m3u8"
      ]
    ]
  },
  {
    "slug": "binjai-langsa",
    "label": "Binjai - Langsa",
    "cams": [
      [
        "BINBAT GT STABAT",
        "https://pub2.hk-opt.com/LiveApp/streams/4DczUWyaFahq1677687256242.m3u8"
      ],
      [
        "BINBAT IC STABAT",
        "https://pub2.hk-opt.com/LiveApp/streams/adPLItqYxKt11677687349561.m3u8"
      ],
      [
        "BINSA KM 24+000 A",
        "https://pub2.hk-opt.com/LiveApp/streams/u45JEcEMSVBR1677687688805.m3u8"
      ],
      [
        "BINSA KM 24+000 B",
        "https://pub2.hk-opt.com/LiveApp/streams/sofJWNhCM7Yx1677687668856.m3u8"
      ],
      [
        "BINSA KM 25+093 A",
        "https://pub2.hk-opt.com/LiveApp/streams/k68QfBCfap1o1677687648314.m3u8"
      ],
      [
        "BINSA KM 25+093 B",
        "https://pub2.hk-opt.com/LiveApp/streams/7Pp2Ueg5Bs9Z1677687625045.m3u8"
      ],
      [
        "BINSA KM 26+093 A",
        "https://pub2.hk-opt.com/LiveApp/streams/kZ1u52lZgrXk1677687597862.m3u8"
      ],
      [
        "BINSA KM 26+093 B",
        "https://pub2.hk-opt.com/LiveApp/streams/gjbsCPhzEcWx1677687566129.m3u8"
      ],
      [
        "BINSA KM 27+150 A",
        "https://pub2.hk-opt.com/LiveApp/streams/qyXzM6EOmrll1677687535082.m3u8"
      ],
      [
        "BINSA KM 27+150 B",
        "https://pub2.hk-opt.com/LiveApp/streams/MAizjBKNpoD31677687504165.m3u8"
      ],
      [
        "BINSA KM 28+200 A",
        "https://pub2.hk-opt.com/LiveApp/streams/wZhd75EtJrST1677687474745.m3u8"
      ],
      [
        "BINSA KM 28+200 B",
        "https://pub2.hk-opt.com/LiveApp/streams/H2WjyvVB7uGs1677687449398.m3u8"
      ]
    ]
  },
  {
    "slug": "ciawi-sukabumi-ciawi-cibadak",
    "label": "Ciawi-Sukabumi (Ciawi - Cibadak)",
    "cams": [
      [
        "AKSES CIAWI SELATAN",
        "https://www.tjt-info.co.id/LiveApp/streams/327294924686013390782781.m3u8"
      ],
      [
        "KM 47+200 A",
        "https://www.tjt-info.co.id/LiveApp/streams/796749052161901029073168.m3u8"
      ],
      [
        "KM 51+050 B",
        "https://www.tjt-info.co.id/LiveApp/streams/211884290923669138161535.m3u8"
      ],
      [
        "GT. Caringin",
        "https://www.tjt-info.co.id/LiveApp/streams/035462094731391708865402.m3u8"
      ],
      [
        "IC CIAWI SELATAN KM 48+200",
        "https://www.tjt-info.co.id/LiveApp/streams/357514173892609384751207.m3u8"
      ],
      [
        "GT. CIAWI SELATAN",
        "https://www.tjt-info.co.id/LiveApp/streams/227374319950729322701285.m3u8"
      ],
      [
        "KM 55+000 A",
        "https://www.tjt-info.co.id/LiveApp/streams/021325546274001698409340.m3u8"
      ],
      [
        "AKSES CIGOMBONG",
        "https://www.tjt-info.co.id/LiveApp/streams/261350381912633467488420.m3u8"
      ],
      [
        "GT. Cigombong B",
        "https://www.tjt-info.co.id/LiveApp/streams/390022051470745093489871.m3u8"
      ],
      [
        "GT. Cigombong A",
        "https://www.tjt-info.co.id/LiveApp/streams/577208699430530699650671.m3u8"
      ],
      [
        "IC CARINGIN KM. 53+380",
        "https://www.tjt-info.co.id/LiveApp/streams/998223146655371157400972.m3u8"
      ],
      [
        "IC CIGOMBONG KM. 60+150",
        "https://www.tjt-info.co.id/LiveApp/streams/336845911722359113982848.m3u8"
      ]
    ]
  },
  {
    "slug": "palimanan-kanci",
    "label": "Palimanan-Kanci",
    "cams": [
      [
        "(Palimanan-Kanci) KM 190+900",
        "https://jmlive.jasamarga.com/hls/12/fc41da30-384d-417a-88c5-726a8e6afbea/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 194+750 (Plumbon 3)",
        "https://jmlive.jasamarga.com/hls/12/170da5c8-0a4c-4fea-9f5d-4ee202a03d25/index.m3u8"
      ],
      [
        "GT. palimanan 4",
        "https://jmlive.jasamarga.com/hls/12/0a48da26-820f-4649-921b-f05668527af9/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 203+000 | GT Ciperna Barat",
        "https://jmlive.jasamarga.com/hls/12/7c74ec4f-5dd5-46b2-a92b-2d628b735261/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 204+000 | GT Ciperna Timur",
        "https://jmlive.jasamarga.com/hls/12/3ac9c545-48e7-47ea-9b8a-90834824ea3f/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 206+100",
        "https://jmlive.jasamarga.com/hls/12/078b294f-c49d-4c07-bbeb-3fb2ff89395b/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 208+000",
        "https://jmlive.jasamarga.com/hls/12/a8fcc459-911a-4162-86d6-85423ac9d63c/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 211+400",
        "https://jmlive.jasamarga.com/hls/12/a5f2d3cb-c59e-42b5-a0b6-651bdf9b46fe/index.m3u8"
      ],
      [
        "(Palimanan-Kanci) KM 215+000 GT KANCI",
        "https://jmlive.jasamarga.com/hls/12/b9851470-5476-472b-99ce-9dc473ced44a/index.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-w2u-ulujami-kembangan",
    "label": "JORR W2U (Ulujami-Kembangan)",
    "cams": [
      [
        "JORR W2U AKSES ROAD KM 08",
        "https://jmlive.jasamarga.com/hls/10/b755aaf9-725c-410c-afa9-385b1725b69b/index.m3u8"
      ],
      [
        "JORR W2U IC KM 08",
        "https://jmlive.jasamarga.com/hls/10/ebec72be-6c31-47e6-84c6-41c95dcec21f/index.m3u8"
      ],
      [
        "JORR W2U KM 08+400",
        "https://jmlive.jasamarga.com/hls/10/aa68e285-cf6f-4c82-aca4-de127012a305/index.m3u8"
      ],
      [
        "JORR W2U KM 08+890",
        "https://jmlive.jasamarga.com/hls/10/016d053f-100b-43a2-93a0-6ed7644d49c5/index.m3u8"
      ],
      [
        "JORR W2U KM.09+000",
        "https://jmlive.jasamarga.com/hls/10/4989e7f3-1642-4e1e-b5e6-93d33ab8e11d/index.m3u8"
      ],
      [
        "JORR W2U POOL DEREK A",
        "https://jmlive.jasamarga.com/hls/10/9e83cc57-c557-47f2-8ed2-b165c6db4c1a/index.m3u8"
      ],
      [
        "JORR W2U KM 10+000",
        "https://jmlive.jasamarga.com/hls/10/2a6a91cb-5588-4078-8c70-87d079893c60/index.m3u8"
      ],
      [
        "JORR W2U OFF RAMPP JOGLO 1",
        "https://jmlive.jasamarga.com/hls/10/497261b3-e2bf-4ba5-9087-54e25a50551d/index.m3u8"
      ],
      [
        "JORR W2U KM.13+000",
        "https://jmlive.jasamarga.com/hls/10/23fe4740-4a6e-4fc3-9e60-da58cea32a85/index.m3u8"
      ],
      [
        "JORR W2U KM.15+800",
        "https://jmlive.jasamarga.com/hls/10/d067367b-f480-49f9-9e78-ce82a024799e/index.m3u8"
      ],
      [
        "JORR W2U KM.16+000",
        "https://jmlive.jasamarga.com/hls/10/ee1ae4c0-3c79-44b8-a0dd-fdfaaf8b2091/index.m3u8"
      ]
    ]
  },
  {
    "slug": "bekasi-cawang-kampung-melayu",
    "label": "Bekasi-Cawang-Kampung Melayu",
    "cams": [
      [
        "On Ramp Wiyoto Wiyono",
        "https://cctv.kkdm.co.id/api/cctv/1/39/index.m3u8"
      ],
      [
        "Loop Pasar Gembrong",
        "https://cctv.kkdm.co.id/api/cctv/1/37/index.m3u8"
      ],
      [
        "On Ramp Cassablanca",
        "https://cctv.kkdm.co.id/api/cctv/1/35/index.m3u8"
      ],
      [
        "GT Marga Jaya 1",
        "https://cctv.kkdm.co.id/api/cctv/3/42/index.m3u8"
      ],
      [
        "KM 02+000 A",
        "https://cctv.kkdm.co.id/api/cctv/1/3/index.m3u8"
      ],
      [
        "KM 03+000 A",
        "https://cctv.kkdm.co.id/api/cctv/1/4/index.m3u8"
      ],
      [
        "KM 14+000 A",
        "https://cctv.kkdm.co.id/api/cctv/1/40/index.m3u8"
      ],
      [
        "KM 15+000 A",
        "https://cctv.kkdm.co.id/api/cctv/1/50/index.m3u8"
      ],
      [
        "Off Ramp Cipinang",
        "https://cctv.kkdm.co.id/api/cctv/1/47/index.m3u8"
      ],
      [
        "KM 12+000 A",
        "https://cctv.kkdm.co.id/api/cctv/1/1/index.m3u8"
      ]
    ]
  },
  {
    "slug": "6-tol-dalam-kota-kelapa-gading-pulo-gebang",
    "label": "6 Tol Dalam Kota (Kelapa Gading-Pulo Gebang)",
    "cams": [
      [
        "28+600",
        "https://camera.jtd.co.id/camera/share/tios/4/35/index.m3u8"
      ],
      [
        "22+670",
        "https://camera.jtd.co.id/camera/share/tios/2/78/index.m3u8"
      ],
      [
        "26+800",
        "https://camera.jtd.co.id/camera/share/tios/2/20/index.m3u8"
      ],
      [
        "27+100",
        "https://camera.jtd.co.id/camera/share/tios/2/19/index.m3u8"
      ],
      [
        "25+540",
        "https://camera.jtd.co.id/camera/share/tios/2/80/index.m3u8"
      ],
      [
        "23+150",
        "https://camera.jtd.co.id/camera/share/tios/2/27/index.m3u8"
      ],
      [
        "GERBANG TOL CAKUNG",
        "https://camera.jtd.co.id/camera/share/tios/2/81/index.m3u8"
      ],
      [
        "24+150",
        "https://camera.jtd.co.id/camera/share/tios/2/25/index.m3u8"
      ]
    ]
  },
  {
    "slug": "belawan-medan-tanjung-morawa",
    "label": "Belawan-Medan-Tanjung Morawa",
    "cams": [
      [
        "(BELMERA) GT BDR SELAMAT 3",
        "https://jmlive.jasamarga.com/hls/24/4163678f-fd90-4012-b88b-da7e901881ef/index.m3u8"
      ],
      [
        "(BELMERA) KM 18+000 utara",
        "https://jmlive.jasamarga.com/hls/24/ac0662de-74d9-46ea-9403-b305eabadce9/index.m3u8"
      ],
      [
        "(BELMERA) KM 25+200 selatan",
        "https://jmlive.jasamarga.com/hls/24/122724a2-1d1d-45e0-8e04-743effcccb13/index.m3u8"
      ],
      [
        "(BELMERA) GT.Tanjung morawa",
        "https://jmlive.jasamarga.com/hls/24/c7f2091a-f428-41d8-a91f-305026a8dcfa/index.m3u8"
      ],
      [
        "(BELMERA) KM 31+000 selatan",
        "https://jmlive.jasamarga.com/hls/24/8042e449-6891-4900-ad22-f76fd9dfa23c/index.m3u8"
      ]
    ]
  },
  {
    "slug": "gempol-pandaan",
    "label": "Gempol-Pandaan",
    "cams": [
      [
        "(Gempol-Pandaan) KM 48+000",
        "https://jmlive.jasamarga.com/hls/22/c1277d50-7fdc-427f-b111-0b3b7c69aefe/index.m3u8"
      ],
      [
        "(Gempol-Pandaan) KM 52+000",
        "https://jmlive.jasamarga.com/hls/22/9afd878f-1244-4277-ac98-ec84d8b75aa2/index.m3u8"
      ],
      [
        "(Gempol-Pandaan) KM 56+800",
        "https://jmlive.jasamarga.com/hls/22/1a88fe36-1622-43c5-a2a1-7f3bade111ad/index.m3u8"
      ],
      [
        "(Gempol-Pandaan) KM 772+400",
        "https://jmlive.jasamarga.com/hls/22/c65741f8-8beb-447d-9765-f13dd2d8099b/index.m3u8"
      ]
    ]
  },
  {
    "slug": "medan-binjai",
    "label": "Medan - Binjai",
    "cams": [
      [
        "GT Helvetia Entrance",
        "https://ithka.my.id:2017/LiveApp/streams/gthelvetiaentrance.m3u8"
      ],
      [
        "GT SEMAYANG Entrance",
        "https://ithka.my.id:2017/LiveApp/streams/gtsemayangentrance.m3u8"
      ],
      [
        "GT SEMAYANG Exit",
        "https://ithka.my.id:2017/LiveApp/streams/gtsemayangexit.m3u8"
      ],
      [
        "GT BINJAI Entrance",
        "https://ithka.my.id:2017/LiveApp/streams/gtentrancebinjai.m3u8"
      ],
      [
        "GT BINJAI Exit",
        "https://ithka.my.id:2017/LiveApp/streams/gtexitbinjai.m3u8"
      ],
      [
        "SS BINJAI PTZ",
        "https://ithka.my.id:2017/LiveApp/streams/ptzicbinjai.m3u8"
      ],
      [
        "GT HELVETIA Exit",
        "https://ithka.my.id:2017/LiveApp/streams/gthelvetiaexit.m3u8"
      ],
      [
        "SS HELVETIA PTZ",
        "https://ithka.my.id:2017/LiveApp/streams/ichelvetia-a.m3u8"
      ],
      [
        "SS SEMAYANG PTZ",
        "https://ithka.my.id:2017/LiveApp/streams/ptzicsemayang.m3u8"
      ]
    ]
  },
  {
    "slug": "jogja-solo",
    "label": "Jogja-Solo",
    "cams": [
      [
        "JMJ GT Banyudono Entrance",
        "https://jmlive.jasamarga.com/hls/42/bef485ad-52c2-47c2-a62d-a8e2f861a040/index.m3u8"
      ],
      [
        "JMJ GT Banyudono Exit",
        "https://jmlive.jasamarga.com/hls/42/0b7b0b23-6b9a-4cc5-aaac-2ddd3a9684f3/index.m3u8"
      ],
      [
        "JMJ KM 05+800",
        "https://jmlive.jasamarga.com/hls/42/855116b2-d89b-485d-b6bb-2a9daedd116a/index.m3u8"
      ],
      [
        "JMJ KM 15+100",
        "https://jmlive.jasamarga.com/hls/42/da743ca5-98ff-4007-955f-5decb384baf3/index.m3u8"
      ],
      [
        "JMJ GT Klaten Exit",
        "https://jmlive.jasamarga.com/hls/42/ab835298-221f-4d1b-8281-184c0721a6dd/index.m3u8"
      ],
      [
        "JMJ KM 25+100",
        "https://jmlive.jasamarga.com/hls/42/828924ed-920c-4605-9ec6-cc5e5f091dd0/index.m3u8"
      ],
      [
        "JMJ Exit Prambanan",
        "https://jmlive.jasamarga.com/hls/42/9e9ed687-1551-4acd-8f6d-82ec0a6a8249/index.m3u8"
      ],
      [
        "JMJ Entrance prambanan",
        "https://jmlive.jasamarga.com/hls/42/97cd8b96-bd85-4733-b60b-4f12bcf53535/index.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-2-serpong-kunciran",
    "label": "JORR 2 (Serpong-Kunciran)",
    "cams": [
      [
        "(MTN) KM 25+500",
        "https://jmlive.jasamarga.com/hls/28/469a5833-1eb3-4912-a2eb-3309ba0fedf2/index.m3u8"
      ],
      [
        "(MTN) KM 14+000",
        "https://jmlive.jasamarga.com/hls/28/354686ad-95cb-4bac-9799-b5f1a5bde6e3/index.m3u8"
      ],
      [
        "(MTN) KM 14+200",
        "https://jmlive.jasamarga.com/hls/28/97f2ef0a-19c2-4889-b66a-887f24f57a3c/index.m3u8"
      ],
      [
        "(MTN) KM 16+200",
        "https://jmlive.jasamarga.com/hls/28/4365d428-9b13-4b75-bf3a-e9b58e28ce74/index.m3u8"
      ],
      [
        "(MTN) KM 18+200",
        "https://jmlive.jasamarga.com/hls/28/8707a0b0-38ce-49aa-b6a6-cfb5d6ef889f/index.m3u8"
      ],
      [
        "(MTN) KM 19+200",
        "https://jmlive.jasamarga.com/hls/28/2ec48c38-970f-41fd-89b3-5c320c3aed73/index.m3u8"
      ],
      [
        "(MTN) KM 22+200",
        "https://jmlive.jasamarga.com/hls/28/d0a542a9-b6b2-4d9a-8c34-a3be4fb20daa/index.m3u8"
      ],
      [
        "(MTN) KM 23+200",
        "https://jmlive.jasamarga.com/hls/28/55c73567-3200-4e5c-8367-d5e8c66c8696/index.m3u8"
      ]
    ]
  },
  {
    "slug": "ngawi-kertosono-kediri",
    "label": "Ngawi-Kertosono-Kediri",
    "cams": [
      [
        "(JNK) KM 584+000",
        "https://jmlive.jasamarga.com/hls/17/d35cc313-de1c-465d-a212-54b0be8fe255/index.m3u8"
      ],
      [
        "(JNK) KM 585+100",
        "https://jmlive.jasamarga.com/hls/17/ae65d436-6a9d-4555-a424-3158ace7ee33/index.m3u8"
      ],
      [
        "(JNK) KM 594+500",
        "https://jmlive.jasamarga.com/hls/17/776f2715-22aa-4b63-869b-39b5909ba39e/index.m3u8"
      ],
      [
        "(JNK) KM 595+500",
        "https://jmlive.jasamarga.com/hls/17/9e506403-e045-4588-a136-002832f15c2c/index.m3u8"
      ],
      [
        "(JNK) KM 601+000",
        "https://jmlive.jasamarga.com/hls/17/87666829-1d8f-4081-8d3c-764e2b89a882/index.m3u8"
      ],
      [
        "(JNK) KM 602+800",
        "https://jmlive.jasamarga.com/hls/17/527d5956-5080-45a1-9998-50c663cf86fb/index.m3u8"
      ],
      [
        "(JNK) KM 613+500",
        "https://jmlive.jasamarga.com/hls/17/ff80e236-a1fd-4a6a-ac69-934e7b60ce80/index.m3u8"
      ],
      [
        "(JNK) KM 616+600",
        "https://jmlive.jasamarga.com/hls/17/3c4bbe4e-d6c1-489f-bc51-a428ce11c490/index.m3u8"
      ]
    ]
  },
  {
    "slug": "pandaan-malang",
    "label": "Pandaan-Malang",
    "cams": [
      [
        "(Pandaan-Malang) KM 63+800",
        "https://jmlive.jasamarga.com/hls/23/a5d7c250-cf8e-4891-a4f9-8150a6104b78/index.m3u8"
      ],
      [
        "(Pandaan-Malang) KM 75+150",
        "https://jmlive.jasamarga.com/hls/23/b73f753d-3e59-422f-9d49-b97c9fdc508e/index.m3u8"
      ],
      [
        "Pandaan-Malang) KM 86+300",
        "https://jmlive.jasamarga.com/hls/23/665c702f-01b8-4ed4-9374-80d3d973d08f/index.m3u8"
      ],
      [
        "(Pandaan-Malang) KM 95+000",
        "https://jmlive.jasamarga.com/hls/23/0732bd02-518e-4eec-a25e-305745fa02a0/index.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-w1",
    "label": "JORR W1",
    "cams": [
      [
        "KM 8+430 A",
        "https://cctvjorrw1.com/JLB/KM8+430A.m3u8"
      ],
      [
        "KM 7+950 B",
        "https://cctvjorrw1.com/KM/7+950B.m3u8"
      ],
      [
        "KM 4+380 B",
        "https://cctvjorrw1.com/JLB/KM4+380B.m3u8"
      ],
      [
        "KM 3+415 B",
        "https://cctvjorrw1.com/JLB/KM3+415B.m3u8"
      ],
      [
        "KM 0+500 B",
        "https://cctvjorrw1.com/KM/0+500B.m3u8"
      ],
      [
        "KM 4+900 B",
        "https://cctvjorrw1.com/JLB/KM4+900B.m3u8"
      ],
      [
        "KM 3+415 A",
        "https://cctvjorrw1.com/JLB/KM3+415A.m3u8"
      ]
    ]
  },
  {
    "slug": "kertosono-mojokerto",
    "label": "Kertosono - Mojokerto",
    "cams": [
      [
        "Akses Tol Bandar Arah Perak",
        "https://api-cctv.margaharjaya.co.id/hls/aksesbandararahperak/stream.m3u8"
      ],
      [
        "KM 687 Gerbang Tol Jombang",
        "https://api-cctv.margaharjaya.co.id/hls/icjbgb/stream.m3u8"
      ],
      [
        "KM 678 Rest Area Karangdagangan Entrance",
        "https://api-cctv.margaharjaya.co.id/hls/kdmdepanmasuk/stream.m3u8"
      ],
      [
        "KM 706 Gerbang Tol Mojokerto Barat",
        "https://api-cctv.margaharjaya.co.id/hls/icmbrb/stream.m3u8"
      ],
      [
        "KM 673 Gerbang Tol Bandar",
        "https://api-cctv.margaharjaya.co.id/hls/icbandarb/stream.m3u8"
      ],
      [
        "Akses Tol Jombang Arah Jombang",
        "https://api-cctv.margaharjaya.co.id/hls/aksesjbgarahjomkot/stream.m3u8"
      ]
    ]
  },
  {
    "slug": "pemalang-batang",
    "label": "Pemalang-Batang",
    "cams": [
      [
        "SS Pemalang",
        "https://live.pbtr.co.id:5443/LiveApp/streams/sspmlb.m3u8"
      ],
      [
        "SS Pekalongan",
        "https://live.pbtr.co.id:5443/LiveApp/streams/sspkl.m3u8"
      ],
      [
        "KM 319",
        "https://live.pbtr.co.id:5443/LiveApp/streams/0319.m3u8"
      ],
      [
        "KM 307",
        "https://live.pbtr.co.id:5443/LiveApp/streams/0307.m3u8"
      ],
      [
        "KM 344",
        "https://live.pbtr.co.id:5443/LiveApp/streams/0344.m3u8"
      ],
      [
        "KM 338",
        "https://live.pbtr.co.id:5443/LiveApp/streams/0333.m3u8"
      ]
    ]
  },
  {
    "slug": "probolinggo-banyuwangi",
    "label": "Probolinggo - Banyuwangi",
    "cams": [
      [
        "JPB EXIT KRAKSAAN",
        "https://jmlive.jasamarga.com/hls/43/d002d9b5-2dea-4bc9-b3ac-eb1853a5c8da/index.m3u8"
      ],
      [
        "JPB ENTRANCE PAITON",
        "https://jmlive.jasamarga.com/hls/43/17676a22-76db-4e1d-b140-1e8c94bedacc/index.m3u8"
      ],
      [
        "JPB EXIT PAITON",
        "https://jmlive.jasamarga.com/hls/43/4e0f8404-f311-4b0b-871f-c3f0723716ba/index.m3u8"
      ]
    ]
  },
  {
    "slug": "surabaya-gempol",
    "label": "Surabaya-Gempol",
    "cams": [
      [
        "(Surabaya-Gempol) KM 12+400",
        "https://jmlive.jasamarga.com/hls/19/3814b2ca-0281-411b-8d3f-56607979d081/index.m3u8"
      ],
      [
        "(Surabaya-Gempol) KM 15+300",
        "https://jmlive.jasamarga.com/hls/19/42d846e5-d621-4205-be11-b1fdcee543e8/index.m3u8"
      ],
      [
        "(Surabaya-Gempol) KM 16+700 | Entrance - Exit Waru",
        "https://jmlive.jasamarga.com/hls/19/ff4abf21-083e-42bf-ab47-3edb734c2007/index.m3u8"
      ],
      [
        "(Surabaya-Gempol) KM 16+700 | Over Pass Waru 1 & R",
        "https://jmlive.jasamarga.com/hls/19/49afee45-9606-4623-9063-86f809b9e77e/index.m3u8"
      ],
      [
        "(Surabaya-Gempol) KM 16+700 | Inter Change Medaeng",
        "https://jmlive.jasamarga.com/hls/19/4a08be5e-99f4-4737-9a88-91e249436667/index.m3u8"
      ]
    ]
  },
  {
    "slug": "cinere-jagorawi",
    "label": "Cinere - jagorawi",
    "cams": [
      [
        "KM 38+300 B",
        "https://cijagolive.app-intracs.co.id:5443/LiveApp/streams/10018.m3u8"
      ],
      [
        "KM 49 B",
        "https://cijagolive.app-intracs.co.id:5443/LiveApp/streams/10048.m3u8"
      ],
      [
        "KM 36+300 B",
        "https://cijagolive.app-intracs.co.id:5443/LiveApp/streams/10037.m3u8"
      ],
      [
        "KM 40+300 B",
        "https://cijagolive.app-intracs.co.id:5443/LiveApp/streams/10023.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-2-kunciran-cengkareng",
    "label": "JORR 2 (Kunciran-Cengkareng)",
    "cams": [
      [
        "JKC KM 01+300",
        "https://jmlive.jasamarga.com/hls/33/15eebe86-d932-4b01-bf6e-e202a3cb3938/index.m3u8"
      ],
      [
        "JKC GT Benda arah Kunciran B",
        "https://jmlive.jasamarga.com/hls/33/590b65ad-1c7d-4d6a-bfad-1ea39618cb6b/index.m3u8"
      ],
      [
        "JKC GT Benda arah Kunciran A",
        "https://jmlive.jasamarga.com/hls/33/8d1e555c-3696-4da4-aa9c-b23b2679fd01/index.m3u8"
      ],
      [
        "JKC KM 07+000",
        "https://jmlive.jasamarga.com/hls/33/10fc3c97-de2c-4317-a934-b764d5453c5d/index.m3u8"
      ]
    ]
  },
  {
    "slug": "cawang-tj-priok-ancol-timur-jembatan-tigapluit",
    "label": "Cawang-Tj Priok-Ancol Timur-Jembatan Tiga/Pluit",
    "cams": [
      [
        "Interchange Pluit KM 24+800",
        "https://cctv.citramarga.com/hls/cam3-interchange-pluit/stream.m3u8"
      ],
      [
        "Interchange Priok KM 13+200",
        "https://cctv.citramarga.com/hls/cam2-interchange-priok/stream.m3u8"
      ],
      [
        "Interchange Cawang KM 00+400",
        "https://cctv.citramarga.com/hls/cam1-interchange-cawang/stream.m3u8"
      ]
    ]
  },
  {
    "slug": "depok-antasari",
    "label": "Depok-Antasari",
    "cams": [
      [
        "KM 6+100 A",
        "https://mgt.desari.co.id/2/video/stream.m3u8"
      ],
      [
        "Km 1 + 600 B",
        "https://mgt.desari.co.id/1/video/stream.m3u8"
      ],
      [
        "KM 8+600 B",
        "https://mgt.desari.co.id/3/video/stream.m3u8"
      ]
    ]
  },
  {
    "slug": "jorr-2-serpong-cinere",
    "label": "JORR 2 (Serpong-Cinere)",
    "cams": [
      [
        "CSJ KM 27+200",
        "https://jmlive.jasamarga.com/hls/32/9e201f5b-84b3-4989-8961-4dbc6ccf3e2f/index.m3u8"
      ],
      [
        "CSJ TL PAMULANG",
        "https://jmlive.jasamarga.com/hls/32/8fdfe029-9eab-4c24-965a-ab2442993538/index.m3u8"
      ],
      [
        "CSJ KM 33+000",
        "https://jmlive.jasamarga.com/hls/32/d203715a-6e09-45a2-960d-13e91f471fe0/index.m3u8"
      ]
    ]
  },
  {
    "slug": "mojokerto-surabaya",
    "label": "Mojokerto-Surabaya",
    "cams": [
      [
        "(Surabaya-Mojokerto) KM 715+500",
        "https://jmlive.jasamarga.com/hls/18/96c43a7f-4828-44cd-b0aa-d678144a4d45/index.m3u8"
      ],
      [
        "(Surabaya-Mojokerto) KM 735+400",
        "https://jmlive.jasamarga.com/hls/18/eaff9de2-cc5a-46e0-80fd-b40b7c1ed2e3/index.m3u8"
      ],
      [
        "(Surabaya-Mojokerto) KM 743+500",
        "https://jmlive.jasamarga.com/hls/18/9961b355-84af-495f-979f-5afa6e373d72/index.m3u8"
      ]
    ]
  },
  {
    "slug": "semarang-solo",
    "label": "Semarang-Solo",
    "cams": [
      [
        "(TMJ) KM 430+200",
        "https://jmlive.jasamarga.com/hls/15/e6a58edd-315e-4755-be58-ec0cdb472e66/index.m3u8"
      ],
      [
        "(TMJ) KM 437+800",
        "https://jmlive.jasamarga.com/hls/15/4f340501-ed22-4bbe-9d48-6cfdc0a0cf84/index.m3u8"
      ],
      [
        "(TMJ) KM 486+500",
        "https://jmlive.jasamarga.com/hls/15/ab7bb65f-80ba-442f-9e7f-7fed081f2402/index.m3u8"
      ]
    ]
  },
  {
    "slug": "jakarta-cikampek-ii-selatan",
    "label": "Jakarta-Cikampek II Selatan",
    "cams": [
      [
        "JJS GT.Kutanegara entrance",
        "https://jmlive.jasamarga.com/hls/40/5192f960-4463-4125-960b-eb482a34daf3/index.m3u8"
      ],
      [
        "JJS GT.Kutanegara Exit",
        "https://jmlive.jasamarga.com/hls/40/e3b28608-ab76-4374-a7d7-b577bdc6016f/index.m3u8"
      ]
    ]
  },
  {
    "slug": "simpang-susun-waru-bandara-juanda",
    "label": "Simpang Susun Waru - Bandara Juanda",
    "cams": [
      [
        "KM 0+200",
        "https://cctv.cms.co.id/stream1/stream.m3u8"
      ],
      [
        "KM 02+200",
        "https://cctv.cms.co.id/stream2/stream.m3u8"
      ]
    ]
  }
];
