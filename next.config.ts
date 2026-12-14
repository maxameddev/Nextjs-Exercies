import type { NextConfig } from "next";

// Route segment settings such as force-static require Cache Components to be off.
const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
};
export default nextConfig;
