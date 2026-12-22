import type { NextConfig } from "next";

// Static export for the PHP college server.
// While developing (npm run dev) we skip "export", because Next does not allow
// rewrites in export mode. The rewrites send /api/list.php and /content/* to
// scripts/dev-list.mjs, which plays the role of PHP on this computer.
const isDev = process.env.NODE_ENV === "development";
const DEV_API_PORT = process.env.DEV_API_PORT || "3001";

const nextConfig: NextConfig = {
  ...(isDev ? {} : { output: "export" as const }),
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_ASSET_VERSION: process.env.VERCEL
      ? (process.env.VERCEL_GIT_COMMIT_SHA || String(Date.now())).slice(0, 12)
      : "",
  },
  ...(isDev
    ? {
        async rewrites() {
          const target = `http://localhost:${DEV_API_PORT}`;
          return [
            { source: "/api/list.php", destination: `${target}/api/list.php` },
            { source: "/content/:path*", destination: `${target}/content/:path*` },
          ];
        },
      }
    : {}),
};

export default nextConfig;
