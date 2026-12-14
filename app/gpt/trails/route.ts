import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_trail_status",
 amountCents: 5,
  description: "California national park trail closures and alerts today: status (open or closures_in_effect), park codes covered, and closures/alerts with title, category, description, url and updated date. Covers park units near San Diego, Los Angeles, Ventura, Santa Barbara, Monterey, San Francisco and the North Coast. For hike and park-visit planning. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_trail_status,
});
