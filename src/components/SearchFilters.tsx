import { useState } from 'react';
import { Search, MapPin, Filter, ChevronDown, X } from 'lucide-react';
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

  return (
    <div className="border-b border-border/50 bg-background">
      <div className="container mx-auto px-4 py-3">
        {/* Main Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by city, address, or postal code..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-secondary/30 border-border/50 focus:border-primary"
            />
          </div>

          {/* City Selector */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowCityDropdown(!showCityDropdown)}
              className="w-full sm:w-auto justify-between gap-2 min-w-[160px]"
            >
              <MapPin className="h-4 w-4" />
              <span className="truncate">{selectedCity}</span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", showCityDropdown && "rotate-180")} />
            </Button>

            {showCityDropdown && (
              <div className="absolute top-full left-0 right-0 sm:right-auto mt-2 w-full sm:w-64 bg-popover border border-border rounded-lg shadow-card z-50 max-h-64 overflow-y-auto animate-scale-in">
                {cities.map(city => (
                  <button
                    key={city}
                    onClick={() => {
                      onCityChange(city);
                      setShowCityDropdown(false);
                    }}
                    className={cn(
                      "w-full px-4 py-2 text-left text-sm transition-colors hover:bg-secondary",
                      selectedCity === city && "bg-primary/10 text-primary"
                    )}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filter Toggle */}
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground text-primary text-xs">
                {(selectedBrands.length || 0) + (selectedCity !== 'All Cities' ? 1 : 0)}
              </span>
            )}
          </Button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-border/50 animate-slide-up">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Sort By */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Sort By</label>
                <div className="flex gap-2">
                  {[
                    { key: 'price', label: 'Price' },
                    { key: 'distance', label: 'Distance' },
                    { key: 'updated', label: 'Recently Updated' },
                  ].map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => onSortChange(key as 'price' | 'distance' | 'updated')}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                        sortBy === key
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="flex-1 space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Brands</label>
                <div className="flex flex-wrap gap-2">
                  {BRANDS.map(brand => (
                    <button
                      key={brand}
                      onClick={() => toggleBrand(brand)}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                        selectedBrands.includes(brand)
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="self-start">
                  <X className="h-4 w-4 mr-1" />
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
