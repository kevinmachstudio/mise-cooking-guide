import { starterCities } from './cities'

const centers = new Map<string, [number, number]>(
  starterCities.map((city) => [city.name, city.coordinates]),
)
const additionalCities: Record<string, [number, number]> = {
  Alhambra: [34.0953, -118.127],
  Banff: [51.1784, -115.5708],
  Belmont: [37.5202, -122.2758],
  Carlsbad: [33.1581, -117.3506],
  'Chula Vista': [32.6401, -117.0842],
  Cupertino: [37.323, -122.0322],
  Emeryville: [37.8313, -122.2852],
  'Foster City': [37.5585, -122.2711],
  'Fountain Valley': [33.7092, -117.9537],
  'Los Gatos': [37.2358, -121.9624],
  'Menlo Park': [37.453, -122.1817],
  'Monterey Park': [34.0625, -118.1228],
  'Mountain View': [37.3861, -122.0839],
  'New York City': [40.7128, -74.006],
  Osaka: [34.6937, 135.5023],
  'San Bruno': [37.6305, -122.4111],
  Sausalito: [37.8591, -122.4853],
  Sunnyvale: [37.3688, -122.0363],
  Taipei: [25.033, 121.5654],
  'Temple City': [34.1072, -118.0578],
  Westminster: [33.7513, -117.994],
}
for (const [name, pair] of Object.entries(additionalCities))
  centers.set(name, pair)

const radians = (degrees: number) => (degrees * Math.PI) / 180

export function nearestCity(
  latitude: number,
  longitude: number,
  cities: string[],
) {
  let best: string | undefined
  let distance = Infinity
  for (const name of cities) {
    const center = centers.get(name)
    if (!center) continue
    const [lat, lng] = center
    const d =
      Math.sin(radians(lat - latitude) / 2) ** 2 +
      Math.cos(radians(latitude)) *
        Math.cos(radians(lat)) *
        Math.sin(radians(lng - longitude) / 2) ** 2
    if (d < distance) {
      best = name
      distance = d
    }
  }
  return best
}
