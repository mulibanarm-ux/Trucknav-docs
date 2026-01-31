# TruckNav SA - Truck-Aware Routing API Integration Guide

A comprehensive documentation website for integrating truck-aware routing services (Mapbox and HERE Maps) for South African truck navigation.

## Features

- **Complete API Integration Guide** - Detailed documentation for Mapbox Directions API and HERE Maps Routing API v8
- **API Comparison** - Feature-by-feature comparison to help choose the right provider
- **TypeScript Types** - Production-ready type definitions for all API requests and responses
- **Service Layer** - Unified abstraction layer supporting both providers
- **Implementation Examples** - Real-world code samples and best practices
- **South Africa Focus** - Regional regulations, urban restrictions, and configuration templates

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Deployment

This site is configured for deployment on Vercel. Push to GitHub and connect your repository to Vercel for automatic deployments.

### Manual Deployment

```bash
npm run build
vercel --prod
```

## Content Structure

- `/app/page.tsx` - Home page
- `/app/guide/page.tsx` - Full integration guide
- `/app/comparison/page.tsx` - API comparison
- `/app/mapbox/page.tsx` - Mapbox API details
- `/app/here/page.tsx` - HERE Maps API details
- `/app/implementation/page.tsx` - Code examples
- `/app/south-africa/page.tsx` - South Africa regulations

## Documentation Files

- `GUIDE.md` - Complete integration guide (source)
- `lib/routing-api-types.ts` - TypeScript type definitions
- `lib/routing-service.ts` - Service layer implementation

## License

MIT

## Author

Manus AI

## Support

For questions or issues, refer to the official documentation:
- [Mapbox Directions API](https://docs.mapbox.com/api/navigation/directions/)
- [HERE Maps Routing API v8](https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/concepts/truck-routing.html)
