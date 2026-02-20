import { useState, useRef, useEffect } from 'react';
import { Fuel, Map, List, BarChart3, Heart, Menu, X, RefreshCw, Shield, Bell, Route, ChevronDown, Globe } from 'lucide-react';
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
  const provinceMenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { key: 'map', label: 'Map', icon: Map },
    { key: 'list', label: 'Stations', icon: List },
    { key: 'dashboard', label: 'Analytics', icon: BarChart3 },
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

  // Close province menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (provinceMenuRef.current && !provinceMenuRef.current.contains(event.target as Node)) {
        setShowProvinceMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Glassmorphism nav bar */}
      <div className="border-b border-white/[0.06] bg-background/70 backdrop-blur-2xl backdrop-saturate-150">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/20">
                <Fuel className="h-5 w-5 text-white" />
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-background animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-bold tracking-tight text-foreground">
                  Canada Fuel<span className="text-amber-500">Finder</span>
                </h1>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <p className="text-[11px] font-medium text-emerald-400/90 uppercase tracking-wider">Live Official Data</p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation - Pill tabs */}
            <nav className="hidden md:flex items-center bg-white/[0.04] rounded-full p-1 border border-white/[0.06]">
              {navItems.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => onViewChange(key)}
                  className={cn(
                    "relative flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-out",
                    activeView === key
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/[0.06]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5">
              {/* Province Selector */}
              <div className="relative" ref={provinceMenuRef}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowProvinceMenu(!showProvinceMenu)}
                  className={cn(
                    "hidden sm:flex gap-2 h-9 px-3 rounded-full border transition-all duration-200",
                    showProvinceMenu
                      ? "border-amber-500/50 bg-amber-500/10 text-amber-500"
                      : "border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.04]"
                  )}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline text-xs font-medium">
                    {selectedProvinces.length === PROVINCES.length
                      ? 'All Canada'
                      : selectedProvinces.length === 1
                        ? selectedProvinces[0]
                        : `${selectedProvinces.length} Provinces`}
                  </span>
                  <ChevronDown className={cn("h-3 w-3 transition-transform duration-200", showProvinceMenu && "rotate-180")} />
                </Button>

                {showProvinceMenu && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-card/95 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 z-50 overflow-hidden animate-scale-in">
                    <div className="p-3 border-b border-white/[0.06]">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Provinces</p>
                        <span className="text-[10px] text-muted-foreground bg-white/[0.06] px-2 py-0.5 rounded-full">
                          {selectedProvinces.length} selected
                        </span>
                      </div>
                    </div>
                    <div className="p-1.5 max-h-72 overflow-y-auto">
                      {PROVINCES.map(province => (
                        <button
                          key={province.code}
                          onClick={() => toggleProvince(province.code)}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-all duration-150",
                            selectedProvinces.includes(province.code)
                              ? "bg-amber-500/10 text-amber-400"
                              : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                          )}
                        >
                          <span className="text-base">{province.flag}</span>
                          <span className="flex-1 text-left font-medium">{province.name}</span>
                          <div className={cn(
                            "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
                            selectedProvinces.includes(province.code)
                              ? "border-amber-500 bg-amber-500"
                              : "border-white/20"
                          )}>
                            {selectedProvinces.includes(province.code) && (
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="p-2 border-t border-white/[0.06]">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs h-8 rounded-xl hover:bg-amber-500/10 hover:text-amber-400"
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

              <div className="hidden sm:flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onRefresh}
                  disabled={isRefreshing}
                  className="h-9 w-9 rounded-full hover:bg-white/[0.06]"
                >
                  <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full hover:bg-white/[0.06]"
                  onClick={onOpenRoutePlanner}
                >
                  <Route className="h-4 w-4" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full hover:bg-white/[0.06] relative"
                  onClick={onOpenAlerts}
                >
                  <Bell className="h-4 w-4" />
                  {alertsCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-lg shadow-amber-500/30">
                      {alertsCount}
                    </span>
                  )}
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full hover:bg-white/[0.06] relative"
                  onClick={onOpenFavorites}
                >
                  <Heart className="h-4 w-4" />
                  {favoritesCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-lg shadow-rose-500/30">
                      {favoritesCount}
                    </span>
                  )}
                </Button>
              </div>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9 rounded-full"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Banner */}
        <div className="border-t border-white/[0.04] bg-emerald-500/[0.03]">
          <div className="container mx-auto px-4 sm:px-6 flex items-center justify-center gap-2 py-1.5">
            <Shield className="h-3 w-3 text-emerald-400" />
            <span className="text-[11px] font-medium text-emerald-400/80">
              Verified by Official Canadian Government Sources — No User Reports
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.06] bg-background/95 backdrop-blur-2xl animate-slide-up">
          <nav className="container mx-auto px-4 py-4 space-y-3">
            {/* Mobile Province Selector */}
            <div className="pb-3 border-b border-white/[0.06]">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Provinces</p>
              <div className="flex flex-wrap gap-2">
                {PROVINCES.map(province => (
                  <button
                    key={province.code}
                    onClick={() => toggleProvince(province.code)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 border",
                      selectedProvinces.includes(province.code)
                        ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                        : "bg-white/[0.03] text-muted-foreground border-white/[0.06] hover:border-white/[0.12]"
                    )}
                  >
                    <span>{province.flag}</span>
                    <span>{province.code === 'British Columbia' ? 'BC' : province.code.length > 8 ? province.code.slice(0, 6) + '.' : province.code}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Nav Items */}
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => {
                  onViewChange(key);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  activeView === key
                    ? "bg-gradient-to-r from-amber-500/15 to-orange-500/10 text-amber-400 border border-amber-500/20"
                    : "text-muted-foreground hover:bg-white/[0.04] border border-transparent"
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}

            {/* Mobile Action Buttons */}
            <div className="pt-2 border-t border-white/[0.06] grid grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-white/[0.08] h-10"
                onClick={() => { onOpenRoutePlanner(); setMobileMenuOpen(false); }}
              >
                <Route className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-white/[0.08] h-10 relative"
                onClick={() => { onOpenAlerts(); setMobileMenuOpen(false); }}
              >
                <Bell className="h-4 w-4" />
                {alertsCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                    {alertsCount}
                  </span>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-white/[0.08] h-10 relative"
                onClick={() => { onOpenFavorites(); setMobileMenuOpen(false); }}
              >
                <Heart className="h-4 w-4" />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                    {favoritesCount}
                  </span>
                )}
              </Button>
            </div>

            <Button
              variant="outline"
              className="w-full rounded-xl border-white/[0.08] h-10"
              onClick={() => {
                onRefresh();
                setMobileMenuOpen(false);
              }}
              disabled={isRefreshing}
            >
              <RefreshCw className={cn("h-4 w-4 mr-2", isRefreshing && "animate-spin")} />
              Refresh Prices
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
