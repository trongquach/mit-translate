import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Docker / Render deployment
  output: "standalone",

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options",           value: "DENY" },
          { key: "X-Content-Type-Options",     value: "nosniff" },
          { key: "Referrer-Policy",            value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",         value: "camera=*, microphone=*, display-capture=*" },
        ],
      },
    ];
  },
};

export default nextConfig;
