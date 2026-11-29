/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.githubusercontent.com" },
      { protocol: "https", hostname: "**.cloudinary.com" },
    ],
  },
  async redirects() {
    return [
      // Old /projects URLs from the previous site design
      { source: "/projects", destination: "/archive?type=project", permanent: true },
      { source: "/projects/:slug", destination: "/archive/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
