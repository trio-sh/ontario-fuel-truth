import { FuelStation } from '@/lib/fuelApi';
import { StationCard } from './StationCard';
import { Fuel, SearchX, MapPinOff } from 'lucide-react';

interface ListViewProps {
  stations: FuelStation[];
  selectedFuelType: string;
  onToggleFavorite?: (stationId: string) => void;
  isFavorite?: (stationId: string) => boolean;
}

export const ListView = ({
  stations,
  selectedFuelType,
  onToggleFavorite,
  isFavorite,
}: ListViewProps) => {
  const prices = stations
    .map((s) => s.prices[selectedFuelType as keyof typeof s.prices])
    .filter((p): p is number => p !== undefined);
  const lowestPrice = prices.length > 0 ? Math.min(...prices) : 0;

  const handleNavigate = (station: FuelStation) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`,
      '_blank'
    );
  };

  if (stations.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-6">
      {/* Results Header */}
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
            <Fuel className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {stations.length} Station{stations.length !== 1 ? 's' : ''} Found
            </h2>
            <p className="text-xs text-muted-foreground">
              Sorted by best price
            </p>
          </div>
        </div>

        {lowestPrice > 0 && (
          <div className="hidden sm:block rounded-lg bg-emerald-500/10 px-3 py-1.5">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Lowest: ${lowestPrice.toFixed(3)}/L
            </span>
          </div>
        )}
      </header>

      {/* Station Grid */}
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {stations.map((station) => (
          <StationCard
            key={station.id}
            station={station}
            selectedFuelType={selectedFuelType}
            lowestPrice={lowestPrice}
            onNavigate={handleNavigate}
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite?.(station.id)}
          />
        ))}
      </div>
    </div>
  );
};

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-28 text-center">
      <div className="relative mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-muted/60 ring-1 ring-border/50">
          <MapPinOff className="h-8 w-8 text-muted-foreground/40" />
        </div>
        <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-background ring-1 ring-border">
          <SearchX className="h-3.5 w-3.5 text-muted-foreground/60" />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-foreground">
        No stations found
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Try adjusting your search filters or selecting different provinces to find fuel stations in your area.
      </p>
    </div>
  );
}
