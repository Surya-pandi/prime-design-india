/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/home.html",
        destination: "/",
        permanent: false
      },
      {
        source: "/mail.php",
        destination: "/api/contact",
        permanent: false
      },
      {
        source: "/apply-now",
        destination: "/apply",
        permanent: false
      },
      {
        source: "/index.php",
        destination: "/",
        permanent: true
      },
      {
        source: "/:slug.php",
        destination: "/:slug",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
