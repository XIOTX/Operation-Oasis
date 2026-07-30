import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Next.js doesn't get confused
  // by unrelated lockfiles/config elsewhere on the machine (e.g. in $HOME).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
