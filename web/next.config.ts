import type { NextConfig } from "next";

const REGION_CODES = ['CN', 'HK', 'TW', 'MO', 'JP', 'KR', 'RU', 'UA', 'FR', 'DE', 'ES', 'PT', 'TH', 'VN', 'ID', 'SA', 'AE', 'EG'];

const nextConfig: NextConfig = {
  // Next 16 默认只放行 localhost，用 127.0.0.1 / 局域网 IP 打开时 /_next/hmr 会被拦，
  // 客户端 bootstrap 拿不到 dev 资源就永不 hydrate，页面会一直停在服务端渲染的 Loading。
  allowedDevOrigins: ["localhost", "127.0.0.1", "[::1]", "169.254.*"],
  // 仓库根有一份误建的 package-lock.json，Turbopack 会把 workspace root 推断成上一级。
  // 显式锁定到 web/，消除告警并避免构建时 root 漂移。
  turbopack: { root: __dirname },
  async redirects() {
    return REGION_CODES.map((code) => ({
      source: `/${code}`,
      destination: `/${code.toLowerCase()}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
