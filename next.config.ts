import type { NextConfig } from "next";
import { SERVICE_ROUTE_SOURCES, SERVICES_ENABLED } from "./lib/site-config";

// Tạm thời (307) để trình duyệt và Google không ghi nhớ khi mở lại dịch vụ.
const hiddenServiceRedirects = SERVICES_ENABLED
  ? []
  : [...SERVICE_ROUTE_SOURCES, "/articles"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...hiddenServiceRedirects,
      {
        source: "/articles/:slug",
        destination: "/:slug",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avispark.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
