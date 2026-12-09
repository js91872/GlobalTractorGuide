import type { NextConfig } from 'next';
import { siteUrl } from './src/data/site';

const config: NextConfig = {
  async redirects() {
    return [{
      source: '/:path*',
      has: [{ type: 'host', value: 'www\\.globaltractorguide\\.com' }],
      destination: siteUrl + '/:path*',
      permanent: true,
    }];
  },
};

export default config;
