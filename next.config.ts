import type { NextConfig } from "next";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const config: NextConfig = {
  ...(basePath
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
        distDir: ".next-pages",
      }
    : {}),
  poweredByHeader: false,
  devIndicators: false,
  ...(!basePath && {
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
          ],
        },
      ];
    },
  }),
};
export default config;
