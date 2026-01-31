export default function MapboxPage() {
  return (
    <div className="bg-white">
      <div className="container-docs mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Mapbox Directions API Integration</h1>

        <div className="mb-12">
          <p className="text-lg text-slate-600 mb-6">
            The Mapbox Directions API provides truck routing with vehicle dimension restrictions. This guide covers the endpoint structure, parameters, and implementation details.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Endpoint Structure</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>GET https://api.mapbox.com/directions/v5/{'{profile}'}/{'{coordinates}'}</code>
          </div>
          <p className="text-slate-600 mb-4">
            The Mapbox Directions API uses a RESTful endpoint structure. The profile parameter determines the routing type, and coordinates are provided as longitude,latitude pairs.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Vehicle Restriction Parameters</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-200">
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Parameter</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Type</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Range</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">max_height</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">0-10 m</td>
                  <td className="border border-slate-300 px-4 py-3">Maximum vehicle height in meters</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-mono">max_width</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">0-10 m</td>
                  <td className="border border-slate-300 px-4 py-3">Maximum vehicle width in meters</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">max_weight</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">0-100 t</td>
                  <td className="border border-slate-300 px-4 py-3">Maximum vehicle weight in metric tons</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Example Request</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`curl -X GET 'https://api.mapbox.com/directions/v5/mapbox/driving/28.0436,-26.2023;28.2293,-25.7461' \\
  -G \\
  --data-urlencode 'access_token=YOUR_MAPBOX_API_KEY' \\
  --data-urlencode 'max_height=3.8' \\
  --data-urlencode 'max_width=2.5' \\
  --data-urlencode 'max_weight=25' \\
  --data-urlencode 'steps=true' \\
  --data-urlencode 'geometries=geojson' \\
  --data-urlencode 'overview=full'`}</code>
          </div>
          <p className="text-slate-600">
            This example requests a truck route from Johannesburg to Pretoria with a 3.8m height, 2.5m width, and 25-ton weight limit.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Response Structure</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`{
  "code": "Ok",
  "routes": [
    {
      "geometry": { "type": "LineString", "coordinates": [...] },
      "legs": [...],
      "distance": 54016.9,
      "duration": 2700.5,
      "weight": 25000
    }
  ],
  "waypoints": [...],
  "uuid": "cjkt0xpsb000aamvm2mbi2s27"
}`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-3">✅ Supported</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Height restrictions (0-10m)</li>
                <li>• Width restrictions (0-10m)</li>
                <li>• Weight restrictions (0-100t)</li>
                <li>• Alternative routes</li>
                <li>• Turn-by-turn instructions</li>
                <li>• Speed limits</li>
                <li>• Traffic incidents</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">❌ Not Supported</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Length restrictions</li>
                <li>• Weight per axle</li>
                <li>• Trailer count</li>
                <li>• Hazmat restrictions</li>
                <li>• Tunnel categories</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Best For</h2>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
            <p className="text-slate-700">
              Mapbox is ideal for applications that need basic truck routing with height, width, and weight restrictions. It's easy to implement and provides good coverage for most use cases. However, for advanced features like weight-per-axle restrictions or hazmat handling, HERE Maps is recommended.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
