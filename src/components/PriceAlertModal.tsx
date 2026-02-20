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
  const [province, setProvince] = useState<string>('all');

  if (!isOpen) return null;

  const handleAddAlert = () => {
    const price = parseFloat(targetPrice);
    if (isNaN(price) || price <= 0) return;

    onAddAlert({
      fuelType,
      targetPrice: price,
      province: province === 'all' ? undefined : province,
      enabled: true,
    });

    setTargetPrice('1.40');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg mx-4 bg-card/95 backdrop-blur-2xl border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/50 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
              <Bell className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">Price Alerts</h2>
              <p className="text-xs text-muted-foreground">Get notified when prices drop</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/[0.06]">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Add New Alert */}
        <div className="p-5 border-b border-white/[0.06] bg-white/[0.02]">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Create New Alert</p>
          <div className="grid grid-cols-2 gap-2.5">
            <Select value={fuelType} onValueChange={setFuelType}>
              <SelectTrigger className="h-10 rounded-xl border-white/[0.08] bg-white/[0.03]">
                <SelectValue placeholder="Fuel Type" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-white/[0.08]">
                {FUEL_TYPES.map(fuel => (
                  <SelectItem key={fuel.key} value={fuel.key} className="rounded-lg">
                    {fuel.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input
                type="number"
                step="0.01"
                min="0.50"
                max="3.00"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="pl-7 h-10 rounded-xl border-white/[0.08] bg-white/[0.03]"
                placeholder="Target Price"
              />
            </div>

            <Select value={province} onValueChange={setProvince}>
              <SelectTrigger className="h-10 rounded-xl border-white/[0.08] bg-white/[0.03]">
                <SelectValue placeholder="All Provinces" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-white/[0.08]">
                <SelectItem value="all" className="rounded-lg">All Provinces</SelectItem>
                {PROVINCES.map(p => (
                  <SelectItem key={p.code} value={p.code} className="rounded-lg">
                    {p.flag} {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              onClick={handleAddAlert}
              className="w-full h-10 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg shadow-amber-500/20"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Alert
            </Button>
          </div>
        </div>

        {/* Existing Alerts */}
        <div className="p-5 max-h-64 overflow-y-auto">
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
                <BellOff className="h-6 w-6 text-muted-foreground/30" />
              </div>
              <p className="text-sm text-muted-foreground">No price alerts set</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Create an alert above to get notified when prices drop
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {alerts.map(alert => {
                const fuelInfo = FUEL_TYPES.find(f => f.key === alert.fuelType);
                const provinceInfo = PROVINCES.find(p => p.code === alert.province);

                return (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-200",
                      alert.enabled
                        ? "bg-white/[0.03] border-white/[0.06] hover:border-white/[0.1]"
                        : "bg-white/[0.01] border-white/[0.03] opacity-50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={alert.enabled}
                        onCheckedChange={() => onToggleAlert(alert.id)}
                      />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {fuelInfo?.label} below ${alert.targetPrice.toFixed(2)}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {provinceInfo ? `${provinceInfo.flag} ${provinceInfo.name}` : 'All Provinces'}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full text-muted-foreground hover:text-rose-400 hover:bg-rose-500/10"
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
        <div className="p-4 border-t border-white/[0.06] bg-white/[0.01] rounded-b-3xl">
          <p className="text-[11px] text-muted-foreground text-center">
            Alerts are stored locally and checked when prices refresh
          </p>
        </div>
      </div>
    </div>
  );
};
