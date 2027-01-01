// VitePress site config for smartmark.hoducanh.com (todo 17).
// Hand-written. Everything that comes from feature-demos.config.mjs arrives
// through two generated JSON files next to this one: sidebar.json (gen-feature-guides.mjs)
// and site-meta.json (gen-landing.mjs), so this file never repeats feature copy.
import { readFileSync } from "node:fs";
import { defineConfig } from "vitepress";
import { THEME_BOOT } from "./theme/themes.mjs";
import {
    isForwardPage
  , isOldPage
  , structuredData
  , writeSeoFiles
} from "./seo.mjs";

const readJson = (name) => JSON.parse(readFileSync(new URL(`./${name}`, import.meta.url), "utf8"));
const sidebar  = readJson("sidebar.json");
const meta     = readJson("site-meta.json");
const OG_IMAGE_SIZE = { width: "1280", height: "720" };

// Cloudflare Web Analytics counts visits without cookies. The token is public by design. Only the
// build on GitHub carries it, so a local preview is never counted.
const VISIT_COUNTER = {
  type: "module",
  src: "https://static.cloudflareinsights.com/beacon.min.js",
  "data-cf-beacon": JSON.stringify({ token: "7f74ff5f51314761bfb0045c9204127b" })
};
const visitCounter = process.env.GITHUB_ACTIONS ? [["script", VISIT_COUNTER]] : [];

// Last change of each page from git, kept for the feed.
const updated = new Map();

// Home is the long guide page; About holds privacy, links and the FAQ.
// Guide stays active on the home page and on every per-feature guide page.
const navFor = (prefix, labels) => [
  { text: labels.guide, link: `${prefix}/`, activeMatch: `^${prefix}/(guide/.*)?$` },
  { text: labels.changelog, link: `${prefix}${meta.changelogPath}` },
  { text: labels.about, link: `${prefix}${meta.aboutPath}` }
];

const VI_PREFIX = "vi/";
const DEFAULT_LOCALE = "x-default";

// Public path of a source file: cleanUrls, index.md is its folder.
const urlPathOf = (relativePath) => {
  const withoutExt = relativePath.replace(/\.md$/, "");
  if (withoutExt === "index") return "/";
  return `/${withoutExt.replace(/(^|\/)index$/, "$1")}`;
};

// Per-page head: canonical, en / vi alternates and the og tags that must match the page.
const pageHead = ({ pageData, title, description }) => {
  if (pageData.isNotFound || pageData.relativePath === "404.md") return [];
  const isVi = pageData.relativePath.startsWith(VI_PREFIX);
  const enRelative = isVi ? pageData.relativePath.slice(VI_PREFIX.length) : pageData.relativePath;
  const enUrl = `${meta.url}${urlPathOf(enRelative)}`;
  const viUrl = `${meta.url}${urlPathOf(`${VI_PREFIX}${enRelative}`)}`;
  const pageUrl = isVi ? viUrl : enUrl;
  if (isForwardPage(pageData.relativePath)) return [["link", { rel: "canonical", href: `${meta.url}${isVi ? "/vi/" : "/"}` }]];
  if (isOldPage(meta, pageData.relativePath)) return [["link", { rel: "canonical", href: pageUrl }]];
  return [
    ["link", { rel: "canonical", href: pageUrl }],
    ["link", { rel: "alternate", type: "text/markdown", href: `${meta.url}/${pageData.relativePath}` }],
    ["script", { type: "application/ld+json" }, structuredData(meta, { relativePath: pageData.relativePath, pageUrl, title: pageData.title, description })],
    ["link", { rel: "alternate", hreflang: "en", href: enUrl }],
    ["link", { rel: "alternate", hreflang: "vi", href: viUrl }],
    ["link", { rel: "alternate", hreflang: DEFAULT_LOCALE, href: enUrl }],
    ["meta", { property: "og:locale", content: isVi ? "vi_VN" : "en_US" }],
    ["meta", { property: "og:title", content: title }],
    ["meta", { property: "og:description", content: description }],
    ["meta", { property: "og:url", content: pageUrl }]
  ];
};

export default defineConfig({
  title: meta.name,
  description: meta.description.en,
  lang: "en-US",
  cleanUrls: true,
  lastUpdated: true,
  // The six extension themes replace the light / dark switch (theme/ThemePicker.vue).
  appearance: false,
  // Agent-facing folder doc and the owner's local notes; never pages. community.mjs also drops
  // CLAUDE.md on copy.
  srcExclude: ["CLAUDE.md", "README.md"],
  sitemap: {
    hostname: meta.url,
    transformItems: (items) => items.filter((item) => !/(^|\/)guide\/$/.test(item.url) && !isOldPage(meta, item.url))
  },
  transformPageData: (pageData) => { if (pageData.lastUpdated) updated.set(pageData.relativePath, pageData.lastUpdated); },
  transformHead: pageHead,
  buildEnd: (siteConfig) => writeSeoFiles(meta, updated, siteConfig),
  head: [
    ["script", {}, THEME_BOOT],
    ["link", { rel: "icon", type: "image/png", href: "/icon-128.png" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: meta.name }],
    ["meta", { property: "og:image", content: meta.ogImage }],
    ["meta", { property: "og:image:width", content: OG_IMAGE_SIZE.width }],
    ["meta", { property: "og:image:height", content: OG_IMAGE_SIZE.height }],
    ["link", { rel: "alternate", type: "application/rss+xml", title: meta.name, href: `${meta.url}/feed.xml` }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ...visitCounter
  ],
  locales: {
    root: {
      label: "English",
      lang: "en",
      themeConfig: {
        nav: navFor("", meta.labels.en),
        sidebar: sidebar.en,
        smThemeLabel: meta.labels.en.themeLabel
      }
    },
    vi: {
      label: "Tiếng Việt",
      lang: "vi",
      link: "/vi/",
      title: meta.name,
      description: meta.description.vi,
      themeConfig: {
        nav: navFor("/vi", meta.labels.vi),
        sidebar: sidebar.vi,
        smThemeLabel: meta.labels.vi.themeLabel,
        outline: { label: "Trên trang này" },
        lastUpdated: { text: "Cập nhật lần cuối" },
        docFooter: { prev: "Trang trước", next: "Trang sau" },
        returnToTopLabel: "Lên đầu trang",
        sidebarMenuLabel: "Mục lục",
        darkModeSwitchLabel: "Giao diện",
        lightModeSwitchTitle: "Chuyển sang giao diện sáng",
        darkModeSwitchTitle: "Chuyển sang giao diện tối",
        langMenuLabel: "Đổi ngôn ngữ"
      }
    }
  },
  themeConfig: {
    logo: "/icon-128.png",
    // Icon names are simple-icons slugs; the Store icon sits beside GitHub once the listing URL is set.
    socialLinks: [
      ...(meta.storeUrl ? [{ icon: "chromewebstore", link: meta.storeUrl, ariaLabel: "Chrome Web Store" }] : []),
      { icon: "github", link: meta.githubUrl, ariaLabel: "GitHub" }
    ],
    search: {
      provider: "local",
      options: {
        locales: {
          vi: {
            translations: {
              button: { buttonText: "Tìm kiếm", buttonAriaLabel: "Tìm kiếm" },
              modal: {
                displayDetails: "Hiện chi tiết",
                resetButtonTitle: "Xóa ô tìm kiếm",
                backButtonTitle: "Đóng",
                noResultsText: "Không có kết quả cho",
                footer: {
                  selectText: "chọn",
                  selectKeyAriaLabel: "enter",
                  navigateText: "di chuyển",
                  navigateUpKeyAriaLabel: "mũi tên lên",
                  navigateDownKeyAriaLabel: "mũi tên xuống",
                  closeText: "đóng",
                  closeKeyAriaLabel: "escape"
                }
              }
            }
          }
        }
      }
    },
    footer: {
      message: "Smart Mark is a Chrome extension. Guides are generated from one source; report an issue on the community repo.",
      copyright: "Copyright 2026 Smart Mark"
    }
  }
});
