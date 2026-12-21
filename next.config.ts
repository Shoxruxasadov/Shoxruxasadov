import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Links to the old site's CV and routes keep working.
      { source: "/resume.pdf", destination: "/Shoxrux-Asadov-CV.pdf", permanent: true },
      { source: "/works", destination: "/#work", permanent: true },
      // English has one address, the root.
      { source: "/en", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    // The pages live under app/[lang]; English is served at the root.
    return [{ source: "/", destination: "/en" }];
  },
};

export default nextConfig;
