import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "search_restaurants",
  amountCents: 5,
  description: "Best restaurants in a California city today: up to 10 results with place_id, name, cuisine, address area, rating, review_count, price_range and open_now. Search any California location (e.g. Santa Monica, La Jolla, Napa) and filter by cuisine, price ($-$$$$) and open now. For dining recommendations and itinerary planning. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.search_restaurants,
});
