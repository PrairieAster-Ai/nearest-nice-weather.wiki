# Frontend Architecture - Nearest Nice Weather

*Complete React frontend documentation for Minnesota outdoor recreation discovery platform*

**Project**: Production-deployed B2C outdoor recreation platform  
**Current Status**: comprehensive Minnesota POI locations with weather integration  
**Last Updated**: January 2025

---

## 🏗️ Architecture Overview

**Technology Stack**:
- **Framework**: React 18.3.1 LTS with TypeScript
- **Build Tool**: Vite (fast development, optimized production builds)
- **UI Library**: Material-UI (MUI) v7 for component system
- **State Management**: React Query + React Context + Local Storage
- **Maps**: Leaflet with react-leaflet for interactive outdoor recreation discovery
- **PWA**: Vite PWA plugin for mobile-first experience

## 📁 Project Structure

```
apps/web/src/
├── components/           # Reusable UI components
│   ├── ads/             # Ad management components
│   ├── ui/              # Basic UI primitives (Button, etc.)
│   └── __tests__/       # Component tests
├── hooks/               # Custom React hooks
├── services/            # Business logic services
├── utils/               # Pure utility functions
├── types/               # TypeScript type definitions
├── providers/           # React context providers
└── styles/              # CSS and styling
```

## 🧩 Core Components

### 1. App Component (`App.tsx`)
**Purpose**: Main application shell with route-less SPA architecture

```typescript
// Key responsibilities:
// - User location management
// - POI data fetching and caching
// - Weather filtering coordination
// - Map state management

export default function App() {
  const [userLocation, setUserLocation] = useLocalStorageState<[number, number] | null>('userLocation', null);
  const [weatherFilters, setWeatherFilters] = useWeatherFiltersStorage();
  
  // Primary data fetching hook
  const { 
    data: poisWithWeather, 
    loading, 
    error,
    refetch 
  } = usePOILocations({
    userLocation,
    filters: weatherFilters,
    autoRefresh: true
  });

  return (
    <QueryClientProvider client={queryClient}>
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <EnhancedLocationManager 
          userLocation={userLocation}
          onLocationUpdate={setUserLocation}
        />
        
        <MapContainer 
          pois={poisWithWeather}
          userLocation={userLocation}
          onLocationSelect={setUserLocation}
        />
        
        <FabFilterSystem 
          filters={weatherFilters}
          onFiltersChange={setWeatherFilters}
          resultCount={poisWithWeather?.length || 0}
        />
        
        <UnifiedStickyFooter />
      </Box>
    </QueryClientProvider>
  );
}
```

### 2. EnhancedLocationManager (`EnhancedLocationManager.tsx`)
**Purpose**: User location detection and management

```typescript
interface LocationManagerProps {
  userLocation: [number, number] | null;
  onLocationUpdate: (location: [number, number] | null) => void;
}

export default function EnhancedLocationManager({ userLocation, onLocationUpdate }: LocationManagerProps) {
  const locationEstimator = new UserLocationEstimator();
  
  const handleGeolocationRequest = async () => {
    try {
      // High-accuracy geolocation with fallbacks
      const location = await locationEstimator.getCurrentLocation({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      });
      
      onLocationUpdate([location.lat, location.lng]);
    } catch (error) {
      // Fallback to IP-based location
      const ipLocation = await locationEstimator.getIPLocation();
      onLocationUpdate([ipLocation.lat, ipLocation.lng]);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 2, m: 1 }}>
      <Typography variant="h6">Find Outdoor Activities Near You</Typography>
      
      {!userLocation ? (
        <Button 
          variant="contained" 
          onClick={handleGeolocationRequest}
          startIcon={<LocationOnIcon />}
        >
          Get My Location
        </Button>
      ) : (
        <Chip 
          label={`Location: ${userLocation[0].toFixed(3)}, ${userLocation[1].toFixed(3)}`}
          onDelete={() => onLocationUpdate(null)}
          deleteIcon={<ClearIcon />}
        />
      )}
    </Paper>
  );
}
```

### 3. MapContainer (`MapContainer.tsx`)
**Purpose**: Interactive Leaflet map with POI markers

```typescript
interface MapContainerProps {
  pois: POIWithWeather[];
  userLocation: [number, number] | null;
  onLocationSelect: (location: [number, number]) => void;
}

export default function MapContainer({ pois, userLocation, onLocationSelect }: MapContainerProps) {
  const mapRef = useRef<L.Map>(null);
  const [mapCenter, setMapCenter] = useMapViewStorage();

  // Auto-center map when user location changes
  useEffect(() => {
    if (userLocation && mapRef.current) {
      mapRef.current.setView(userLocation, 10);
      setMapCenter({ center: userLocation, zoom: 10 });
    }
  }, [userLocation]);

  return (
    <Box sx={{ flexGrow: 1, position: 'relative' }}>
      <MapContainer
        center={mapCenter.center}
        zoom={mapCenter.zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        
        {/* User location marker */}
        {userLocation && (
          <Marker position={userLocation} icon={userLocationIcon}>
            <Popup>Your Location</Popup>
          </Marker>
        )}
        
        {/* POI markers with weather info */}
        {pois.map(poi => (
          <Marker 
            key={poi.id} 
            position={[poi.lat, poi.lng]} 
            icon={createPOIIcon(poi.park_type, poi.temperature)}
          >
            <Popup>
              <POIPopupContent poi={poi} />
            </Popup>
          </Marker>
        ))}
        
        {/* Click handler for manual location selection */}
        <MapClickHandler onLocationSelect={onLocationSelect} />
      </MapContainer>
    </Box>
  );
}
```

### 4. FabFilterSystem (`FabFilterSystem.tsx`)
**Purpose**: Floating action button with weather filtering

```typescript
interface FabFilterSystemProps {
  filters: WeatherFilters;
  onFiltersChange: (filters: WeatherFilters) => void;
  resultCount: number;
}

export default function FabFilterSystem({ filters, onFiltersChange, resultCount }: FabFilterSystemProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Main filter FAB */}
      <Fab 
        color="primary" 
        sx={{ position: 'fixed', bottom: 80, right: 16 }}
        onClick={() => setOpen(true)}
      >
        <FilterIcon />
        {resultCount > 0 && (
          <Badge badgeContent={resultCount} color="secondary" />
        )}
      </Fab>

      {/* Filter dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Weather Preferences</DialogTitle>
        <DialogContent>
          <FilterForm 
            filters={filters} 
            onFiltersChange={onFiltersChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Apply Filters</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
```

## 🪝 Custom Hooks

### 1. usePOILocations Hook
**Purpose**: Primary data fetching with weather integration

```typescript
interface UsePOILocationsOptions {
  userLocation: [number, number] | null;
  filters: WeatherFilters;
  autoRefresh?: boolean;
}

export function usePOILocations({ userLocation, filters, autoRefresh = false }: UsePOILocationsOptions) {
  return useQuery({
    queryKey: ['poi-locations', userLocation, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      
      if (userLocation) {
        params.append('lat', userLocation[0].toString());
        params.append('lng', userLocation[1].toString());
      }
      
      // Add weather filters
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(`filters[${key}]`, value);
      });

      const response = await fetch(`/api/poi-locations-with-weather?${params}`);
      if (!response.ok) throw new Error('Failed to fetch POI locations');
      
      const data = await response.json();
      return data.data as POIWithWeather[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: autoRefresh ? 10 * 60 * 1000 : false, // 10 minutes if auto-refresh
    enabled: true // Always fetch, even without user location
  });
}
```

### 2. useLocalStorageState Hook
**Purpose**: Persistent state management across sessions

```typescript
export function useLocalStorageState<T>(key: string, defaultValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(() => {
    try {
      if (typeof window === 'undefined') return defaultValue;
      
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(state) : value;
      setState(valueToStore);
      
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, state]);

  return [state, setValue];
}
```

## 🛠️ Services Layer

### 1. UserLocationEstimator
**Purpose**: Intelligent location detection with fallbacks

```typescript
export class UserLocationEstimator {
  private confidenceThresholds = {
    high: { accuracy: 100, age: 300000 },    // 100m, 5 minutes
    medium: { accuracy: 1000, age: 900000 }, // 1km, 15 minutes
    low: { accuracy: 5000, age: 1800000 }    // 5km, 30 minutes
  };

  async getCurrentLocation(options: GeolocationOptions = {}): Promise<LocationEstimate> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const estimate: LocationEstimate = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: Date.now(),
            method: 'geolocation',
            confidence: this.calculateConfidence(position.coords.accuracy, 0)
          };
          resolve(estimate);
        },
        (error) => reject(error),
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
          ...options
        }
      );
    });
  }
}
```

### 2. WeatherFilteringService
**Purpose**: Advanced weather-based POI filtering

```typescript
export class WeatherFilteringService {
  filterByWeather(locations: POIWithWeather[], filters: WeatherFilters): POIWithWeather[] {
    if (!filters || this.isEmptyFilters(filters)) return locations;

    let filtered = [...locations];

    // Temperature filtering with percentile-based thresholds
    if (filters.temperature) {
      filtered = this.filterByTemperature(filtered, filters.temperature);
    }

    // Precipitation filtering
    if (filters.precipitation) {
      filtered = this.filterByPrecipitation(filtered, filters.precipitation);
    }

    // Wind filtering
    if (filters.wind) {
      filtered = this.filterByWind(filtered, filters.wind);
    }

    return filtered;
  }

  private filterByTemperature(locations: POIWithWeather[], preference: string): POIWithWeather[] {
    const temps = locations.map(loc => loc.temperature).sort((a, b) => a - b);
    const tempCount = temps.length;

    switch (preference) {
      case 'cold':
        const coldThreshold = temps[Math.floor(tempCount * 0.4)];
        return locations.filter(loc => loc.temperature <= coldThreshold);
      
      case 'hot':
        const hotThreshold = temps[Math.floor(tempCount * 0.6)];
        return locations.filter(loc => loc.temperature >= hotThreshold);
      
      case 'mild':
        const minThreshold = temps[Math.floor(tempCount * 0.1)];
        const maxThreshold = temps[Math.floor(tempCount * 0.9)];
        return locations.filter(loc => 
          loc.temperature >= minThreshold && loc.temperature <= maxThreshold
        );
      
      default:
        return locations;
    }
  }
}
```

## 🧪 Testing Patterns

### Component Testing with React Testing Library
```typescript
// Example: EnhancedLocationManager.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EnhancedLocationManager from '../EnhancedLocationManager';

describe('EnhancedLocationManager', () => {
  let mockOnLocationUpdate: jest.Mock;
  let queryClient: QueryClient;

  beforeEach(() => {
    mockOnLocationUpdate = jest.fn();
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } }
    });
  });

  it('should display location request button when no location provided', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <EnhancedLocationManager 
          userLocation={null} 
          onLocationUpdate={mockOnLocationUpdate} 
        />
      </QueryClientProvider>
    );

    expect(screen.getByText('Get My Location')).toBeInTheDocument();
  });
});
```

## 🚀 Performance Optimizations

### React Query Configuration
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (error instanceof Error && error.message.includes('404')) {
          return false; // Don't retry 404s
        }
        return failureCount < 3;
      }
    }
  }
});
```

### Bundle Optimization
```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@mui/material', '@mui/icons-material'],
          maps: ['leaflet', 'react-leaflet'],
          query: ['@tanstack/react-query']
        }
      }
    }
  }
});
```

## 🔧 Development Workflow

### Local Development Setup
```bash
# Install dependencies
npm install

# Start development server (includes API)
npm start

# Run tests
npm test

# Type checking
npm run type-check

# Build for production
npm run build
```

---

**Quick Links**: [Developer Quick Start](Developer-Quick-Start) | [API Reference](API-Reference) | [Database Schema](Database-Schema) | [Architecture Overview](Architecture-Overview)