/**
 * Virtual module type declarations
 * These modules are created at build time by the Vite plugin
 */

import type { MiddlewareConfig } from './types.js';

declare module 'virtual:starlight-i18n-one-directory-config' {
  const config: MiddlewareConfig;
  export default config;
}
