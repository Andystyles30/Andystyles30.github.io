/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages only serves static files, so the build writes plain HTML to out/.
  output: "export",
  // Empty for <user>.github.io, "/repo-name" for a project site. Set by the deploy workflow.
  basePath: process.env.BASE_PATH || "",
  images: { unoptimized: true },
};

module.exports = nextConfig;
