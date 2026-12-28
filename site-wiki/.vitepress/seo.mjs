// What search engines and AI assistants read besides the pages: schema.org data for each page,
// and the files written next to the built site (Markdown twin of every page, llms.txt, feed.xml).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const VI_PREFIX = "vi/";
const LANGUAGES = { en: "English", vi: "Tiếng Việt" };
const GUIDE_INDEX = /(^|\/)guide\/index\.md$/;
const HOME_ANSWER = ["h1", ".sm-lead", ".sm-lead + p"];

/** The /guide/ index pages only forward to the home page, so no list names them. */
export const isForwardPage = (relativePath) => GUIDE_INDEX.test(relativePath);

const localeOf = (relativePath) => (relativePath.startsWith(VI_PREFIX) ? "vi" : "en");

const homePath = (locale) => (locale === "vi" ? "/vi/" : "/");

const publisherNode = (meta) => ({
  "@type": "Organization",
  "@id": `${meta.url}/#publisher`,
  name: meta.publisher.name,
  url: meta.publisher.url,
  sameAs: [meta.publisher.channelUrl, meta.githubUrl]
});

const websiteNode = (meta) => ({
  "@type": "WebSite",
  "@id": `${meta.url}/#website`,
  url: `${meta.url}/`,
  name: meta.name,
  inLanguage: Object.keys(LANGUAGES),
  publisher: { "@id": `${meta.url}/#publisher` }
});

const appNode = (meta, locale) => ({
  "@type": "SoftwareApplication",
  "@id": `${meta.url}/#app`,
  name: meta.name,
  description: meta.description[locale],
  applicationCategory: "BrowserApplication",
  operatingSystem: "Chrome",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: `${meta.url}${homePath(locale)}`,
  installUrl: meta.storeUrl,
  image: `${meta.url}/icon-128.png`,
  screenshot: meta.ogImage,
  featureList: meta.pages[locale].flatMap((group) => group.items.map((item) => item.title)),
  publisher: { "@id": `${meta.url}/#publisher` }
});

const videoNode = (meta, locale) => ({
  "@type": "VideoObject",
  name: meta.labels[locale].demoTitle,
  description: meta.description[locale],
  thumbnailUrl: `https://i.ytimg.com/vi/${meta.video[locale].id}/hqdefault.jpg`,
  uploadDate: meta.video[locale].date,
  duration: meta.video[locale].length,
  embedUrl: `https://www.youtube.com/embed/${meta.video[locale].id}`,
  inLanguage: locale
});

const breadcrumbNode = (meta, locale, pageUrl, name) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: meta.name, item: `${meta.url}${homePath(locale)}` },
    { "@type": "ListItem", position: 2, name, item: pageUrl }
  ]
});

/** schema.org graph of one page; the home page describes the extension, the others point to it. */
export const structuredData = (meta, { relativePath, pageUrl, title, description }) => {
  const locale = localeOf(relativePath);
  const isHome = pageUrl === `${meta.url}${homePath(locale)}`;
  const page = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": `${meta.url}/#website` },
    about: { "@id": `${meta.url}/#app` }
  };
  const nodes = isHome
    ? [
      { ...page, speakable: { "@type": "SpeakableSpecification", cssSelector: HOME_ANSWER } },
      appNode(meta, locale),
      videoNode(meta, locale)
    ]
    : [page, breadcrumbNode(meta, locale, pageUrl, title)];
  const graph = { "@context": "https://schema.org", "@graph": [publisherNode(meta), websiteNode(meta), ...nodes] };
  return JSON.stringify(graph).replace(/</g, "\\u003c");
};

/** Page source as plain Markdown: no front matter, HTML blocks, containers or heading ids. */
const plainMarkdown = (source, siteUrl) => source
  .replace(/\r\n/g, "\n")
  .replace(/^---\n[\s\S]*?\n---\n/, "")
  .replace(/^<p class="sm-lead">(.*)<\/p>$/gm, "> $1")
  .replace(/^<div.*<\/div>$/gm, "")
  .replace(/^<div[\s\S]*?^<\/div>$/gm, "")
  .replace(/^<video.*<\/video>$/gm, "")
  .replace(/^::: details.*$/gm, "")
  .replace(/^::: \w+ ?(.*)$/gm, "$1")
  .replace(/^:::$/gm, "")
  .replace(/ \{#[\w-]+\}$/gm, "")
  .replace(/\]\(\//g, `](${siteUrl}/`)
  .replace(/&amp;/g, "&")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

const xml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const llmsText = (meta) => {
  const lines = [`# ${meta.name}`, "", `> ${meta.description.en}`, "", `Install: ${meta.storeUrl}`, ""];
  for (const [locale, language] of Object.entries(LANGUAGES)) {
    const prefix = locale === "vi" ? "/vi" : "";
    lines.push(`## ${language}`, "");
    lines.push(`- [${meta.labels[locale].guide}](${meta.url}${prefix}/index.md): ${meta.description[locale]}`);
    lines.push(`- [${meta.labels[locale].about}](${meta.url}${prefix}${meta.aboutPath}.md)`);
    for (const { items } of meta.pages[locale]) {
      for (const item of items) lines.push(`- [${item.title}](${meta.url}${item.path}.md): ${item.summary}`);
    }
    lines.push("");
  }
  return lines.join("\n");
};

const feedItem = (meta, updated, locale, heading, page) => {
  const url = `${meta.url}${page.path}`;
  const time = updated.get(`${page.path.slice(1)}.md`);
  return [
    "<item>",
    `<title>${xml(page.title)}</title>`,
    `<link>${url}</link>`,
    `<guid>${url}</guid>`,
    `<category>${xml(heading)}</category>`,
    `<description>${xml(page.summary)}</description>`,
    time ? `<pubDate>${new Date(time).toUTCString()}</pubDate>` : "",
    `<dc:language>${locale}</dc:language>`,
    "</item>"
  ].join("");
};

const feedXml = (meta, updated) => {
  const items = Object.keys(LANGUAGES).flatMap((locale) => meta.pages[locale]
    .flatMap(({ heading, items: pages }) => pages.map((page) => feedItem(meta, updated, locale, heading, page))));
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${xml(meta.name)}</title>
<link>${meta.url}/</link>
<description>${xml(meta.description.en)}</description>
${items.join("\n")}
</channel>
</rss>
`;
};

/** Writes the Markdown twins, llms.txt, llms-full.txt and feed.xml into the built site. */
export const writeSeoFiles = (meta, updated, { pages, srcDir, outDir }) => {
  const write = (name, text) => {
    const file = join(outDir, name);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
  };
  const twins = new Map();
  for (const page of pages.filter((name) => !isForwardPage(name))) {
    twins.set(page, plainMarkdown(readFileSync(join(srcDir, page), "utf8"), meta.url));
    write(page, `${twins.get(page)}\n`);
  }
  write("llms.txt", llmsText(meta));
  const reading = Object.keys(LANGUAGES).flatMap((locale) => [
    `${locale === "vi" ? VI_PREFIX : ""}about.md`,
    ...meta.pages[locale].flatMap(({ items }) => items.map((item) => `${item.path.slice(1)}.md`))
  ]);
  const parts = [`# ${meta.name}`, `> ${meta.description.en}`, ...reading.map((name) => twins.get(name))];
  write("llms-full.txt", `${parts.join("\n\n")}\n`);
  write("feed.xml", feedXml(meta, updated));
};
