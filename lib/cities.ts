export type City = {
  id: string
  name: string
  region: string
  country: string
  coordinates: [number, number]
  description?: string
  image?: string
  source?: string
  notes?: string
  lastVisit?: string
  nextTrip?: string
}

const entries: [string, string, string, string, number, number, string, string?][] = [
  ['bangkok','Bangkok','Asia','Thailand',13.7563,100.5018,'Temple courtyards, late-night markets, and long meals by the river.'],
  ['bali','Bali','Asia','Indonesia',-8.4095,115.1889,'Rice terraces, temple paths, and afternoons by the water.'],
  ['chicago','Chicago','Midwest','United States',41.8781,-87.6298,'Lakefront walks, neighborhood kitchens, and architecture worth looking up for.'],
  ['hk','Hong Kong','Asia','Hong Kong',22.3193,114.1694,'Harbour crossings, hillside streets, and dim sum mornings.','hong-kong.jpg'],
  ['irvine','Irvine','Southern California','United States',33.6846,-117.8265,'Orange County bakeries, green spaces, and neighborhood food finds.'],
  ['vegas','Las Vegas','Southwest','United States',36.1699,-115.1398,'Late-night bites, big shows, and wide-open desert beyond the city.'],
  ['la','Los Angeles','Southern California','United States',34.0522,-118.2437,'Canyon walks, coastline detours, and a table in every neighborhood.','los-angeles.webp'],
  ['maui','Maui','Pacific Islands','United States',20.7984,-156.3319,'Coastal drives, black-sand beaches, and unhurried island mornings.'],
  ['millbrae','Millbrae','San Francisco Bay Area','United States',37.5985,-122.3872,'Dim sum, bakeries, and a Peninsula stop worth making time for.'],
  ['ny','New York','Northeast','United States',40.7128,-74.0060,'Bakery mornings, museum afternoons, and long walks between neighborhoods.'],
  ['paloalto','Palo Alto','San Francisco Bay Area','United States',37.4419,-122.1430,'Coffee breaks, leafy streets, and Japanese and Korean food finds.'],
  ['reno','Reno','Mountain West','United States',39.5296,-119.8138,'Riverside walks, resort escapes, and the Sierra nearby.'],
  ['sd','San Diego','Southern California','United States',32.7157,-117.1611,'Good bread, beach afternoons, and slow walks through Balboa Park.'],
  ['sf','San Francisco','San Francisco Bay Area','United States',37.7749,-122.4194,'Foggy mornings, good coffee, and a city best explored one neighborhood at a time.','san-francisco.jpg'],
  ['sj','San Jose','San Francisco Bay Area','United States',37.3382,-121.8863,'Vietnamese kitchens, good tacos, and the South Bay’s everyday favorites.'],
  ['sanmateo','San Mateo','San Francisco Bay Area','United States',37.5630,-122.3255,'A Peninsula afternoon built around small shops and a good meal.'],
  ['seattle','Seattle','Pacific Northwest','United States',47.6062,-122.3321,'Market stalls, coffee counters, and views across the Sound.'],
  ['singapore','Singapore','Asia','Singapore',1.3521,103.8198,'Hawker tables, tropical gardens, and long evenings along the waterfront.'],
  ['vancouver','Vancouver','Pacific Northwest','Canada',49.2827,-123.1207,'Seawall strolls, mountain views, and dinners worth crossing town for.'],
]

export const starterCities: City[] = entries.map(([id, name, region, country, lat, lng, description, image]) => ({
  id, name, region, country, coordinates: [lat, lng], description, image, source: id + '.md',
}))
