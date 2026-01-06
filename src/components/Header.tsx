import { useState } from 'react';
import { Fuel, Map, List, BarChart3, Heart, Menu, X, RefreshCw, Shield, Bell, Route } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PROVINCES } from '@/lib/fuelApi';

interface HeaderProps {
  activeView: 'map' | 'list' | 'dashboard';
  onViewChange: (view: 'map' | 'list' | 'dashboard') => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  selectedProvinces: string[];
  onProvincesChange: (provinces: string[]) => void;
  onOpenFavorites: () => void;
  onOpenAlerts: () => void;
  onOpenRoutePlanner: () => void;
  favoritesCount: number;
  alertsCount: number;
}

export const Header = ({ 
  activeView, 
  onViewChange, 
  onRefresh, 
  isRefreshing,
  selectedProvinces,
  onProvincesChange,
  onOpenFavorites,
  onOpenAlerts,
  onOpenRoutePlanner,
  favoritesCount,
  alertsCount,
}: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProvinceMenu, setShowProvinceMenu] = useState(false);

  const navItems = [
    { key: 'map', label: 'Map', icon: Map },
    { key: 'list', label: 'Stations', icon: List },
    { key: 'dashboard', label: 'Insights', icon: BarChart3 },
  ] as const;

  const toggleProvince = (code: string) => {
    if (selectedProvinces.includes(code)) {
      if (selectedProvinces.length > 1) {
        onProvincesChange(selectedProvinces.filter(p => p !== code));
      }
    } else {
      onProvincesChange([...selectedProvinces, code]);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-button">
              <Fuel className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground">Canada Fuel Finder</h1>
              <p className="text-xs text-muted-foreground">Official Government Data</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-xl bg-secondary/50 p-1">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => onViewChange(key)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeView === key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Province Selector */}
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowProvinceMenu(!showProvinceMenu)}
                className="hidden sm:flex gap-2"
              >
                <span className="text-lg">🍁</span>
                <span className="hidden lg:inline">
                  {selectedProvinces.length === 1 
                    ? selectedProvinces[0] 
                    : `${selectedProvinces.length} Provinces`}
                </span>
              </Button>
              
              {showProvinceMenu && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-card z-50 animate-scale-in">
                  <div className="p-2 border-b border-border/50">
                    <p className="text-xs font-medium text-muted-foreground px-2 py-1">Select Provinces</p>
                  </div>
                  <div className="p-1 max-h-64 overflow-y-auto">
                    {PROVINCES.map(province => (
                      <button
                        key={province.code}
                        onClick={() => toggleProvince(province.code)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors",
                          selectedProvinces.includes(province.code)
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-secondary"
                        )}
                      >
                        <span>{province.flag}</span>
                        <span>{province.name}</span>
                        {selectedProvinces.includes(province.code) && (
                          <span className="ml-auto text-primary">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="p-2 border-t border-border/50">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => {
                        onProvincesChange(PROVINCES.map(p => p.code));
                        setShowProvinceMenu(false);
                      }}
                    >
                      Select All Canada
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="hidden sm:flex"
            >
              <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
              <span className="hidden lg:inline">Refresh</span>
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:flex relative"
              onClick={onOpenRoutePlanner}
            >
              <Route className="h-4 w-4" />
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:flex relative"
              onClick={onOpenAlerts}
            >
              <Bell className="h-4 w-4" />
              {alertsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  {alertsCount}
                </span>
              )}
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:flex relative"
              onClick={onOpenFavorites}
            >
              <Heart className="h-4 w-4" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-warning text-warning-foreground text-xs rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Trust Banner */}
        <div className="flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground border-t border-border/30">
          <Shield className="h-3 w-3 text-accent" />
          <span>Powered by Official Canadian Government Data – Always Accurate, No User Reports</span>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl animate-slide-up">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            {/* Mobile Province Selector */}
            <div className="pb-3 border-b border-border/50">
              <p className="text-xs font-medium text-muted-foreground mb-2">Select Provinces</p>
              <div className="flex flex-wrap gap-2">
                {PROVINCES.map(province => (
                  <button
                    key={province.code}
                    onClick={() => toggleProvince(province.code)}
                    className={cn(
                      "flex items-center gap-1 px-2 py-1 text-xs rounded-md transition-colors",
                      selectedProvinces.includes(province.code)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    <span>{province.flag}</span>
                    <span>{province.code === 'British Columbia' ? 'BC' : province.code.slice(0, 3)}</span>
                  </button>
                ))}
              </div>
            </div>

            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => {
                  onViewChange(key);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  activeView === key
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
            <div className="pt-2 border-t border-border/50">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  onRefresh();
                  setMobileMenuOpen(false);
                }}
                disabled={isRefreshing}
              >
                <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
                Refresh Prices
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
