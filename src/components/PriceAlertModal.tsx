import { useState } from 'react';
import { Bell, BellOff, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { FUEL_TYPES, PROVINCES } from '@/lib/fuelApi';
import { PriceAlert } from '@/hooks/usePriceAlerts';
import { cn } from '@/lib/utils';

interface PriceAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: PriceAlert[];
  onAddAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  onRemoveAlert: (id: string) => void;
  onToggleAlert: (id: string) => void;
}

export const PriceAlertModal = ({
  isOpen,
  onClose,
  alerts,
  onAddAlert,
  onRemoveAlert,
  onToggleAlert,
}: PriceAlertModalProps) => {
  const [fuelType, setFuelType] = useState('regular');
  const [targetPrice, setTargetPrice] = useState('1.40');
  const [province, setProvince] = useState<string>('');

  if (!isOpen) return null;

  const handleAddAlert = () => {
    const price = parseFloat(targetPrice);
    if (isNaN(price) || price <= 0) return;

    onAddAlert({
      fuelType,
      targetPrice: price,
      province: province || undefined,
      enabled: true,
    });

    setTargetPrice('1.40');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg mx-4 bg-card border border-border rounded-2xl shadow-card animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Price Alerts</h2>
              <p className="text-sm text-muted-foreground">Get notified when prices drop</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Add New Alert */}
        <div className="p-4 border-b border-border/50 bg-secondary/30">
          <p className="text-sm font-medium text-foreground mb-3">Create New Alert</p>
          <div className="grid grid-cols-2 gap-3">
            <Select value={fuelType} onValueChange={setFuelType}>
              <SelectTrigger>
                <SelectValue placeholder="Fuel Type" />
              </SelectTrigger>
              <SelectContent>
                {FUEL_TYPES.map(fuel => (
                  <SelectItem key={fuel.key} value={fuel.key}>
                    {fuel.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                type="number"
                step="0.01"
                min="0.50"
                max="3.00"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="pl-7"
                placeholder="Target Price"
              />
            </div>

            <Select value={province} onValueChange={setProvince}>
              <SelectTrigger>
                <SelectValue placeholder="All Provinces" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Provinces</SelectItem>
                {PROVINCES.map(p => (
                  <SelectItem key={p.code} value={p.code}>
                    {p.flag} {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button onClick={handleAddAlert} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Alert
            </Button>
          </div>
        </div>

        {/* Existing Alerts */}
        <div className="p-4 max-h-64 overflow-y-auto">
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <BellOff className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
              <p className="text-muted-foreground">No price alerts set</p>
              <p className="text-xs text-muted-foreground mt-1">
                Create an alert above to get notified when prices drop
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map(alert => {
                const fuelInfo = FUEL_TYPES.find(f => f.key === alert.fuelType);
                const provinceInfo = PROVINCES.find(p => p.code === alert.province);
                
                return (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border transition-colors",
                      alert.enabled 
                        ? "bg-secondary/50 border-border/50" 
                        : "bg-muted/30 border-border/30 opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={alert.enabled}
                        onCheckedChange={() => onToggleAlert(alert.id)}
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {fuelInfo?.label} below ${alert.targetPrice.toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {provinceInfo ? `${provinceInfo.flag} ${provinceInfo.name}` : 'All Provinces'}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => onRemoveAlert(alert.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border/50 bg-secondary/20">
          <p className="text-xs text-muted-foreground text-center">
            Alerts are stored locally and checked when prices refresh
          </p>
        </div>
      </div>
    </div>
  );
};
