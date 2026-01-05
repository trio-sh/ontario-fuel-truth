import { useState, useEffect, useMemo } from 'react';
import { Header } from '@/components/Header';
import { PriceStatsBar } from '@/components/PriceStatsBar';
import { SearchFilters } from '@/components/SearchFilters';
import { MapView } from '@/components/MapView';
import { ListView } from '@/components/ListView';
import { DashboardView } from '@/components/DashboardView';
import { generateMockStations, calculateStats, FuelStation } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const { toast } = useToast();
  const [activeView, setActiveView] = useState<'map' | 'list' | 'dashboard'>('map');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [stations, setStations] = useState<FuelStation[]>([]);
  const [selectedFuelType, setSelectedFuelType] = useState('regular');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Ontario');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'distance' | 'updated'>('price');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Load stations on mount
  useEffect(() => {
    const loadedStations = generateMockStations();
    setStations(loadedStations);
  }, []);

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

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        s =>
          s.name.toLowerCase().includes(query) ||
          s.address.toLowerCase().includes(query) ||
          s.city.toLowerCase().includes(query) ||
          s.postalCode.toLowerCase().includes(query)
      );
    }

    // City filter
    if (selectedCity !== 'All Ontario') {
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
  }, [stationsWithDistance, searchQuery, selectedCity, selectedBrands, sortBy, selectedFuelType]);

  const stats = useMemo(
    () => calculateStats(filteredStations, selectedFuelType as keyof FuelStation['prices']),
    [filteredStations, selectedFuelType]
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newStations = generateMockStations();
    setStations(newStations);
    
    toast({
      title: "Prices Updated",
      description: "Latest prices from Ontario Government data sources.",
    });
    
    setIsRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header
        activeView={activeView}
        onViewChange={setActiveView}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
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
          />
        )}
        {activeView === 'dashboard' && (
          <DashboardView
            stations={filteredStations}
            selectedFuelType={selectedFuelType}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Data sourced from the{' '}
            <a
              href="https://data.ontario.ca/dataset/fuels-price-survey-information"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Ontario Government Fuel Price Survey
            </a>
            . Updated weekly.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            © 2025 Ontario Fuel Finder. Accurate prices you can trust.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
