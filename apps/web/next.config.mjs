/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@js-deluxe/database"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
