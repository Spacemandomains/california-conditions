import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_wildfire_status",
  amountCents: 5,
  description: "California wildfire conditions today: fire_danger_level (low to extreme), red_flag_warning and fire_weather_watch flags, active fire, smoke and air-quality alerts with severity, areas and expiry, plus a plain-language summary. Covers 10 regions from San Diego and Los Angeles to San Francisco, the North Coast and Lake Tahoe. For fire-weather safety and travel decisions. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_wildfire_status,
});
