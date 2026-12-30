import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import L from 'leaflet';
import JSZip from 'jszip';
import shp from 'shpjs';
import turfArea from '@turf/area';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Info,
  Layers,
  Map as MapIcon,
  RotateCcw,
  Satellite,
  Upload,
  XCircle,
  Youtube,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface ComponentPresence {
  ext: string;
  found: boolean;
}

interface PolygonCheckResult {
  fileName: string;
  fileType: 'zip' | 'geojson';
  fileSizeBytes: number;
  sizeOk: boolean;
  components?: ComponentPresence[];
  allComponentsOk: boolean;
  featureCount: number;
  areaSqm: number;
  areaHa: number;
  warning?: string;
}

const SAMPLE_BANJARMASIN_GEOJSON: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        nama: 'Contoh Bidang Tanah — Kawasan Pramuka Banjarmasin',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [114.6276, -3.3364],
            [114.6288, -3.3364],
            [114.6288, -3.3374],
            [114.6276, -3.3374],
            [114.6276, -3.3364],
          ],
        ],
      },
    },
  ],
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const NUM_M2 = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

const NUM_HA = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});

function normalizeToFeatureCollection(raw: unknown): FeatureCollection | null {
  if (!raw || typeof raw !== 'object') return null;

  if (Array.isArray(raw)) {
    const features: Feature[] = [];
    for (const item of raw) {
      const fc = normalizeToFeatureCollection(item);
      if (fc) features.push(...fc.features);
    }
    return features.length > 0 ? { type: 'FeatureCollection', features } : null;
  }

  const candidate = raw as {
    type?: string;
    features?: Feature[];
    geometry?: Geometry;
  };

  if (
    candidate.type === 'FeatureCollection' &&
    Array.isArray(candidate.features)
  ) {
    return candidate as FeatureCollection;
  }
  if (candidate.type === 'Feature' && candidate.geometry) {
    return { type: 'FeatureCollection', features: [candidate as Feature] };
  }
  if (
    candidate.type &&
    ['Polygon', 'MultiPolygon', 'Point', 'LineString', 'MultiLineString'].includes(
      candidate.type,
    )
  ) {
    return {
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', properties: {}, geometry: candidate as Geometry },
      ],
    };
  }
  return null;
}

function hasValidWgs84Bounds(fc: FeatureCollection): boolean {
  let checked = false;
  const checkCoord = (coord: unknown): boolean => {
    if (
      Array.isArray(coord) &&
      coord.length >= 2 &&
      typeof coord[0] === 'number' &&
      typeof coord[1] === 'number'
    ) {
      checked = true;
      return (
        Math.abs(coord[0]) <= 180 &&
        Math.abs(coord[1]) <= 90 &&
        !Number.isNaN(coord[0]) &&
        !Number.isNaN(coord[1])
      );
    }
    if (Array.isArray(coord)) {
      return coord.every(checkCoord);
    }
    return true;
  };

  for (const feat of fc.features) {
    if (!feat.geometry) continue;
    if ('coordinates' in feat.geometry) {
      if (!checkCoord(feat.geometry.coordinates)) return false;
    }
  }
  return checked;
}

export function PolygonSection() {
  const [activeTab, setActiveTab] = useState<'panduan' | 'cek'>('panduan');
  const [basemap, setBasemap] = useState<'road' | 'satellite'>('road');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<PolygonCheckResult | null>(null);
  const [activeGeoJson, setActiveGeoJson] = useState<FeatureCollection | null>(
    null,
  );

  const tabPillId = useId();
  const reduceMotion = useReducedMotion() ?? false;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const roadLayerRef = useRef<L.TileLayer | null>(null);
  const satelliteLayerRef = useRef<L.TileLayer | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);

  const showMap = activeTab === 'cek' && result !== null;

  // Mount Leaflet map ONLY after user uploads a file or clicks sample polygon
  useEffect(() => {
    if (!showMap) return;
    const container = mapContainerRef.current;
    if (!container) return;

    const { lat, lng } = siteConfig.institution.coordinates;
    const map = L.map(container, {
      center: [lat, lng],
      zoom: 13,
      scrollWheelZoom: false,
    });

    const road = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      },
    );

    const satellite = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri',
      },
    );

    if (basemap === 'road') {
      road.addTo(map);
    } else {
      satellite.addTo(map);
    }

    const officeIcon = L.divIcon({
      className: '',
      html: `<div style="width:26px;height:26px;border-radius:9999px;background:#0B3563;border:3px solid #F5B800;box-shadow:0 4px 12px rgba(7,26,48,0.3);display:flex;align-items:center;justify-content:center;"><span style="width:7px;height:7px;border-radius:9999px;background:#F5B800;"></span></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
    });

    L.marker([lat, lng], { icon: officeIcon })
      .addTo(map)
      .bindPopup(
        `<strong>${siteConfig.institution.office}</strong><br/>${siteConfig.institution.section}`,
      );

    mapRef.current = map;
    roadLayerRef.current = road;
    satelliteLayerRef.current = satellite;

    const rafId = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      map.remove();
      mapRef.current = null;
      roadLayerRef.current = null;
      satelliteLayerRef.current = null;
      geoLayerRef.current = null;
    };
  }, [showMap]);

  // Switch basemap cleanly
  useEffect(() => {
    const map = mapRef.current;
    const road = roadLayerRef.current;
    const satellite = satelliteLayerRef.current;
    if (!map || !road || !satellite) return;

    if (basemap === 'road') {
      if (map.hasLayer(satellite)) map.removeLayer(satellite);
      if (!map.hasLayer(road)) road.addTo(map);
    } else {
      if (map.hasLayer(road)) map.removeLayer(road);
      if (!map.hasLayer(satellite)) satellite.addTo(map);
    }
  }, [basemap]);

  // Render active GeoJSON polygon whenever map is mounted and data changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !showMap) return;

    if (geoLayerRef.current) {
      map.removeLayer(geoLayerRef.current);
      geoLayerRef.current = null;
    }

    if (!activeGeoJson) return;

    const layer = L.geoJSON(activeGeoJson, {
      style: {
        color: '#0B3563',
        weight: 2.5,
        fillColor: '#F5B800',
        fillOpacity: 0.34,
      },
    }).addTo(map);

    geoLayerRef.current = layer;
    const bounds = layer.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 17 });
    }
  }, [activeGeoJson, showMap]);

  const resetChecker = useCallback(() => {
    setResult(null);
    setActiveGeoJson(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const processFile = useCallback(async (file: File) => {
    setErrorMsg(null);
    setIsProcessing(true);

    const lower = file.name.toLowerCase();
    const isZip = lower.endsWith('.zip');
    const isGeoJson = lower.endsWith('.geojson') || lower.endsWith('.json');

    if (!isZip && !isGeoJson) {
      setIsProcessing(false);
      setErrorMsg(
        'Format belum didukung. Unggah file Shapefile (.zip) atau .geojson.',
      );
      return;
    }

    const sizeOk = file.size <= siteConfig.polygon.checker.maxSizeBytes;

    if (file.size > 15 * 1024 * 1024) {
      setIsProcessing(false);
      setErrorMsg(
        `Ukuran file (${formatFileSize(file.size)}) terlalu besar. Batas maksimal unggah OSS-RBA adalah 2 MB.`,
      );
      return;
    }

    try {
      if (isZip) {
        const buffer = await file.arrayBuffer();
        const zip = await JSZip.loadAsync(buffer);
        const foundExts = new Set<string>();

        zip.forEach((relativePath, entry) => {
          if (entry.dir) return;
          if (relativePath.startsWith('__MACOSX/')) return;
          const dotIndex = relativePath.lastIndexOf('.');
          if (dotIndex !== -1) {
            foundExts.add(relativePath.slice(dotIndex).toLowerCase());
          }
        });

        const components: ComponentPresence[] =
          siteConfig.polygon.checker.requiredExtensions.map((ext) => ({
            ext,
            found: foundExts.has(ext),
          }));
        const allComponentsOk = components.every((c) => c.found);
        const hasShp = foundExts.has('.shp');

        if (!hasShp) {
          setActiveGeoJson(null);
          setResult({
            fileName: file.name,
            fileType: 'zip',
            fileSizeBytes: file.size,
            sizeOk,
            components,
            allComponentsOk: false,
            featureCount: 0,
            areaSqm: 0,
            areaHa: 0,
            warning:
              'File .shp tidak ditemukan di dalam arsip ZIP. Pastikan 5 komponen SHP dikompresi langsung ke format .zip.',
          });
          setIsProcessing(false);
          return;
        }

        const parsed = await shp(buffer);
        const fc = normalizeToFeatureCollection(parsed);
        if (!fc || fc.features.length === 0) {
          setErrorMsg(
            'Arsip ZIP terbaca, tetapi tidak ditemukan geometri poligon yang valid di dalamnya.',
          );
          setIsProcessing(false);
          return;
        }

        if (!hasValidWgs84Bounds(fc)) {
          setActiveGeoJson(null);
          setResult({
            fileName: file.name,
            fileType: 'zip',
            fileSizeBytes: file.size,
            sizeOk,
            components,
            allComponentsOk,
            featureCount: fc.features.length,
            areaSqm: 0,
            areaHa: 0,
            warning:
              'Sistem koordinat tidak dapat diproyeksikan. Pastikan file .prj disertakan dan menggunakan WGS 84 (EPSG:4326) atau proyeksi resmi.',
          });
          setIsProcessing(false);
          return;
        }

        const areaSqm = turfArea(fc);
        setActiveGeoJson(fc);
        setResult({
          fileName: file.name,
          fileType: 'zip',
          fileSizeBytes: file.size,
          sizeOk,
          components,
          allComponentsOk,
          featureCount: fc.features.length,
          areaSqm,
          areaHa: areaSqm / 10_000,
          warning: !allComponentsOk
            ? 'Sebagian dari 5 komponen wajib SHP belum lengkap. Lengkapi .shp, .shx, .dbf, .prj, dan .cpg sebelum unggah ke OSS.'
            : !sizeOk
              ? 'Ukuran file melebihi batas 2 MB. Sederhanakan poligon agar di bawah 2 MB.'
              : undefined,
        });
      } else {
        const text = await file.text();
        const json = JSON.parse(text);
        const fc = normalizeToFeatureCollection(json);
        if (!fc || fc.features.length === 0) {
          setErrorMsg(
            'Struktur file GeoJSON tidak valid atau tidak memuat fitur poligon.',
          );
          setIsProcessing(false);
          return;
        }

        if (!hasValidWgs84Bounds(fc)) {
          setErrorMsg(
            'Koordinat GeoJSON berada di luar rentang geografis WGS 84 (EPSG:4326).',
          );
          setIsProcessing(false);
          return;
        }

        const areaSqm = turfArea(fc);
        setActiveGeoJson(fc);
        setResult({
          fileName: file.name,
          fileType: 'geojson',
          fileSizeBytes: file.size,
          sizeOk,
          allComponentsOk: true,
          featureCount: fc.features.length,
          areaSqm,
          areaHa: areaSqm / 10_000,
          warning: !sizeOk
            ? 'Ukuran melebihi 2 MB. Untuk unggah OSS-RBA, ekspor ke paket .zip Shapefile (5 komponen) di bawah 2 MB.'
            : 'Pratinjau GeoJSON berhasil. Untuk unggah resmi di OSS-RBA, pastikan mengekspor ke .zip Shapefile (5 komponen).',
        });
      }
    } catch {
      setErrorMsg(
        'Gagal membaca file poligon. Pastikan file tidak rusak dan mengikuti panduan ekspor SHP.',
      );
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const loadSamplePolygon = useCallback(() => {
    setErrorMsg(null);
    const areaSqm = turfArea(SAMPLE_BANJARMASIN_GEOJSON);
    setActiveGeoJson(SAMPLE_BANJARMASIN_GEOJSON);
    setResult({
      fileName: 'contoh-bidang-pramuka-banjarmasin.geojson',
      fileType: 'geojson',
      fileSizeBytes: 512,
      sizeOk: true,
      allComponentsOk: true,
      featureCount: 1,
      areaSqm,
      areaHa: areaSqm / 10_000,
      warning:
        'Ini adalah poligon contoh di sekitar Jl. Pramuka Banjarmasin. Unggah file .zip SHP asli Anda untuk memverifikasi kelengkapan 5 komponen.',
    });
  }, []);

  return (
    <section id="poligon" className="no-print bg-[#EEF2F6] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
              {siteConfig.polygon.heading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#334155] sm:text-base">
              {siteConfig.polygon.description}
            </p>
          </div>

          {/* 2 Clean Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Menu Panduan dan Cek Poligon"
            className="inline-grid w-full grid-cols-2 gap-1 rounded-full border border-[#DCE3EC] bg-white p-1 sm:w-auto"
          >
            {siteConfig.polygon.tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`polygon-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`polygon-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative isolate min-h-[44px] rounded-full px-4 text-xs font-extrabold transition-colors duration-150 sm:px-5 sm:text-sm ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#334155] hover:text-[#0B3563]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`polygon-tab-${tabPillId}`}
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 430, damping: 34 }
                      }
                      className="absolute inset-0 -z-10 rounded-full bg-[#0B3563]"
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Parcel Geometry Rule (Juknis PTP 2025: 1 contiguous polygon in Kota Banjarmasin) */}
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#DCE3EC] bg-white px-4 py-3 text-xs leading-relaxed text-[#1E293B] sm:text-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]"
            aria-hidden="true"
          />
          <p className="max-w-[70ch] font-medium">
            {siteConfig.polygon.parcelRule}
          </p>
        </div>

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          {activeTab === 'panduan' ? (
            <motion.div
              key="panduan"
              id="polygon-panel-panduan"
              role="tabpanel"
              aria-labelledby="polygon-tab-panduan"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12"
            >
              {/* Video Tutorial */}
              <div className="rounded-3xl border border-[#DCE3EC] bg-white p-5 shadow-sheet sm:p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-extrabold text-[#0F172A]">
                    {siteConfig.polygon.videoCard.title}
                  </h3>
                  <a
                    href={siteConfig.links.youtubePolygonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#0B3563] hover:underline"
                  >
                    <Youtube
                      className="h-4 w-4 text-[#DC2626]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.polygon.videoCard.openYoutubeLabel}</span>
                  </a>
                </div>
                <p className="mt-1 text-sm text-[#475569]">
                  {siteConfig.polygon.videoCard.description}
                </p>

                <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-[#071A30]">
                  <iframe
                    src={`https://www.youtube.com/embed/${siteConfig.links.youtubePolygonId}`}
                    title={siteConfig.polygon.videoCard.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>

              {/* BHUMI + PDF Guide in one clean divided white panel */}
              <div className="flex flex-col divide-y divide-[#E2E8F0] overflow-hidden rounded-3xl border border-[#DCE3EC] bg-white shadow-sheet lg:col-span-5">
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0B3563]">
                      {siteConfig.polygon.bhumiCard.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {siteConfig.polygon.bhumiCard.description}
                    </p>
                  </div>
                  <a
                    href={siteConfig.links.bhumi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#08274B]"
                  >
                    <span>{siteConfig.polygon.bhumiCard.buttonLabel}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0B3563]">
                      {siteConfig.polygon.pdfGuideCard.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {siteConfig.polygon.pdfGuideCard.description}
                    </p>
                  </div>
                  <a
                    href={siteConfig.links.polygonPdfGuide}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F8F7F4] px-5 text-sm font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{siteConfig.polygon.pdfGuideCard.buttonLabel}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="cek"
              id="polygon-panel-cek"
              role="tabpanel"
              aria-labelledby="polygon-tab-cek"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 overflow-hidden rounded-3xl border border-[#DCE3EC] bg-white shadow-sheet"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".zip,.geojson,.json"
                aria-label="Pilih file poligon ZIP atau GeoJSON"
                onChange={(e) => {
                  const selected = e.target.files?.[0];
                  if (selected) void processFile(selected);
                }}
                className="sr-only"
              />

              {!result ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const dropped = e.dataTransfer.files?.[0];
                    if (dropped) void processFile(dropped);
                  }}
                  className={`flex flex-col items-center justify-center px-5 py-12 text-center transition-colors sm:px-10 sm:py-14 ${
                    isDragging ? 'bg-[#EEF2F6]' : 'bg-white'
                  }`}
                >
                  <div className="inline-flex items-center gap-2.5 text-[#0B3563]">
                    <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-lg font-extrabold text-[#0B3563]">
                      {isProcessing
                        ? 'Memeriksa file poligon...'
                        : siteConfig.polygon.checker.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[54ch] text-sm text-[#334155]">
                    {siteConfig.polygon.checker.dropzonePrompt}.{' '}
                    {siteConfig.polygon.checker.subtitle}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">
                    {siteConfig.polygon.checker.dropzoneHint}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0B3563] px-6 text-sm font-bold text-white transition-colors hover:bg-[#08274B] disabled:opacity-60"
                    >
                      <Upload className="h-4 w-4" aria-hidden="true" />
                      <span>Pilih File .ZIP / .GeoJSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={loadSamplePolygon}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F8F7F4] px-6 text-sm font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
                    >
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {siteConfig.polygon.checker.sampleButtonLabel}
                      </span>
                    </button>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FEF2F2] px-4 py-2 text-sm font-semibold text-[#991B1B]"
                    >
                      <XCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                  <div className="flex flex-col justify-between bg-[#F8F7F4] p-5 sm:p-6 lg:col-span-5">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-extrabold text-[#0F172A]">
                            {result.fileName}
                          </p>
                          <p className="mt-0.5 text-xs text-[#475569]">
                            {result.fileType === 'zip'
                              ? 'Shapefile (.zip)'
                              : 'GeoJSON'}{' '}
                            · {result.featureCount} fitur poligon
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={resetChecker}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full border border-[#CBD5E1] bg-white px-3 text-xs font-bold text-[#334155] hover:border-[#0B3563] hover:text-[#0B3563]"
                        >
                          <RotateCcw
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>
                            {siteConfig.polygon.checker.resetButtonLabel}
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5 text-sm">
                        <span className="text-[#475569]">
                          Ukuran (Maks. 2 MB)
                        </span>
                        <span
                          className={`tabular-nums inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            result.sizeOk
                              ? 'bg-[#DCFCE7] text-[#166534]'
                              : 'bg-[#FEE2E2] text-[#991B1B]'
                          }`}
                        >
                          {result.sizeOk ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                          {formatFileSize(result.fileSizeBytes)}
                        </span>
                      </div>

                      {result.components && (
                        <div className="border-t border-[#E2E8F0] pt-3.5">
                          <p className="text-xs font-bold text-[#334155]">
                            Kelengkapan 5 Komponen SHP:
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {result.components.map((comp) => (
                              <span
                                key={comp.ext}
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                                  comp.found
                                    ? 'bg-[#DCFCE7] text-[#166534]'
                                    : 'bg-[#FEE2E2] text-[#991B1B]'
                                }`}
                              >
                                {comp.found ? (
                                  <CheckCircle2
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <XCircle
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                )}
                                {comp.ext}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-3.5">
                        <div>
                          <span className="block text-xs text-[#475569]">
                            Estimasi Luas (m²)
                          </span>
                          <span className="tabular-nums font-display text-lg font-extrabold text-[#0B3563]">
                            {result.areaSqm > 0
                              ? `${NUM_M2.format(result.areaSqm)} m²`
                              : '—'}
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs text-[#475569]">
                            Estimasi Luas (Ha)
                          </span>
                          <span className="tabular-nums font-display text-lg font-extrabold text-[#0B3563]">
                            {result.areaSqm > 0
                              ? `${NUM_HA.format(result.areaHa)} Ha`
                              : '—'}
                          </span>
                        </div>
                      </div>

                      {result.warning && (
                        <p className="flex items-start gap-2 border-t border-[#E2E8F0] pt-3.5 text-xs leading-relaxed text-[#334155]">
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]"
                            aria-hidden="true"
                          />
                          <span>{result.warning}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#0B3563] hover:border-[#0B3563]"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Unggah File Lain</span>
                    </button>
                  </div>

                  <div className="flex flex-col p-5 sm:p-6 lg:col-span-7">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#475569]">
                        Peta Kota Banjarmasin (
                        <span className="tabular-nums font-mono">
                          {siteConfig.institution.coordinates.label}
                        </span>
                        )
                      </p>
                      <div
                        role="group"
                        aria-label="Pilih tampilan peta"
                        className="inline-flex rounded-full border border-[#DCE3EC] bg-[#F8F7F4] p-0.5"
                      >
                        <button
                          type="button"
                          aria-pressed={basemap === 'road'}
                          onClick={() => setBasemap('road')}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-colors ${
                            basemap === 'road'
                              ? 'bg-[#0B3563] text-white'
                              : 'text-[#475569] hover:text-[#0B3563]'
                          }`}
                        >
                          <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Peta Jalan</span>
                        </button>
                        <button
                          type="button"
                          aria-pressed={basemap === 'satellite'}
                          onClick={() => setBasemap('satellite')}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-colors ${
                            basemap === 'satellite'
                              ? 'bg-[#0B3563] text-white'
                              : 'text-[#475569] hover:text-[#0B3563]'
                          }`}
                        >
                          <Satellite
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Satelit</span>
                        </button>
                      </div>
                    </div>

                    <div
                      ref={mapContainerRef}
                      aria-label="Peta interaktif pratinjau poligon Kota Banjarmasin"
                      className="h-[340px] w-full overflow-hidden rounded-2xl bg-[#DCE3EC] sm:h-[380px]"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pusat Unduhan Formulir Resmi — 2 Crisp Rows (Revisi B & C) */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#DCE3EC] bg-white shadow-sheet">
          <div className="border-b border-[#E2E8F0] px-5 py-4 sm:px-6">
            <h3 className="font-display text-base font-extrabold text-[#0B3563] sm:text-lg">
              {siteConfig.polygon.downloadsHeading}
            </h3>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {siteConfig.polygon.downloads.map((item) => {
              const isLocalDocx = item.mode === 'local-file';
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-[15px] font-extrabold text-[#0F172A]">
                        {item.title}
                      </h4>
                      <span className="rounded-full bg-[#EEF2F6] px-2.5 py-0.5 text-xs font-bold text-[#0B3563]">
                        {item.formatBadge}
                      </span>
                    </div>
                    <p className="mt-1 max-w-[66ch] text-sm text-[#475569]">
                      {item.plainSummary}{' '}
                      <span className="text-xs font-semibold text-[#475569]">
                        ({item.reference})
                      </span>
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isLocalDocx ? (
                      <a
                        href={item.href}
                        download={item.downloadName}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#08274B] sm:w-auto"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{item.buttonLabel}</span>
                      </a>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#0B3563] bg-white px-5 text-sm font-bold text-[#0B3563] transition-colors hover:bg-[#0B3563] hover:text-white sm:w-auto"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{item.buttonLabel}</span>
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact 3-Pill Bar: Arti Simbologi Baku Peta Hasil PTP */}
        <div className="mt-6 rounded-3xl border border-[#DCE3EC] bg-white p-5 shadow-sheet sm:p-6">
          <h3 className="font-display text-sm font-extrabold text-[#0B3563] sm:text-base">
            {siteConfig.simbologi.heading}
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 md:divide-x md:divide-[#E2E8F0]">
            {siteConfig.simbologi.items.map((item, idx) => (
              <div
                key={item.id}
                className={idx > 0 ? 'md:pl-5' : ''}
              >
                <span
                  style={{
                    backgroundColor: item.pillBg,
                    borderColor: item.pillBorder,
                    color: item.pillText,
                  }}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.hex }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                  {item.colorName}: {item.status}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {item.shortMeaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
