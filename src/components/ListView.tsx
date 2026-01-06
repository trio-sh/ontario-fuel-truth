import { FuelStation } from '@/lib/fuelApi';
import { StationCard } from './StationCard';

interface ListViewProps {
  stations: FuelStation[];
  selectedFuelType: string;
  onToggleFavorite?: (stationId: string) => void;
  isFavorite?: (stationId: string) => boolean;
}

export const ListView = ({ stations, selectedFuelType, onToggleFavorite, isFavorite }: ListViewProps) => {
  const prices = stations
    .map(s => s.prices[selectedFuelType as keyof typeof s.prices])
    .filter((p): p is number => p !== undefined);
  const lowestPrice = Math.min(...prices);

  const handleNavigate = (station: FuelStation) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`,
      '_blank'
    );
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{stations.length}</span> stations
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stations.map(station => (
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

      {stations.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <span className="text-2xl">⛽</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No stations found</h3>
          <p className="text-muted-foreground max-w-md">
            Try adjusting your search or filters to find fuel stations in your area.
          </p>
        </div>
      )}
    </div>
  );
};
