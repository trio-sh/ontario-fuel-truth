import { MapPin, Clock, Star, Navigation, ExternalLink } from 'lucide-react';
import { FuelStation, FUEL_TYPES } from '@/lib/fuelApi';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface StationCardProps {
  station: FuelStation;
  selectedFuelType: string;
  lowestPrice: number;
  onNavigate?: (station: FuelStation) => void;
  onToggleFavorite?: (stationId: string) => void;
  isFavorite?: boolean;
}

export const StationCard = ({ station, selectedFuelType, lowestPrice, onNavigate, onToggleFavorite, isFavorite = false }: StationCardProps) => {
  const currentPrice = station.prices[selectedFuelType as keyof typeof station.prices];
  const isLowest = currentPrice === lowestPrice;
  const lastUpdated = new Date(station.lastUpdated);
  const daysAgo = Math.floor((Date.now() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24));

  const getBrandColor = (brand: string) => {
    const colors: Record<string, string> = {
      'Petro-Canada': 'bg-red-500',
      'Esso': 'bg-blue-500',
      'Shell': 'bg-yellow-500',
      'Canadian Tire Gas+': 'bg-green-500',
      'Mobil': 'bg-red-600',
      'Pioneer': 'bg-orange-500',
      'Ultramar': 'bg-blue-600',
      'Costco': 'bg-red-700',
      'Husky': 'bg-orange-600',
      'Sunoco': 'bg-yellow-600',
    };
    return colors[brand] || 'bg-primary';
  };

  return (
    <div className={cn(
      "group relative bg-gradient-card border border-border/50 rounded-xl p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-card",
      isLowest && "ring-2 ring-cheap/50 border-cheap/30"
    )}>
      {isLowest && (
        <div className="absolute -top-2 -right-2 px-2 py-1 bg-cheap text-accent-foreground text-xs font-bold rounded-full shadow-sm">
          LOWEST
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Brand Icon */}
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl text-white font-bold text-lg shrink-0", getBrandColor(station.brand))}>
          {station.brand.charAt(0)}
        </div>

        {/* Station Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground truncate">{station.name}</h3>
              <p className="text-sm text-muted-foreground">{station.brand}</p>
            </div>
            
            {/* Main Price */}
            <div className="text-right">
              <div className={cn(
                "text-2xl font-bold tabular-nums",
                isLowest ? "text-cheap" : "text-foreground"
              )}>
                ${currentPrice?.toFixed(3) || 'N/A'}
              </div>
              <div className="text-xs text-muted-foreground">
                {FUEL_TYPES.find(f => f.key === selectedFuelType)?.label}
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="truncate">{station.address}, {station.city}</span>
          </div>

          {/* All Fuel Prices */}
          <div className="flex flex-wrap gap-2 mt-3">
            {Object.entries(station.prices).map(([type, price]) => {
              if (price === undefined) return null;
              const fuelInfo = FUEL_TYPES.find(f => f.key === type);
              return (
                <div
                  key={type}
                  className={cn(
                    "px-2 py-1 rounded-md text-xs font-medium",
                    type === selectedFuelType
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {fuelInfo?.label}: ${price.toFixed(3)}
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo} days ago`}
              </span>
              {station.distance !== undefined && (
                <span className="flex items-center gap-1">
                  <Navigation className="h-3 w-3" />
                  {station.distance.toFixed(1)} km
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn("h-8 w-8", isFavorite && "text-warning")} 
                onClick={() => onToggleFavorite?.(station.id)}
              >
                <Star className={cn("h-4 w-4", isFavorite && "fill-warning")} />
              </Button>
              <Button variant="outline" size="sm" className="h-8" onClick={() => onNavigate?.(station)}>
                <ExternalLink className="h-3 w-3 mr-1" />
                Navigate
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
