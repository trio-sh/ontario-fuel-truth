import { TrendingUp, TrendingDown, Fuel, MapPin, BarChart3, Activity, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { FuelStation, calculateStats, generateHistoricalData, getPriceDistribution, FUEL_TYPES } from '@/lib/fuelApi';
import { cn } from '@/lib/utils';

interface DashboardViewProps {
  stations: FuelStation[];
  selectedFuelType: string;
}

export const DashboardView = ({ stations, selectedFuelType }: DashboardViewProps) => {
  const stats = calculateStats(stations, selectedFuelType as keyof FuelStation['prices']);
  const historicalData = generateHistoricalData();
  const priceDistribution = getPriceDistribution(stations, selectedFuelType as keyof FuelStation['prices']);

  // Get unique cities dynamically from station data (fixes bug with hardcoded Ontario cities)
  const uniqueCities = [...new Set(stations.map(s => s.city))].sort();

  const cityAverages = uniqueCities.map(city => {
    const cityStations = stations.filter(s => s.city === city);
    const prices = cityStations
      .map(s => s.prices[selectedFuelType as keyof typeof s.prices])
      .filter((p): p is number => p !== undefined);

    if (prices.length === 0) return null;

    return {
      city,
      average: prices.reduce((a, b) => a + b, 0) / prices.length,
      count: prices.length,
    };
  }).filter(Boolean).sort((a, b) => (a?.average || 0) - (b?.average || 0));

  // Fuel type availability
  const fuelAvailability = FUEL_TYPES.map(fuel => {
    const count = stations.filter(s => s.prices[fuel.key as keyof typeof s.prices] !== undefined).length;
    return {
      type: fuel.label,
      count,
      percentage: stations.length > 0 ? Math.round((count / stations.length) * 100) : 0,
    };
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          title="Lowest Price"
          value={stats.lowest > 0 ? `$${stats.lowest.toFixed(3)}` : '—'}
          icon={TrendingDown}
          description="Best deal available"
          variant="cheap"
        />
        <StatCard
          title="Average Price"
          value={stats.average > 0 ? `$${stats.average.toFixed(3)}` : '—'}
          icon={Activity}
          description="Across all selected"
          variant="default"
        />
        <StatCard
          title="Highest Price"
          value={stats.highest > 0 ? `$${stats.highest.toFixed(3)}` : '—'}
          icon={TrendingUp}
          description="Most expensive"
          variant="expensive"
        />
        <StatCard
          title="Stations Tracked"
          value={stats.stationCount.toLocaleString()}
          icon={MapPin}
          description="Official data sources"
          variant="info"
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Historical Trend */}
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.1] transition-colors">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/10">
              <Activity className="h-4 w-4 text-amber-400" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm">90-Day Price Trend</h3>
              <p className="text-[11px] text-muted-foreground">Historical fuel price movement</p>
            </div>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorRegular" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="date"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return `${date.getMonth() + 1}/${date.getDate()}`;
                  }}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }}
                  domain={['dataMin - 0.02', 'dataMax + 0.02']}
                  tickFormatter={(value) => `$${value.toFixed(2)}`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 18, 30, 0.95)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    padding: '10px 14px',
                  }}
                  labelStyle={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}
                  formatter={(value: number) => [`$${value.toFixed(3)}`, 'Price']}
                />
                <Area
                  type="monotone"
                  dataKey="regular"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRegular)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Price Distribution */}
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.1] transition-colors">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10">
              <BarChart3 className="h-4 w-4 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm">Price Distribution</h3>
              <p className="text-[11px] text-muted-foreground">Station count by price range</p>
            </div>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priceDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="range"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 18, 30, 0.95)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    padding: '10px 14px',
                  }}
                  formatter={(value: number) => [value, 'Stations']}
                />
                <Bar
                  dataKey="count"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  opacity={0.8}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* City Rankings & Fuel Availability */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* City Rankings */}
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.1] transition-colors">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10">
              <MapPin className="h-4 w-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm">Cheapest Cities</h3>
              <p className="text-[11px] text-muted-foreground">Ranked by average fuel price</p>
            </div>
          </div>
          <div className="space-y-3">
            {cityAverages.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No city data available for selected filters</p>
            ) : (
              cityAverages.slice(0, 8).map((city, index) => (
                <div key={city?.city} className="flex items-center gap-3">
                  <span className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold shrink-0",
                    index === 0 ? "bg-emerald-500/15 text-emerald-400" :
                    index === 1 ? "bg-amber-500/15 text-amber-400" :
                    index === 2 ? "bg-orange-500/15 text-orange-400" :
                    "bg-white/[0.04] text-muted-foreground"
                  )}>
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-foreground text-sm truncate">{city?.city}</span>
                      <span className={cn(
                        "font-bold tabular-nums text-sm shrink-0 ml-2",
                        index === 0 ? "text-emerald-400" : "text-foreground"
                      )}>
                        ${city?.average.toFixed(3)}
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          index === 0 ? "bg-gradient-to-r from-emerald-500 to-teal-500" :
                          index === 1 ? "bg-gradient-to-r from-amber-500 to-orange-500" :
                          "bg-gradient-to-r from-blue-500 to-blue-600"
                        )}
                        style={{
                          width: `${Math.min(((city?.average || 0) / (cityAverages[cityAverages.length - 1]?.average || 1)) * 100, 100)}%`
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground shrink-0 font-medium">{city?.count} stn</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Fuel Type Availability */}
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.1] transition-colors">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10">
              <Fuel className="h-4 w-4 text-violet-400" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm">Fuel Type Availability</h3>
              <p className="text-[11px] text-muted-foreground">Station coverage by fuel type</p>
            </div>
          </div>
          <div className="space-y-4">
            {fuelAvailability.map((fuel, index) => {
              const colors = ['from-amber-500 to-orange-500', 'from-blue-500 to-indigo-500', 'from-violet-500 to-purple-500', 'from-emerald-500 to-teal-500'];
              return (
                <div key={fuel.type}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-medium text-foreground text-sm">{fuel.type}</span>
                    <span className="text-xs text-muted-foreground font-medium">
                      {fuel.count} stations ({fuel.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-700 bg-gradient-to-r", colors[index % colors.length])}
                      style={{ width: `${fuel.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06]">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Data sourced from official Canadian government fuel surveys.
              Updated regularly for maximum accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  description: string;
  variant: 'cheap' | 'expensive' | 'default' | 'info';
}

const StatCard = ({ title, value, icon: Icon, description, variant }: StatCardProps) => {
  const config = {
    cheap: { border: "border-emerald-500/20", bg: "bg-emerald-500/[0.05]", icon: "text-emerald-400", iconBg: "bg-emerald-500/10" },
    expensive: { border: "border-rose-500/20", bg: "bg-rose-500/[0.05]", icon: "text-rose-400", iconBg: "bg-rose-500/10" },
    default: { border: "border-amber-500/20", bg: "bg-amber-500/[0.05]", icon: "text-amber-400", iconBg: "bg-amber-500/10" },
    info: { border: "border-blue-500/20", bg: "bg-blue-500/[0.05]", icon: "text-blue-400", iconBg: "bg-blue-500/10" },
  };

  const { border, bg, icon: iconColor, iconBg } = config[variant];

  return (
    <div className={cn(
      "relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
      border, bg
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
          <p className="text-2xl font-extrabold text-foreground mt-1.5 tracking-tight">{value}</p>
          <p className="text-[11px] text-muted-foreground mt-1">{description}</p>
        </div>
        <div className={cn("flex items-center justify-center w-10 h-10 rounded-xl", iconBg)}>
          <Icon className={cn("h-5 w-5", iconColor)} />
        </div>
      </div>
    </div>
  );
};
