import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import dotenv from "dotenv";
import { themes as prismThemes } from "prism-react-renderer";
dotenv.config();

const config: Config = {
  title: "Documentación - Diecinueve Software",
  favicon: "img/favicon.ico",

  customFields: {
    supportEmail: process.env.SUPPORT_EMAIL,
  },

  future: {
    v4: true,
  },

  url: "https://montevideosoftware.github.io/",
  baseUrl: "/Documentacion",

  organizationName: "montevideosoftware",
  projectName: "Documentacion",
  trailingSlash: false,

  onBrokenLinks: "throw",

  i18n: {
    defaultLocale: "es",
    locales: ["es"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "docs",
          sidebarPath: "./sidebars.ts",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Documentación",
      logo: {
        alt: "Logo de Diecinueve Software",
        src: "img/logo.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "apiSidebar",
          position: "left",
          label: "API",
        },
        {
          type: "docSidebar",
          sidebarId: "webSidebar",
          position: "left",
          label: "Web",
        },
        {
          href: "#",
          label: "Diecinueve Software",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Inicio",
              to: "/",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Diecinueve Software, Inc. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["csharp"],
    },
  } satisfies Preset.ThemeConfig,

  plugins: [
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          {
            to: "/docs/api/guias/enviar-comprobante",
            from: ["/docs/api/guias/tu-primer-envio"],
          },
        ],
      },
    ],
  ],
};

export default config;
