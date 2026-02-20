import { MapPin, Clock, Star, Navigation, ExternalLink, Zap } from 'lucide-react';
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

const BRAND_COLORS: Record<string, { gradient: string; accent: string }> = {
  'Petro-Canada': { gradient: 'from-red-500 to-rose-600', accent: 'bg-red-500' },
  'Esso': { gradient: 'from-sky-500 to-blue-600', accent: 'bg-sky-500' },
  'Shell': { gradient: 'from-amber-400 to-yellow-500', accent: 'bg-amber-400' },
  'Canadian Tire Gas+': { gradient: 'from-emerald-500 to-green-600', accent: 'bg-emerald-500' },
  'Mobil': { gradient: 'from-red-600 to-rose-700', accent: 'bg-red-600' },
  'Pioneer': { gradient: 'from-orange-500 to-amber-600', accent: 'bg-orange-500' },
  'Ultramar': { gradient: 'from-indigo-500 to-blue-700', accent: 'bg-indigo-500' },
  'Costco': { gradient: 'from-red-600 to-red-700', accent: 'bg-red-600' },
  'Husky': { gradient: 'from-orange-500 to-orange-600', accent: 'bg-orange-500' },
  'Sunoco': { gradient: 'from-yellow-500 to-yellow-600', accent: 'bg-yellow-500' },
  'Co-op': { gradient: 'from-teal-500 to-cyan-600', accent: 'bg-teal-500' },
};

const DEFAULT_BRAND_COLOR = { gradient: 'from-slate-500 to-slate-600', accent: 'bg-slate-500' };

function formatUpdatedLabel(lastUpdated: Date): string {
  const daysAgo = Math.floor((Date.now() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24));
  if (daysAgo === 0) return 'Updated today';
  if (daysAgo === 1) return 'Updated yesterday';
  return `Updated ${daysAgo}d ago`;
}

export const StationCard = ({
  station,
  selectedFuelType,
  lowestPrice,
  onNavigate,
  onToggleFavorite,
  isFavorite = false,
}: StationCardProps) => {
  const currentPrice = station.prices[selectedFuelType as keyof typeof station.prices];
  const isLowest = currentPrice === lowestPrice && currentPrice !== undefined;
  const brandColor = BRAND_COLORS[station.brand] ?? DEFAULT_BRAND_COLOR;
  const fuelLabel = FUEL_TYPES.find((f) => f.key === selectedFuelType)?.label;

  const availablePrices = Object.entries(station.prices).filter(
    ([, price]) => price !== undefined
  ) as [string, number][];

  return (
    <article
      className={cn(
        'group relative isolate overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all duration-300',
        'hover:shadow-lg hover:shadow-black/10 hover:-translate-y-0.5',
        isLowest
          ? 'border-emerald-500/40 ring-1 ring-emerald-500/20 shadow-emerald-500/5'
          : 'border-border/60 hover:border-border'
      )}
    >
      {/* Subtle top accent bar */}
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100',
          brandColor.gradient,
          isLowest && 'opacity-100 !bg-gradient-to-r from-emerald-400 to-teal-500'
        )}
      />

      {/* Best Price Badge */}
      {isLowest && (
        <div className="absolute -top-px right-5 z-10">
          <div className="flex items-center gap-1.5 rounded-b-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg shadow-emerald-500/25">
            <Zap className="h-3 w-3" />
            Best Price
          </div>
        </div>
      )}

      <div className="p-5">
        {/* Header: brand logo, name, price */}
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-base font-bold text-white shadow-md',
              brandColor.gradient
            )}
            aria-hidden="true"
          >
            {station.brand.charAt(0)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold leading-snug text-foreground">
                  {station.name}
                </h3>
                <span className="text-xs font-medium text-muted-foreground">
                  {station.brand}
                </span>
              </div>

              <div className="shrink-0 text-right">
                <span
                  className={cn(
                    'block text-2xl font-extrabold tabular-nums tracking-tight leading-none',
                    isLowest
                      ? 'text-emerald-500 dark:text-emerald-400'
                      : currentPrice
                        ? 'text-foreground'
                        : 'text-muted-foreground/60'
                  )}
                >
                  {currentPrice !== undefined ? `$${currentPrice.toFixed(3)}` : 'N/A'}
                </span>
                {fuelLabel && (
                  <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                    {fuelLabel} /L
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
          <span className="truncate">
            {station.address}, {station.city}
            {station.province ? `, ${station.province}` : ''}
          </span>
        </div>

        {/* Fuel Price Chips */}
        {availablePrices.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {availablePrices.map(([type, price]) => {
              const info = FUEL_TYPES.find((f) => f.key === type);
              const isSelected = type === selectedFuelType;
              return (
                <span
                  key={type}
                  className={cn(
                    'inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums ring-1 ring-inset transition-colors',
                    isSelected
                      ? 'bg-primary/10 text-primary ring-primary/20'
                      : 'bg-muted/50 text-muted-foreground ring-border/50'
                  )}
                >
                  {info?.label}: ${price.toFixed(3)}
                </span>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3.5">
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 opacity-60" />
              {formatUpdatedLabel(new Date(station.lastUpdated))}
            </span>
            {station.distance !== undefined && (
              <span className="inline-flex items-center gap-1">
                <Navigation className="h-3 w-3 opacity-60" />
                {station.distance.toFixed(1)} km
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'h-8 w-8 rounded-full transition-colors',
                isFavorite
                  ? 'text-amber-500 hover:text-amber-600 hover:bg-amber-500/10'
                  : 'text-muted-foreground/60 hover:text-amber-500 hover:bg-muted/60'
              )}
              onClick={() => onToggleFavorite?.(station.id)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={cn('h-4 w-4', isFavorite && 'fill-amber-500')} />
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 rounded-full border-border/60 px-3 text-xs font-medium hover:bg-accent"
              onClick={() => onNavigate?.(station)}
            >
              <ExternalLink className="h-3 w-3" />
              Navigate
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
