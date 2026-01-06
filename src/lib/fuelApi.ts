import { supabase } from '@/integrations/supabase/client';

export interface FuelStation {
  id: string;
  name: string;
  brand: string;
  address: string;
  city: string;
  province: string;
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

export interface FuelDataResponse {
  success: boolean;
  data: FuelStation[];
  lastUpdated: string;
  sources: {
    province: string;
    source: string;
    official: boolean;
  }[];
  error?: string;
}

export const PROVINCES = [
  { code: 'Ontario', name: 'Ontario', flag: '🍁' },
  { code: 'Alberta', name: 'Alberta', flag: '⛰️' },
  { code: 'British Columbia', name: 'British Columbia', flag: '🌲' },
  { code: 'Quebec', name: 'Quebec', flag: '⚜️' },
  { code: 'Manitoba', name: 'Manitoba', flag: '🦬' },
  { code: 'Saskatchewan', name: 'Saskatchewan', flag: '🌾' },
  { code: 'Nova Scotia', name: 'Nova Scotia', flag: '🌊' },
  { code: 'New Brunswick', name: 'New Brunswick', flag: '🏔️' },
];

export const FUEL_TYPES = [
  { key: 'regular', label: 'Regular', color: 'hsl(var(--primary))' },
  { key: 'midgrade', label: 'Midgrade', color: 'hsl(var(--warning))' },
  { key: 'premium', label: 'Premium', color: 'hsl(var(--info))' },
  { key: 'diesel', label: 'Diesel', color: 'hsl(var(--accent))' },
] as const;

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
  'Co-op',
];

export async function fetchFuelPrices(provinces: string[]): Promise<FuelDataResponse> {
  try {
    const { data, error } = await supabase.functions.invoke('fetch-fuel-prices', {
      body: { provinces },
    });

    if (error) {
      console.error('Error fetching fuel prices:', error);
      throw error;
    }

    return data as FuelDataResponse;
  } catch (error) {
    console.error('Failed to fetch fuel prices:', error);
    throw error;
  }
}

export function calculateStats(stations: FuelStation[], fuelType: keyof FuelStation['prices'] = 'regular'): PriceStats {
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
}

export function generateHistoricalData() {
  const data = [];
  const today = new Date();
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const basePrice = 1.42 + Math.sin(i / 15) * 0.05 + (Math.random() * 0.04 - 0.02);
    
    data.push({
      date: date.toISOString().split('T')[0],
      regular: Math.round(basePrice * 100) / 100,
      diesel: Math.round((basePrice + 0.05) * 100) / 100,
    });
  }
  
  return data;
}

export function getPriceDistribution(stations: FuelStation[], fuelType: keyof FuelStation['prices'] = 'regular') {
  const prices = stations
    .map(s => s.prices[fuelType])
    .filter((p): p is number => p !== undefined);
  
  if (prices.length === 0) return [];
  
  const buckets: Record<string, number> = {};
  const min = Math.floor(Math.min(...prices) * 100) / 100;
  const max = Math.ceil(Math.max(...prices) * 100) / 100;
  
  const step = (max - min) / 10;
  
  for (let i = 0; i < 10; i++) {
    const bucketMin = min + (step * i);
    const bucketMax = min + (step * (i + 1));
    const label = `$${bucketMin.toFixed(2)}`;
    buckets[label] = prices.filter(p => p >= bucketMin && p < bucketMax).length;
  }
  
  return Object.entries(buckets).map(([range, count]) => ({ range, count }));
}

export function getCitiesForProvince(stations: FuelStation[], province: string): string[] {
  const cities = new Set<string>();
  stations
    .filter(s => s.province === province)
    .forEach(s => cities.add(s.city));
  return ['All Cities', ...Array.from(cities).sort()];
}
