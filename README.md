# Next.js Link Shortener Redirect

This repository is optimized to perform a fast Edge redirect to a target URL.
It contains no unnecessary boilerplate code or styles, making it extremely lightweight.

## Changing the Redirect Link

To change the redirect destination, open `next.config.ts` and modify the `destination` field in the `redirects` function:

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "https://prathamsmartkids.vercel.app/", // <-- Change this link
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
```

## Running Locally

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Navigate to `http://localhost:3000` to magically bounce to your destination link!

## Deploying to Vercel

Push this repository to GitHub, and import it into Vercel. Vercel will automatically detect Next.js and process the Edge redirect instantly, consuming virtually zero compute resources!
