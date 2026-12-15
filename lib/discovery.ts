// Bazaar discovery metadata — serviceName + search tags declared on every
// x402 challenge's `resource` object. Leaders on the Coinbase Bazaar
// declare these in their route config; without them the resource is
// indexed (if at all) with no service identity and no query phrases for
// buyer search to match, so it stays invisible. CDP truncates tags to 5,
// so each list is capped at 5 query phrases buyers actually search.

export const SERVICE_NAME = "California Conditions";

export const TOOL_TAGS: Record<string, string[]> = {
  get_weather: ["california weather", "california weather forecast", "los angeles weather", "san francisco weather", "san diego weather"],
  get_surf_conditions: ["california surf report", "california surf conditions", "san diego surf", "wave height california"],
  get_trail_status: ["california trail closures", "california national park alerts", "california hiking conditions"],
  get_wildfire_status: ["california wildfire", "california fire danger", "red flag warning california", "wildfire conditions", "california air quality alerts"],
  get_ocean_safety: ["california ocean safety", "california beach safety", "rip current california", "swimming conditions california"],
  get_full_briefing: ["california conditions briefing", "california travel conditions", "california beach conditions"],
  search_restaurants: ["california restaurants", "best restaurants california", "restaurants in california", "california dining"],
  get_restaurant_details: ["california restaurant details", "restaurant hours california"],
};
