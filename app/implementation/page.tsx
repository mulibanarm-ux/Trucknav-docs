export default function ImplementationPage() {
  return (
    <div className="bg-white">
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
