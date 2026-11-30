import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { attributes, messages } from '../i18n/translations.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const languages = ['az', 'ru', 'en'];
const languageIndex = { az: 0, ru: 1, en: 2 };
const ogLocales = { az: 'az_AZ', ru: 'ru_RU', en: 'en_US' };
const sourceFiles = [
  'index.html',
  'blog.html',
  'application.html',
  'pricing.html',
  'privacy.html',
  'terms.html',
  'blog/playstation-klub-idareetmesi.html',
  'blog/anbar-ucotu.html',
  'blog/novbe-kassa-nezareti.html',
  'blog/biznes-idareetme-proqrami-secimi.html'
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const canonicalPath = (language, sourceFile) => {
  const route = sourceFile === 'index.html' ? '' : sourceFile;
  return `https://freedomplatform.cc/${language}/${route}`;
};

const seoLinks = (sourceFile, language) => {
  const alternates = languages
    .map((item) => `    <link rel="alternate" hreflang="${item}" href="${canonicalPath(item, sourceFile)}">`)
    .join('\n');
  return `${alternates}\n    <link rel="alternate" hreflang="x-default" href="${canonicalPath('az', sourceFile)}">\n    <meta property="og:locale" content="${ogLocales[language]}">`;
};

const addSeo = (html, sourceFile, language) => {
  const canonical = canonicalPath(language, sourceFile);
  let result = html
    .replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g, '')
    .replace(/\s*<meta property="og:locale" content="[^"]+">/g, '')
    .replace(/<link rel="canonical" href="[^"]+">/, `<link rel="canonical" href="${canonical}">`)
    .replace(/<meta property="og:url" content="[^"]+">/, `<meta property="og:url" content="${canonical}">`);

  const canonicalTag = `<link rel="canonical" href="${canonical}">`;
  if (!result.includes(canonicalTag)) {
    result = result.replace('</title>', `</title>\n    ${canonicalTag}`);
  }
  result = result.replace(canonicalTag, `${canonicalTag}\n${seoLinks(sourceFile, language)}`);
  return result;
};

const translate = (html, language) => {
  if (language === 'az') return html;
  const index = languageIndex[language];
  let result = html;

  for (const row of attributes) {
    result = result.replace(new RegExp(escapeRegExp(row[0]), 'g'), row[index]);
  }

  const catalog = new Map(messages.map((row) => [row[0], row[index]]));
  return result.replace(/>([^<>]+)</gs, (match, rawText) => {
    const key = rawText.replace(/\s+/g, ' ').trim();
    const translated = catalog.get(key);
    if (!translated) return match;
    const leading = rawText.match(/^\s*/)?.[0] ?? '';
    const trailing = rawText.match(/\s*$/)?.[0] ?? '';
    return `>${leading}${translated}${trailing}<`;
  });
};

const rewriteLocalUrls = (html, sourceFile, language) => {
  const outputFile = path.posix.join(language, sourceFile);
  const outputDirectory = path.posix.dirname(outputFile);
  const sourceDirectory = path.posix.dirname(`/${sourceFile}`);

  const rewriteUrl = (rawUrl) => {
    if (/^(?:[a-z]+:|#|\/\/)/i.test(rawUrl)) return rawUrl;
    const [urlPath, hash = ''] = rawUrl.split('#');
    if (!urlPath) return rawUrl;

    const rootTarget = path.posix.resolve(sourceDirectory, urlPath).replace(/^\//, '');
    const isHtml = rootTarget.endsWith('.html');
    const target = isHtml ? path.posix.join(language, rootTarget) : rootTarget;
    let relative = path.posix.relative(outputDirectory, target) || path.posix.basename(target);
    if (!relative.startsWith('.')) relative = `./${relative}`;
    return `${relative}${hash ? `#${hash}` : ''}`;
  };

  return html
    .replace(/\b(href|src)="([^"]+)"/g, (match, attribute, rawUrl) => `${attribute}="${rewriteUrl(rawUrl)}"`)
    // <source srcset="a.webp 1x, b.webp 2x">: rewrite the URL of every candidate.
    .replace(/\bsrcset="([^"]+)"/g, (match, value) => {
      const candidates = value.split(',').map((candidate) => {
        const [url, ...descriptors] = candidate.trim().split(/\s+/);
        return [rewriteUrl(url), ...descriptors].join(' ');
      });
      return `srcset="${candidates.join(', ')}"`;
    });
};

const setLanguage = (html, language) => html.replace(/<html lang="[^"]+">/, `<html lang="${language}">`);

const buildPage = (source, sourceFile, language) => {
  let html = setLanguage(source, language);
  html = translate(html, language);
  html = rewriteLocalUrls(html, sourceFile, language);
  return addSeo(html, sourceFile, language);
};

const updateAzerbaijaniSourceSeo = (source, sourceFile) => addSeo(setLanguage(source, 'az'), sourceFile, 'az');

for (const sourceFile of sourceFiles) {
  const absoluteSource = path.join(projectRoot, sourceFile);
  const source = await readFile(absoluteSource, 'utf8');
  await writeFile(absoluteSource, updateAzerbaijaniSourceSeo(source, sourceFile));

  for (const language of languages) {
    const outputFile = path.join(projectRoot, language, sourceFile);
    await mkdir(path.dirname(outputFile), { recursive: true });
    await writeFile(outputFile, buildPage(source, sourceFile, language));
  }
}

const sitemapUrls = sourceFiles.flatMap((sourceFile) => languages.map((language) => {
  const location = canonicalPath(language, sourceFile);
  const alternates = languages.map((item) =>
    `    <xhtml:link rel="alternate" hreflang="${item}" href="${canonicalPath(item, sourceFile)}"/>`
  ).join('\n');
  return `  <url>\n    <loc>${location}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalPath('az', sourceFile)}"/>\n  </url>`;
}));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapUrls.join('\n')}\n</urlset>\n`;
await writeFile(path.join(projectRoot, 'sitemap.xml'), sitemap);
await writeFile(path.join(projectRoot, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://freedomplatform.cc/sitemap.xml\n');

console.log(`Generated ${sourceFiles.length * languages.length} localized pages.`);
