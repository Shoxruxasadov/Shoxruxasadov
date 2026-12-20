import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Links to the old site's CV and routes keep working.
      { source: "/resume.pdf", destination: "/Shoxrux-Asadov-CV.pdf", permanent: true },
      { source: "/works", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
