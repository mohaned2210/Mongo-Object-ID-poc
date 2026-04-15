# MongoDB ObjectID Predictor - Web Interface

This is a Next.js web interface for the MongoDB ObjectID prediction tool, configured with Vercel Web Analytics.

## Features

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Vercel Web Analytics** enabled and configured

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Vercel Web Analytics

This application has Vercel Web Analytics properly configured according to the [official documentation](https://vercel.com/docs/analytics/quickstart).

The Analytics component is added to the root layout (`app/layout.tsx`) following the Next.js App Router pattern:

```tsx
import { Analytics } from '@vercel/analytics/next';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## Deployment

Deploy to Vercel:

```bash
vercel deploy
```

Once deployed, Web Analytics will automatically start collecting data. You can view analytics in your Vercel project dashboard under the Analytics tab.

## About MongoDB ObjectID Prediction

This web interface provides information about the MongoDB ObjectID prediction tool available in the parent directory. The tool demonstrates security vulnerabilities in REST APIs that use MongoDB ObjectIDs without proper authorization.

For the Python CLI tool, see the `mongo-objectid-predict` directory.
