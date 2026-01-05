import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { FuelStation, FUEL_TYPES } from '@/lib/mockData';
import { MapPin, Navigation, Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapViewProps {
  stations: FuelStation[];
  selectedFuelType: string;
  userLocation?: { lat: number; lng: number } | null;
}

// Custom marker icon based on price
const createPriceIcon = (price: number, isLowest: boolean, isHighest: boolean) => {
  const color = isLowest ? '#10b981' : isHighest ? '#ef4444' : '#f59e0b';
  
  return L.divIcon({
    className: 'custom-price-marker',
    html: `
      <div style="
        background: ${color};
        color: white;
        padding: 4px 8px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        font-family: Inter, sans-serif;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        white-space: nowrap;
        transform: translate(-50%, -100%);
        position: relative;
      ">
        $${price.toFixed(2)}
        <div style="
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 6px solid transparent;
          border-right: 6px solid transparent;
          border-top: 6px solid ${color};
        "></div>
      </div>
    `,
    iconSize: [60, 30],
    iconAnchor: [30, 30],
  });
};

// Component to recenter map
const MapController = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  
  return null;
};

export const MapView = ({ stations, selectedFuelType, userLocation }: MapViewProps) => {
  const [selectedStation, setSelectedStation] = useState<FuelStation | null>(null);
  
  // Ontario center coordinates
  const defaultCenter: [number, number] = [44.0, -79.5];
  const center = userLocation ? [userLocation.lat, userLocation.lng] as [number, number] : defaultCenter;

  // Calculate price ranges
  const prices = stations
    .map(s => s.prices[selectedFuelType as keyof typeof s.prices])
    .filter((p): p is number => p !== undefined);
  const lowestPrice = Math.min(...prices);
  const highestPrice = Math.max(...prices);

  const handleNavigate = (station: FuelStation) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`,
      '_blank'
    );
  };

  return (
    <div className="relative h-[calc(100vh-280px)] min-h-[400px]">
      <MapContainer
        center={center}
        zoom={8}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {stations.map(station => {
          const price = station.prices[selectedFuelType as keyof typeof station.prices];
          if (!price) return null;
          
          const isLowest = price === lowestPrice;
          const isHighest = price === highestPrice;
          
          return (
            <Marker
              key={station.id}
              position={[station.lat, station.lng]}
              icon={createPriceIcon(price, isLowest, isHighest)}
              eventHandlers={{
                click: () => setSelectedStation(station),
              }}
            >
              <Popup>
                <StationPopup 
                  station={station} 
                  selectedFuelType={selectedFuelType}
                  isLowest={isLowest}
                  onNavigate={handleNavigate}
                />
              </Popup>
            </Marker>
          );
        })}

        {userLocation && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={L.divIcon({
              className: 'user-location-marker',
              html: `
                <div style="
                  width: 20px;
                  height: 20px;
                  background: #3b82f6;
                  border: 3px solid white;
                  border-radius: 50%;
                  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.5);
                "></div>
              `,
              iconSize: [20, 20],
              iconAnchor: [10, 10],
            })}
          />
        )}
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3 shadow-card z-[1000]">
        <p className="text-xs font-medium text-muted-foreground mb-2">Price Legend</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-cheap" />
            <span className="text-foreground">Lowest</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-foreground">Average</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-expensive" />
            <span className="text-foreground">Highest</span>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StationPopupProps {
  station: FuelStation;
  selectedFuelType: string;
  isLowest: boolean;
  onNavigate: (station: FuelStation) => void;
}

const StationPopup = ({ station, selectedFuelType, isLowest, onNavigate }: StationPopupProps) => {
  const lastUpdated = new Date(station.lastUpdated);
  const daysAgo = Math.floor((Date.now() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-w-[240px] p-1">
      <div className="flex items-start gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground text-sm">{station.name}</h3>
          <p className="text-xs text-muted-foreground">{station.brand}</p>
        </div>
        {isLowest && (
          <span className="px-2 py-0.5 bg-cheap/20 text-cheap text-xs font-medium rounded-full">
            LOWEST
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
        <MapPin className="h-3 w-3" />
        <span>{station.address}, {station.city}</span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        {Object.entries(station.prices).map(([type, price]) => {
          if (price === undefined) return null;
          const fuelInfo = FUEL_TYPES.find(f => f.key === type);
          return (
            <div
              key={type}
              className={cn(
                "px-2 py-1.5 rounded-md text-center",
                type === selectedFuelType ? "bg-primary/20" : "bg-secondary/50"
              )}
            >
              <p className="text-xs text-muted-foreground">{fuelInfo?.label}</p>
              <p className={cn(
                "text-sm font-bold",
                type === selectedFuelType ? "text-primary" : "text-foreground"
              )}>
                ${price.toFixed(3)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}
        </span>
        <Button size="sm" className="h-7 text-xs" onClick={() => onNavigate(station)}>
          <Navigation className="h-3 w-3 mr-1" />
          Navigate
        </Button>
      </div>
    </div>
  );
};
