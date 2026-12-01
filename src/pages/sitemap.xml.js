import { content, langs } from '../content.js';

export function GET({ site }) {
  const paths = ['', ...content.en.projects.filter((p) => p.detailPage).map((p) => `projects/${p.slug}/`), 'impressum/'];
  const href = (lang, path) => new URL(`/${lang}/${path}`, site).href;
  const urls = paths.flatMap((path) => {
    const alternates = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${href(l, path)}"/>`).join('');
    return langs.map((lang) => `<url><loc>${href(lang, path)}</loc>${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
