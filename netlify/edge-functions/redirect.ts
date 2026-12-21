import type { Config, Context } from '@netlify/edge-functions';

const publicDomain = Netlify.env.get('PUBLIC_DOMAIN')?.toLowerCase();
const adminDomain = Netlify.env.get('ADMIN_DOMAIN')?.toLowerCase();

// Netlify redirects *.netlify.app names to the site's primary custom domain, so redirecting to one would loop
const isNetlifyAppDomain = (domain: string) => domain.endsWith('.netlify.app');

const isEnabled = !!publicDomain
  && !!adminDomain
  && publicDomain !== adminDomain
  && !isNetlifyAppDomain(publicDomain)
  && !isNetlifyAppDomain(adminDomain);

const secFetchHeaders = [
  'iframe',
  'empty'
]

const ignorePaths = [
  '/api/tina',
  '/api/s3',
  '/_astro'
]

export default async (request: Request, context: Context) => {
  if (!isEnabled) {
    return context.next();
  }

  if (secFetchHeaders.includes(request.headers.get('sec-fetch-dest'))) {
    return context.next();
  }

  const url = new URL(request.url);

  if (ignorePaths.some(path => url.pathname.startsWith(path))) {
    return context.next();
  }

  if (url.hostname === publicDomain && url.pathname.startsWith('/admin')) {
    url.hostname = adminDomain;
    url.port = '';
    return Response.redirect(url.toString(), 302);
  }

  if (url.hostname === adminDomain && !url.pathname.startsWith('/admin')) {
    url.hostname = publicDomain;
    url.port = '';
    return Response.redirect(url.toString(), 302);
  }

  return context.next();
};

export const config: Config = {
  path: '/*',
};
