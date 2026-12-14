import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_weather",
  amountCents: 1,
  description: "California weather today and 5-day forecast: current temperature_f, conditions, wind_mph and direction, humidity_pct, uv_index, sunrise and sunset, plus daily high/low, UV max and precipitation probability for 5 days. Covers 10 regions from San Diego and Los Angeles to San Francisco, the North Coast and Lake Tahoe. For trip, beach-day and itinerary planning. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_weather,
});
