import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "@prisma/engines"],
  // The Prisma client lives in a custom folder, so ship its database engine too.
  outputFileTracingIncludes: {
    "/*": ["./src/generated/prisma/*.node", "./src/generated/prisma/schema.prisma"],
  },
};

export default nextConfig;
