// Wildfire danger from NOAA National Weather Service fire-weather products.
//
// NWS issues the official fire-weather picture for California — Red Flag
// Warnings, Fire Weather Watches, Fire Warnings, and smoke advisories — so
// this report is built entirely from active NWS alerts for the location,
// narrowed by the profile's area matching. CAL FIRE incident detail is not
// republished here; where an NWS Fire Warning names an incident, it appears
// in active_alerts as issued.

import { getAlerts, type NwsAlert } from "./marine";
import type { IslandProfile } from "./islands";

const SOURCE = "NOAA NWS";

const RED_FLAG = /red flag/i;
const FIRE_WATCH = /fire weather watch/i;
const FIRE_WARNING = /^fire warning|fire warning/i;
const SMOKE = /smoke|air quality/i;
const FIRE_ANY = /red flag|fire weather|fire warning|smoke/i;

export interface WildfireStatus {
  location: string;
  fire_danger_level: "low" | "moderate" | "high" | "extreme";
  red_flag_warning: boolean;
  fire_weather_watch: boolean;
  active_fire_alerts: NwsAlert[];
  summary: string;
  source: string;
  updated_at: string;
}

export async function getWildfireStatus(location: string, profile: IslandProfile): Promise<WildfireStatus> {
  const alerts = (await getAlerts(profile)).filter(
    (a) => FIRE_ANY.test(a.event) || FIRE_ANY.test(a.headline ?? ""),
  );

  const redFlag = alerts.some((a) => RED_FLAG.test(a.event));
  const fireWarning = alerts.some((a) => FIRE_WARNING.test(a.event));
  const watch = alerts.some((a) => FIRE_WATCH.test(a.event));
  const smoke = alerts.some((a) => SMOKE.test(a.event));

  const level: WildfireStatus["fire_danger_level"] = fireWarning || redFlag
    ? "extreme"
    : watch
      ? "high"
      : smoke
        ? "moderate"
        : "low";

  const summary = fireWarning
    ? "An NWS Fire Warning is in effect for this area — follow evacuation and safety guidance from local authorities."
    : redFlag
      ? "Red Flag Warning in effect: critical fire weather (strong winds, low humidity). Avoid any activity that could spark a fire."
      : watch
        ? "Fire Weather Watch in effect: critical fire weather possible in the next 12–96 hours."
        : smoke
          ? "Smoke or air-quality alerts in effect for this area, but no Red Flag conditions are posted."
          : "No Red Flag Warning or Fire Weather Watch is in effect for this area.";

  return {
    location,
    fire_danger_level: level,
    red_flag_warning: redFlag,
    fire_weather_watch: watch,
    active_fire_alerts: alerts,
    summary,
    source: SOURCE,
    updated_at: new Date().toISOString(),
  };
}
