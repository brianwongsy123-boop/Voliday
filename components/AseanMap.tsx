import { MAP_HEIGHT, MAP_PROJECTION, MAP_SHAPES, MAP_WIDTH } from "@/content/generated/asean-map";
import { communities, COUNTRIES, programmesForCommunity } from "@/lib/content";
import { MapMarkers, type MarkerData } from "./MapMarkers";

function project(lat: number, lng: number) {
  const { scale, tx, ty } = MAP_PROJECTION;
  const λ = (lng * Math.PI) / 180;
  const φ = (lat * Math.PI) / 180;
  return { x: scale * λ + tx, y: -scale * Math.log(Math.tan(Math.PI / 4 + φ / 2)) + ty };
}

/**
 * Static SVG map of Southeast Asia (Natural Earth, public domain) rendered on the server,
 * with an interactive marker layer on top. No map library or tile server needed.
 */
export function AseanMap() {
  const markers: MarkerData[] = communities.map((c) => {
    const { x, y } = project(c.lat, c.lng);
    return { slug: c.slug, name: c.name, country: COUNTRIES[c.country], region: c.region, focus: c.focus, sdgs: c.sdgs, programmes: programmesForCommunity(c.slug).length, x: (x / MAP_WIDTH) * 100, y: (y / MAP_HEIGHT) * 100 };
  });
  const sg = project(1.35, 103.82);

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-[#e8eef0] ring-1 ring-sand-300">
      <div className="relative" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
        <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className="absolute inset-0 h-full w-full" role="img" aria-labelledby="map-title map-desc">
          <title id="map-title">Map of Southeast Asia</title>
          <desc id="map-desc">Sample partner communities in Laos, Cambodia, Indonesia, Vietnam, the Philippines and Thailand. Use the list of communities below the map to explore each one.</desc>
          <defs>
            <pattern id="sea-lines" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
              <path d="M0 7h14" stroke="#d7e0e3" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#sea-lines)" />
          {MAP_SHAPES.map((s) => (
            <path key={s.name} d={s.d} fill={s.asean ? "#ffffff" : "#f1f3f1"} stroke={s.asean ? "#9aa59b" : "#cfd5cf"} strokeWidth={s.asean ? 0.9 : 0.6} strokeLinejoin="round" />
          ))}
          <g aria-hidden="true">
            <circle cx={sg.x} cy={sg.y} r="4" fill="#1f3b2d" />
            <text x={sg.x - 10} y={sg.y + 4} textAnchor="end" fontSize="13" fill="#1f3b2d" fontWeight="600" fontFamily="var(--font-inter)">Singapore</text>
          </g>
        </svg>
        <MapMarkers markers={markers} />
      </div>
      <p className="absolute bottom-2 left-3 text-[10px] text-muted">Map data: Natural Earth. Locations approximate, by region.</p>
    </div>
  );
}
