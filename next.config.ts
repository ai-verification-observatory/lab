import type { NextConfig } from 'next';

// Every view is prerendered from the snapshot in src/data at build time. Trailing slashes keep
// the URLs the static build published (/tracks/<slug>/), which notes and other sites link to.
const config: NextConfig = { trailingSlash: true };

export default config;
