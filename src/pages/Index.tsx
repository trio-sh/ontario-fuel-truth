import { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from '@/components/Header';
import { PriceStatsBar } from '@/components/PriceStatsBar';
import { SearchFilters } from '@/components/SearchFilters';
import { MapView } from '@/components/MapView';
import { ListView } from '@/components/ListView';
import { DashboardView } from '@/components/DashboardView';
import { PriceAlertModal } from '@/components/PriceAlertModal';
import { FavoritesPanel } from '@/components/FavoritesPanel';
import { RoutePlanner } from '@/components/RoutePlanner';
import { fetchFuelPrices, calculateStats, getCitiesForProvince, FuelStation, PROVINCES } from '@/lib/fuelApi';
import { useFavorites } from '@/hooks/useFavorites';
import { usePriceAlerts } from '@/hooks/usePriceAlerts';
import { useToast } from '@/hooks/use-toast';
import { Fuel, Shield } from 'lucide-react';

const Index = () => {
  const { toast } = useToast();
  const { favorites, toggleFavorite, isFavorite, clearFavorites } = useFavorites();
  const { alerts, addAlert, removeAlert, toggleAlert, checkAlerts } = usePriceAlerts();

  const [activeView, setActiveView] = useState<'map' | 'list' | 'dashboard'>('map');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [stations, setStations] = useState<FuelStation[]>([]);
  const [selectedProvinces, setSelectedProvinces] = useState<string[]>(['Ontario']);
  const [selectedFuelType, setSelectedFuelType] = useState('regular');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'distance' | 'updated'>('price');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  // Modal states
  const [showAlerts, setShowAlerts] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showRoutePlanner, setShowRoutePlanner] = useState(false);

  // Fetch fuel prices from API
  const loadFuelPrices = useCallback(async (provinces: string[], showToast = false) => {
    try {
      setIsRefreshing(true);
      const response = await fetchFuelPrices(provinces);

      if (response.success && response.data) {
        setStations(response.data);
        setLastUpdated(response.lastUpdated);

        if (showToast) {
          const officialSources = response.sources?.filter(s => s.official).map(s => s.province) || [];
          toast({
            title: "Prices Updated",
            description: officialSources.length > 0
              ? `Official data from: ${officialSources.join(', ')}`
              : "Latest fuel prices loaded successfully.",
          });
        }
      }
    } catch (error) {
      console.error('Failed to load fuel prices:', error);
      toast({
        title: "Error Loading Prices",
        description: "Could not fetch latest prices. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRefreshing(false);
      setIsLoading(false);
    }
  }, [toast]);

  // Load stations on mount and when provinces change
  useEffect(() => {
    loadFuelPrices(selectedProvinces);
  }, [selectedProvinces, loadFuelPrices]);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // User denied or error - default to Toronto
          setUserLocation({ lat: 43.6532, lng: -79.3832 });
        }
      );
    }
  }, []);

  // Get cities for selected provinces
  const availableCities = useMemo(() => {
    const allCities = new Set<string>();
    selectedProvinces.forEach(province => {
      getCitiesForProvince(stations, province).forEach(city => {
        if (city !== 'All Cities') allCities.add(city);
      });
    });
    return ['All Cities', ...Array.from(allCities).sort()];
  }, [stations, selectedProvinces]);

  // Calculate distances when user location is available
  const stationsWithDistance = useMemo(() => {
    if (!userLocation) return stations;

    return stations.map(station => {
      const R = 6371; // Earth's radius in km
      const dLat = ((station.lat - userLocation.lat) * Math.PI) / 180;
      const dLng = ((station.lng - userLocation.lng) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((userLocation.lat * Math.PI) / 180) *
          Math.cos((station.lat * Math.PI) / 180) *
          Math.sin(dLng / 2) *
          Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = R * c;

      return { ...station, distance };
    });
  }, [stations, userLocation]);

  // Filter and sort stations
  const filteredStations = useMemo(() => {
    let result = stationsWithDistance;

    // Province filter
    result = result.filter(s => selectedProvinces.includes(s.province));

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        s =>
          s.name.toLowerCase().includes(query) ||
          s.address.toLowerCase().includes(query) ||
          s.city.toLowerCase().includes(query) ||
          s.postalCode.toLowerCase().includes(query) ||
          s.province.toLowerCase().includes(query)
      );
    }

    // City filter
    if (selectedCity !== 'All Cities') {
      result = result.filter(s => s.city === selectedCity);
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter(s => selectedBrands.includes(s.brand));
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'price') {
        const priceA = a.prices[selectedFuelType as keyof typeof a.prices] ?? Infinity;
        const priceB = b.prices[selectedFuelType as keyof typeof b.prices] ?? Infinity;
        return priceA - priceB;
      } else if (sortBy === 'distance') {
        return (a.distance ?? Infinity) - (b.distance ?? Infinity);
      } else {
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      }
    });

    return result;
  }, [stationsWithDistance, selectedProvinces, searchQuery, selectedCity, selectedBrands, sortBy, selectedFuelType]);

  const stats = useMemo(
    () => calculateStats(filteredStations, selectedFuelType as keyof FuelStation['prices']),
    [filteredStations, selectedFuelType]
  );

  const handleRefresh = () => {
    loadFuelPrices(selectedProvinces, true);
  };

  const handleProvincesChange = (provinces: string[]) => {
    setSelectedProvinces(provinces);
    setSelectedCity('All Cities'); // Reset city filter when provinces change
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto shadow-2xl shadow-amber-500/30">
              <Fuel className="h-9 w-9 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-400 rounded-full border-4 border-background animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Canada FuelFinder</h2>
            <p className="text-sm text-muted-foreground mt-1">Loading fuel prices across Canada...</p>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        activeView={activeView}
        onViewChange={setActiveView}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        selectedProvinces={selectedProvinces}
        onProvincesChange={handleProvincesChange}
        onOpenFavorites={() => setShowFavorites(true)}
        onOpenAlerts={() => setShowAlerts(true)}
        onOpenRoutePlanner={() => setShowRoutePlanner(true)}
        favoritesCount={favorites.length}
        alertsCount={alerts.filter(a => a.enabled).length}
      />

      <PriceStatsBar
        stats={stats}
        selectedFuelType={selectedFuelType}
        onFuelTypeChange={setSelectedFuelType}
      />

      {activeView !== 'dashboard' && (
        <SearchFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          cities={availableCities}
          selectedBrands={selectedBrands}
          onBrandsChange={setSelectedBrands}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      )}

      <main>
        {activeView === 'map' && (
          <MapView
            stations={filteredStations}
            selectedFuelType={selectedFuelType}
            userLocation={userLocation}
          />
        )}
        {activeView === 'list' && (
          <ListView
            stations={filteredStations}
            selectedFuelType={selectedFuelType}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
        )}
        {activeView === 'dashboard' && (
          <DashboardView
            stations={filteredStations}
            selectedFuelType={selectedFuelType}
          />
        )}
      </main>

      {/* Modals */}
      <PriceAlertModal
        isOpen={showAlerts}
        onClose={() => setShowAlerts(false)}
        alerts={alerts}
        onAddAlert={addAlert}
        onRemoveAlert={removeAlert}
        onToggleAlert={toggleAlert}
      />

      <FavoritesPanel
        isOpen={showFavorites}
        onClose={() => setShowFavorites(false)}
        stations={stations}
        favorites={favorites}
        onRemoveFavorite={toggleFavorite}
        onClearAll={clearFavorites}
        selectedFuelType={selectedFuelType}
      />

      <RoutePlanner
        isOpen={showRoutePlanner}
        onClose={() => setShowRoutePlanner(false)}
        stations={filteredStations}
        userLocation={userLocation}
        selectedFuelType={selectedFuelType}
      />

      {/* Footer */}
      <footer className="border-t border-white/[0.04] bg-background">
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600">
                <Fuel className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-bold text-foreground">
                Canada Fuel<span className="text-amber-500">Finder</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-3.5 w-3.5 text-emerald-400" />
              <p className="text-xs text-muted-foreground">
                Data sourced from{' '}
                <a
                  href="https://data.ontario.ca/dataset/fuels-price-survey-information"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Official Canadian Government Sources
                </a>
              </p>
            </div>
            {lastUpdated && (
              <p className="text-[11px] text-muted-foreground/70">
                Last updated: {new Date(lastUpdated).toLocaleString()}
              </p>
            )}
            <p className="text-[11px] text-muted-foreground/50">
              © {new Date().getFullYear()} Canada FuelFinder. Accurate prices across {PROVINCES.length} provinces.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
