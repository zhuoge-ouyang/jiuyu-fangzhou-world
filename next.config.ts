import type { NextConfig } from "next";

const githubPagesRepo = process.env.GITHUB_PAGES_REPO?.trim();
const githubPagesBasePath = githubPagesRepo ? `/${githubPagesRepo}` : "";

const nextConfig: NextConfig = {
  ...(githubPagesRepo
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath: githubPagesBasePath,
        assetPrefix: githubPagesBasePath,
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
