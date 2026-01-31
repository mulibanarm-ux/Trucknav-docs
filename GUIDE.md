# TruckNav SA - Truck-Aware Routing API Integration Guide

## Overview

This comprehensive guide details the integration of truck-aware routing services into the TruckNav SA mobile navigation application. The guide covers both **Mapbox Directions API** and **HERE Maps Routing API v8**, providing data structures, endpoint specifications, implementation examples, and best practices for South African truck navigation.

---

## Table of Contents

1. [API Comparison](#api-comparison)
2. [Mapbox Directions API Integration](#mapbox-directions-api-integration)
3. [HERE Maps Routing API Integration](#here-maps-routing-api-integration)
4. [Unified Service Layer](#unified-service-layer)
5. [Implementation Examples](#implementation-examples)
6. [Error Handling & Resilience](#error-handling--resilience)
7. [Performance Optimization](#performance-optimization)
8. [South Africa-Specific Considerations](#south-africa-specific-considerations)
9. [References](#references)

---

## API Comparison

| Feature | Mapbox | HERE Maps |
|---------|--------|-----------|
| **Truck Routing** | ✅ Yes | ✅ Yes |
| **Height Restriction** | ✅ max_height (0-10m) | ✅ vehicle[height] (cm) |
| **Weight Restriction** | ✅ max_weight (0-100t) | ✅ vehicle[currentWeight], vehicle[grossWeight] |
| **Length Restriction** | ❌ Not directly | ✅ vehicle[length] (cm) |
| **Width Restriction** | ✅ max_width (0-10m) | ✅ vehicle[width] (cm) |
| **Trailer Support** | ⚠️ Partial | ✅ vehicle[trailerCount] |
| **Hazmat Restrictions** | ❌ Not supported | ✅ vehicle[hazmatRestrictions] |
| **Tunnel Categories** | ❌ Not supported | ✅ vehicle[tunnelCategories] |
| **Weight Per Axle** | ❌ Not supported | ✅ vehicle[weightPerAxle] |
| **Alternative Routes** | ✅ Yes | ✅ Yes |
| **Turn-by-Turn Instructions** | ✅ Yes | ✅ Yes |
| **Speed Limits** | ✅ Yes (optional) | ✅ Yes (via spans) |
| **Traffic Incidents** | ✅ Yes | ✅ Yes |
| **South Africa Coverage** | ✅ Good | ✅ Excellent |
| **Pricing Model** | Per request | Per request |

**Recommendation:** For TruckNav SA, **HERE Maps is recommended** due to superior truck-specific features including weight-per-axle restrictions, trailer support, hazmat restrictions, and better coverage of South African road regulations.

---

## Mapbox Directions API Integration

### Endpoint Structure

The Mapbox Directions API uses a RESTful endpoint structure for truck routing:

```
GET https://api.mapbox.com/directions/v5/{profile}/{coordinates}
```

**Profile Options:**
- `mapbox/driving` - Standard car routing (default)
- `mapbox/driving-traffic` - Car routing with real-time traffic
- `mapbox/walking` - Pedestrian routing
- `mapbox/cycling` - Bicycle routing

For truck routing, use `mapbox/driving` or `mapbox/driving-traffic` with vehicle restriction parameters.

### Request Parameters

#### Vehicle Dimension Parameters

The following parameters control truck-specific routing constraints:

| Parameter | Type | Range | Default | Description |
|-----------|------|-------|---------|-------------|
| `max_height` | number | 0-10 m | 1.6 m | Maximum vehicle height in meters |
| `max_width` | number | 0-10 m | 1.9 m | Maximum vehicle width in meters |
| `max_weight` | number | 0-100 t | 2.5 t | Maximum vehicle weight in metric tons |

#### Example Request

```bash
curl -X GET 'https://api.mapbox.com/directions/v5/mapbox/driving/28.0436,-26.2023;28.2293,-25.7461' \
  -G \
  --data-urlencode 'access_token=YOUR_MAPBOX_API_KEY' \
  --data-urlencode 'max_height=3.8' \
  --data-urlencode 'max_width=2.5' \
  --data-urlencode 'max_weight=25' \
  --data-urlencode 'steps=true' \
  --data-urlencode 'banner_instructions=true' \
  --data-urlencode 'speed_limit=true' \
  --data-urlencode 'geometries=geojson' \
  --data-urlencode 'overview=full'
```

**Request Breakdown:**
- **Coordinates:** Johannesburg (28.0436, -26.2023) to Pretoria (28.2293, -25.7461)
- **Vehicle:** 3.8m height, 2.5m width, 25 metric tons
- **Options:** Include steps, banner instructions, speed limits, and full geometry

### Response Structure

```json
{
  "code": "Ok",
  "routes": [
    {
      "geometry": {
        "type": "LineString",
        "coordinates": [[28.0436, -26.2023], [28.1, -26.1], [28.2293, -25.7461]]
      },
      "legs": [
        {
          "distance": 54016.9,
          "duration": 2700.5,
          "steps": [
            {
              "distance": 1234.5,
              "duration": 120.3,
              "instruction": "Head north on M1",
              "maneuver": {
                "type": "depart",
                "instruction": "Head north",
                "bearing_before": 0,
                "bearing_after": 0,
                "location": [28.0436, -26.2023]
              },
              "speed_limit": {
                "speed": 100,
                "unit": "km/h"
              }
            }
          ]
        }
      ],
      "distance": 54016.9,
      "duration": 2700.5,
      "weight": 25000
    }
  ],
  "waypoints": [
    {
      "name": "Johannesburg",
      "location": [28.0436, -26.2023],
      "distance": 0
    },
    {
      "name": "Pretoria",
      "location": [28.2293, -25.7461],
      "distance": 54016.9
    }
  ],
  "uuid": "cjkt0xpsb000aamvm2mbi2s27"
}
```

### TypeScript Data Structures

The complete TypeScript types for Mapbox integration are provided in `lib/routing-api-types.ts`:

- `MapboxDirectionsRequest` - Request parameters
- `MapboxDirectionsResponse` - Response structure
- `MapboxRoute` - Individual route object
- `MapboxRouteLeg` - Route segment
- `MapboxStep` - Turn-by-turn instruction
- `MapboxVehicleRestrictions` - Truck dimension constraints

---

## HERE Maps Routing API Integration

### Endpoint Structure

HERE Maps uses a query-parameter-based API structure:

```
GET https://router.hereapi.com/v8/routes
```

All parameters are passed as query strings or in the request body for POST requests.

### Request Parameters

#### Vehicle Property Parameters

HERE Maps uses a `vehicle[PROPERTY_NAME]` parameter group for comprehensive truck configuration:

| Parameter | Type | Unit | Description |
|-----------|------|------|-------------|
| `vehicle[height]` | number | centimeters | Vehicle height (e.g., 380 for 3.8m) |
| `vehicle[width]` | number | centimeters | Vehicle width |
| `vehicle[length]` | number | centimeters | Vehicle length (includes trailer) |
| `vehicle[currentWeight]` | number | kilograms | Current weight with cargo |
| `vehicle[grossWeight]` | number | kilograms | Gross vehicle weight rating |
| `vehicle[weightPerAxle]` | number | kilograms | Weight distribution per axle |
| `vehicle[trailerCount]` | number | count | Number of trailers (0 or 1+) |
| `vehicle[tiresCount]` | number | count | Total number of tires |
| `vehicle[axleCount]` | number | count | Number of axles |
| `vehicle[avoidUTurns]` | boolean | - | Avoid U-turn roads |
| `vehicle[avoidDifficultTurns]` | boolean | - | Avoid difficult turn roads |

#### Hazmat Restrictions

For hazardous materials transport, use:

```
vehicle[hazmatRestrictions]=explosive,gas,flammable,combustible,organicPeroxide,poison,radioactive,corrosive
```

#### Example Request

```bash
curl -X GET 'https://router.hereapi.com/v8/routes' \
  -G \
  --data-urlencode 'apiKey=YOUR_HERE_API_KEY' \
  --data-urlencode 'origin=41.8669074,14.0680527' \
  --data-urlencode 'destination=41.8733632,14.0690313' \
  --data-urlencode 'transportMode=truck' \
  --data-urlencode 'vehicle[height]=380' \
  --data-urlencode 'vehicle[width]=250' \
  --data-urlencode 'vehicle[length]=1800' \
  --data-urlencode 'vehicle[currentWeight]=15000' \
  --data-urlencode 'vehicle[grossWeight]=25000' \
  --data-urlencode 'vehicle[trailerCount]=1' \
  --data-urlencode 'return=polyline,summary,notices,speedLimits' \
  --data-urlencode 'spans=notices,speedLimits'
```

### Response Structure

```json
{
  "routes": [
    {
      "id": "0",
      "sections": [
        {
          "id": "0",
          "type": "vehicle",
          "start": 0,
          "end": 1,
          "summary": {
            "distance": 3456,
            "duration": 234,
            "baseDuration": 234
          },
          "polyline": "BGmmzguC2nvrRpGuFU8GA4I9CqM",
          "steps": [
            {
              "duration": 120,
              "distance": 500,
              "instruction": "Head north on Main Street",
              "maneuver": "depart",
              "speedLimit": {
                "value": 60,
                "unit": "km/h"
              },
              "roadName": "Main Street"
            }
          ],
          "notices": [
            {
              "title": "Violated vehicle restriction",
              "code": "violatedVehicleRestriction",
              "severity": "critical",
              "details": [
                {
                  "type": "restriction",
                  "cause": "Route violates vehicle restriction",
                  "maxHeight": 250
                }
              ]
            }
          ]
        }
      ],
      "summary": {
        "distance": 3456,
        "duration": 234,
        "baseDuration": 234
      }
    }
  ]
}
```

### Violation Notices

HERE Maps returns detailed violation information in the `notices` array:

| Severity | Meaning | Action |
|----------|---------|--------|
| `critical` | Route violates vehicle restrictions | Should avoid or alert user |
| `warning` | Potential restriction issue | Inform user of caution |
| `info` | Informational notice | Display for awareness |

**Common Violation Codes:**
- `violatedVehicleRestriction` - Height, width, weight, or length exceeded
- `violatedTruckRestriction` - Truck-specific road restriction
- `violatedHazmatRestriction` - Hazmat materials restriction
- `violatedTunnelRestriction` - Tunnel category restriction

---

## Unified Service Layer

To support both Mapbox and HERE Maps, implement a unified service layer that abstracts provider-specific details:

### Architecture

```typescript
// Initialize with both providers
const routingService = new UnifiedRoutingService(
  mapboxApiKey,
  hereApiKey
);

// Request routes using unified interface
const response = await routingService.getRoutes({
  provider: "here", // or "mapbox"
  origin: { lat: -26.2023, lng: 28.0436 },
  destination: { lat: -25.7461, lng: 28.2293 },
  vehicle: {
    height: 3.8,
    width: 2.5,
    length: 18.0,
    currentWeight: 15000,
    grossWeight: 25000,
    trailerCount: 1,
  },
  options: {
    steps: true,
    speedLimits: true,
    incidents: true,
    language: "en",
  },
});
```

### Unified Response Format

Both providers are converted to a unified response format:

```typescript
interface UnifiedRoute {
  id: string;
  distance: number; // meters
  duration: number; // seconds
  geometry: GeoJSONLineString;
  steps: UnifiedStep[];
  violations: UnifiedViolation[];
  tollCost?: number;
  confidence?: number;
}
```

This abstraction allows switching providers without changing application code.

---

## Implementation Examples

### Example 1: Basic Truck Route Request

```typescript
import { UnifiedRoutingService } from "./lib/routing-service";

async function planTruckRoute() {
  const routingService = new UnifiedRoutingService(
    process.env.MAPBOX_API_KEY,
    process.env.HERE_API_KEY
  );

  try {
    const response = await routingService.getRoutes({
      provider: "here",
      origin: { lat: -26.2023, lng: 28.0436, name: "Johannesburg" },
      destination: { lat: -25.7461, lng: 28.2293, name: "Pretoria" },
      vehicle: {
        height: 3.8,
        width: 2.5,
        length: 18.0,
        currentWeight: 15000,
        grossWeight: 25000,
        trailerCount: 1,
      },
      options: {
        steps: true,
        speedLimits: true,
        language: "en",
      },
    });

    console.log(`Route distance: ${response.routes[0].distance}m`);
    console.log(`Route duration: ${response.routes[0].duration}s`);
    console.log(`Violations: ${response.routes[0].violations.length}`);

    return response.routes[0];
  } catch (error) {
    console.error("Routing failed:", error);
    throw error;
  }
}
```

### Example 2: Handling Restriction Violations

```typescript
import { UnifiedRoutingService, calculateRouteStats } from "./lib/routing-service";

async function findRouteAvoidingRestrictions() {
  const routingService = new UnifiedRoutingService(
    process.env.MAPBOX_API_KEY,
    process.env.HERE_API_KEY
  );

  const response = await routingService.getRoutes({
    provider: "here",
    origin: { lat: -26.2023, lng: 28.0436 },
    destination: { lat: -25.7461, lng: 28.2293 },
    vehicle: {
      height: 3.8,
      width: 2.5,
      length: 18.0,
      currentWeight: 15000,
      grossWeight: 25000,
      trailerCount: 1,
    },
  });

  const route = response.routes[0];
  const stats = calculateRouteStats(route);

  if (route.violations.length > 0) {
    console.warn("Route has violations:");
    route.violations.forEach((violation) => {
      console.warn(
        `- ${violation.type}: ${violation.description} (${violation.severity})`
      );
    });

    // Alert user or try alternative route
    if (stats.criticalViolations > 0) {
      throw new Error("Route has critical violations. Cannot proceed.");
    }
  }

  return route;
}
```

### Example 3: Comparing Multiple Providers

```typescript
async function compareProviders() {
  const routingService = new UnifiedRoutingService(
    process.env.MAPBOX_API_KEY,
    process.env.HERE_API_KEY
  );

  const request = {
    provider: "here" as const,
    origin: { lat: -26.2023, lng: 28.0436 },
    destination: { lat: -25.7461, lng: 28.2293 },
    vehicle: {
      height: 3.8,
      width: 2.5,
      length: 18.0,
      currentWeight: 15000,
      grossWeight: 25000,
      trailerCount: 1,
    },
  };

  const comparison = await routingService.getRoutesComparison(request);

  if (comparison.mapbox && comparison.here) {
    const mapboxRoute = comparison.mapbox.routes[0];
    const hereRoute = comparison.here.routes[0];

    console.log("Mapbox Route:");
    console.log(`- Distance: ${mapboxRoute.distance}m`);
    console.log(`- Duration: ${mapboxRoute.duration}s`);
    console.log(`- Violations: ${mapboxRoute.violations.length}`);

    console.log("\nHERE Route:");
    console.log(`- Distance: ${hereRoute.distance}m`);
    console.log(`- Duration: ${hereRoute.duration}s`);
    console.log(`- Violations: ${hereRoute.violations.length}`);

    // Choose best route
    const bestRoute = mapboxRoute.violations.length < hereRoute.violations.length
      ? mapboxRoute
      : hereRoute;

    return bestRoute;
  }

  return comparison.here?.routes[0] || comparison.mapbox?.routes[0];
}
```

### Example 4: Integration with TruckNav SA Navigation Context

```typescript
import { useNavigation } from "./lib/navigation-context";
import { UnifiedRoutingService } from "./lib/routing-service";

export function useRoutePlanning() {
  const { startNavigation } = useNavigation();
  const routingService = new UnifiedRoutingService(
    process.env.MAPBOX_API_KEY,
    process.env.HERE_API_KEY
  );

  async function planAndStartRoute(
    origin: Location,
    destination: Location,
    vehicle: VehicleConfiguration
  ) {
    try {
      // Get route from HERE Maps
      const response = await routingService.getRoutes({
        provider: "here",
        origin,
        destination,
        vehicle: {
          height: vehicle.height,
          width: 2.5, // Standard truck width
          length: vehicle.length,
          currentWeight: vehicle.weight,
          grossWeight: vehicle.weight,
          trailerCount: vehicle.trailerType !== "none" ? 1 : 0,
        },
        options: {
          steps: true,
          speedLimits: true,
          incidents: true,
        },
      });

      const route = response.routes[0];

      // Check for critical violations
      const criticalViolations = route.violations.filter(
        (v) => v.severity === "critical"
      );

      if (criticalViolations.length > 0) {
        throw new Error(
          `Cannot navigate: ${criticalViolations[0].description}`
        );
      }

      // Start navigation with the route
      await startNavigation({
        id: route.id,
        route: {
          id: route.id,
          origin,
          destination,
          distance: route.distance,
          duration: route.duration,
          polyline: route.geometry,
          restrictions: route.violations.map((v) => ({
            id: `violation-${v.type}`,
            type: v.type,
            location: v.location || origin,
            description: v.description,
            severity: v.severity === "critical" ? "error" : "warning",
          })),
          hills: [], // Would be populated from elevation data
          tollCost: route.tollCost || 0,
          hasRestrictedAreas: route.violations.length > 0,
        },
        vehicle,
        startedAt: Date.now(),
        currentLocation: origin,
        currentSpeed: 0,
      });

      return route;
    } catch (error) {
      console.error("Route planning failed:", error);
      throw error;
    }
  }

  return { planAndStartRoute };
}
```

---

## Error Handling & Resilience

### Common Error Scenarios

| Error | Cause | Resolution |
|-------|-------|-----------|
| `NoRoute` | No valid route found | Try alternative waypoints or relax restrictions |
| `NoMatch` | Coordinates don't match road network | Verify coordinates are on valid roads |
| `TooManyCoordinates` | Exceeded coordinate limit | Reduce waypoints (max 25 for Mapbox) |
| `InvalidInput` | Malformed request | Validate all parameters |
| `Network Error` | Connection failure | Implement retry logic with exponential backoff |
| `Quota Exceeded` | API rate limit reached | Implement request queuing and throttling |

### Retry Strategy

```typescript
async function getRoutesWithRetry(
  request: UnifiedRoutingRequest,
  maxRetries = 3
): Promise<UnifiedRoutingResponse> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const routingService = new UnifiedRoutingService(
        process.env.MAPBOX_API_KEY,
        process.env.HERE_API_KEY
      );

      return await routingService.getRoutes(request);
    } catch (error) {
      lastError = error as Error;

      // Exponential backoff: 1s, 2s, 4s
      const delay = Math.pow(2, attempt) * 1000;
      console.warn(
        `Routing attempt ${attempt + 1} failed. Retrying in ${delay}ms...`
      );

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error(`Routing failed after ${maxRetries} attempts: ${lastError?.message}`);
}
```

### Fallback Strategy

```typescript
async function getRoutesWithFallback(
  request: UnifiedRoutingRequest
): Promise<UnifiedRoutingResponse> {
  const routingService = new UnifiedRoutingService(
    process.env.MAPBOX_API_KEY,
    process.env.HERE_API_KEY
  );

  try {
    // Try primary provider (HERE)
    return await routingService.getRoutes({
      ...request,
      provider: "here",
    });
  } catch (error) {
    console.warn("HERE routing failed, falling back to Mapbox:", error);

    try {
      // Fall back to secondary provider (Mapbox)
      return await routingService.getRoutes({
        ...request,
        provider: "mapbox",
      });
    } catch (fallbackError) {
      console.error("Both providers failed:", fallbackError);
      throw new Error("All routing providers failed");
    }
  }
}
```

---

## Performance Optimization

### Caching Strategies

```typescript
interface CachedRoute {
  request: UnifiedRoutingRequest;
  response: UnifiedRoutingResponse;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

class RoutingCache {
  private cache: Map<string, CachedRoute> = new Map();

  private getKey(request: UnifiedRoutingRequest): string {
    return `${request.origin.lat},${request.origin.lng}-${request.destination.lat},${request.destination.lng}-${request.vehicle.height}-${request.vehicle.weight}`;
  }

  get(request: UnifiedRoutingRequest): UnifiedRoutingResponse | null {
    const key = this.getKey(request);
    const cached = this.cache.get(key);

    if (!cached) return null;

    // Check if cache entry has expired
    if (Date.now() - cached.timestamp > cached.ttl) {
      this.cache.delete(key);
      return null;
    }

    return cached.response;
  }

  set(
    request: UnifiedRoutingRequest,
    response: UnifiedRoutingResponse,
    ttl = 3600000
  ): void {
    const key = this.getKey(request);
    this.cache.set(key, {
      request,
      response,
      timestamp: Date.now(),
      ttl,
    });
  }

  clear(): void {
    this.cache.clear();
  }
}
```

### Request Batching

```typescript
class BatchedRoutingService {
  private queue: UnifiedRoutingRequest[] = [];
  private batchSize = 5;
  private batchDelay = 1000; // ms

  async addRequest(request: UnifiedRoutingRequest): Promise<UnifiedRoutingResponse> {
    return new Promise((resolve, reject) => {
      this.queue.push(request);

      if (this.queue.length >= this.batchSize) {
        this.processBatch().catch(reject);
      } else if (this.queue.length === 1) {
        setTimeout(() => {
          if (this.queue.length > 0) {
            this.processBatch().catch(reject);
          }
        }, this.batchDelay);
      }
    });
  }

  private async processBatch(): Promise<void> {
    const batch = this.queue.splice(0, this.batchSize);
    // Process batch requests in parallel
    await Promise.all(batch.map((req) => this.processRequest(req)));
  }

  private async processRequest(request: UnifiedRoutingRequest): Promise<UnifiedRoutingResponse> {
    // Implementation
    throw new Error("Not implemented");
  }
}
```

---

## South Africa-Specific Considerations

### Regional Restrictions

South African truck regulations impose specific restrictions that must be configured:

| Restriction | Value | Notes |
|-----------|-------|-------|
| **Maximum Height** | 4.2 m | Includes cargo |
| **Maximum Width** | 2.6 m | Standard truck width |
| **Maximum Length** | 25.25 m | Articulated truck |
| **Maximum Axle Weight** | 10 t | Per axle limit |
| **Maximum Gross Weight** | 35 t | Total vehicle + cargo |

### Urban Restrictions

Major South African cities have specific truck restrictions during certain hours:

**Johannesburg:**
- Restricted: 06:00-09:00 and 16:00-19:00 (weekdays)
- Restricted areas: CBD, northern suburbs
- Height limit: 3.8m in some areas

**Cape Town:**
- Restricted: 07:00-10:00 and 16:00-19:00 (weekdays)
- Restricted areas: City center, Table Mountain area
- Height limit: 3.5m in CBD

**Durban:**
- Restricted: 06:30-09:30 and 15:30-18:30 (weekdays)
- Restricted areas: Port area, CBD
- Height limit: 3.8m

### Road Network Considerations

**National Routes (N-routes):**
- Generally truck-friendly
- Consistent restrictions
- Good coverage for truck routing

**Provincial Routes (R-routes):**
- Variable restrictions
- May have seasonal closures
- Check local regulations

**Municipal Roads:**
- Often have strict restrictions
- Height and weight limits vary
- Avoid during peak hours

### Configuration Example

```typescript
const southAfricanVehicle: UnifiedVehicleConfig = {
  height: 3.8, // Maximum allowed in most areas
  width: 2.5, // Standard truck width
  length: 18.0, // Typical articulated truck
  currentWeight: 15000, // Current load
  grossWeight: 25000, // GVWR
  trailerCount: 1, // Single trailer
  hazmatRestrictions: {
    explosive: false,
    gas: false,
    flammable: false,
    combustible: false,
    organicPeroxide: false,
    poison: false,
    radioactive: false,
    corrosive: false,
  },
};

const johannesburgRequest: UnifiedRoutingRequest = {
  provider: "here",
  origin: { lat: -26.2023, lng: 28.0436, name: "Johannesburg" },
  destination: { lat: -25.7461, lng: 28.2293, name: "Pretoria" },
  vehicle: southAfricanVehicle,
  options: {
    avoidTolls: false,
    avoidMotorways: false,
    avoidFerries: true,
    language: "en",
    routeType: "fastest",
  },
};
```

---

## References

1. **Mapbox Directions API Documentation** - https://docs.mapbox.com/api/navigation/directions/
2. **HERE Maps Routing API v8 - Developer Guide** - https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/concepts/truck-routing.html
3. **HERE Maps Vehicle Properties** - https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/tutorials/route-with-vehicle-parameters.html
4. **South African National Road Safety Council - Truck Regulations** - https://www.nrsc.org.za/
5. **South African Department of Transport - Vehicle Specifications** - https://www.dot.gov.za/
6. **Mapbox Truck Routing Coverage** - https://docs.mapbox.com/help/troubleshooting/coverage/
7. **HERE Technologies Truck Routing Blog** - https://www.here.com/learn/blog/truck-routing-aws

---

## Appendix: Complete TypeScript Integration

The complete implementation is available in the TruckNav SA project:

- **Type Definitions:** `lib/routing-api-types.ts`
- **Service Layer:** `lib/routing-service.ts`
- **Navigation Context:** `lib/navigation-context.tsx`

All types are fully documented with JSDoc comments and support both Mapbox and HERE Maps APIs through a unified interface.

---

**Document Version:** 1.0  
**Last Updated:** January 31, 2026  
**Author:** Manus AI
