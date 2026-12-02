import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cpe-course-planner",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;