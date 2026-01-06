import { useState, useEffect, useCallback } from 'react';

const ALERTS_KEY = 'fuel-finder-price-alerts';

export interface PriceAlert {
  id: string;
  fuelType: string;
  targetPrice: number;
  province?: string;
  city?: string;
  enabled: boolean;
  createdAt: string;
}

export function usePriceAlerts() {
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(ALERTS_KEY);
    if (stored) {
      try {
        setAlerts(JSON.parse(stored));
      } catch {
        setAlerts([]);
      }
    }
  }, []);

  const saveAlerts = useCallback((newAlerts: PriceAlert[]) => {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(newAlerts));
    setAlerts(newAlerts);
  }, []);

  const addAlert = useCallback((alert: Omit<PriceAlert, 'id' | 'createdAt'>) => {
    const newAlert: PriceAlert = {
      ...alert,
      id: `alert-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    saveAlerts([...alerts, newAlert]);
    return newAlert;
  }, [alerts, saveAlerts]);

  const removeAlert = useCallback((alertId: string) => {
    saveAlerts(alerts.filter(a => a.id !== alertId));
  }, [alerts, saveAlerts]);

  const toggleAlert = useCallback((alertId: string) => {
    saveAlerts(alerts.map(a => 
      a.id === alertId ? { ...a, enabled: !a.enabled } : a
    ));
  }, [alerts, saveAlerts]);

  const checkAlerts = useCallback((currentLowestPrice: number, fuelType: string, province?: string, city?: string) => {
    const triggered: PriceAlert[] = [];
    
    alerts.forEach(alert => {
      if (!alert.enabled) return;
      if (alert.fuelType !== fuelType) return;
      if (alert.province && province && alert.province !== province) return;
      if (alert.city && city && alert.city !== city) return;
      
      if (currentLowestPrice <= alert.targetPrice) {
        triggered.push(alert);
      }
    });
    
    return triggered;
  }, [alerts]);

  return { alerts, addAlert, removeAlert, toggleAlert, checkAlerts };
}
