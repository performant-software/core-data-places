import { afterEach, describe, expect, it, vi } from 'vitest';

const NEXT = new Response('next');
const context = { next: () => NEXT } as any;

// The edge function reads its env at module scope, so re-import it for each configuration
const loadRedirect = async (env: Record<string, string>) => {
  vi.stubGlobal('Netlify', { env: { get: (key: string) => env[key] } });
  vi.resetModules();

  const { default: redirect } = await import('../netlify/edge-functions/redirect');
  return redirect;
};

const request = (url: string) => new Request(url, { headers: { 'sec-fetch-dest': 'document' } });

describe('redirect edge function', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('with distinct custom domains', () => {
    const env = {
      PUBLIC_DOMAIN: 'example.org',
      ADMIN_DOMAIN: 'example.performant.studio'
    };

    it('redirects /admin on the public domain to the admin domain', async () => {
      const redirect = await loadRedirect(env);
      const response = await redirect(request('https://example.org/admin/index.html'), context);

      expect(response.status).toBe(302);
      expect(response.headers.get('Location')).toBe('https://example.performant.studio/admin/index.html');
    });

    it('redirects non-admin paths on the admin domain to the public domain', async () => {
      const redirect = await loadRedirect(env);
      const response = await redirect(request('https://example.performant.studio/en/places?q=1'), context);

      expect(response.status).toBe(302);
      expect(response.headers.get('Location')).toBe('https://example.org/en/places?q=1');
    });

    it('passes through requests already on the right domain', async () => {
      const redirect = await loadRedirect(env);

      expect(await redirect(request('https://example.org/en/'), context)).toBe(NEXT);
      expect(await redirect(request('https://example.performant.studio/admin/'), context)).toBe(NEXT);
    });

    it('passes through ignored paths and iframe requests', async () => {
      const redirect = await loadRedirect(env);
      const iframe = new Request('https://example.performant.studio/en/', { headers: { 'sec-fetch-dest': 'iframe' } });

      expect(await redirect(request('https://example.performant.studio/api/tina/gql'), context)).toBe(NEXT);
      expect(await redirect(iframe, context)).toBe(NEXT);
    });

    it('matches env domains case-insensitively', async () => {
      const redirect = await loadRedirect({ PUBLIC_DOMAIN: 'Example.org', ADMIN_DOMAIN: 'Example.Performant.Studio' });
      const response = await redirect(request('https://example.performant.studio/en/'), context);

      expect(response.headers.get('Location')).toBe('https://example.org/en/');
    });
  });

  describe('is disabled', () => {
    const urls = [
      'https://example.performant.studio/admin/',
      'https://example.performant.studio/en/',
      'https://example-production.netlify.app/admin/',
      'https://example-production.netlify.app/en/'
    ];

    it.each([
      ['PUBLIC_DOMAIN is unset', { ADMIN_DOMAIN: 'example.performant.studio' }],
      ['ADMIN_DOMAIN is unset', { PUBLIC_DOMAIN: 'example.org' }],
      ['both domains are the same host', { PUBLIC_DOMAIN: 'example.performant.studio', ADMIN_DOMAIN: 'example.performant.studio' }],
      ['PUBLIC_DOMAIN is a netlify.app name', { PUBLIC_DOMAIN: 'example-production.netlify.app', ADMIN_DOMAIN: 'example.performant.studio' }],
      ['ADMIN_DOMAIN is a netlify.app name', { PUBLIC_DOMAIN: 'example.performant.studio', ADMIN_DOMAIN: 'example-production.netlify.app' }]
    ])('when %s', async (_label, env) => {
      const redirect = await loadRedirect(env);

      for (const url of urls) {
        expect(await redirect(request(url), context)).toBe(NEXT);
      }
    });
  });
});
