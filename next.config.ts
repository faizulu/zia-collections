import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/women", destination: "/abayas", permanent: false },
      { source: "/girls", destination: "/makhana", permanent: false },
      { source: "/collections", destination: "/lookbook", permanent: false },
    ];
  },
};

export default nextConfig;
