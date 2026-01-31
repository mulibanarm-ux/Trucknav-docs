export default function ImplementationPage() {
  return (\n    <div className="bg-white">
      <div className="container-docs mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Implementation Examples</h1>

        <div className="mb-12">
          <p className="text-lg text-slate-600 mb-6">
            Complete TypeScript examples showing how to integrate truck-aware routing into your application.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">1. Basic Truck Route Request</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`import { UnifiedRoutingService } from "./lib/routing-service";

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

    console.log(\`Route distance: \${response.routes[0].distance}m\`);
    console.log(\`Route duration: \${response.routes[0].duration}s\`);
    console.log(\`Violations: \${response.routes[0].violations.length}\`);

    return response.routes[0];
  } catch (error) {
    console.error("Routing failed:", error);
    throw error;
  }
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">2. Handling Restriction Violations</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`async function findRouteAvoidingRestrictions() {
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

  if (route.violations.length > 0) {
    console.warn("Route has violations:");
    route.violations.forEach((violation) => {
      console.warn(
        \`- \${violation.type}: \${violation.description} (\${violation.severity})\`
      );
    });

    const criticalViolations = route.violations.filter(
      (v) => v.severity === "critical"
    );

    if (criticalViolations.length > 0) {
      throw new Error("Route has critical violations. Cannot proceed.");
    }
  }

  return route;
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">3. Comparing Multiple Providers</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`async function compareProviders() {
  const routingService = new UnifiedRoutingService(
    process.env.MAPBOX_API_KEY,
    process.env.HERE_API_KEY
  );

  const request = {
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
    console.log(\`- Distance: \${mapboxRoute.distance}m\`);
    console.log(\`- Duration: \${mapboxRoute.duration}s\`);
    console.log(\`- Violations: \${mapboxRoute.violations.length}\`);

    console.log("\\nHERE Route:");
    console.log(\`- Distance: \${hereRoute.distance}m\`);
    console.log(\`- Duration: \${hereRoute.duration}s\`);
    console.log(\`- Violations: \${hereRoute.violations.length}\`);

    // Choose best route
    const bestRoute = mapboxRoute.violations.length < hereRoute.violations.length
      ? mapboxRoute
      : hereRoute;

    return bestRoute;
  }

  return comparison.here?.routes[0] || comparison.mapbox?.routes[0];
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">4. Retry Strategy with Exponential Backoff</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`async function getRoutesWithRetry(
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
        \`Routing attempt \${attempt + 1} failed. Retrying in \${delay}ms...\`
      );

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error(\`Routing failed after \${maxRetries} attempts: \${lastError?.message}\`);
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">5. Fallback Strategy Between Providers</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`async function getRoutesWithFallback(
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
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">6. Route Caching</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`class RoutingCache {
  private cache: Map<string, CachedRoute> = new Map();

  private getKey(request: UnifiedRoutingRequest): string {
    return \`\${request.origin.lat},\${request.origin.lng}-\${request.destination.lat},\${request.destination.lng}-\${request.vehicle.height}-\${request.vehicle.weight}\`;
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
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">7. Route Statistics Calculation</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`function calculateRouteStats(route: UnifiedRoute) {
  return {
    distance: route.distance,
    distanceKm: (route.distance / 1000).toFixed(2),
    duration: route.duration,
    durationMinutes: Math.round(route.duration / 60),
    durationHours: (route.duration / 3600).toFixed(2),
    averageSpeed: ((route.distance / route.duration) * 3.6).toFixed(2), // km/h
    violations: route.violations.length,
    criticalViolations: route.violations.filter((v) => v.severity === "critical").length,
  };
}

// Usage
const route = response.routes[0];
const stats = calculateRouteStats(route);
console.log(\`Distance: \${stats.distanceKm} km\`);
console.log(\`Duration: \${stats.durationHours} hours\`);
console.log(\`Average Speed: \${stats.averageSpeed} km/h\`);`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Key Integration Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-3">🔧 Service Initialization</h3>
              <p className="text-slate-600">
                Initialize the UnifiedRoutingService with API keys from environment variables. Supports both Mapbox and HERE Maps simultaneously.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">🚨 Error Handling</h3>
              <p className="text-slate-600">
                Implement retry logic with exponential backoff and fallback strategies between providers for reliability.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">⚡ Performance</h3>
              <p className="text-slate-600">
                Cache routes based on origin, destination, and vehicle specifications to reduce API calls and improve response times.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">📊 Analytics</h3>
              <p className="text-slate-600">
                Calculate and track route statistics including distance, duration, average speed, and violation counts.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
