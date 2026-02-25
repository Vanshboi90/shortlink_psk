import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "https://prathamsmartkids.vercel.app/",
        permanent: false, // Use permanent: false initially for easier updates or tracking
      },
    ];
  },
};

export default nextConfig;
