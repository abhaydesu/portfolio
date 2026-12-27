const FORECAST =
  "https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current=temperature_2m,apparent_temperature,weather_code,is_day&hourly=temperature_2m&forecast_days=1&timezone=Asia/Kolkata";

// Bangalore, refreshed every 15 minutes; the lamp has a quiet state for when this fails
export async function weather() {
  try {
    const res = await fetch(FORECAST, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) return null;
    const { current, hourly } = await res.json();
    const temp = Number(current?.temperature_2m);
    const code = Number(current?.weather_code);
    if (!Number.isFinite(temp) || !Number.isFinite(code)) return null;
    // the day's temperatures, hour by hour from midnight
    const hours = ((hourly?.temperature_2m ?? []) as unknown[]).map(Number);
    return {
      temp,
      code,
      day: current.is_day === 1,
      feels: Number(current.apparent_temperature),
      hours: hours.length === 24 && hours.every(Number.isFinite) ? hours : null,
    };
  } catch {
    return null;
  }
}
