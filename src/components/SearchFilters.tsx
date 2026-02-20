import { useState } from 'react';
import { Search, MapPin, Filter, ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BRANDS } from '@/lib/fuelApi';
import { cn } from '@/lib/utils';

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCity: string;
  onCityChange: (city: string) => void;
  cities: string[];
  selectedBrands: string[];
  onBrandsChange: (brands: string[]) => void;
  sortBy: 'price' | 'distance' | 'updated';
  onSortChange: (sort: 'price' | 'distance' | 'updated') => void;
}

export const SearchFilters = ({
  searchQuery,
  onSearchChange,
  selectedCity,
  onCityChange,
  cities,
  selectedBrands,
  onBrandsChange,
  sortBy,
  onSortChange,
}: SearchFiltersProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      onBrandsChange(selectedBrands.filter(b => b !== brand));
    } else {
      onBrandsChange([...selectedBrands, brand]);
    }
  };

  const clearFilters = () => {
    onSearchChange('');
    onCityChange('All Cities');
    onBrandsChange([]);
    onSortChange('price');
  };

  const hasActiveFilters = searchQuery || selectedCity !== 'All Cities' || selectedBrands.length > 0;
  const activeFilterCount = (selectedBrands.length || 0) + (selectedCity !== 'All Cities' ? 1 : 0) + (searchQuery ? 1 : 0);

  return (
    <div className="border-b border-white/[0.04] bg-background/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 py-3">
        {/* Main Search Bar */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search stations, cities, or postal codes..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 h-10 bg-white/[0.03] border-white/[0.08] rounded-xl focus:border-amber-500/50 focus:ring-amber-500/20 placeholder:text-muted-foreground/50"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-white/[0.1] text-muted-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* City Selector */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowCityDropdown(!showCityDropdown)}
              className={cn(
                "w-full sm:w-auto justify-between gap-2 min-w-[170px] h-10 rounded-xl border transition-all duration-200",
                showCityDropdown
                  ? "border-amber-500/50 bg-amber-500/5"
                  : "border-white/[0.08] hover:border-white/[0.15] bg-white/[0.03]"
              )}
            >
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="truncate text-sm">{selectedCity}</span>
              <ChevronDown className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform duration-200", showCityDropdown && "rotate-180")} />
            </Button>

            {showCityDropdown && (
              <div className="absolute top-full left-0 right-0 sm:right-auto mt-2 w-full sm:w-72 bg-card/95 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 z-50 overflow-hidden animate-scale-in">
                <div className="p-2 max-h-72 overflow-y-auto">
                  {cities.map(city => (
                    <button
                      key={city}
                      onClick={() => {
                        onCityChange(city);
                        setShowCityDropdown(false);
                      }}
                      className={cn(
                        "w-full px-3 py-2.5 text-left text-sm rounded-xl transition-all duration-150",
                        selectedCity === city
                          ? "bg-amber-500/10 text-amber-400 font-medium"
                          : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                      )}
                    >
                      {city === 'All Cities' && <span className="mr-2">📍</span>}
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Filter Toggle */}
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "gap-2 h-10 rounded-xl transition-all duration-200",
              showFilters
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg shadow-amber-500/20"
                : "border-white/[0.08] hover:border-white/[0.15] bg-white/[0.03]"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                showFilters
                  ? "bg-white/25 text-white"
                  : "bg-amber-500 text-white"
              )}>
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-white/[0.06] animate-slide-up">
            <div className="flex flex-col lg:flex-row gap-5">
              {/* Sort By */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Sort By</label>
                <div className="flex gap-1.5">
                  {[
                    { key: 'price', label: 'Lowest Price' },
                    { key: 'distance', label: 'Nearest' },
                    { key: 'updated', label: 'Recent' },
                  ].map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => onSortChange(key as 'price' | 'distance' | 'updated')}
                      className={cn(
                        "px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 border",
                        sortBy === key
                          ? "bg-amber-500/15 text-amber-400 border-amber-500/25"
                          : "bg-white/[0.02] text-muted-foreground border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="flex-1 space-y-2.5">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Gas Brands</label>
                <div className="flex flex-wrap gap-1.5">
                  {BRANDS.map(brand => (
                    <button
                      key={brand}
                      onClick={() => toggleBrand(brand)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border",
                        selectedBrands.includes(brand)
                          ? "bg-amber-500/15 text-amber-400 border-amber-500/25"
                          : "bg-white/[0.02] text-muted-foreground border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]"
                      )}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="self-start text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg"
                >
                  <X className="h-3.5 w-3.5 mr-1.5" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
