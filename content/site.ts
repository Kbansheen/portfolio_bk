export const origin =
  new URL(
    process.env.SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://127.0.0.1:4317"),
  ).origin + (process.env.NEXT_PUBLIC_BASE_PATH || "");
