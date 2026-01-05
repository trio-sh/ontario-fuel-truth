import { TrendingUp, TrendingDown, Fuel, MapPin, BarChart3, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { FuelStation, calculateStats, generateHistoricalData, getPriceDistribution, FUEL_TYPES, CITIES } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface DashboardViewProps {
  stations: FuelStation[];
  selectedFuelType: string;
}

export const DashboardView = ({ stations, selectedFuelType }: DashboardViewProps) => {
  const stats = calculateStats(stations, selectedFuelType as keyof FuelStation['prices']);
  const historicalData = generateHistoricalData();
  const priceDistribution = getPriceDistribution(stations, selectedFuelType as keyof FuelStation['prices']);

  // Calculate city averages
  const cityAverages = CITIES.slice(1).map(city => {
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
      percentage: Math.round((count / stations.length) * 100),
    };
  });

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Lowest Price"
          value={`$${stats.lowest.toFixed(3)}`}
          icon={TrendingDown}
          description="Best deal in Ontario"
          variant="cheap"
        />
        <StatCard
          title="Average Price"
          value={`$${stats.average.toFixed(3)}`}
          icon={Activity}
          description="Province-wide average"
          variant="default"
        />
        <StatCard
          title="Highest Price"
          value={`$${stats.highest.toFixed(3)}`}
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
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Historical Trend */}
        <div className="bg-gradient-card border border-border/50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">90-Day Price Trend</h3>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorRegular" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 10 }}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return `${date.getMonth() + 1}/${date.getDate()}`;
                  }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 10 }}
                  domain={['dataMin - 0.02', 'dataMax + 0.02']}
                  tickFormatter={(value) => `$${value.toFixed(2)}`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-card)',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  formatter={(value: number) => [`$${value.toFixed(3)}`, 'Price']}
                />
                <Area
                  type="monotone"
                  dataKey="regular"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRegular)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Price Distribution */}
        <div className="bg-gradient-card border border-border/50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Price Distribution</h3>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priceDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="range" 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 10 }}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [value, 'Stations']}
                />
                <Bar 
                  dataKey="count" 
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* City Rankings & Fuel Availability */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* City Rankings */}
        <div className="bg-gradient-card border border-border/50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Cheapest Cities</h3>
          </div>
          <div className="space-y-3">
            {cityAverages.slice(0, 8).map((city, index) => (
              <div key={city?.city} className="flex items-center gap-3">
                <span className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                  index === 0 ? "bg-cheap text-accent-foreground" :
                  index === 1 ? "bg-secondary text-secondary-foreground" :
                  index === 2 ? "bg-secondary text-secondary-foreground" :
                  "bg-muted text-muted-foreground"
                )}>
                  {index + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{city?.city}</span>
                    <span className={cn(
                      "font-bold tabular-nums",
                      index === 0 ? "text-cheap" : "text-foreground"
                    )}>
                      ${city?.average.toFixed(3)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full mt-1 overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all",
                        index === 0 ? "bg-cheap" : "bg-primary"
                      )}
                      style={{ 
                        width: `${((city?.average || 0) / (cityAverages[cityAverages.length - 1]?.average || 1)) * 100}%` 
                      }}
                    />
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{city?.count} stations</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fuel Type Availability */}
        <div className="bg-gradient-card border border-border/50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Fuel className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Fuel Type Availability</h3>
          </div>
          <div className="space-y-4">
            {fuelAvailability.map((fuel) => (
              <div key={fuel.type}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">{fuel.type}</span>
                  <span className="text-sm text-muted-foreground">
                    {fuel.count} stations ({fuel.percentage}%)
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-primary rounded-full transition-all"
                    style={{ width: `${fuel.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              Data sourced from the official Ontario Government Fuel Price Survey. 
              Updated weekly for maximum accuracy.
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
  const variantStyles = {
    cheap: "border-cheap/30 bg-cheap/5",
    expensive: "border-expensive/30 bg-expensive/5",
    default: "border-primary/30 bg-primary/5",
    info: "border-info/30 bg-info/5",
  };

  const iconStyles = {
    cheap: "text-cheap",
    expensive: "text-expensive",
    default: "text-primary",
    info: "text-info",
  };

  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl border p-4 transition-all hover:shadow-card",
      variantStyles[variant]
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
        <Icon className={cn("h-5 w-5", iconStyles[variant])} />
      </div>
    </div>
  );
};
