import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/case-studies/ocr-form-mapper',
        destination: '/projects/document-extraction',
        permanent: true,
      },
      {
        source: '/case-studies/workbench-monitoring-migration',
        destination: '/projects/workbench-observability',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [{ source: '/resume.pdf', destination: '/Kyaw_Zin_Thant_2026.pdf' }];
  },
};

export default nextConfig;
