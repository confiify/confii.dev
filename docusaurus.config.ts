import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const repository = "https://github.com/confiify/confii-go";
const isPreview =
  Boolean(process.env.CF_PAGES_BRANCH) &&
  process.env.CF_PAGES_BRANCH !== "main";

const hasGitHistory = Boolean(
  (process.env.CI || process.env.CF_PAGES_COMMIT_SHA) &&
  process.env.DOCUSAURUS_DISABLE_GIT_METADATA !== "true",
);

const config: Config = {
  title: "Confii",
  tagline: "Complete configuration management across languages.",
  favicon: "branding/favicon.svg",
  url: "https://confii.dev",
  baseUrl: "/",
  organizationName: "confiify",
  projectName: "confii.dev",
  trailingSlash: true,
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  onDuplicateRoutes: "throw",
  future: { v4: true },
  i18n: { defaultLocale: "en", locales: ["en"] },
  markdown: { format: "detect", mermaid: true },
  themes: ["@docusaurus/theme-mermaid"],
  customFields: {
    stableVersion: "v2.1.0",
    goVersion: "Go 1.25+",
    repository,
  },
  headTags: [
    {
      tagName: "script",
      attributes: { type: "application/ld+json" },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Organization", "SoftwareSourceCode"],
        name: "Confii",
        url: "https://confii.dev",
        codeRepository: repository,
        programmingLanguage: ["Go", "Python", "TypeScript", "Rust"],
        license: "https://opensource.org/license/mit",
      }),
    },
  ],
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "docs",
          editUrl: "https://github.com/confiify/confii.dev/edit/main/",
          showLastUpdateAuthor: hasGitHistory,
          showLastUpdateTime: hasGitHistory,
          breadcrumbs: true,
        },
        blog: {
          routeBasePath: "blog",
          showReadingTime: true,
          blogSidebarTitle: "All articles",
          blogSidebarCount: "ALL",
          feedOptions: { type: ["rss", "atom", "json"], xslt: true },
          editUrl: "https://github.com/confiify/confii.dev/edit/main/",
          onInlineTags: "throw",
          onInlineAuthors: "throw",
          onUntruncatedBlogPosts: "throw",
        },
        sitemap: { changefreq: "weekly", priority: 0.5 },
        theme: { customCss: "./src/css/custom.css" },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: "social/confii-social-card.png",
    metadata: [
      { name: "theme-color", content: "#07131f" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      ...(isPreview ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    colorMode: { defaultMode: "dark", respectPrefersColorScheme: true },
    navbar: {
      title: "Confii",
      hideOnScroll: false,
      logo: {
        alt: "Confii",
        src: "branding/logo.svg",
        srcDark: "branding/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docsSidebar",
          label: "Docs",
          position: "left",
        },
        { to: "/features/", label: "Features", position: "left" },
        { to: "/integrations/", label: "Integrations", position: "left" },
        { to: "/examples/", label: "Examples", position: "left" },
        { to: "/blog/", label: "Blog", position: "left" },
        { to: "/search/", label: "Search", position: "right" },
        { to: "/trust/", label: "Trust", position: "right" },
        { href: repository, label: "GitHub", position: "right" },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Build",
          items: [
            { label: "Quick start", to: "/docs/getting-started/quick-start/" },
            { label: "Examples", to: "/examples/" },
            { label: "Integrations", to: "/integrations/" },
          ],
        },
        {
          title: "Evaluate",
          items: [
            { label: "Features", to: "/features/" },
            { label: "Compare", to: "/compare/" },
            { label: "Security", to: "/security/" },
            { label: "Trust centre", to: "/trust/" },
          ],
        },
        {
          title: "Project",
          items: [
            { label: "Releases", to: "/releases/" },
            { label: "Roadmap", to: "/roadmap/" },
            { label: "Community", to: "/community/" },
            { label: "Support", to: "/support/" },
          ],
        },
        {
          title: "Policies",
          items: [
            { label: "Privacy", to: "/legal/privacy/" },
            { label: "Terms", to: "/legal/terms/" },
            { label: "Trademarks", to: "/legal/trademarks/" },
            { label: "Cookies", to: "/legal/cookies/" },
          ],
        },
      ],
      copyright: `Copyright (c) ${new Date().getFullYear()} Confii contributors. MIT licensed.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.nightOwl,
      additionalLanguages: ["bash", "go", "toml", "json"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
