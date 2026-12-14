import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_full_briefing",
  amountCents: 10,
  description: "California conditions briefing today in one call: a summary plus weather, surf, ocean safety, wildfire danger and sunrise/sunset sections, with complete/unavailable flags naming any missing section. Covers 10 regions from San Diego and Los Angeles to San Francisco, the North Coast and Lake Tahoe. For one-shot trip, beach and itinerary planning. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_full_briefing,
});
