// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: 'export',
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: { unoptimized: true },
// };

// module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_AUTH_API: process.env.NEXT_PUBLIC_AUTH_API,
    NEXT_PUBLIC_USERS_API: process.env.NEXT_PUBLIC_USERS_API,
    NEXT_PUBLIC_SALES_API: process.env.NEXT_PUBLIC_SALES_API,
    NEXT_PUBLIC_REPORTS_API: process.env.NEXT_PUBLIC_REPORTS_API,
  },
};

module.exports = nextConfig;
