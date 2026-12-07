import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Минимальный самодостаточный сервер для Docker-образа (шаг 6)
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
