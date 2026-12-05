/** Every route-map variant takes these props: a hub and the routes out of it, on a map. */
export type RouteMapTone = "high" | "normal" | "low"

export type RouteMapStop = {
  /** Short code shown on the map, e.g. "LON". */
  code: string
  name: string
  lat: number
  lon: number
  /** Sets the dot size, e.g. daily minutes or weekly tonnes. */
  weight: number
  tone?: RouteMapTone
  /** Marks a route that is new, with a ring around the dot. */
  isNew?: boolean
}

export type RouteMapProps = {
  title: string
  subtitle: string
  hub: { code: string; name: string; lat: number; lon: number }
  stops: RouteMapStop[]
  /** Distance rings around the hub, in km. */
  ringsKm?: number[]
  /** How far from the hub the map reaches, in km. */
  reachKm?: number
  legend: { high: string; normal: string; low: string; isNew?: string; size?: string; hint?: string }
  selected?: string
  onSelect?: (code: string) => void
}

export const sample: RouteMapProps = {
  title: "Voice routes",
  subtitle: "26 carrier routes out of the Dubai switch",
  hub: { code: "DXB", name: "Dubai", lat: 25.25, lon: 55.36 },
  stops: [
    { code: "LON", name: "London", lat: 51.5, lon: -0.12, weight: 980, tone: "normal" },
    { code: "FRA", name: "Frankfurt", lat: 50.11, lon: 8.68, weight: 860, tone: "high" },
    { code: "PAR", name: "Paris", lat: 48.86, lon: 2.35, weight: 420, tone: "normal" },
    { code: "AMS", name: "Amsterdam", lat: 52.37, lon: 4.9, weight: 310, tone: "normal", isNew: true },
    { code: "IST", name: "Istanbul", lat: 41.01, lon: 28.98, weight: 380, tone: "normal" },
    { code: "NYC", name: "New York", lat: 40.71, lon: -74.0, weight: 640, tone: "normal" },
    { code: "MIA", name: "Miami", lat: 25.76, lon: -80.19, weight: 290, tone: "normal" },
    { code: "CHI", name: "Chicago", lat: 41.88, lon: -87.63, weight: 520, tone: "high" },
    { code: "LAX", name: "Los Angeles", lat: 34.05, lon: -118.24, weight: 210, tone: "normal", isNew: true },
    { code: "SAO", name: "São Paulo", lat: -23.55, lon: -46.63, weight: 260, tone: "normal" },
    { code: "LOS", name: "Lagos", lat: 6.52, lon: 3.38, weight: 230, tone: "normal" },
    { code: "NBO", name: "Nairobi", lat: -1.29, lon: 36.82, weight: 300, tone: "normal" },
    { code: "JNB", name: "Johannesburg", lat: -26.2, lon: 28.05, weight: 280, tone: "normal" },
    { code: "CAI", name: "Cairo", lat: 30.04, lon: 31.24, weight: 340, tone: "low", isNew: true },
    { code: "RUH", name: "Riyadh", lat: 24.71, lon: 46.68, weight: 460, tone: "low" },
    { code: "KHI", name: "Karachi", lat: 24.86, lon: 67.0, weight: 540, tone: "normal" },
    { code: "BOM", name: "Mumbai", lat: 19.08, lon: 72.88, weight: 720, tone: "normal" },
    { code: "DEL", name: "Delhi", lat: 28.61, lon: 77.21, weight: 690, tone: "normal" },
    { code: "DAC", name: "Dhaka", lat: 23.81, lon: 90.41, weight: 820, tone: "high" },
    { code: "CMB", name: "Colombo", lat: 6.93, lon: 79.86, weight: 240, tone: "normal", isNew: true },
    { code: "SIN", name: "Singapore", lat: 1.35, lon: 103.82, weight: 610, tone: "normal" },
    { code: "MNL", name: "Manila", lat: 14.6, lon: 120.98, weight: 560, tone: "high" },
    { code: "HKG", name: "Hong Kong", lat: 22.32, lon: 114.17, weight: 900, tone: "high" },
    { code: "SHA", name: "Shanghai", lat: 31.23, lon: 121.47, weight: 760, tone: "high" },
    { code: "SEL", name: "Seoul", lat: 37.57, lon: 126.98, weight: 330, tone: "normal" },
    { code: "SYD", name: "Sydney", lat: -33.87, lon: 151.21, weight: 270, tone: "normal", isNew: true },
  ],
  ringsKm: [3000, 6000, 9000, 12000],
  reachKm: 14000,
  legend: {
    high: "Answer rate above 60%",
    normal: "In band",
    low: "Below 40%",
    isNew: "New this year",
    size: "Dot size is daily minutes",
    hint: "Drag the rim to turn · scroll or pinch to zoom",
  },
}
