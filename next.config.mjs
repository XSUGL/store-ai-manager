/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  env: {
    NEXT_PUBLIC_STORE_NAME: process.env.STORE_NAME,
    NEXT_PUBLIC_STORE_ACCENT_COLOR: process.env.STORE_ACCENT_COLOR,
  },
};

export default nextConfig;
