export default function HEREPage() {
  return (
    <div className="bg-white">
      <div className="container-docs mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">HERE Maps Routing API v8 Integration</h1>

        <div className="mb-12">
          <p className="text-lg text-slate-600 mb-6">
            HERE Maps Routing API v8 provides comprehensive truck routing with advanced vehicle properties and restrictions. This is the recommended solution for professional truck navigation in South Africa.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Endpoint Structure</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>GET https://router.hereapi.com/v8/routes</code>
          </div>
          <p className="text-slate-600 mb-4">
            All parameters are passed as query strings. HERE Maps uses a comprehensive parameter structure for truck-specific routing.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Vehicle Property Parameters</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-200">
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Parameter</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Type</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Unit</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[height]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">cm</td>
                  <td className="border border-slate-300 px-4 py-3">Vehicle height (e.g., 380 for 3.8m)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[width]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">cm</td>
                  <td className="border border-slate-300 px-4 py-3">Vehicle width</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[length]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">cm</td>
                  <td className="border border-slate-300 px-4 py-3">Vehicle length (includes trailer)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[currentWeight]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">kg</td>
                  <td className="border border-slate-300 px-4 py-3">Current weight with cargo</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[grossWeight]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">kg</td>
                  <td className="border border-slate-300 px-4 py-3">Gross vehicle weight rating</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[weightPerAxle]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">kg</td>
                  <td className="border border-slate-300 px-4 py-3">Weight distribution per axle</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">vehicle[trailerCount]</td>
                  <td className="border border-slate-300 px-4 py-3">number</td>
                  <td className="border border-slate-300 px-4 py-3">count</td>
                  <td className="border border-slate-300 px-4 py-3">Number of trailers (0 or 1+)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Example Request</h2>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`curl -X GET 'https://router.hereapi.com/v8/routes' \\
  -G \\
  --data-urlencode 'apiKey=YOUR_HERE_API_KEY' \\
  --data-urlencode 'origin=-26.2023,28.0436' \\
  --data-urlencode 'destination=-25.7461,28.2293' \\
  --data-urlencode 'transportMode=truck' \\
  --data-urlencode 'vehicle[height]=380' \\
  --data-urlencode 'vehicle[width]=250' \\
  --data-urlencode 'vehicle[length]=1800' \\
  --data-urlencode 'vehicle[currentWeight]=15000' \\
  --data-urlencode 'vehicle[grossWeight]=25000' \\
  --data-urlencode 'vehicle[trailerCount]=1' \\
  --data-urlencode 'return=polyline,summary,notices,speedLimits' \\
  --data-urlencode 'spans=notices,speedLimits'`}</code>
          </div>
          <p className="text-slate-600">
            This example requests a truck route with full vehicle specifications including trailer information and restriction notices.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Violation Notices</h2>
          <p className="text-slate-600 mb-6">
            HERE Maps returns detailed violation information in the notices array. Each notice includes severity and specific restriction details.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-200">
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Severity</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Meaning</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">critical</td>
                  <td className="border border-slate-300 px-4 py-3">Route violates vehicle restrictions</td>
                  <td className="border border-slate-300 px-4 py-3">Should avoid or alert user</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-mono">warning</td>
                  <td className="border border-slate-300 px-4 py-3">Potential restriction issue</td>
                  <td className="border border-slate-300 px-4 py-3">Inform user of caution</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-mono">info</td>
                  <td className="border border-slate-300 px-4 py-3">Informational notice</td>
                  <td className="border border-slate-300 px-4 py-3">Display for awareness</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Advanced Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-3">🚚 Hazmat Restrictions</h3>
              <p className="text-slate-600 mb-4">
                Support for 8 hazmat categories: explosive, gas, flammable, combustible, organic peroxide, poison, radioactive, and corrosive.
              </p>
              <code className="bg-slate-100 px-2 py-1 rounded text-red-600 font-mono text-xs">vehicle[hazmatRestrictions]=explosive,gas</code>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">🚇 Tunnel Categories</h3>
              <p className="text-slate-600 mb-4">
                Specify tunnel categories to avoid based on vehicle properties and cargo restrictions.
              </p>
              <code className="bg-slate-100 px-2 py-1 rounded text-red-600 font-mono text-xs">vehicle[tunnelCategories]=B,C</code>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Best For</h2>
          <div className="bg-green-50 border-l-4 border-green-500 p-6">
            <p className="text-slate-700">
              HERE Maps is ideal for professional truck navigation requiring comprehensive vehicle specifications, weight-per-axle restrictions, hazmat handling, and excellent South African road network coverage. Recommended for commercial truck fleet management and logistics applications.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
