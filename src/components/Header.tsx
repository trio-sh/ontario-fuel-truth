import { useState } from 'react';
import { Fuel, Map, List, BarChart3, Heart, Menu, X, RefreshCw, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeaderProps {
  activeView: 'map' | 'list' | 'dashboard';
  onViewChange: (view: 'map' | 'list' | 'dashboard') => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const Header = ({ activeView, onViewChange, onRefresh, isRefreshing }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'map', label: 'Map', icon: Map },
    { key: 'list', label: 'Stations', icon: List },
    { key: 'dashboard', label: 'Insights', icon: BarChart3 },
  ] as const;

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
              <h1 className="text-lg font-bold text-foreground">Ontario Fuel Finder</h1>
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
            
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Heart className="h-4 w-4" />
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
          <span>Powered by Official Ontario Government Data – Always Accurate, No User Reports</span>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl animate-slide-up">
          <nav className="container mx-auto px-4 py-4 space-y-2">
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
