import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_wildfire_status",
  amountCents: 5,
  description: "California wildfire danger from NWS fire-weather alerts. Cost: $0.05 per call.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_wildfire_status,
});
