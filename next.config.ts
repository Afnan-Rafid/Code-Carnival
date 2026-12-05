import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ygmeciojxvlqxcxmfkqf.supabase.co",
      },
    ],
  },

};

export default nextConfig;