import { TrendingDown, TrendingUp, Fuel, MapPin, Droplets } from 'lucide-react';
import { PriceStats, FUEL_TYPES } from '@/lib/fuelApi';
import { cn } from '@/lib/utils';

interface PriceStatsBarProps {
  stats: PriceStats;
  selectedFuelType: string;
  onFuelTypeChange: (type: string) => void;
}

export const PriceStatsBar = ({ stats, selectedFuelType, onFuelTypeChange }: PriceStatsBarProps) => {
  return (
    <div className="border-b border-white/[0.04] bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Fuel Type Selector - Modern pill tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
            {FUEL_TYPES.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => onFuelTypeChange(key)}
                className={cn(
                  "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ease-out border",
                  selectedFuelType === key
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-500/30 shadow-lg shadow-amber-500/20"
                    : "bg-white/[0.03] text-muted-foreground border-white/[0.06] hover:bg-white/[0.06] hover:text-foreground hover:border-white/[0.1]"
                )}
              >
                <Droplets className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Stats Cards - Glassmorphism style */}
          <div className="flex items-center gap-2.5 lg:ml-auto overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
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
  const config = {
    cheap: { text: "text-emerald-400", bg: "bg-emerald-500/[0.08]", border: "border-emerald-500/20", glow: "shadow-emerald-500/5" },
    expensive: { text: "text-rose-400", bg: "bg-rose-500/[0.08]", border: "border-rose-500/20", glow: "shadow-rose-500/5" },
    default: { text: "text-foreground", bg: "bg-white/[0.04]", border: "border-white/[0.08]", glow: "" },
    info: { text: "text-blue-400", bg: "bg-blue-500/[0.08]", border: "border-blue-500/20", glow: "shadow-blue-500/5" },
  };

  const { text, bg, border, glow } = config[variant];

  return (
    <div className={cn(
      "flex items-center gap-3 px-4 py-2.5 rounded-xl border min-w-[130px] transition-all hover:scale-[1.02]",
      bg, border, glow && `shadow-lg ${glow}`
    )}>
      <div className={cn("flex items-center justify-center w-8 h-8 rounded-lg", bg)}>
        <Icon className={cn("h-4 w-4", text)} />
      </div>
      <div>
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className={cn("text-lg font-bold tabular-nums tracking-tight", text)}>
          {isCount ? value.toLocaleString() : value === 0 ? '—' : `$${value.toFixed(3)}`}
        </p>
      </div>
    </div>
  );
};
