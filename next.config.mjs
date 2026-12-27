const basePath = process.env.NODE_ENV === "production" ? "/shipyard" : "";

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    loader: "custom",
    loaderFile: "./image-loader.ts",
    deviceSizes: [480, 768, 960],
    imageSizes: [],
  },
};

export default nextConfig;
