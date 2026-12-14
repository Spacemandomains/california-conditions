import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_ocean_safety",
  amountCents: 5,
  description: "California beach and ocean safety today: hazard_level, rip_current_risk, swimming_conditions, advisory flag equivalent, active surf/marine alerts, and measured surf wave height, period, direction and water temperature at a reference beach. Covers 10 regions from San Diego to the North Coast, plus Lake Tahoe. For deciding if it is safe to swim. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_ocean_safety,
});
