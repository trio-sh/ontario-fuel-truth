import { TrendingDown, TrendingUp, Fuel, MapPin } from 'lucide-react';
import { PriceStats, FUEL_TYPES } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface PriceStatsBarProps {
  stats: PriceStats;
  selectedFuelType: string;
  onFuelTypeChange: (type: string) => void;
}

export const PriceStatsBar = ({ stats, selectedFuelType, onFuelTypeChange }: PriceStatsBarProps) => {
  return (
    <div className="border-b border-border/50 bg-gradient-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Fuel Type Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            {FUEL_TYPES.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => onFuelTypeChange(key)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200",
                  selectedFuelType === key
                    ? "bg-primary text-primary-foreground shadow-button"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Fuel className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="flex items-center gap-3 lg:ml-auto overflow-x-auto pb-2 lg:pb-0">
            <StatCard
              label="Lowest"
              value={stats.lowest}
              icon={TrendingDown}
              variant="cheap"
            />
            <StatCard
              label="Average"
              value={stats.average}
              icon={Fuel}
              variant="default"
            />
            <StatCard
              label="Highest"
              value={stats.highest}
              icon={TrendingUp}
              variant="expensive"
            />
            <StatCard
              label="Stations"
              value={stats.stationCount}
              icon={MapPin}
              variant="info"
              isCount
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  variant: 'cheap' | 'expensive' | 'default' | 'info';
  isCount?: boolean;
}

const StatCard = ({ label, value, icon: Icon, variant, isCount }: StatCardProps) => {
  const variantStyles = {
    cheap: "text-cheap",
    expensive: "text-expensive",
    default: "text-foreground",
    info: "text-info",
  };

  return (
    <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-secondary/30 min-w-[120px]">
      <Icon className={cn("h-4 w-4", variantStyles[variant])} />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("text-lg font-bold tabular-nums", variantStyles[variant])}>
          {isCount ? value.toLocaleString() : `$${value.toFixed(3)}`}
        </p>
      </div>
    </div>
  );
};
