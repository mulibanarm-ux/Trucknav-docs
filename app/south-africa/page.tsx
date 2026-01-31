export default function SouthAfricaPage() {
  return (
    <div className="bg-white">
      <div className="container-docs mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">South Africa Truck Regulations Guide</h1>

        <div className="mb-12">
          <p className="text-lg text-slate-600 mb-6">
            South African truck regulations impose specific restrictions that must be configured in routing applications. This guide covers national standards and city-specific limitations.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">National Truck Restrictions</h2>
          <p className="text-slate-600 mb-6">
            These are the maximum allowed dimensions and weights for trucks operating on South African roads:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-200">
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Restriction</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Value</th>
                  <th className="border border-slate-300 px-4 py-3 text-left font-bold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-semibold">Maximum Height</td>
                  <td className="border border-slate-300 px-4 py-3">4.2 m</td>
                  <td className="border border-slate-300 px-4 py-3">Includes cargo</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-semibold">Maximum Width</td>
                  <td className="border border-slate-300 px-4 py-3">2.6 m</td>
                  <td className="border border-slate-300 px-4 py-3">Standard truck width</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-semibold">Maximum Length</td>
                  <td className="border border-slate-300 px-4 py-3">25.25 m</td>
                  <td className="border border-slate-300 px-4 py-3">Articulated truck with trailer</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-300 px-4 py-3 font-semibold">Maximum Axle Weight</td>
                  <td className="border border-slate-300 px-4 py-3">10 t</td>
                  <td className="border border-slate-300 px-4 py-3">Per axle limit</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-300 px-4 py-3 font-semibold">Maximum Gross Weight</td>
                  <td className="border border-slate-300 px-4 py-3">35 t</td>
                  <td className="border border-slate-300 px-4 py-3">Total vehicle + cargo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Urban Restrictions</h2>
          <p className="text-slate-600 mb-6">
            Major South African cities have specific truck restrictions during certain hours and in specific areas:
          </p>

          <div className="space-y-8">
            <div className="card">
              <h3 className="text-2xl font-bold mb-4">🏙️ Johannesburg</h3>
              <div className="space-y-3 text-slate-600">
                <p><strong>Restricted Hours:</strong> 06:00-09:00 and 16:00-19:00 (weekdays)</p>
                <p><strong>Restricted Areas:</strong> CBD, northern suburbs</p>
                <p><strong>Height Limit:</strong> 3.8m in some areas</p>
                <p><strong>Details:</strong> Peak hour restrictions to manage traffic congestion. Alternative routes available through outer ring roads.</p>
              </div>
            </div>

            <div className="card">
              <h3 className="text-2xl font-bold mb-4">🌊 Cape Town</h3>
              <div className="space-y-3 text-slate-600">
                <p><strong>Restricted Hours:</strong> 07:00-10:00 and 16:00-19:00 (weekdays)</p>
                <p><strong>Restricted Areas:</strong> City center, Table Mountain area</p>
                <p><strong>Height Limit:</strong> 3.5m in CBD</p>
                <p><strong>Details:</strong> Strict restrictions in city center. Use N1 bypass for through traffic.</p>
              </div>
            </div>

            <div className="card">
              <h3 className="text-2xl font-bold mb-4">⚓ Durban</h3>
              <div className="space-y-3 text-slate-600">
                <p><strong>Restricted Hours:</strong> 06:30-09:30 and 15:30-18:30 (weekdays)</p>
                <p><strong>Restricted Areas:</strong> Port area, CBD</p>
                <p><strong>Height Limit:</strong> 3.8m</p>
                <p><strong>Details:</strong> Port access requires special permits. Avoid CBD during peak hours.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Road Network Categories</h2>
          <p className="text-slate-600 mb-6">
            Different road types have different restrictions and characteristics:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-3">National Routes (N-routes)</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>✅ Generally truck-friendly</li>
                <li>✅ Consistent restrictions</li>
                <li>✅ Good coverage for truck routing</li>
                <li>✅ Well-maintained surfaces</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">Provincial Routes (R-routes)</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>⚠️ Variable restrictions</li>
                <li>⚠️ May have seasonal closures</li>
                <li>⚠️ Check local regulations</li>
                <li>⚠️ Condition varies by province</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">Municipal Roads</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>❌ Often strict restrictions</li>
                <li>❌ Height and weight limits vary</li>
                <li>❌ Avoid during peak hours</li>
                <li>❌ Local permits may be required</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">Toll Roads</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>💰 Toll fees apply</li>
                <li>✅ Well-maintained</li>
                <li>✅ Truck-friendly routes</li>
                <li>✅ Faster travel times</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Configuration Example</h2>
          <p className="text-slate-600 mb-6">
            Here's how to configure a typical South African truck in the routing system:
          </p>
          <div className="bg-slate-900 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto mb-6">
            <code>{`const southAfricanVehicle: UnifiedVehicleConfig = {
  // Dimensions
  height: 3.8,        // Maximum allowed in most areas
  width: 2.5,         // Standard truck width
  length: 18.0,       // Typical articulated truck
  
  // Weight
  currentWeight: 15000,  // Current load in kg
  grossWeight: 25000,    // GVWR in kg
  
  // Trailer
  trailerCount: 1,    // Single trailer
  
  // Hazmat (if applicable)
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

// Request route in Johannesburg
const johannesburgRequest: UnifiedRoutingRequest = {
  provider: "here",
  origin: { 
    lat: -26.2023, 
    lng: 28.0436, 
    name: "Johannesburg" 
  },
  destination: { 
    lat: -25.7461, 
    lng: 28.2293, 
    name: "Pretoria" 
  },
  vehicle: southAfricanVehicle,
  options: {
    avoidTolls: false,
    avoidMotorways: false,
    avoidFerries: true,
    language: "en",
    routeType: "fastest",
  },
};`}</code>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Best Practices for South Africa</h2>
          <div className="space-y-4">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h4 className="font-bold mb-2">🕐 Avoid Peak Hours</h4>
              <p className="text-slate-700">Plan routes outside restricted hours in major cities. Early morning or late evening departures can save significant time.</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h4 className="font-bold mb-2">🛣️ Use National Routes</h4>
              <p className="text-slate-700">N-routes are generally more truck-friendly and have consistent restrictions. Prefer these for long-distance hauls.</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h4 className="font-bold mb-2">💰 Consider Toll Routes</h4>
              <p className="text-slate-700">Toll roads (N1, N3, N4) are well-maintained and truck-friendly. Calculate whether toll costs are offset by time savings.</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h4 className="font-bold mb-2">📍 Check Local Regulations</h4>
              <p className="text-slate-700">Municipal restrictions vary significantly. Always verify height and weight limits for specific areas.</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h4 className="font-bold mb-2">📱 Monitor Traffic</h4>
              <p className="text-slate-700">Use real-time traffic data to avoid congestion. Adjust departure times based on current conditions.</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-bold mb-3">📋 Official Sources</h3>
              <ul className="space-y-2 text-slate-600">
                <li><a href="https://www.dot.gov.za/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Department of Transport</a></li>
                <li><a href="https://www.nrsc.org.za/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">National Road Safety Council</a></li>
                <li><a href="https://www.sanral.co.za/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">SANRAL (Toll Roads)</a></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-3">🗺️ Routing Services</h3>
              <ul className="space-y-2 text-slate-600">
                <li><a href="https://www.here.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">HERE Maps</a></li>
                <li><a href="https://www.mapbox.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Mapbox</a></li>
                <li><a href="https://maps.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Maps</a></li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
