// Docusaurus config — minimal, using structure inspired by provided site
/** @type {import('@docusaurus/types').DocusaurusConfig} */
module.exports = {
  title: 'Homebrew Rules',
  tagline: 'Домашние правила для DnD',
  url: 'http://localhost',
  baseUrl: '/',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'homebrew',
  projectName: 'rules',
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: undefined,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};
