import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  trailingSlash: true, // keep the WordPress URL shape so existing links and rankings carry over
  partialPrefetching: true,
};

export default nextConfig;
