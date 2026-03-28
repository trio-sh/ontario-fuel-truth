import { useState, useMemo } from 'react';
import { Route, MapPin, Navigation, X, Search, Fuel, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FuelStation } from '@/lib/fuelApi';
import { cn } from '@/lib/utils';

interface RoutePlannerProps {
  isOpen: boolean;
  onClose: () => void;
  stations: FuelStation[];
  userLocation: { lat: number; lng: number } | null;
  selectedFuelType: string;
}

interface RouteStop {
  station: FuelStation;
  distanceFromPrev: number;
  cumulativeDistance: number;
}

export const RoutePlanner = ({
  isOpen,
  onClose,
  stations,
  userLocation,
  selectedFuelType,
}: RoutePlannerProps) => {
  const [destination, setDestination] = useState('');
  const [destinationCoords, setDestinationCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Common Canadian city coordinates for quick lookup
  const cityCoords: Record<string, { lat: number; lng: number }> = {
    'toronto': { lat: 43.6532, lng: -79.3832 },
    'ottawa': { lat: 45.4215, lng: -75.6972 },
    'montreal': { lat: 45.5017, lng: -73.5673 },
    'vancouver': { lat: 49.2827, lng: -123.1207 },
    'calgary': { lat: 51.0447, lng: -114.0719 },
    'edmonton': { lat: 53.5461, lng: -113.4938 },
    'winnipeg': { lat: 49.8951, lng: -97.1384 },
    'halifax': { lat: 44.6488, lng: -63.5752 },
    'quebec city': { lat: 46.8139, lng: -71.2080 },
    'hamilton': { lat: 43.2557, lng: -79.8711 },
    'london': { lat: 42.9849, lng: -81.2453 },
    'kitchener': { lat: 43.4516, lng: -80.4925 },
    'victoria': { lat: 48.4284, lng: -123.3656 },
    'saskatoon': { lat: 52.1332, lng: -106.6700 },
    'regina': { lat: 50.4452, lng: -104.6189 },
  };

  const handleSearch = () => {
    const normalized = destination.toLowerCase().trim();
    const coords = cityCoords[normalized];

    if (coords) {
      setDestinationCoords(coords);
    } else {
      // Try partial match
      const match = Object.entries(cityCoords).find(([city]) =>
        city.includes(normalized) || normalized.includes(city)
      );
      if (match) {
        setDestinationCoords(match[1]);
      }
    }
    setIsSearching(true);
  };

  // Calculate distance between two points
  const getDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Find stations along the route
  const routeStations = useMemo(() => {
    if (!userLocation || !destinationCoords) return [];

    const start = userLocation;
    const end = destinationCoords;
    const totalDist = getDistance(start.lat, start.lng, end.lat, end.lng);

    const routeStops: RouteStop[] = [];

    const sortedStations = stations
      .map(station => {
        const distFromStart = getDistance(start.lat, start.lng, station.lat, station.lng);
        const distFromEnd = getDistance(station.lat, station.lng, end.lat, end.lng);
        const detour = distFromStart + distFromEnd - totalDist;

        return {
          station,
          distFromStart,
          distFromEnd,
          detour,
        };
      })
      .filter(s => s.detour < 30 && s.distFromStart < totalDist)
      .sort((a, b) => a.distFromStart - b.distFromStart);

    let lastStop = start;
    let cumulativeDist = 0;
    const interval = 100;

    for (let targetDist = interval; targetDist < totalDist; targetDist += interval) {
      const nearbyStations = sortedStations.filter(
        s => s.distFromStart >= targetDist - 50 && s.distFromStart <= targetDist + 50
      );

      if (nearbyStations.length > 0) {
        const cheapest = nearbyStations.reduce((best, current) => {
          const bestPrice = best.station.prices[selectedFuelType as keyof typeof best.station.prices] ?? Infinity;
          const currentPrice = current.station.prices[selectedFuelType as keyof typeof current.station.prices] ?? Infinity;
          return currentPrice < bestPrice ? current : best;
        });

        const distFromPrev = getDistance(lastStop.lat, lastStop.lng, cheapest.station.lat, cheapest.station.lng);
        cumulativeDist += distFromPrev;

        routeStops.push({
          station: cheapest.station,
          distanceFromPrev: distFromPrev,
          cumulativeDistance: cumulativeDist,
        });

        lastStop = { lat: cheapest.station.lat, lng: cheapest.station.lng };
      }
    }

    return routeStops.slice(0, 5);
  }, [userLocation, destinationCoords, stations, selectedFuelType]);

  const totalDistance = useMemo(() => {
    if (!userLocation || !destinationCoords) return 0;
    return getDistance(userLocation.lat, userLocation.lng, destinationCoords.lat, destinationCoords.lng);
  }, [userLocation, destinationCoords]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg mx-4 bg-card/95 backdrop-blur-2xl border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/50 max-h-[85vh] overflow-hidden flex flex-col animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/[0.06] shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
              <Compass className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">Route Planner</h2>
              <p className="text-xs text-muted-foreground">Find cheapest stops on your route</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/[0.06]">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Search */}
        <div className="p-5 border-b border-white/[0.06] bg-white/[0.02] shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-2.5 flex-1 text-sm">
              <div className="w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/30" />
              <span className="text-muted-foreground text-xs font-medium">
                {userLocation ? 'Your Location' : 'Location not available'}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination city..."
                className="pl-10 h-10 bg-white/[0.03] border-white/[0.08] rounded-xl focus:border-amber-500/50 focus:ring-amber-500/20"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button
              onClick={handleSearch}
              className="h-10 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg shadow-amber-500/20 px-4"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-[11px] text-muted-foreground mt-2.5">
            Try: Toronto, Montreal, Vancouver, Calgary, Ottawa...
          </p>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-5">
          {!isSearching ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-5">
                <Route className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">Plan Your Route</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                Enter your destination to see the cheapest fuel stations along the way
              </p>
            </div>
          ) : destinationCoords ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
                <div>
                  <p className="text-sm font-semibold text-foreground">Total Distance</p>
                  <p className="text-[11px] text-muted-foreground">Approximate route</p>
                </div>
                <p className="text-2xl font-extrabold text-amber-400 tabular-nums tracking-tight">{totalDistance.toFixed(0)} km</p>
              </div>

              {routeStations.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
                    <Fuel className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                  <p className="text-sm text-muted-foreground">No stations found along this route</p>
                </div>
              ) : (
                <>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    Recommended Stops ({routeStations.length})
                  </p>

                  <div className="space-y-3">
                    {routeStations.map((stop, index) => {
                      const price = stop.station.prices[selectedFuelType as keyof typeof stop.station.prices];

                      return (
                        <div
                          key={stop.station.id}
                          className="relative pl-8 pb-4 last:pb-0"
                        >
                          {/* Timeline */}
                          <div className="absolute left-0 top-0 bottom-0 w-6 flex flex-col items-center">
                            <div className={cn(
                              "w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0",
                              index === 0 ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"
                            )}>
                              {index + 1}
                            </div>
                            {index < routeStations.length - 1 && (
                              <div className="flex-1 w-0.5 bg-white/[0.06] my-1" />
                            )}
                          </div>

                          {/* Station Card */}
                          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 hover:border-white/[0.1] transition-colors">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <p className="font-semibold text-foreground truncate text-sm">{stop.station.name}</p>
                                <p className="text-xs text-muted-foreground truncate">
                                  {stop.station.city}, {stop.station.province}
                                </p>
                                <p className="text-[10px] text-muted-foreground/70 mt-1 font-medium">
                                  {stop.cumulativeDistance.toFixed(0)} km from start
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="text-lg font-extrabold text-emerald-400 tabular-nums tracking-tight">
                                  {price ? `$${price.toFixed(3)}` : 'N/A'}
                                </p>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-[11px] rounded-full hover:bg-white/[0.06] px-2"
                                  onClick={() => window.open(
                                    `https://www.google.com/maps/dir/?api=1&destination=${stop.station.lat},${stop.station.lng}`,
                                    '_blank'
                                  )}
                                >
                                  <Navigation className="h-3 w-3 mr-1" />
                                  Go
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-muted-foreground/30" />
              </div>
              <p className="text-sm text-muted-foreground">City not found</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Try a major Canadian city like Toronto, Montreal, or Vancouver
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
