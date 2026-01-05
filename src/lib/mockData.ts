export interface FuelStation {
  id: string;
  name: string;
  brand: string;
  address: string;
  city: string;
  postalCode: string;
  lat: number;
  lng: number;
  prices: {
    regular?: number;
    midgrade?: number;
    premium?: number;
    diesel?: number;
  };
  lastUpdated: string;
  distance?: number;
}

export interface PriceStats {
  average: number;
  lowest: number;
  highest: number;
  stationCount: number;
}

export const FUEL_TYPES = [
  { key: 'regular', label: 'Regular', color: 'hsl(var(--primary))' },
  { key: 'midgrade', label: 'Midgrade', color: 'hsl(var(--warning))' },
  { key: 'premium', label: 'Premium', color: 'hsl(var(--info))' },
  { key: 'diesel', label: 'Diesel', color: 'hsl(var(--accent))' },
] as const;

export const CITIES = [
  'All Ontario',
  'Toronto',
  'Ottawa',
  'Mississauga',
  'Hamilton',
  'London',
  'Brampton',
  'Markham',
  'Vaughan',
  'Kitchener',
  'Windsor',
  'Burlington',
  'Oshawa',
  'Barrie',
  'St. Catharines',
  'Cambridge',
  'Kingston',
  'Guelph',
  'Thunder Bay',
  'Sudbury',
];

export const BRANDS = [
  'Petro-Canada',
  'Esso',
  'Shell',
  'Canadian Tire Gas+',
  'Mobil',
  'Pioneer',
  'Ultramar',
  'Costco',
  'Husky',
  'Sunoco',
];

// Generate mock stations across Ontario
export const generateMockStations = (): FuelStation[] => {
  const stations: FuelStation[] = [];
  
  const cityCoords: Record<string, { lat: number; lng: number }> = {
    'Toronto': { lat: 43.6532, lng: -79.3832 },
    'Ottawa': { lat: 45.4215, lng: -75.6972 },
    'Mississauga': { lat: 43.5890, lng: -79.6441 },
    'Hamilton': { lat: 43.2557, lng: -79.8711 },
    'London': { lat: 42.9849, lng: -81.2453 },
    'Brampton': { lat: 43.7315, lng: -79.7624 },
    'Markham': { lat: 43.8561, lng: -79.3370 },
    'Vaughan': { lat: 43.8563, lng: -79.5085 },
    'Kitchener': { lat: 43.4516, lng: -80.4925 },
    'Windsor': { lat: 42.3149, lng: -83.0364 },
    'Burlington': { lat: 43.3255, lng: -79.7990 },
    'Oshawa': { lat: 43.8971, lng: -78.8658 },
    'Barrie': { lat: 44.3894, lng: -79.6903 },
    'St. Catharines': { lat: 43.1594, lng: -79.2469 },
    'Cambridge': { lat: 43.3616, lng: -80.3144 },
    'Kingston': { lat: 44.2312, lng: -76.4860 },
    'Guelph': { lat: 43.5448, lng: -80.2482 },
    'Thunder Bay': { lat: 48.3809, lng: -89.2477 },
    'Sudbury': { lat: 46.4917, lng: -80.9930 },
  };

  const streetNames = [
    'Main Street', 'King Street', 'Queen Street', 'Dundas Street', 'Yonge Street',
    'Bloor Street', 'College Street', 'Highway 401', 'Highway 7', 'Kennedy Road',
    'Finch Avenue', 'Steeles Avenue', 'Lawrence Avenue', 'Eglinton Avenue', 'Danforth Avenue',
  ];

  let id = 1;
  
  Object.entries(cityCoords).forEach(([city, coords]) => {
    const stationCount = city === 'Toronto' ? 25 : Math.floor(Math.random() * 10) + 5;
    
    for (let i = 0; i < stationCount; i++) {
      const brand = BRANDS[Math.floor(Math.random() * BRANDS.length)];
      const streetNum = Math.floor(Math.random() * 9000) + 100;
      const street = streetNames[Math.floor(Math.random() * streetNames.length)];
      
      // Randomize position within city
      const lat = coords.lat + (Math.random() - 0.5) * 0.15;
      const lng = coords.lng + (Math.random() - 0.5) * 0.15;
      
      // Base price varies by city (Toronto tends to be higher)
      const cityPremium = city === 'Toronto' ? 0.03 : city === 'Ottawa' ? 0.02 : 0;
      const basePrice = 1.45 + cityPremium + (Math.random() * 0.15 - 0.075);
      
      stations.push({
        id: `station-${id++}`,
        name: `${brand} - ${city} ${street.split(' ')[0]}`,
        brand,
        address: `${streetNum} ${street}`,
        city,
        postalCode: `${city.charAt(0)}${Math.floor(Math.random() * 9)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${Math.floor(Math.random() * 9)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9)}`,
        lat,
        lng,
        prices: {
          regular: Math.round(basePrice * 100) / 100,
          midgrade: Math.round((basePrice + 0.08) * 100) / 100,
          premium: Math.round((basePrice + 0.15) * 100) / 100,
          diesel: Math.random() > 0.3 ? Math.round((basePrice + 0.05) * 100) / 100 : undefined,
        },
        lastUpdated: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(),
      });
    }
  });

  return stations;
};

export const calculateStats = (stations: FuelStation[], fuelType: keyof FuelStation['prices'] = 'regular'): PriceStats => {
  const prices = stations
    .map(s => s.prices[fuelType])
    .filter((p): p is number => p !== undefined);
  
  if (prices.length === 0) {
    return { average: 0, lowest: 0, highest: 0, stationCount: 0 };
  }

  return {
    average: Math.round((prices.reduce((a, b) => a + b, 0) / prices.length) * 1000) / 1000,
    lowest: Math.min(...prices),
    highest: Math.max(...prices),
    stationCount: prices.length,
  };
};

export const generateHistoricalData = () => {
  const data = [];
  const today = new Date();
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Simulate price trends with some randomness
    const basePrice = 1.42 + Math.sin(i / 15) * 0.05 + (Math.random() * 0.04 - 0.02);
    
    data.push({
      date: date.toISOString().split('T')[0],
      regular: Math.round(basePrice * 100) / 100,
      diesel: Math.round((basePrice + 0.05) * 100) / 100,
    });
  }
  
  return data;
};

export const getPriceDistribution = (stations: FuelStation[], fuelType: keyof FuelStation['prices'] = 'regular') => {
  const prices = stations
    .map(s => s.prices[fuelType])
    .filter((p): p is number => p !== undefined);
  
  const buckets: Record<string, number> = {};
  const min = Math.floor(Math.min(...prices) * 100) / 100;
  const max = Math.ceil(Math.max(...prices) * 100) / 100;
  
  // Create 10 buckets
  const step = (max - min) / 10;
  
  for (let i = 0; i < 10; i++) {
    const bucketMin = min + (step * i);
    const bucketMax = min + (step * (i + 1));
    const label = `$${bucketMin.toFixed(2)}`;
    buckets[label] = prices.filter(p => p >= bucketMin && p < bucketMax).length;
  }
  
  return Object.entries(buckets).map(([range, count]) => ({ range, count }));
};
