// Shared x402 discovery catalog — used by both the /api/x402 resource
// endpoint and the /.well-known/x402 discovery manifest, so agent crawlers
// (e.g. AgentCash, x402scan, the Coinbase x402 Bazaar) see identical data at
// either conventional path.

import { SERVICE_NAME, TOOL_TAGS } from "./discovery";
import { TOOL_PRICES } from "./payment-challenge";
import { TOOL_GPT_ENDPOINTS, bazaarOutputSchemaFor, bazaarSchemaFor } from "./tool-schemas";
import { X402_ENABLED, buildX402Challenge, facilitatorInfo, type X402Challenge } from "./x402";

const SERVER_URL = (process.env.SERVER_URL ?? "https://california-conditions.vercel.app").replace(/\/+$/, "");

export const TOOL_DESCRIPTIONS: Record<string, string> = {
  get_weather: "California weather today and 5-day forecast: current temperature_f, conditions, wind_mph and direction, humidity_pct, uv_index, sunrise and sunset, plus daily high/low, UV max and precipitation probability for 5 days. Covers 10 regions from San Diego and Los Angeles to San Francisco, the North Coast and Lake Tahoe. For trip, beach-day and itinerary planning. Pay per call in USDC on Base — no API key, no account.",
  get_surf_conditions: "California surf report today: wave_height_ft range, swell period and direction, water_temp_f, wind speed/direction, a surf rating, station and observed_at, plus a 3-day forecast of max wave height and swell period. Covers 10 regions from San Diego to the North Coast, plus Lake Tahoe. For deciding where and when to surf or swim. Pay per call in USDC on Base — no API key, no account.",
  get_trail_status: "California national park trail closures and alerts today: status (open or closures_in_effect), park codes covered, and closures/alerts with title, category, description, url and updated date. Covers park units near San Diego, Los Angeles, Ventura, Santa Barbara, Monterey, San Francisco and the North Coast. For hike and park-visit planning. Pay per call in USDC on Base — no API key, no account.",
  get_wildfire_status: "California wildfire conditions today: fire_danger_level (low to extreme), red_flag_warning and fire_weather_watch flags, active fire, smoke and air-quality alerts with severity, areas and expiry, plus a plain-language summary. Covers 10 regions from San Diego and Los Angeles to San Francisco, the North Coast and Lake Tahoe. For fire-weather safety and travel decisions. Pay per call in USDC on Base — no API key, no account.",
  get_ocean_safety: "California beach and ocean safety today: hazard_level, rip_current_risk, swimming_conditions, advisory flag equivalent, active surf/marine alerts, and measured surf wave height, period, direction and water temperature at a reference beach. Covers 10 regions from San Diego to the North Coast, plus Lake Tahoe. For deciding if it is safe to swim. Pay per call in USDC on Base — no API key, no account.",
  get_full_briefing: "California conditions briefing today in one call: a summary plus weather, surf, ocean safety, wildfire danger and sunrise/sunset sections, with complete/unavailable flags naming any missing section. Covers 10 regions from San Diego and Los Angeles to San Francisco, the North Coast and Lake Tahoe. For one-shot trip, beach and itinerary planning. Pay per call in USDC on Base — no API key, no account.",
  search_restaurants: "Best restaurants in a California city today: up to 10 results with place_id, name, cuisine, address area, rating, review_count, price_range and open_now. Search any California location (e.g. Santa Monica, La Jolla, Napa) and filter by cuisine, price ($-$$$$) and open now. For dining recommendations and itinerary planning. Pay per call in USDC on Base — no API key, no account.",
  get_restaurant_details: "California restaurant details by place_id: name, cuisine, address, phone, website, opening hours by weekday, rating, review_count, price_range and whether reservations are accepted. Use a place_id from restaurant search for any California restaurant. For verifying hours and contact details before booking or going. Pay per call in USDC on Base — no API key, no account.",
};

// Canonical payable resource for a tool: its live /gpt/* endpoint, which
// serves real data and settles X-PAYMENT directly. Tools without a public
// endpoint fall back to the /api/x402?tool= payable route.
export function x402ResourceUrl(tool: string): string {
  const gptPath = TOOL_GPT_ENDPOINTS[tool];
  return gptPath ? `${SERVER_URL}${gptPath}` : `${SERVER_URL}/api/x402?tool=${tool}`;
}

// Full x402 v2 challenge (accepts + resource + bazaar extension parts) for a
// tool — the single source of truth consumed by every 402-issuing route.
// `method` must match the HTTP method of the request being challenged (the
// static discovery catalog has no request to match, so it defaults to GET —
// the canonical shape for /gpt/* resources).
export function x402ChallengeFor(tool: string, resourceUrl?: string, method: "GET" | "POST" = "GET"): X402Challenge {
  return buildX402Challenge({
    priceUsd: TOOL_PRICES[tool],
    resource: resourceUrl ?? x402ResourceUrl(tool),
    serviceName: SERVICE_NAME,
    tags: TOOL_TAGS[tool] ?? [],
    description: TOOL_DESCRIPTIONS[tool] ?? `California Conditions tool: ${tool}.`,
    bazaarInfo: bazaarOutputSchemaFor(tool, method),
    bazaarSchema: bazaarSchemaFor(tool, method),
  });
}

export function buildX402Catalog() {
  const paidTools = Object.keys(TOOL_PRICES);
  return {
    x402Version: 2,
    // x402scan's /.well-known/x402 compatibility shape: `version` + a
    // `resources` array of plain endpoint URLs. Richer per-tool metadata
    // (prices, accepts, schemas) lives under `tools` below.
    version: 2,
    service: SERVICE_NAME,
    mcp_endpoint: `${SERVER_URL}/api/mcp`,
    x402: facilitatorInfo(),
    enabled: X402_ENABLED,
    resources: paidTools.map((t) => x402ResourceUrl(t)),
    tools: paidTools.map((t) => {
      const challenge = X402_ENABLED ? x402ChallengeFor(t) : null;
      return {
        tool: t,
        endpoint: x402ResourceUrl(t),
        priceUsd: TOOL_PRICES[t],
        description: TOOL_DESCRIPTIONS[t] ?? null,
        serviceName: SERVICE_NAME,
        tags: TOOL_TAGS[t] ?? [],
        accepts: challenge ? challenge.accepts : [],
        ...(challenge ? { resource: challenge.resource } : {}),
      };
    }),
    ...(X402_ENABLED
      ? {}
      : { notice: "x402 is not yet configured. Set X402_PAY_TO (recipient wallet) to enable on-chain payments." }),
  };
}
