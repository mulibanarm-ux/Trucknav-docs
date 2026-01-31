import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4">
        <div className="container-docs mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">TruckNav SA</h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Comprehensive Truck-Aware Routing API Integration Guide for South Africa
          </p>
          <p className="text-lg text-slate-400 mb-8">
            Master Mapbox and HERE Maps truck routing with complete data structures, implementation examples, and best practices
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/guide" className="btn btn-primary">
              Read Full Guide
            </Link>
            <Link href="/comparison" className="btn btn-secondary">
              API Comparison
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section container-docs">
        <h2 className="text-3xl font-bold text-center mb-12">What's Included</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: '🗺️',
              title: 'Mapbox Integration',
              description: 'Complete Mapbox Directions API integration with truck routing parameters and real-world examples'
            },
            {
              icon: '🚚',
              title: 'HERE Maps Integration',
              description: 'Full HERE Maps Routing API v8 support with advanced truck-specific features and hazmat restrictions'
            },
            {
              icon: '📊',
              title: 'API Comparison',
              description: 'Detailed comparison table showing features, coverage, and recommendations for each provider'
            },
            {
              icon: '💻',
              title: 'TypeScript Types',
              description: 'Production-ready TypeScript type definitions covering all request and response structures'
            },
            {
              icon: '⚙️',
              title: 'Service Layer',
              description: 'Unified service layer for provider abstraction, error handling, and retry logic'
            },
            {
              icon: '🇿🇦',
              title: 'South Africa Focus',
              description: 'Region-specific truck regulations, urban restrictions, and configuration examples'
            },
          ].map((feature, index) => (
            <div key={index} className="card">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="section bg-slate-50 container-docs">
        <h2 className="text-3xl font-bold text-center mb-12">Quick Navigation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/guide" className="card hover:shadow-lg">
            <h3 className="text-2xl font-bold mb-2">📖 Full Integration Guide</h3>
            <p className="text-slate-600 mb-4">Complete documentation with endpoints, parameters, and examples</p>
            <span className="text-blue-600 font-semibold">Read Guide →</span>
          </Link>

          <Link href="/comparison" className="card hover:shadow-lg">
            <h3 className="text-2xl font-bold mb-2">⚖️ API Comparison</h3>
            <p className="text-slate-600 mb-4">Mapbox vs HERE Maps - features, coverage, and recommendations</p>
            <span className="text-blue-600 font-semibold">Compare →</span>
          </Link>

          <Link href="/mapbox" className="card hover:shadow-lg">
            <h3 className="text-2xl font-bold mb-2">🗺️ Mapbox API Details</h3>
            <p className="text-slate-600 mb-4">Endpoint structure, parameters, and request/response examples</p>
            <span className="text-blue-600 font-semibold">Learn More →</span>
          </Link>

          <Link href="/here" className="card hover:shadow-lg">
            <h3 className="text-2xl font-bold mb-2">🚚 HERE Maps API Details</h3>
            <p className="text-slate-600 mb-4">Vehicle properties, truck-specific features, and violation handling</p>
            <span className="text-blue-600 font-semibold">Learn More →</span>
          </Link>

          <Link href="/implementation" className="card hover:shadow-lg">
            <h3 className="text-2xl font-bold mb-2">💻 Implementation Examples</h3>
            <p className="text-slate-600 mb-4">TypeScript code samples, service layer, and integration patterns</p>
            <span className="text-blue-600 font-semibold">View Examples →</span>
          </Link>

          <Link href="/south-africa" className="card hover:shadow-lg">
            <h3 className="text-2xl font-bold mb-2">🇿🇦 South Africa Guide</h3>
            <p className="text-slate-600 mb-4">Regional restrictions, urban limitations, and configuration templates</p>
            <span className="text-blue-600 font-semibold">Explore →</span>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container-docs mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <p className="text-blue-100">TypeScript Interfaces</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2</div>
              <p className="text-blue-100">API Providers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <p className="text-blue-100">Type Safe</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">∞</div>
              <p className="text-blue-100">Production Ready</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section container-docs text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Integrate?</h2>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Get started with the complete integration guide, including TypeScript types, service layer implementation, and real-world examples for South African truck routing.
        </p>
        <Link href="/guide" className="btn btn-primary inline-block">
          Start Reading
        </Link>
      </section>
    </div>
  )
}
