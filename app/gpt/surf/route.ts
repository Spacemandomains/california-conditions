import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_surf_conditions",
  amountCents: 1,
  description: "California surf report today: wave_height_ft range, swell period and direction, water_temp_f, wind speed/direction, a surf rating, station and observed_at, plus a 3-day forecast of max wave height and swell period. Covers 10 regions from San Diego to the North Coast, plus Lake Tahoe. For deciding where and when to surf or swim. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_surf_conditions,
});
