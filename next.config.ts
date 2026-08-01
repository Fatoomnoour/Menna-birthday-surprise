import type { NextConfig } from "next";

const isGitHub = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] || "";

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: isGitHub },
  output: isGitHub ? "export" : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGitHub && repo ? `/${repo}` : "",
  assetPrefix: isGitHub && repo ? `/${repo}/` : undefined,
};

export default nextConfig;
