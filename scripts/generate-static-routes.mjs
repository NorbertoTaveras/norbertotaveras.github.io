import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';

const siteUrl = 'https://norbertotaveras.github.io';
const root = new URL('../dist/', import.meta.url);
const source = await readFile(new URL('index.html', root), 'utf8');

const vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
const { pageDefinitions } = await vite.ssrLoadModule('/src/data/site.ts');
await vite.close();
const routes = pageDefinitions.map(({ path, title, description }) => [path, title, description]);

const escapeAttribute = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const htmlFor = (path, title, description) => {
  const canonical = `${siteUrl}${path === '/' ? '/' : path}`;
  return source
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttribute(description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeAttribute(title)}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeAttribute(description)}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escapeAttribute(title)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeAttribute(title)}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeAttribute(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`);
};

for (const [path, title, description] of routes) {
  if (path === '/') {
    await writeFile(new URL('index.html', root), htmlFor(path, title, description));
    continue;
  }

  const destination = join(new URL(root).pathname, path.slice(1), 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, htmlFor(path, title, description));
}

await writeFile(
  new URL('404.html', root),
  htmlFor('/not-found', 'Page Not Found | Norberto Taveras', 'The requested page could not be found.'),
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(([path]) => `  <url><loc>${siteUrl}${path === '/' ? '/' : path}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile(new URL('sitemap.xml', root), sitemap);
