/**
 * Worker entry. Serves one dynamic route and hands everything else to the
 * static assets built by Astro.
 *
 * The route exists because the approximate location CANNOT be baked into the
 * HTML: those files are cached at the edge, so the first visitor's city would
 * be served to everyone behind the same PoP. A separate uncacheable response
 * is the only way to have per-visitor data on a static site.
 */
import { whereResponse, type EdgeGeo } from './where';

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

/** Cloudflare attaches this to every inbound request. Absent in local dev. */
type GeoRequest = Request & { cf?: EdgeGeo };

export default {
  async fetch(request: GeoRequest, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/where') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
      }
      return whereResponse(request.cf);
    }

    return env.ASSETS.fetch(request);
  },
};
