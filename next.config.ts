import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the development badge away from the sidebar avatar.
  devIndicators: { position: "bottom-right" },
  // Pages read the content folder, so it has to be part of the deployment.
  outputFileTracingIncludes: {
    "/projects/\\[company\\]/\\[project\\]": ["./content/**/*"],
    "/media/\\[...path\\]": ["./content/**/*"],
  },
  // Keep the addresses of the old Webflow site working.
  async redirects() {
    const base = "/projects/linc-interactions";
    return [
      { source: "/bmg", destination: `${base}/information-management-system`, permanent: true },
      { source: "/mentalis", destination: `${base}/mental-health-app`, permanent: true },
      { source: "/baycare", destination: `${base}/sales-platform`, permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
