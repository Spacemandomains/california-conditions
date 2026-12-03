// Per-location reference data for California: coordinates, the NDBC buoy
// that best represents the location's swell window, NPS units, and a
// representative lifeguarded beach. Every paid tool takes a location
// argument (the `island` field, kept for schema compatibility with the
// California Conditions codebase this service was replicated from).

export const ISLANDS = ["san-diego", "orange-county", "los-angeles", "ventura", "santa-barbara", "monterey", "santa-cruz", "san-francisco", "north-coast", "lake-tahoe"] as const;
export type Island = (typeof ISLANDS)[number];

export function normalizeIsland(value: unknown): Island {
  const raw = String(value ?? "los-angeles").toLowerCase().trim().replace(/[\s_]+/g, "-");
  const alias: Record<string, Island> = {
    la: "los-angeles",
    oc: "orange-county",
    sf: "san-francisco",
    tahoe: "lake-tahoe",
    mendocino: "north-coast",
    humboldt: "north-coast",
  };
  const candidate = alias[raw] ?? raw;
  return (ISLANDS as readonly string[]).includes(candidate) ? (candidate as Island) : "los-angeles";
}

export interface IslandProfile {
  label: string;
  lat: number;
  lon: number;
  buoy: { id: string; name: string };
  marine: { lat: number; lon: number };
  parkCodes: string[];
  beach: string;
  alertMatch: RegExp;
}

export const ISLAND_PROFILES: Record<Island, IslandProfile> = {
  "san-diego": {
    label: "San Diego",
    lat: 32.7157,
    lon: -117.1611,
    buoy: { id: "46225", name: "Torrey Pines Outer" },
    marine: { lat: 32.85, lon: -117.4 },
    parkCodes: ["cabr"],
    beach: "La Jolla Shores",
    alertMatch: /san diego|la jolla|del mar|oceanside|carlsbad|chula vista/i,
  },
  "orange-county": {
    label: "Orange County",
    lat: 33.7175,
    lon: -117.8311,
    buoy: { id: "46253", name: "San Pedro South" },
    marine: { lat: 33.55, lon: -117.95 },
    parkCodes: [],
    beach: "Huntington Beach",
    alertMatch: /orange county|huntington|newport|laguna|anaheim|irvine|dana point|san clemente/i,
  },
  "los-angeles": {
    label: "Los Angeles",
    lat: 34.0522,
    lon: -118.2437,
    buoy: { id: "46253", name: "San Pedro South" },
    marine: { lat: 33.7, lon: -118.4 },
    parkCodes: ["samo"],
    beach: "Santa Monica Beach",
    alertMatch: /los angeles|santa monica|long beach|malibu|palos verdes|redondo|manhattan beach/i,
  },
  ventura: {
    label: "Ventura",
    lat: 34.2746,
    lon: -119.229,
    buoy: { id: "46217", name: "Anacapa Passage" },
    marine: { lat: 34.15, lon: -119.5 },
    parkCodes: ["chis"],
    beach: "Ventura Beach",
    alertMatch: /ventura|oxnard|camarillo|ojai/i,
  },
  "santa-barbara": {
    label: "Santa Barbara",
    lat: 34.4208,
    lon: -119.6982,
    buoy: { id: "46053", name: "East Santa Barbara" },
    marine: { lat: 34.3, lon: -119.85 },
    parkCodes: ["chis"],
    beach: "East Beach",
    alertMatch: /santa barbara|goleta|carpinteria|montecito/i,
  },
  monterey: {
    label: "Monterey",
    lat: 36.6002,
    lon: -121.8947,
    buoy: { id: "46042", name: "Monterey" },
    marine: { lat: 36.65, lon: -122.1 },
    parkCodes: ["pinn"],
    beach: "Del Monte Beach",
    alertMatch: /monterey|salinas|carmel|marina|pacific grove/i,
  },
  "santa-cruz": {
    label: "Santa Cruz",
    lat: 36.9741,
    lon: -122.0308,
    buoy: { id: "46042", name: "Monterey" },
    marine: { lat: 36.9, lon: -122.25 },
    parkCodes: [],
    beach: "Santa Cruz Beach",
    alertMatch: /santa cruz|aptos|capitola|watsonville/i,
  },
  "san-francisco": {
    label: "San Francisco",
    lat: 37.7749,
    lon: -122.4194,
    buoy: { id: "46026", name: "San Francisco" },
    marine: { lat: 37.75, lon: -122.65 },
    parkCodes: ["goga", "muwo", "pore"],
    beach: "Ocean Beach",
    alertMatch: /san francisco|ocean beach|daly city|pacifica|marin|san mateo/i,
  },
  "north-coast": {
    label: "North Coast",
    lat: 39.7458,
    lon: -123.8076,
    buoy: { id: "46014", name: "Point Arena" },
    marine: { lat: 39.7, lon: -124.05 },
    parkCodes: ["redw"],
    beach: "Big River Beach",
    alertMatch: /mendocino|humboldt|del norte|eureka|fort bragg|redwood|point arena/i,
  },
  "lake-tahoe": {
    label: "Lake Tahoe",
    lat: 39.0968,
    lon: -120.0324,
    buoy: { id: "46014", name: "Point Arena (nearest reporting)" },
    marine: { lat: 37.75, lon: -122.65 },
    parkCodes: [],
    beach: "Kings Beach (Lake Tahoe)",
    alertMatch: /tahoe|truckee|sierra|nevada county|el dorado|placer/i,
  },
};

export function profileFor(island: Island): IslandProfile {
  return ISLAND_PROFILES[island];
}
