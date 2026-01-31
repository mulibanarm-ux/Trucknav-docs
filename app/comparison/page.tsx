export default function ComparisonPage() {
  return (
    <div className="bg-white">
      <div className="container-docs mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">API Comparison: Mapbox vs HERE Maps</h1>

        <div className="mb-12">
          <p className="text-lg text-slate-600 mb-6">
            Both Mapbox and HERE Maps provide truck-aware routing, but with different feature sets and coverage. This comparison helps you choose the right provider for your needs.
          </p>
        </div>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-200">
                <th className="border border-slate-300 px-4 py-3 text-left font-bold">Feature</th>
                <th className="border border-slate-300 px-4 py-3 text-center font-bold">Mapbox</th>
                <th className="border border-slate-300 px-4 py-3 text-center font-bold">HERE Maps</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: 'Truck Routing', mapbox: '✅', here: '✅' },
                { feature: 'Height Restriction', mapbox: '✅ (0-10m)', here: '✅ (cm)' },
                { feature: 'Weight Restriction', mapbox: '✅ (0-100t)', here: '✅ (kg, GVWR)' },
                { feature: 'Length Restriction', mapbox: '❌', here: '✅ (cm)' },
                { feature: 'Width Restriction', mapbox: '✅ (0-10m)', here: '✅ (cm)' },
                { feature: 'Trailer Support', mapbox: '⚠️ Partial', here: '✅ Full' },
                { feature: 'Weight Per Axle', mapbox: '❌', here: '✅' },
                { feature: 'Hazmat Restrictions', mapbox: '❌', here: '✅ (8 categories)' },
                { feature: 'Tunnel Categories', mapbox: '❌', here: '✅' },
                { feature: 'Alternative Routes', mapbox: '✅', here: '✅' },
                { feature: 'Turn-by-Turn', mapbox: '✅', here: '✅' },
                { feature: 'Speed Limits', mapbox: '✅', here: '✅' },
                { feature: 'Traffic Incidents', mapbox: '✅', here: '✅' },
                { feature: 'South Africa Coverage', mapbox: '✅ Good', here: '✅ Excellent' },
                { feature: 'Pricing Model', mapbox: 'Per request', here: 'Per request' },
              ].map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="border border-slate-300 px-4 py-3 font-semibold">{row.feature}</td>
                  <td className="border border-slate-300 px-4 py-3 text-center">{row.mapbox}</td>
                  <td className="border border-slate-300 px-4 py-3 text-center">{row.here}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">🗺️ Mapbox Directions API</h2>
            <h3 className="text-lg font-semibold mb-3">Strengths</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-600 mb-6">
              <li>Simple, straightforward API</li>
              <li>Good documentation</li>
              <li>Height, width, weight restrictions</li>
              <li>Alternative routes support</li>
              <li>Real-time traffic data</li>
            </ul>
            <h3 className="text-lg font-semibold mb-3">Limitations</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li>No length restriction parameter</li>
              <li>Limited trailer support</li>
              <li>No hazmat restrictions</li>
              <li>No tunnel categories</li>
              <li>No weight per axle</li>
            </ul>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">🚚 HERE Maps Routing API v8</h2>
            <h3 className="text-lg font-semibold mb-3">Strengths</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-600 mb-6">
              <li>Comprehensive truck features</li>
              <li>Weight per axle restrictions</li>
              <li>Full trailer support</li>
              <li>Hazmat restrictions (8 categories)</li>
              <li>Tunnel categories</li>
              <li>Excellent South Africa coverage</li>
            </ul>
            <h3 className="text-lg font-semibold mb-3">Considerations</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li>More complex parameter structure</li>
              <li>Steeper learning curve</li>
              <li>Requires more configuration</li>
            </ul>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-12">
          <h3 className="text-xl font-bold mb-3">💡 Recommendation</h3>
          <p className="text-slate-700">
            <strong>For TruckNav SA, HERE Maps is recommended</strong> due to superior truck-specific features including weight-per-axle restrictions, full trailer support, hazmat restrictions, and excellent South African road network coverage. The additional complexity is worth the comprehensive feature set for professional truck navigation.
          </p>
        </div>

        <div className="bg-slate-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Integration Difficulty</h2>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Mapbox Setup</span>
                <span className="text-sm text-slate-600">Easy</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">HERE Maps Setup</span>
                <span className="text-sm text-slate-600">Moderate</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Feature Completeness</span>
                <span className="text-sm text-slate-600">HERE Maps</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
