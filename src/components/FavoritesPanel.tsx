import { Star, X, Navigation, Trash2, Heart } from 'lucide-react';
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
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-full max-w-md bg-card/95 backdrop-blur-2xl border-l border-white/[0.06] shadow-2xl shadow-black/50 transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
              <Heart className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">Favorites</h2>
              <p className="text-xs text-muted-foreground">
                {favoriteStations.length} saved station{favoriteStations.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/[0.06]">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Stations List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: 'calc(100vh - 140px)' }}>
          {favoriteStations.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-5">
                <Star className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">No favorites yet</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                Tap the star icon on any station to save it here for quick access
              </p>
            </div>
          ) : (
            favoriteStations.map(station => {
              const price = station.prices[selectedFuelType as keyof typeof station.prices];

              return (
                <div
                  key={station.id}
                  className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 hover:border-white/[0.1] transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate text-sm">{station.name}</h4>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {station.address}, {station.city}
                      </p>
                      {station.province && (
                        <p className="text-[10px] text-muted-foreground/70 mt-0.5 font-medium uppercase tracking-wider">{station.province}</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xl font-extrabold text-foreground tabular-nums tracking-tight">
                        {price ? `$${price.toFixed(3)}` : 'N/A'}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{selectedFuelType}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.06]">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 h-9 rounded-xl border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.04] text-xs"
                      onClick={() => handleNavigate(station)}
                    >
                      <Navigation className="h-3.5 w-3.5 mr-2" />
                      Navigate
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-xl text-muted-foreground hover:text-rose-400 hover:bg-rose-500/10"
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
          <div className="p-4 border-t border-white/[0.06]">
            <Button
              variant="outline"
              className="w-full rounded-xl border-rose-500/20 text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 h-10"
              onClick={onClearAll}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Favorites
            </Button>
          </div>
        )}
      </div>
    </>
  );
};
