import { Star, X, Navigation, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FuelStation } from '@/lib/fuelApi';
import { cn } from '@/lib/utils';

interface FavoritesPanelProps {
  isOpen: boolean;
  onClose: () => void;
  stations: FuelStation[];
  favorites: string[];
  onRemoveFavorite: (id: string) => void;
  onClearAll: () => void;
  selectedFuelType: string;
}

export const FavoritesPanel = ({
  isOpen,
  onClose,
  stations,
  favorites,
  onRemoveFavorite,
  onClearAll,
  selectedFuelType,
}: FavoritesPanelProps) => {
  const favoriteStations = stations.filter(s => favorites.includes(s.id));

  const handleNavigate = (station: FuelStation) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`,
      '_blank'
    );
  };

  return (
    <div
      className={cn(
        "fixed top-0 right-0 z-50 h-full w-full max-w-md bg-card border-l border-border shadow-card transition-transform duration-300",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10">
            <Star className="h-5 w-5 text-warning fill-warning" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Favorites</h2>
            <p className="text-sm text-muted-foreground">
              {favoriteStations.length} saved station{favoriteStations.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Stations List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: 'calc(100vh - 140px)' }}>
        {favoriteStations.length === 0 ? (
          <div className="text-center py-12">
            <Star className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No favorites yet</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              Tap the star icon on any station to save it to your favorites for quick access
            </p>
          </div>
        ) : (
          favoriteStations.map(station => {
            const price = station.prices[selectedFuelType as keyof typeof station.prices];
            
            return (
              <div
                key={station.id}
                className="bg-secondary/50 border border-border/50 rounded-xl p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground truncate">{station.name}</h4>
                    <p className="text-sm text-muted-foreground truncate">
                      {station.address}, {station.city}
                    </p>
                    <p className="text-xs text-muted-foreground">{station.province}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-foreground tabular-nums">
                      ${price?.toFixed(3) || 'N/A'}
                    </p>
                    <p className="text-xs text-muted-foreground">{selectedFuelType}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleNavigate(station)}
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Navigate
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemoveFavorite(station.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      {favoriteStations.length > 0 && (
        <div className="p-4 border-t border-border/50">
          <Button
            variant="outline"
            className="w-full text-destructive hover:bg-destructive/10"
            onClick={onClearAll}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All Favorites
          </Button>
        </div>
      )}
    </div>
  );
};
