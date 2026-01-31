import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TruckNav SA - Routing API Integration Guide',
  description: 'Comprehensive guide for integrating truck-aware routing services (Mapbox and HERE Maps) for South African truck navigation',
  keywords: ['truck routing', 'mapbox', 'here maps', 'south africa', 'api integration'],
  authors: [{ name: 'Manus AI' }],
  openGraph: {
    title: 'TruckNav SA - Routing API Integration Guide',
    description: 'Complete truck routing API integration guide for South Africa',
    url: 'https://trucknav-docs.vercel.app',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900">
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white sticky top-0 z-50 shadow-lg">
            <div className="container-docs mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center font-bold">
                    T
                  </div>
                  <div>
                    <h1 className="text-xl font-bold m-0">TruckNav SA</h1>
                    <p className="text-xs text-slate-400 m-0">Routing API Guide</p>
                  </div>
                </div>
                <nav className="hidden md:flex gap-6">
                  <a href="#overview" className="hover:text-blue-400 transition">Overview</a>
                  <a href="#mapbox" className="hover:text-blue-400 transition">Mapbox</a>
                  <a href="#here" className="hover:text-blue-400 transition">HERE Maps</a>
                  <a href="#examples" className="hover:text-blue-400 transition">Examples</a>
                </nav>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-slate-900 text-slate-300 mt-12">
            <div className="container-docs mx-auto px-4 py-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h3 className="text-white font-bold mb-4">TruckNav SA</h3>
                  <p className="text-sm">Comprehensive truck navigation for South Africa with advanced routing and restriction management.</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Documentation</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#overview" className="hover:text-blue-400">Overview</a></li>
                    <li><a href="#mapbox" className="hover:text-blue-400">Mapbox API</a></li>
                    <li><a href="#here" className="hover:text-blue-400">HERE Maps API</a></li>
                    <li><a href="#examples" className="hover:text-blue-400">Code Examples</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Resources</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="https://docs.mapbox.com/api/navigation/directions/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">Mapbox Docs</a></li>
                    <li><a href="https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/concepts/truck-routing.html" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">HERE Docs</a></li>
                    <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">GitHub</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Contact</h4>
                  <p className="text-sm">Built with ❤️ by Manus AI</p>
                  <p className="text-xs text-slate-500 mt-2">© 2026 TruckNav SA. All rights reserved.</p>
                </div>
              </div>
              <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-500">
                <p>TruckNav SA - Truck-Aware Routing API Integration Guide</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
