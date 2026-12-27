import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import JSZip from 'jszip';
import shp from 'shpjs';
import turfArea from '@turf/area';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileArchive,
  FileDown,
  FileText,
  Layers,
  Map as MapIcon,
  Printer,
  RotateCcw,
  Satellite,
  Upload,
  XCircle,
  Youtube,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  downloadOfficialTemplateDoc,
  printOfficialTemplate,
} from '../utils/witaStatus';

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
    coordinates?: unknown;
  };

  if (candidate.type === 'FeatureCollection' && Array.isArray(candidate.features)) {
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
  const [basemap, setBasemap] = useState<'road' | 'satellite'>('road');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<PolygonCheckResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const roadLayerRef = useRef<L.TileLayer | null>(null);
  const satelliteLayerRef = useRef<L.TileLayer | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);

  // Initialize Leaflet map safely in React 19 StrictMode
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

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

    road.addTo(map);

    const officeIcon = L.divIcon({
      className: '',
      html: `<div style="width:28px;height:28px;border-radius:9999px;background:#0B3563;border:3px solid #F5B800;box-shadow:0 4px 12px rgba(7,36,69,0.35);display:flex;align-items:center;justify-content:center;"><span style="width:8px;height:8px;border-radius:9999px;background:#F5B800;"></span></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    L.marker([lat, lng], { icon: officeIcon })
      .addTo(map)
      .bindPopup(
        `<strong>${siteConfig.institution.office}</strong><br/>${siteConfig.institution.section}`,
      );

    mapRef.current = map;
    roadLayerRef.current = road;
    satelliteLayerRef.current = satellite;

    return () => {
      map.remove();
      mapRef.current = null;
      roadLayerRef.current = null;
      satelliteLayerRef.current = null;
      geoLayerRef.current = null;
    };
  }, []);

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

  const renderGeoJsonOnMap = useCallback((fc: FeatureCollection) => {
    const map = mapRef.current;
    if (!map) return;

    if (geoLayerRef.current) {
      map.removeLayer(geoLayerRef.current);
      geoLayerRef.current = null;
    }

    const layer = L.geoJSON(fc, {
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
  }, []);

  const resetChecker = useCallback(() => {
    setResult(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    const map = mapRef.current;
    if (map) {
      if (geoLayerRef.current) {
        map.removeLayer(geoLayerRef.current);
        geoLayerRef.current = null;
      }
      const { lat, lng } = siteConfig.institution.coordinates;
      map.setView([lat, lng], 13);
    }
  }, []);

  const processFile = useCallback(
    async (file: File) => {
      setErrorMsg(null);
      setIsProcessing(true);

      const lower = file.name.toLowerCase();
      const isZip = lower.endsWith('.zip');
      const isGeoJson = lower.endsWith('.geojson') || lower.endsWith('.json');

      if (!isZip && !isGeoJson) {
        setIsProcessing(false);
        setErrorMsg(
          'Format file belum didukung. Unggah file Shapefile terkompresi (.zip) atau .geojson.',
        );
        return;
      }

      const sizeOk = file.size <= siteConfig.polygon.checker.maxSizeBytes;

      if (file.size > 15 * 1024 * 1024) {
        setIsProcessing(false);
        setErrorMsg(
          `Ukuran file (${formatFileSize(file.size)}) terlalu besar untuk diproses. Batas maksimal unggah OSS-RBA adalah 2 MB.`,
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
                'File .shp tidak ditemukan di dalam arsip ZIP. Pastikan 5 file komponen SHP dikompresi langsung ke format .zip.',
            });
            setIsProcessing(false);
            return;
          }

          const parsed = await shp(buffer);
          const fc = normalizeToFeatureCollection(parsed);
          if (!fc || fc.features.length === 0) {
            setErrorMsg(
              'Arsip ZIP berhasil dibaca, tetapi tidak ditemukan geometri poligon yang valid di dalamnya.',
            );
            setIsProcessing(false);
            return;
          }

          if (!hasValidWgs84Bounds(fc)) {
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
                'Sistem koordinat tidak dapat diproyeksikan ke peta. Pastikan file .prj disertakan dan menggunakan WGS 84 (EPSG:4326) atau proyeksi UTM resmi yang dikenali.',
            });
            setIsProcessing(false);
            return;
          }

          const areaSqm = turfArea(fc);
          renderGeoJsonOnMap(fc);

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
              ? 'Sebagian dari 5 komponen wajib SHP belum lengkap. Lengkapi seluruh komponen (.shp, .shx, .dbf, .prj, .cpg) sesuai panduan resmi sebelum unggah ke OSS.'
              : !sizeOk
                ? 'Ukuran file melebihi batas 2 MB. Sederhanakan vertex poligon atau pisahkan lampiran agar di bawah 2 MB.'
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
          renderGeoJsonOnMap(fc);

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
              ? 'Ukuran file melebihi 2 MB. Untuk unggah resmi OSS-RBA, ekspor ke paket .zip Shapefile (5 komponen) di bawah 2 MB.'
              : 'Pratinjau GeoJSON berhasil. Catatan: untuk unggah resmi di OSS-RBA, pastikan mengekspor ke format .zip Shapefile (5 komponen: .shp, .shx, .dbf, .prj, .cpg).',
          });
        }
      } catch {
        setErrorMsg(
          'Gagal membaca file poligon. Pastikan file tidak rusak, tidak diproteksi kata sandi, dan mengikuti panduan ekspor SHP.',
        );
      } finally {
        setIsProcessing(false);
      }
    },
    [renderGeoJsonOnMap],
  );

  const loadSamplePolygon = useCallback(() => {
    setErrorMsg(null);
    const areaSqm = turfArea(SAMPLE_BANJARMASIN_GEOJSON);
    renderGeoJsonOnMap(SAMPLE_BANJARMASIN_GEOJSON);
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
        'Ini adalah poligon simulasi di sekitar Jl. Pramuka Banjarmasin untuk menguji tampilan peta & kalkulator luas. Unggah file .zip SHP asli Anda untuk memverifikasi kelengkapan 5 komponen.',
    });
  }, [renderGeoJsonOnMap]);

  return (
    <section
      id="poligon"
      className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-20"
    >
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
          {siteConfig.polygon.heading}
        </h2>
        <p className="mt-3 max-w-[65ch] text-base text-[#475569]">
          {siteConfig.polygon.description}
        </p>
      </div>

      {/* Top Row: Official Video Tutorial + BHUMI & PDF Guide */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* YouTube Video Embed Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-ambient sm:p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                {siteConfig.polygon.videoCard.title}
              </h3>
              <a
                href={siteConfig.links.youtubePolygonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0B3563] hover:underline"
              >
                <Youtube className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <span>{siteConfig.polygon.videoCard.openYoutubeLabel}</span>
              </a>
            </div>
            <p className="mt-1.5 text-sm text-[#475569]">
              {siteConfig.polygon.videoCard.description}
            </p>
          </div>

          <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl bg-[#0F172A]">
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

        {/* Right Stack: BHUMI Card + Written PDF Guide Card (side-by-side icons, no stacked icon tiles) */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#0B3563] bg-[#0B3563] p-6 text-white shadow-ambient">
            <div>
              <div className="flex items-start gap-3">
                <Compass
                  className="mt-1 h-5 w-5 shrink-0 text-[#F5B800]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-white">
                  {siteConfig.polygon.bhumiCard.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#DCE8F7]">
                {siteConfig.polygon.bhumiCard.description}
              </p>
            </div>
            <a
              href={siteConfig.links.bhumi}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-5 text-sm font-bold text-[#072445] transition-colors hover:bg-[#FFCA2C]"
            >
              <span>{siteConfig.polygon.bhumiCard.buttonLabel}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-ambient">
            <div>
              <div className="flex items-start gap-3">
                <FileText
                  className="mt-1 h-5 w-5 shrink-0 text-[#0B3563]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {siteConfig.polygon.pdfGuideCard.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {siteConfig.polygon.pdfGuideCard.description}
              </p>
            </div>
            <a
              href={siteConfig.links.polygonPdfGuide}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#0B3563] bg-white px-5 text-sm font-bold text-[#0B3563] transition-colors hover:bg-[#EDF3FA]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.polygon.pdfGuideCard.buttonLabel}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Featured Interactive Workbench: Mini Pre-Check Poligon (100% Client-Side, flush split zones) */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-ambient">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] p-5 sm:p-7 md:flex-row md:items-center">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B3563] text-[#F5B800]">
              <FileArchive className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {siteConfig.polygon.checker.title}
              </h3>
              <p className="mt-1 max-w-[66ch] text-sm text-[#475569]">
                {siteConfig.polygon.checker.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadSamplePolygon}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#0B3563] transition-colors hover:bg-[#EDF3FA]"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.polygon.checker.sampleButtonLabel}</span>
            </button>
            {result && (
              <button
                type="button"
                onClick={resetChecker}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.polygon.checker.resetButtonLabel}</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left: Dropzone & Validation Results */}
          <div className="flex flex-col divide-y divide-[#E2E8F0] bg-[#F8FAFC] lg:col-span-5">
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
              className={`relative flex flex-col items-center justify-center p-6 text-center transition-colors ${
                isDragging ? 'bg-[#EDF3FA]' : 'bg-[#F8FAFC]'
              }`}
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
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0B3563] shadow-sm">
                <Upload className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                {isProcessing
                  ? 'Memeriksa isi poligon...'
                  : siteConfig.polygon.checker.dropzonePrompt}
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                {siteConfig.polygon.checker.dropzoneHint}
              </p>
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0B3563] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#072445] disabled:opacity-60"
              >
                Pilih File .ZIP / .GeoJSON
              </button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-3 bg-[#FEF2F2] p-5 text-sm text-[#991B1B]"
              >
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>{errorMsg}</p>
              </div>
            )}

            {result ? (
              <div className="space-y-4 bg-white p-5 sm:p-6">
                <div>
                  <p className="truncate text-sm font-bold text-[#0F172A]">
                    {result.fileName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    Tipe: {result.fileType === 'zip' ? 'Shapefile (.zip)' : 'GeoJSON'} ·{' '}
                    {result.featureCount} fitur poligon
                  </p>
                </div>

                {/* Check 1: File size <= 2 MB */}
                <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-sm">
                  <span className="font-medium text-[#334155]">
                    Ukuran File (Maks. 2 MB)
                  </span>
                  <span
                    className={`tabular-nums inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      result.sizeOk
                        ? 'bg-[#DCFCE7] text-[#166534]'
                        : 'bg-[#FEE2E2] text-[#991B1B]'
                    }`}
                  >
                    {result.sizeOk ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {formatFileSize(result.fileSizeBytes)}
                  </span>
                </div>

                {/* Check 2: 5 SHP Components inside ZIP */}
                {result.components && (
                  <div className="border-t border-[#E2E8F0] pt-3">
                    <p className="text-xs font-semibold text-[#334155]">
                      Kelengkapan 5 Komponen Wajib SHP:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {result.components.map((comp) => (
                        <span
                          key={comp.ext}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                            comp.found
                              ? 'bg-[#DCFCE7] text-[#166534]'
                              : 'bg-[#FEE2E2] text-[#991B1B]'
                          }`}
                        >
                          {comp.found ? (
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <XCircle className="h-3 w-3" aria-hidden="true" />
                          )}
                          {comp.ext}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Check 3: Calculated Area */}
                <div className="grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-3">
                  <div>
                    <span className="block text-xs text-[#475569]">
                      Estimasi Luas (m²)
                    </span>
                    <span className="tabular-nums font-display text-lg font-extrabold text-[#0B3563]">
                      {result.areaSqm > 0 ? `${NUM_M2.format(result.areaSqm)} m²` : '—'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#475569]">
                      Estimasi Luas (Hektare)
                    </span>
                    <span className="tabular-nums font-display text-lg font-extrabold text-[#0B3563]">
                      {result.areaSqm > 0 ? `${NUM_HA.format(result.areaHa)} Ha` : '—'}
                    </span>
                  </div>
                </div>

                {result.warning && (
                  <p className="flex items-start gap-2 border-t border-[#FDE68A] pt-3 text-xs leading-relaxed text-[#78350F]">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <span>{result.warning}</span>
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-white p-5 text-xs leading-relaxed text-[#475569] sm:p-6">
                <p className="font-semibold text-[#0F172A]">
                  Yang diperiksa otomatis oleh fitur ini:
                </p>
                <ul className="mt-2 space-y-1.5">
                  <li>• Batas ukuran file maksimal 2 MB</li>
                  <li>
                    • Kelengkapan 5 komponen SHP di dalam ZIP (
                    <code className="font-mono text-[#0B3563]">
                      .shp, .shx, .dbf, .prj, .cpg
                    </code>
                    )
                  </li>
                  <li>• Visualisasi letak poligon pada peta Banjarmasin (Jalan & Satelit)</li>
                  <li>• Kalkulasi otomatis estimasi luas dalam m² dan Hektare</li>
                </ul>
              </div>
            )}
          </div>

          {/* Right: Interactive Leaflet Map */}
          <div className="flex flex-col p-5 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#475569]">
                Peta Pratinjau Poligon — Pusat: Kota Banjarmasin (
                <span className="tabular-nums">
                  {siteConfig.institution.coordinates.label}
                </span>
                )
              </p>
              <div
                role="group"
                aria-label="Pilih tampilan peta"
                className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1"
              >
                <button
                  type="button"
                  aria-pressed={basemap === 'road'}
                  onClick={() => setBasemap('road')}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    basemap === 'road'
                      ? 'bg-[#0B3563] text-white'
                      : 'text-[#334155] hover:text-[#0B3563]'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Peta Jalan</span>
                </button>
                <button
                  type="button"
                  aria-pressed={basemap === 'satellite'}
                  onClick={() => setBasemap('satellite')}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    basemap === 'satellite'
                      ? 'bg-[#0B3563] text-white'
                      : 'text-[#334155] hover:text-[#0B3563]'
                  }`}
                >
                  <Satellite className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Satelit</span>
                </button>
              </div>
            </div>

            <div
              ref={mapContainerRef}
              aria-label="Peta interaktif pratinjau poligon Kota Banjarmasin"
              className="h-[360px] w-full overflow-hidden rounded-xl bg-[#E2E8F0] sm:h-[420px]"
            />
          </div>
        </div>
      </div>

      {/* Downloads Center */}
      <div className="mt-10">
        <h3 className="font-display text-xl font-extrabold text-[#0B3563]">
          {siteConfig.polygon.downloadsHeading}
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {siteConfig.polygon.downloads.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-ambient"
            >
              <div>
                <p className="text-xs font-semibold text-[#0B3563]">
                  {item.reference}
                </p>
                <h4 className="mt-1.5 font-display text-base font-bold text-[#0F172A]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                {item.mode === 'external' && item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#072445]"
                  >
                    <Download className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
                    <span>Unduh Formulir Resmi</span>
                  </a>
                ) : item.templateKey ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => printOfficialTemplate(item.templateKey!)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0B3563] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#072445]"
                    >
                      <Printer className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
                      <span>Cetak / PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadOfficialTemplateDoc(item.templateKey!)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#0B3563] transition-colors hover:bg-[#EDF3FA]"
                    >
                      <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Unduh (.doc)</span>
                    </button>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
