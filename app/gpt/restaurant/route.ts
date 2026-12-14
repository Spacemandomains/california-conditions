import { paidToolRoute } from "@/lib/gpt-route";
import { TOOL_INPUT_SCHEMAS } from "@/lib/tool-schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const { GET, POST } = paidToolRoute({
  toolName: "get_restaurant_details",
  amountCents: 2,
  description: "California restaurant details by place_id: name, cuisine, address, phone, website, opening hours by weekday, rating, review_count, price_range and whether reservations are accepted. Use a place_id from restaurant search for any California restaurant. For verifying hours and contact details before booking or going. Pay per call in USDC on Base — no API key, no account.",
  inputSchema: TOOL_INPUT_SCHEMAS.get_restaurant_details,
});
