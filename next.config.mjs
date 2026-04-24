/** @type {import('next').NextConfig} */
const repoName = "hangzhou-hiking-route";
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? `/${repoName}` : "";

const nextConfig = {
  assetPrefix: basePath,
  basePath,
  images: {
    unoptimized: true
  },
  output: "export",
  reactStrictMode: true,
  trailingSlash: true
};

export default nextConfig;
