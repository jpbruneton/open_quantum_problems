/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Entries moved to the New problems page. A redirect thrown by a prerendered page is served
  // without a Location header, so these are declared here. Keep in step with MOVED_TO_PROPOSALS
  // in app/data/problems.js (checked by the tests).
  async redirects() {
    return [
      { source: "/p/G11", destination: "/np/PG3", permanent: true },
      { source: "/p/G12", destination: "/np/PG4", permanent: true },
    ];
  },
};

export default nextConfig;
